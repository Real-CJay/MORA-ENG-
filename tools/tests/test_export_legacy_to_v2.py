"""Synthetic unit tests for tools/export_legacy_to_v2.py."""

from __future__ import annotations

import json
import struct
import sys
import tempfile
import unittest
import zlib
from pathlib import Path


TOOLS_DIR = Path(__file__).resolve().parents[1]
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))

import export_legacy_to_v2 as exp  # noqa: E402
import validate_content_safe as safe_val  # noqa: E402


def make_png_bytes(width: int = 16, height: int = 12, *, with_ancillary: bool = False) -> bytes:
    """Create a minimal valid RGBA PNG byte stream using only Python stdlib."""
    raw = b"".join(b"\x00" + (b"\xff\xff\xff\xff" * width) for _ in range(height))

    def chunk(tag: bytes, payload: bytes) -> bytes:
        crc = zlib.crc32(tag + payload) & 0xFFFFFFFF
        return struct.pack(">I", len(payload)) + tag + payload + struct.pack(">I", crc)

    ihdr = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    extra = chunk(b"pHYs", struct.pack(">IIB", 2835, 2835, 1)) + chunk(b"tEXt", b"Software\x00Test") if with_ancillary else b""
    return (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", ihdr)
        + extra
        + chunk(b"IDAT", zlib.compress(raw))
        + chunk(b"IEND", b"")
    )


