#!/usr/bin/env python3
"""Convert legacy bundled Mora Quiz question packs into V2 Content Studio packages.

Reads flat legacy packs from content/question-packs/<subject>/<bucket>.json,
cleans legacy inline HTML tags into V2 block arrays, deduplicates and bounds
figure images to backend limits (<= 4096px, <= 2 MiB), guarantees zero ID
collisions against supabase/functions/content-upload/bundled-ids.json, and
emits Content Studio-ready pack.json + images/ folders.

Content-safe output rule: stdout/stderr and summary reports contain structural
metadata and fixed status codes only — never question prose, options, or
explanations.
"""

from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import shutil
import struct
import subprocess
import sys
from collections import Counter
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[1]
LETTERS = "abcdefghijklmnopqrstuvwxyz"
BUCKETS = ("pastPaper", "pastUnit", "targetNormal", "targetHard")
DEFAULT_SUBJECTS = ("math", "materials", "fluid", "mechanics")
MAX_IMAGE_BYTES = 2 * 1024 * 1024
MAX_IMAGE_DIM = 4096
MAX_IMAGE_PIXELS = 16_000_000
ALLOWED_PNG_CHUNKS = {b"IHDR", b"PLTE", b"tRNS", b"IDAT", b"IEND"}

# Legacy papers already replaced by freshly authored PDF V2 packages in
# AI exports/v2-studio-packages/. Skipped by default unless --include-replaced.
REPLACED_PAPERS: dict[tuple[str, str], str] = {
    ("math", "2025 Batch 24"): "ma1014_2025",
    ("fluid", "2025 Batch 24"): "ce1023_2025",
    ("mechanics", "2020 Batch 19"): "me1032_2020",
}