class ExportLegacyToV2Tests(unittest.TestCase):
    def test_clean_legacy_text_unwraps_html_and_preserves_math_and_inequalities(self) -> None:
        raw = (
            "Check <strong>H<sub>2</sub>O</strong> &amp; V<sub>max</sub> for x < 5 and y > 2.<br><br>"
            "Given $a < b$ and $x_{1} <= 10$, <em>solve</em> for 10<sup>-3</sup>."
        )
        cleaned = exp.clean_legacy_text(raw)
        self.assertNotIn("<strong>", cleaned)
        self.assertNotIn("<em>", cleaned)
        self.assertNotIn("<sub>", cleaned)
        self.assertNotIn("<sup>", cleaned)
        self.assertNotIn("<br>", cleaned)
        self.assertIn("H₂O & V$_{\\mathrm{max}}$", cleaned)
        self.assertIn("x < 5 and y > 2", cleaned)
        self.assertIn("10⁻³", cleaned)
        self.assertIn(r"$a \lt b$", cleaned)
        self.assertIn(r"$x_{1} \le 10$", cleaned)
        self.assertEqual(len(exp.text_to_blocks(cleaned)), 2)

    def test_export_synthetic_past_paper_and_past_unit_pass_safe_validator(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            img_dir = root / "IMAGES" / "Synthetic"
            img_dir.mkdir(parents=True, exist_ok=True)
            fig_a = img_dir / "fig_shared.png"
            fig_a.write_bytes(make_png_bytes(64, 48, with_ancillary=True))

            src_dir = root / "content" / "question-packs"
            (src_dir / "synth_mod").mkdir(parents=True, exist_ok=True)

            # Synthetic pastPaper with shared image, "None" image placeholder, and inconsistent batch casing
            past_paper = {
                "schemaVersion": 2,
                "subject": "synth_mod",
                "bucket": "pastPaper",
                "stimuli": {},
                "images": {},
                "questions": [
                    {
                        "id": "synth_pp_001",
                        "type": "mcq",
                        "year": "2022 batch 21",
                        "unit": 2,
                        "text": "Synthetic prompt with <strong>bold</strong><br>line two.",
                        "opts": ["A<sub>1</sub>", "B<sub>2</sub>", "C", "D"],
                        "ans": 1,
                        "exp": "Explanation with $x < 3$.",
                        "img": "IMAGES/Synthetic/fig_shared.png",
                        "imgAlt": "Synthetic diagram <tag>",
                    },
                    {
                        "id": "synth_pp_002",
                        "type": "mcq",
                        "year": "2022 Batch 21",
                        "unit": 2,
                        "text": "Second question sharing the same image.",
                        "opts": ["Option 1", "Option 2", "Option 3", "Option 4"],
                        "ans": 0,
                        "exp": "Uses the shared diagram.",
                        "img": "IMAGES/Synthetic/fig_shared.png",
                        "imgAlt": "",
                    },
                    {
                        "id": "synth_pp_003",
                        "type": "mcq",
                        "year": "2022 Batch 21",
                        "text": "Question with literal None image and missing unit.",
                        "opts": ["True", "False"],
                        "ans": 0,
                        "exp": "Cleanly omits None placeholder.",
                        "img": "None",
                    },
                ],
            }
            (src_dir / "synth_mod" / "pastPaper.json").write_text(json.dumps(past_paper), encoding="utf-8")

            # Synthetic pastUnit with shared context (becomes stimulus), inline resolved + unresolved images
            past_unit = {
                "schemaVersion": 2,
                "subject": "synth_mod",
                "bucket": "pastUnit",
                "stimuli": {},
                "images": {},
                "questions": [
                    {
                        "id": "synth_pu_001",
                        "type": "mcq",
                        "unit": 3,
                        "year": 2017,
                        "context": "Shared synthetic scenario text for two questions.",
                        "text": 'Prompt with resolved inline <img src="IMAGES/Synthetic/fig_shared.png" alt="Inline fig">.',
                        "opts": ["Alpha", "Beta", "Gamma", "Delta"],
                        "ans": 2,
                        "exp": "Gamma is correct.",
                    },
                    {
                        "id": "synth_pu_002",
                        "type": "mcq",
                        "unit": 3,
                        "year": 2017,
                        "context": "Shared synthetic scenario text for two questions.",
                        "text": 'Prompt with broken inline <img src="__IMG_9__"> token.',
                        "opts": ["One", "Two"],
                        "ans": 1,
                        "exp": "Two is correct.",
                    },
                ],
            }
            (src_dir / "synth_mod" / "pastUnit.json").write_text(json.dumps(past_unit), encoding="utf-8")

            # Synthetic targetHard verifying hard=True and omitted year
            target_hard = {
                "schemaVersion": 2,
                "subject": "synth_mod",
                "bucket": "targetHard",
                "stimuli": {},
                "images": {},
                "questions": [
                    {
                        "id": "synth_th_001",
                        "type": "mcq",
                        "unit": 4,
                        "year": 2024,
                        "hard": True,
                        "text": "Synthetic hard question.",
                        "opts": ["P", "Q", "R", "S"],
                        "ans": 3,
                        "exp": "S is correct.",
                    }
                ],
            }
            (src_dir / "synth_mod" / "targetHard.json").write_text(json.dumps(target_hard), encoding="utf-8")

            out_dir = root / "out"
            forbidden = {"synth_pp_001", "v2_synth_pp_001"}  # Force collision avoidance check

            exported, skipped = exp.export_legacy_subject(
                "synth_mod",
                source_dir=src_dir,
                out_dir=out_dir,
                repo_root=root,
                forbidden_ids=forbidden,
            )
            self.assertEqual(len(skipped), 0)
            self.assertEqual(len(exported), 3)

            by_bucket = {m["bucket"]: m for m in exported}

            # 1. pastPaper checks
            pp_meta = by_bucket["pastPaper"]
            self.assertEqual(pp_meta["paperYear"], "2022 Batch 21")
            self.assertEqual(pp_meta["questionCount"], 3)
            self.assertEqual(pp_meta["assetCount"], 1)  # Deduplicated shared PNG!
            self.assertTrue(pp_meta["unitNeedsTagging"])
            self.assertEqual(pp_meta["missingUnitCount"], 1)
            pp_dir = out_dir / pp_meta["folder"]
            pp_pack = json.loads((pp_dir / "pack.json").read_text(encoding="utf-8"))
            self.assertEqual(pp_pack["questions"][0]["id"], "v2_synth_pp_001_2")
            self.assertNotIn(pp_pack["questions"][0]["id"], forbidden)
            self.assertEqual(pp_pack["questions"][0]["year"], "2022 Batch 21")
            self.assertEqual(pp_pack["questions"][2]["unit"], 1)
            self.assertEqual(pp_pack["questions"][2]["tutorCategory"], "standard")
            self.assertEqual(pp_pack["questions"][0]["tutorCategory"], "diagram")
            self.assertNotIn("<", next(iter(pp_pack["images"].values()))["alt"])
            exported_png = (pp_dir / next(iter(pp_pack["images"].values()))["src"]).read_bytes()
            self.assertNotIn(b"pHYs", exported_png)
            self.assertNotIn(b"tEXt", exported_png)
            report_pp = safe_val.validate_file(pp_dir / "pack.json", root=pp_dir)
            self.assertEqual(report_pp["errors"], 0, report_pp)
            self.assertEqual(report_pp["warnings"], 0, report_pp)

            # 2. pastUnit checks (year omitted, shared stimulus created, unresolved inline image flagged)
            pu_meta = by_bucket["pastUnit"]
            self.assertEqual(pu_meta["stimulusCount"], 1)
            self.assertEqual(pu_meta["assetCount"], 1)
            self.assertEqual(len(pu_meta["reviewFlags"]), 1)
            self.assertEqual(pu_meta["reviewFlags"][0]["code"], "UNRESOLVED_INLINE_IMAGE")
            pu_dir = out_dir / pu_meta["folder"]
            pu_pack = json.loads((pu_dir / "pack.json").read_text(encoding="utf-8"))
            for q in pu_pack["questions"]:
                self.assertNotIn("year", q)
                self.assertEqual(q["unit"], 3)
                self.assertEqual(q["stimulusId"], "stim_01")
            report_pu = safe_val.validate_file(pu_dir / "pack.json", root=pu_dir)
            self.assertEqual(report_pu["errors"], 0, report_pu)

            # 3. targetHard checks
            th_meta = by_bucket["targetHard"]
            self.assertFalse(th_meta["studioPublishableBucket"])
            th_dir = out_dir / th_meta["folder"]
            th_pack = json.loads((th_dir / "pack.json").read_text(encoding="utf-8"))
            self.assertTrue(th_pack["questions"][0]["hard"])
            self.assertEqual(th_pack["questions"][0]["tutorCategory"], "reasoning")
            self.assertNotIn("year", th_pack["questions"][0])
            report_th = safe_val.validate_file(th_dir / "pack.json", root=th_dir)
            self.assertEqual(report_th["errors"], 0, report_th)


if __name__ == "__main__":
    unittest.main()