SUB_UNICODE = str.maketrans("0123456789+-=()", "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎")
SUP_UNICODE = str.maketrans("0123456789+-=()", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾")

MATH_SPAN_RE = re.compile(
    r"(\\\[.*?\\\]|\\\(.*?\\\)|(?<!\\)\$\$.*?(?<!\\)\$\$|(?<!\\)\$(?!\$).*?(?<!\\)\$)",
    re.DOTALL,
)
INLINE_IMG_RE = re.compile(r"<img\b([^>]*)>", re.IGNORECASE)
ATTR_SRC_RE = re.compile(r"""\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)')""", re.IGNORECASE)
ATTR_ALT_RE = re.compile(r"""\balt\s*=\s*(?:"([^"]*)"|'([^']*)')""", re.IGNORECASE)
BR_RE = re.compile(r"<br\s*/?>", re.IGNORECASE)
SUB_RE = re.compile(r"<sub\b[^>]*>(.*?)</sub>", re.IGNORECASE | re.DOTALL)
SUP_RE = re.compile(r"<sup\b[^>]*>(.*?)</sup>", re.IGNORECASE | re.DOTALL)
KNOWN_HTML_TAG_RE = re.compile(
    r"</?(?:strong|b|em|i|u|span|p|div|font|small|big|center|hr|ul|ol|li|code|pre|table|thead|tbody|tr|td|th)\b[^>]*>",
    re.IGNORECASE,
)


def slugify(text: str, max_len: int = 48) -> str:
    slug = re.sub(r"[^A-Za-z0-9]+", "_", str(text or "").strip().lower()).strip("_")
    return (slug or "item")[:max_len]


def normalize_year_label(raw_year: Any) -> str:
    text = re.sub(r"\s+", " ", str(raw_year or "").strip())
    # Normalize inconsistent casing like "2022 batch 21" -> "2022 Batch 21"
    return re.sub(r"\bbatch\b", "Batch", text, flags=re.IGNORECASE)


def sanitize_alt(raw: Any, fallback: str = "Question figure") -> str:
    text = html.unescape(str(raw or ""))
    text = re.sub(r"<[^>]*>", "", text)
    text = text.replace("<", "").replace(">", "")
    text = re.sub(r"\s+", " ", text).strip()
    return (text or fallback)[:1000]


def read_image_dimensions(path: Path) -> tuple[str, int, int, int]:
    """Return (mime, bytes_len, width, height) from PNG/JPEG/WebP header."""
    data = path.read_bytes()
    size = len(data)
    if size >= 24 and data[:8] == b"\x89PNG\r\n\x1a\n":
        w, h = struct.unpack(">II", data[16:24])
        return ("image/png", size, w, h)
    if size >= 4 and data[:2] == b"\xff\xd8":
        i = 2
        while i + 9 < size:
            if data[i] != 0xFF:
                break
            while i < size and data[i] == 0xFF:
                i += 1
            if i >= size:
                break
            marker = data[i]
            i += 1
            if marker in (0xD8, 0xD9) or 0xD0 <= marker <= 0xD7:
                continue
            if i + 2 > size:
                break
            seg_len = struct.unpack(">H", data[i : i + 2])[0]
            if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
                if i + 7 <= size:
                    h, w = struct.unpack(">HH", data[i + 3 : i + 7])
                    return ("image/jpeg", size, w, h)
                break
            i += seg_len
        return ("image/jpeg", size, 0, 0)
    if size >= 30 and data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        chunk = data[12:16]
        if chunk == b"VP8X" and size >= 30:
            w = 1 + int.from_bytes(data[24:27], "little")
            h = 1 + int.from_bytes(data[27:30], "little")
            return ("image/webp", size, w, h)
        return ("image/webp", size, 0, 0)
    raise ValueError(f"Unsupported image format: {path.suffix}")


def strip_png_ancillary_chunks(data: bytes) -> bytes:
    """Keep only IHDR, PLTE, tRNS, IDAT, IEND chunks so PNG passes server image-header.mjs."""
    if len(data) < 24 or data[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError("INVALID_PNG_SIGNATURE")
    out = bytearray(data[:8])
    pos = 8
    ended = False
    while pos + 12 <= len(data):
        length = struct.unpack(">I", data[pos : pos + 4])[0]
        kind = data[pos + 4 : pos + 8]
        end = pos + 12 + length
        if end > len(data):
            raise ValueError("TRUNCATED_PNG_CHUNK")
        if kind in ALLOWED_PNG_CHUNKS:
            out.extend(data[pos:end])
        pos = end
        if kind == b"IEND":
            ended = True
            break
    if not ended:
        raise ValueError("MISSING_PNG_IEND")
    return bytes(out)


def strip_jpeg_metadata(data: bytes) -> bytes:
    """Strip EXIF/APP/COM segments rejected by server image-header.mjs (keep JFIF/Adobe)."""
    if len(data) < 4 or data[:2] != b"\xff\xd8":
        raise ValueError("INVALID_JPEG_SIGNATURE")
    out = bytearray(b"\xff\xd8")
    pos = 2
    while pos < len(data):
        if data[pos] != 0xFF:
            raise ValueError("INVALID_JPEG_MARKER")
        while pos < len(data) and data[pos] == 0xFF:
            pos += 1
        if pos >= len(data):
            break
        marker = data[pos]
        pos += 1
        if marker == 0xD9:
            out.extend(b"\xff\xd9")
            return bytes(out)
        if pos + 2 > len(data):
            raise ValueError("TRUNCATED_JPEG_SEGMENT")
        seg_len = struct.unpack(">H", data[pos : pos + 2])[0]
        if seg_len < 2 or pos + seg_len > len(data):
            raise ValueError("INVALID_JPEG_SEGMENT_LEN")
        seg = data[pos : pos + seg_len]
        pos += seg_len
        if marker == 0xFE or (0xE0 <= marker <= 0xEF and marker not in (0xE0, 0xEE)):
            continue
        if marker == 0xE0 and (seg_len < 16 or seg[2:7] != b"JFIF\x00" or seg_len != 16 + 3 * seg[14] * seg[15]):
            continue
        if marker == 0xEE and (seg_len != 14 or seg[2:7] != b"Adobe"):
            continue
        out.append(0xFF)
        out.append(marker)
        out.extend(seg)
        if marker == 0xDA:
            # Copy entropy-coded scan until EOI (0xFFD9)
            scan_start = pos
            while pos < len(data):
                if data[pos] != 0xFF:
                    pos += 1
                    continue
                if pos + 1 >= len(data):
                    break
                nxt = data[pos + 1]
                if nxt == 0x00 or 0xD0 <= nxt <= 0xD7:
                    pos += 2
                    continue
                if nxt == 0xFF:
                    pos += 1
                    continue
                break
            out.extend(data[scan_start:pos])
    raise ValueError("MISSING_JPEG_EOI")


def sanitize_image_file(path: Path, mime: str) -> tuple[str, int, int, int]:
    """Strip ancillary metadata chunks in-place so the exported asset satisfies image-header.mjs."""
    raw = path.read_bytes()
    if mime == "image/png":
        cleaned = strip_png_ancillary_chunks(raw)
        if cleaned != raw:
            path.write_bytes(cleaned)
    elif mime == "image/jpeg":
        cleaned = strip_jpeg_metadata(raw)
        if cleaned != raw:
            path.write_bytes(cleaned)
    return read_image_dimensions(path)


def resize_image_with_dotnet(src: Path, dest_stem: Path) -> tuple[Path, str, int, int, int]:
    """Resize/recompress an oversized image to <= 4096px and <= 2 MiB using Windows System.Drawing."""
    ps_script = r"""
param([string]$Src, [string]$OutBase, [int]$MaxBytes, [int]$MaxDim)
Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile($Src)
try {
  $origW = $img.Width
  $origH = $img.Height
  $pngPath = "$OutBase.png"
  $jpgPath = "$OutBase.jpg"
  $targets = @(2400, 2000, 1600, 1280)
  foreach ($maxSide in $targets) {
    $scale = [Math]::Min(1.0, [Math]::Min($maxSide / [double]$origW, $maxSide / [double]$origH))
    $newW = [Math]::Max(1, [int][Math]::Round($origW * $scale))
    $newH = [Math]::Max(1, [int][Math]::Round($origH * $scale))
    if ($newW -gt $MaxDim -or $newH -gt $MaxDim) { continue }
    $bmp = New-Object System.Drawing.Bitmap($newW, $newH)
    try {
      $g = [System.Drawing.Graphics]::FromImage($bmp)
      try {
        $g.Clear([System.Drawing.Color]::White)
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $g.DrawImage($img, 0, 0, $newW, $newH)
      } finally { $g.Dispose() }
      $bmp.Save($pngPath, [System.Drawing.Imaging.ImageFormat]::Png)
    } finally { $bmp.Dispose() }
    if ((Get-Item $pngPath).Length -le $MaxBytes) {
      Write-Output "OK|png|$newW|$newH|$((Get-Item $pngPath).Length)"
      exit 0
    }
  }
  if (Test-Path $pngPath) { Remove-Item -Force $pngPath }
  # Fallback to high-quality JPEG on white background if PNG remains > 2 MiB
  $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' } | Select-Object -First 1
  $encParam = New-Object System.Drawing.Imaging.EncoderParameters(1)
  foreach ($maxSide in @(2400, 2000, 1600)) {
    $scale = [Math]::Min(1.0, [Math]::Min($maxSide / [double]$origW, $maxSide / [double]$origH))
    $newW = [Math]::Max(1, [int][Math]::Round($origW * $scale))
    $newH = [Math]::Max(1, [int][Math]::Round($origH * $scale))
    $bmp = New-Object System.Drawing.Bitmap($newW, $newH)
    try {
      $g = [System.Drawing.Graphics]::FromImage($bmp)
      try {
        $g.Clear([System.Drawing.Color]::White)
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.DrawImage($img, 0, 0, $newW, $newH)
      } finally { $g.Dispose() }
      foreach ($q in @(90, 82, 74)) {
        $encParam.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]$q)
        $bmp.Save($jpgPath, $jpegCodec, $encParam)
        if ((Get-Item $jpgPath).Length -le $MaxBytes) {
          Write-Output "OK|jpg|$newW|$newH|$((Get-Item $jpgPath).Length)"
          exit 0
        }
      }
    } finally { $bmp.Dispose() }
  }
  Write-Error "RESIZE_FAILED_UNDER_LIMIT"
  exit 2
} finally {
  $img.Dispose()
}
"""
    completed = subprocess.run(
        [
            "powershell",
            "-NoProfile",
            "-Command",
            f"& {{ {ps_script} }} -Src '{str(src.resolve())}' -OutBase '{str(dest_stem.resolve())}' -MaxBytes {MAX_IMAGE_BYTES} -MaxDim {MAX_IMAGE_DIM}",
        ],
        capture_output=True,
        text=True,
        check=False,
    )
    if completed.returncode != 0:
        raise RuntimeError(f"IMAGE_RESIZE_FAILED: exit={completed.returncode}")
    line = completed.stdout.strip().splitlines()[-1]
    parts = line.split("|")
    if len(parts) != 5 or parts[0] != "OK":
        raise RuntimeError("IMAGE_RESIZE_UNEXPECTED_OUTPUT")
    ext = parts[1]
    out_path = Path(f"{dest_stem}.{ext}")
    mime, size, w, h = read_image_dimensions(out_path)
    return (out_path, mime, size, w, h)


def _format_sub_sup(inner: str, kind: str, in_math: bool) -> str:
    clean = KNOWN_HTML_TAG_RE.sub("", inner)
    clean = html.unescape(clean).replace("\u00a0", " ").strip()
    if not clean:
        return ""
    if in_math:
        op = "_" if kind == "sub" else "^"
        return f"{op}{{{clean}}}"
    if all(ch in "0123456789+-=()" for ch in clean):
        return clean.translate(SUB_UNICODE if kind == "sub" else SUP_UNICODE)
    # Use KaTeX roman script for non-digit subscripts/superscripts (e.g. V_max)
    safe_tex = clean.replace("\\", "").replace("<", r"\lt ").replace(">", r"\gt ")
    op = "_" if kind == "sub" else "^"
    return f"${op}{{\\mathrm{{{safe_tex}}}}}$"


def _clean_segment(segment: str, *, in_math: bool) -> str:
    if in_math:
        out = BR_RE.sub(" ", segment)
        out = SUB_RE.sub(lambda m: _format_sub_sup(m.group(1), "sub", True), out)
        out = SUP_RE.sub(lambda m: _format_sub_sup(m.group(1), "sup", True), out)
        out = KNOWN_HTML_TAG_RE.sub("", out)
        out = html.unescape(out).replace("\u00a0", " ")
        # Replace raw < and > inside math delimiters with \lt / \gt for KaTeX safety
        if out.startswith("$$") and out.endswith("$$") and len(out) >= 4:
            delim_l, body, delim_r = "$$", out[2:-2], "$$"
        elif out.startswith(r"\[") and out.endswith(r"\]") and len(out) >= 4:
            delim_l, body, delim_r = r"\[", out[2:-2], r"\]"
        elif out.startswith(r"\(") and out.endswith(r"\)") and len(out) >= 4:
            delim_l, body, delim_r = r"\(", out[2:-2], r"\)"
        elif out.startswith("$") and out.endswith("$") and len(out) >= 2:
            delim_l, body, delim_r = "$", out[1:-1], "$"
        else:
            return out
        body = re.sub(r"<=\s*", r"\\le ", body)
        body = re.sub(r">=\s*", r"\\ge ", body)
        body = re.sub(r"<\s*", r"\\lt ", body)
        body = re.sub(r">\s*", r"\\gt ", body)
        return f"{delim_l}{body}{delim_r}"

    out = BR_RE.sub("\n", segment)
    out = SUB_RE.sub(lambda m: _format_sub_sup(m.group(1), "sub", False), out)
    out = SUP_RE.sub(lambda m: _format_sub_sup(m.group(1), "sup", False), out)
    out = KNOWN_HTML_TAG_RE.sub("", out)
    out = html.unescape(out).replace("\u00a0", " ")
    return out


def clean_legacy_text(raw: Any) -> str:
    """Convert legacy HTML-formatted text into clean V2 plain+KaTeX text without losing inequalities."""
    text = str(raw or "")
    if not text:
        return ""
    parts: list[str] = []
    pos = 0
    for match in MATH_SPAN_RE.finditer(text):
        if match.start() > pos:
            parts.append(_clean_segment(text[pos : match.start()], in_math=False))
        parts.append(_clean_segment(match.group(0), in_math=True))
        pos = match.end()
    if pos < len(text):
        parts.append(_clean_segment(text[pos:], in_math=False))
    joined = "".join(parts)
    # Normalize trailing spaces per line and excessive blank lines
    lines = [re.sub(r"[ \t]+$", "", line) for line in joined.splitlines()]
    normalized = "\n".join(lines)
    normalized = re.sub(r"\n{3,}", "\n\n", normalized).strip()
    return normalized


def text_to_blocks(cleaned: str) -> list[dict[str, Any]]:
    if not cleaned.strip():
        return []
    paragraphs = [p.strip() for p in re.split(r"\n\s*\n", cleaned) if p.strip()]
    return [{"type": "text", "value": p} for p in paragraphs]


class AssetManager:
    """Deduplicates, copies, and size-bounds figure images for a single V2 pack."""

    def __init__(self, repo_root: Path, pack_dir: Path, subject: str) -> None:
        self.repo_root = repo_root.resolve()
        self.images_dir = pack_dir / "images"
        self.subject = subject
        self.by_source_hash: dict[str, str] = {}
        self.registry: dict[str, dict[str, Any]] = {}
        self.resized_count = 0
        self.asset_index = 0

    def resolve_local(self, rel_path: str) -> Path | None:
        cleaned = str(rel_path or "").strip()
        if not cleaned or cleaned.lower() in ("none", "null"):
            return None
        if re.match(r"^(?:[a-z]+:|//)", cleaned, re.IGNORECASE):
            return None
        candidate = (self.repo_root / cleaned).resolve()
        if not candidate.is_relative_to(self.repo_root) or not candidate.is_file():
            return None
        return candidate

    def register(self, rel_path: str, alt: Any = "") -> str | None:
        src_path = self.resolve_local(rel_path)
        if src_path is None:
            return None
        raw_hash = hashlib.sha256(src_path.read_bytes()).hexdigest()
        if raw_hash in self.by_source_hash:
            asset_id = self.by_source_hash[raw_hash]
            # Upgrade generic alt if a later question has a richer alt
            if self.registry[asset_id]["alt"] == "Question figure" and str(alt or "").strip():
                self.registry[asset_id]["alt"] = sanitize_alt(alt)
            return asset_id

        self.asset_index += 1
        stem_slug = slugify(src_path.stem, max_len=36)
        asset_id = f"fig_{self.asset_index:02d}_{stem_slug}"
        while asset_id in self.registry:
            self.asset_index += 1
            asset_id = f"fig_{self.asset_index:02d}_{stem_slug}"

        self.images_dir.mkdir(parents=True, exist_ok=True)
        mime, size, w, h = read_image_dimensions(src_path)
        ext = {"image/png": "png", "image/jpeg": "jpg", "image/webp": "webp"}[mime]

        if (
            size <= MAX_IMAGE_BYTES
            and 0 < w <= MAX_IMAGE_DIM
            and 0 < h <= MAX_IMAGE_DIM
            and w * h <= MAX_IMAGE_PIXELS
        ):
            dest_path = self.images_dir / f"{asset_id}.{ext}"
            shutil.copy2(src_path, dest_path)
            mime, size, w, h = sanitize_image_file(dest_path, mime)
        else:
            dest_stem = self.images_dir / asset_id
            dest_path, mime, size, w, h = resize_image_with_dotnet(src_path, dest_stem)
            mime, size, w, h = sanitize_image_file(dest_path, mime)
            self.resized_count += 1

        self.by_source_hash[raw_hash] = asset_id
        self.registry[asset_id] = {
            "src": f"images/{dest_path.name}",
            "alt": sanitize_alt(alt),
        }
        return asset_id


def parse_rich_field_to_blocks(
    raw: Any,
    assets: AssetManager,
    review_flags: list[dict[str, Any]],
    *,
    v2_id: str,
    legacy_id: str,
    order: int,
    fallback_alt: Any = "",
) -> list[dict[str, Any]]:
    """Parse a legacy HTML field into V2 text + image blocks, flagging unresolved inline images."""
    text = str(raw or "")
    if not text.strip():
        return []
    blocks: list[dict[str, Any]] = []
    pos = 0
    for match in INLINE_IMG_RE.finditer(text):
        before = clean_legacy_text(text[pos : match.start()])
        blocks.extend(text_to_blocks(before))
        attrs = match.group(1)
        src_m = ATTR_SRC_RE.search(attrs)
        alt_m = ATTR_ALT_RE.search(attrs)
        src = (src_m.group(1) or src_m.group(2) or "").strip() if src_m else ""
        alt = (alt_m.group(1) or alt_m.group(2) or "").strip() if alt_m else str(fallback_alt or "")
        asset_id = assets.register(src, alt) if src else None
        if asset_id:
            blocks.append({"type": "image", "assetId": asset_id})
        else:
            review_flags.append(
                {
                    "questionId": v2_id,
                    "legacyId": legacy_id,
                    "order": order,
                    "code": "UNRESOLVED_INLINE_IMAGE",
                    "token": re.sub(r"[^A-Za-z0-9_./-]", "_", src)[:80] or "empty",
                }
            )
        pos = match.end()
    after = clean_legacy_text(text[pos:])
    blocks.extend(text_to_blocks(after))
    return blocks


def allocate_v2_id(legacy_id: str, subject: str, order: int, forbidden: set[str], used: set[str]) -> str:
    base = re.sub(r"[^A-Za-z0-9_-]", "_", str(legacy_id or "").strip())
    if not base:
        base = f"{subject}_q{order:03d}"
    candidate = f"v2_{base}"[:110]
    if candidate not in forbidden and candidate not in used:
        used.add(candidate)
        return candidate
    suffix = 2
    while True:
        alt = f"{candidate[:100]}_{suffix}"
        if alt not in forbidden and alt not in used:
            used.add(alt)
            return alt
        suffix += 1


def build_v2_pack(
    *,
    subject: str,
    bucket: str,
    legacy_questions: list[dict[str, Any]],
    pack_dir: Path,
    repo_root: Path,
    forbidden_ids: set[str],
    paper_year: str | None = None,
    unit_key: int | None = None,
) -> tuple[dict[str, Any], dict[str, Any]]:
    """Build one Studio-ready V2 pack + content-safe metadata summary."""
    pack_dir.mkdir(parents=True, exist_ok=True)
    assets = AssetManager(repo_root, pack_dir, subject)
    review_flags: list[dict[str, Any]] = []
    used_ids: set[str] = set()

    # Pre-scan shared contexts so repeated contexts become reusable V2 stimuli.
    cleaned_contexts = [clean_legacy_text(q.get("context", "")) for q in legacy_questions]
    context_counts = Counter(c for c in cleaned_contexts if c)
    stimuli: dict[str, dict[str, Any]] = {}
    context_to_stim_id: dict[str, str] = {}
    stim_counter = 0
    for ctx, count in context_counts.items():
        if count >= 2:
            stim_counter += 1
            stim_id = f"stim_{stim_counter:02d}"
            stimuli[stim_id] = {"body": text_to_blocks(ctx)}
            context_to_stim_id[ctx] = stim_id

    v2_questions: list[dict[str, Any]] = []
    missing_unit_count = 0

    for idx, q in enumerate(legacy_questions, 1):
        legacy_id = str(q.get("id") or f"{subject}_{bucket}_{idx:03d}")
        v2_id = allocate_v2_id(legacy_id, subject, idx, forbidden_ids, used_ids)

        raw_unit = q.get("unit")
        if unit_key is not None:
            resolved_unit = int(unit_key)
        elif isinstance(raw_unit, int) and not isinstance(raw_unit, bool) and raw_unit > 0:
            resolved_unit = raw_unit
        else:
            resolved_unit = 1
            missing_unit_count += 1

        ctx_clean = cleaned_contexts[idx - 1]
        stimulus_id = context_to_stim_id.get(ctx_clean) if ctx_clean else None

        body_blocks: list[dict[str, Any]] = []
        if ctx_clean and not stimulus_id:
            body_blocks.extend(text_to_blocks(ctx_clean))

        text_blocks = parse_rich_field_to_blocks(
            q.get("text", ""),
            assets,
            review_flags,
            v2_id=v2_id,
            legacy_id=legacy_id,
            order=idx,
            fallback_alt=q.get("imgAlt", ""),
        )
        body_blocks.extend(text_blocks)

        has_image = any(b.get("type") == "image" for b in body_blocks)
        raw_img = str(q.get("img") or "").strip()
        if raw_img and raw_img.lower() not in ("none", "null"):
            asset_id = assets.register(raw_img, q.get("imgAlt", ""))
            if asset_id:
                if not any(b.get("type") == "image" and b.get("assetId") == asset_id for b in body_blocks):
                    body_blocks.append({"type": "image", "assetId": asset_id})
                has_image = True
            else:
                review_flags.append(
                    {
                        "questionId": v2_id,
                        "legacyId": legacy_id,
                        "order": idx,
                        "code": "MISSING_SOURCE_IMAGE",
                        "token": Path(raw_img).name[:80],
                    }
                )

        if not body_blocks and not stimulus_id:
            raise ValueError(f"EMPTY_BODY:{legacy_id}")

        raw_opts = q.get("opts")
        if not isinstance(raw_opts, list) or len(raw_opts) < 2 or len(raw_opts) > len(LETTERS):
            raise ValueError(f"INVALID_OPTIONS:{legacy_id}")

        options: list[dict[str, Any]] = []
        for oi, raw_opt in enumerate(raw_opts):
            opt_blocks = parse_rich_field_to_blocks(
                raw_opt,
                assets,
                review_flags,
                v2_id=v2_id,
                legacy_id=legacy_id,
                order=idx,
            )
            if not opt_blocks:
                raise ValueError(f"EMPTY_OPTION:{legacy_id}:{oi}")
            if any(b.get("type") == "image" for b in opt_blocks):
                has_image = True
            options.append({"label": LETTERS[oi], "body": opt_blocks})

        ans_idx = q.get("ans")
        if not isinstance(ans_idx, int) or isinstance(ans_idx, bool) or not (0 <= ans_idx < len(options)):
            raise ValueError(f"INVALID_ANSWER_INDEX:{legacy_id}")

        exp_blocks = parse_rich_field_to_blocks(
            q.get("exp", ""),
            assets,
            review_flags,
            v2_id=v2_id,
            legacy_id=legacy_id,
            order=idx,
        )

        tutor_category = (
            "diagram"
            if has_image
            else ("reasoning" if bucket == "targetHard" else "standard")
        )

        v2_q: dict[str, Any] = {
            "id": v2_id,
            "type": "mcq",
            "subject": subject,
            "unit": resolved_unit,
            "body": body_blocks,
            "options": options,
            "answer": {"mode": "single", "value": LETTERS[ans_idx]},
            "source": {"order": idx, "qno": str(idx)},
            "tutorCategory": tutor_category,
        }
        if bucket == "pastPaper":
            v2_q["year"] = normalize_year_label(paper_year or q.get("year") or "Legacy Paper")
        if bucket == "targetHard":
            v2_q["hard"] = True
        elif bucket == "targetNormal":
            v2_q["hard"] = False
        if stimulus_id:
            v2_q["stimulusId"] = stimulus_id
        if exp_blocks:
            v2_q["explanation"] = exp_blocks

        v2_questions.append(v2_q)

    pack = {
        "schemaVersion": 2,
        "subject": subject,
        "bucket": bucket,
        "stimuli": stimuli,
        "images": assets.registry,
        "questions": v2_questions,
    }
    pack_path = pack_dir / "pack.json"
    pack_path.write_text(json.dumps(pack, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # Determine Studio publication readiness from current validation.mjs rules
    studio_publishable_bucket = bucket in ("pastPaper", "pastUnit")
    meta = {
        "subject": subject,
        "bucket": bucket,
        "folder": pack_dir.name,
        "paperYear": normalize_year_label(paper_year) if bucket == "pastPaper" else None,
        "unitKey": unit_key if bucket != "pastPaper" else None,
        "questionCount": len(v2_questions),
        "stimulusCount": len(stimuli),
        "assetCount": len(assets.registry),
        "resizedAssets": assets.resized_count,
        "unitNeedsTagging": missing_unit_count > 0,
        "missingUnitCount": missing_unit_count,
        "studioPublishableBucket": studio_publishable_bucket,
        "reviewFlags": review_flags,
    }
    return pack, meta


def load_bundled_ids(path: Path) -> set[str]:
    if not path.is_file():
        return set()
    data = json.loads(path.read_text(encoding="utf-8"))
    ids = data.get("ids") if isinstance(data, dict) else None
    return set(ids.keys()) if isinstance(ids, dict) else set()


def export_legacy_subject(
    subject: str,
    *,
    source_dir: Path,
    out_dir: Path,
    repo_root: Path,
    forbidden_ids: set[str],
    include_replaced: bool = False,
) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    """Export all non-empty buckets for a legacy subject into Studio-ready folders."""
    exported: list[dict[str, Any]] = []
    skipped: list[dict[str, Any]] = []
    subj_dir = source_dir / subject
    if not subj_dir.is_dir():
        return exported, skipped

    for bucket in BUCKETS:
        pack_file = subj_dir / f"{bucket}.json"
        if not pack_file.is_file():
            continue
        raw = json.loads(pack_file.read_text(encoding="utf-8-sig"))
        questions = raw.get("questions", []) if isinstance(raw, dict) else []
        if not questions:
            continue

        if bucket == "pastPaper":
            by_year: dict[str, list[dict[str, Any]]] = {}
            for q in questions:
                yr = normalize_year_label(q.get("year") or "Unknown")
                by_year.setdefault(yr, []).append(q)
            for yr in sorted(by_year.keys()):
                replaced_by = REPLACED_PAPERS.get((subject, yr))
                if replaced_by and not include_replaced:
                    skipped.append(
                        {
                            "subject": subject,
                            "bucket": bucket,
                            "paperYear": yr,
                            "questionCount": len(by_year[yr]),
                            "replacedBy": replaced_by,
                        }
                    )
                    continue
                folder_name = f"{subject}_pastPaper_{slugify(yr)}"
                _, meta = build_v2_pack(
                    subject=subject,
                    bucket=bucket,
                    legacy_questions=by_year[yr],
                    pack_dir=out_dir / folder_name,
                    repo_root=repo_root,
                    forbidden_ids=forbidden_ids,
                    paper_year=yr,
                )
                if replaced_by:
                    meta["replacedBy"] = replaced_by
                exported.append(meta)
        else:
            by_unit: dict[int, list[dict[str, Any]]] = {}
            for q in questions:
                u = q.get("unit")
                unit_num = u if isinstance(u, int) and not isinstance(u, bool) and u > 0 else 1
                by_unit.setdefault(unit_num, []).append(q)
            for unit_num in sorted(by_unit.keys()):
                folder_name = f"{subject}_{bucket}_unit{unit_num}"
                _, meta = build_v2_pack(
                    subject=subject,
                    bucket=bucket,
                    legacy_questions=by_unit[unit_num],
                    pack_dir=out_dir / folder_name,
                    repo_root=repo_root,
                    forbidden_ids=forbidden_ids,
                    unit_key=unit_num,
                )
                exported.append(meta)

    return exported, skipped


def write_summary_readme(out_dir: Path, exported: list[dict[str, Any]], skipped: list[dict[str, Any]]) -> None:
    lines = [
        "# Legacy-to-V2 Content Studio Packages",
        "",
        "Generated automatically by `tools/export_legacy_to_v2.py` for phased Option 1 cutover.",
        "Every question ID uses a collision-free `v2_` prefix verified against `bundled-ids.json`,",
        "and all figures are deduplicated and sized within `<= 4096px` and `<= 2 MiB`.",
        "",
        "## How to import into Content Studio",
        "1. Open **Content Studio → 1. Setup**.",
        "2. Choose the matching **Semester / Module / Content type (`Past paper` or `Unit questions`) / Entry**.",
        "   - For `pastPaper` packs, make sure the Paper key matches the `Paper / Unit` column below.",
        "   - For `pastUnit` packs, choose the exact numeric Unit listed below.",
        "3. Click **Import Complete V2 JSON** and select `pack.json` from the pack folder.",
        "4. If the pack has assets (`Assets > 0`), in **4. Guided Cropping** click **Import image files (.png, .svg)** and select every file inside that folder's `images/` directory.",
        "5. Review in **5. Preview & Publish** before publishing.",
        "",
        "## Exported Packages",
        "",
        "| Folder | Subject | Bucket | Paper / Unit | Questions | Assets | Resized | Studio Publishable | Notes |",
        "|---|---|---|---|---:|---:|---:|---|---|",
    ]
    for m in exported:
        scope = m["paperYear"] if m["bucket"] == "pastPaper" else f"Unit {m['unitKey']}"
        notes: list[str] = []
        if m["unitNeedsTagging"]:
            notes.append(f"default unit=1 on {m['missingUnitCount']} Qs (re-tag units if desired)")
        if m["reviewFlags"]:
            notes.append(f"NEEDS FIGURE REVIEW ({len(m['reviewFlags'])} flags)")
        if not m["studioPublishableBucket"]:
            notes.append("Target bucket (schema-valid V2; pending Target upload UI/rule)")
        if m.get("replacedBy"):
            notes.append(f"superseded by fresh PDF pack `{m['replacedBy']}`")
        lines.append(
            f"| `{m['folder']}` | `{m['subject']}` | `{m['bucket']}` | {scope} | {m['questionCount']} | "
            f"{m['assetCount']} | {m['resizedAssets']} | {'Yes' if m['studioPublishableBucket'] else 'Pending Target bucket'} | "
            f"{'; '.join(notes) or 'Ready'} |"
        )

    flagged = [m for m in exported if m["reviewFlags"]]
    if flagged:
        lines.extend(["", "## Packs Needing Figure Review Before Publishing", ""])
        for m in flagged:
            lines.append(f"### `{m['folder']}`")
            for f in m["reviewFlags"]:
                lines.append(
                    f"- Q{f['order']} (`{f['questionId']}`, legacy `{f['legacyId']}`): `{f['code']}` (`{f['token']}`)"
                )

    if skipped:
        lines.extend(
            [
                "",
                "## Skipped Legacy Papers (Already Replaced by Fresh PDF Packs)",
                "",
                "| Subject | Legacy Paper | Legacy Qs | Use Fresh High-Craft Pack Instead |",
                "|---|---|---:|---|",
            ]
        )
        for s in skipped:
            lines.append(
                f"| `{s['subject']}` | {s['paperYear']} | {s['questionCount']} | `../{s['replacedBy']}/` |"
            )

    (out_dir / "README.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    (out_dir / "export-summary.json").write_text(
        json.dumps({"exported": exported, "skipped": skipped}, indent=2) + "\n",
        encoding="utf-8",
    )


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--subjects",
        default=",".join(DEFAULT_SUBJECTS),
        help="Comma-separated legacy subject keys to export (default: math,materials,fluid,mechanics)",
    )
    parser.add_argument("--source-dir", type=Path, default=ROOT / "content/question-packs")
    parser.add_argument("--out-dir", type=Path, default=ROOT / "AI exports/v2-studio-packages/legacy-migration")
    parser.add_argument("--repo-root", type=Path, default=ROOT)
    parser.add_argument(
        "--bundled-ids",
        type=Path,
        default=ROOT / "supabase/functions/content-upload/bundled-ids.json",
    )
    parser.add_argument("--include-replaced", action="store_true", help="Also export legacy papers replaced by fresh PDF packs")
    args = parser.parse_args(argv)

    subjects = [s.strip() for s in args.subjects.split(",") if s.strip()]
    forbidden_ids = load_bundled_ids(args.bundled_ids)
    args.out_dir.mkdir(parents=True, exist_ok=True)

    all_exported: list[dict[str, Any]] = []
    all_skipped: list[dict[str, Any]] = []
    for subj in subjects:
        exp, skp = export_legacy_subject(
            subj,
            source_dir=args.source_dir,
            out_dir=args.out_dir,
            repo_root=args.repo_root,
            forbidden_ids=forbidden_ids,
            include_replaced=args.include_replaced,
        )
        all_exported.extend(exp)
        all_skipped.extend(skp)

    write_summary_readme(args.out_dir, all_exported, all_skipped)

    summary = {
        "packsExported": len(all_exported),
        "packsSkippedReplaced": len(all_skipped),
        "totalQuestions": sum(m["questionCount"] for m in all_exported),
        "totalAssets": sum(m["assetCount"] for m in all_exported),
        "resizedAssets": sum(m["resizedAssets"] for m in all_exported),
        "reviewFlagCount": sum(len(m["reviewFlags"]) for m in all_exported),
        "packs": [
            {
                "folder": m["folder"],
                "subject": m["subject"],
                "bucket": m["bucket"],
                "questions": m["questionCount"],
                "assets": m["assetCount"],
                "resized": m["resizedAssets"],
                "publishableBucket": m["studioPublishableBucket"],
                "reviewFlags": len(m["reviewFlags"]),
            }
            for m in all_exported
        ],
    }
    print(json.dumps(summary, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
