#!/usr/bin/env python3
"""Read-only design/reference and evidence checks; never a visual-approval oracle."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import re
import struct
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
HEX = re.compile(r'#[0-9A-Fa-f]{6}\Z')
SHA = re.compile(r'[0-9a-f]{64}\Z')


def digest(data):
    return hashlib.sha256(data).hexdigest()


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def inside(root, value):
    if not isinstance(value, str) or not value or '\\' in value:
        raise ValueError('INVALID_RELATIVE_PATH')
    path = (root / value).resolve()
    if Path(value).is_absolute() or not path.is_relative_to(root.resolve()):
        raise ValueError('PATH_OUTSIDE_WORKSPACE')
    return path


def in_directory(root, value, directory):
    path = inside(root, value)
    if not path.is_relative_to(root.resolve() / directory):
        raise ValueError('PATH_OUTSIDE_EVIDENCE_DIRECTORY')
    return path


def git(root, *args):
    result = subprocess.run(['git', *args], cwd=root, capture_output=True, timeout=30)
    if result.returncode:
        raise ValueError('GIT_READ_FAILED')
    return result.stdout


def runtime_fingerprint(root):
    # Deliberately never read banks, academic figures, notes, env or browser storage.
    paths = git(root, 'ls-files', '-z').decode('utf-8').split('\0')
    paths = sorted(p for p in paths if p and (
        (p.startswith(('js/', 'api/')) and p.endswith('.js')) or
        (p.startswith('vendor/') and not p.endswith(('.md', '.txt'))) or
        (p.startswith('assets/mora-design/') and p.endswith('.webp')) or
        ('/' not in p and p.endswith(('.html', '.css', '.js')))))
    entries = []
    for name in paths:
        path = inside(root, name)
        if not path.is_file():
            raise ValueError('TRACKED_RUNTIME_ASSET_MISSING')
        entries.append([name, digest(path.read_bytes())])
    return digest(json.dumps(entries, separators=(',', ':')).encode())


def design_fingerprint(root):
    sources = [read_json(root / 'docs/design/contract.json'),
               read_json(root / 'docs/design/references.json'),
               (root / 'DESIGN.md').read_text(encoding='utf-8')]
    return digest(json.dumps(sources, sort_keys=True, separators=(',', ':')).encode())


def contrast(a, b):
    def luminance(color):
        values = [int(color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
        values = [v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in values]
        return sum(v * w for v, w in zip(values, (.2126, .7152, .0722)))
    low, high = sorted((luminance(a), luminance(b)))
    return (high + .05) / (low + .05)


def png_size(data):
    if len(data) < 24 or data[:8] != b'\x89PNG\r\n\x1a\n' or data[12:16] != b'IHDR':
        raise ValueError('PNG_REQUIRED')
    return list(struct.unpack('>II', data[16:24]))


def validate_contract(root):
    contract = read_json(root / 'docs/design/contract.json')
    register = read_json(root / 'docs/design/references.json')
    errors = []
    def require(condition, code):
        if not condition:
            errors.append(code)
    require(contract.get('revision') == register.get('revision'), 'REFERENCE_REVISION_MISMATCH')
    document = (root / 'DESIGN.md').read_text(encoding='utf-8')
    tokens = contract['tokens']
    for name, value in tokens.items():
        require(isinstance(value, str) and HEX.fullmatch(value), 'INVALID_TOKEN:' + name)
        require(f'`{name}` | `{value}`' in document, 'DOCUMENT_TOKEN_DRIFT:' + name)
    for a, b, minimum in contract['contrastPairs']:
        require(contrast(tokens[a], tokens[b]) >= minimum, 'LOW_CONTRAST:' + a + '/' + b)
    require(tokens['canvas'] == '#FFFFFF', 'CANVAS_MUST_BE_WHITE')
    require(contract['font']['family'] in document, 'FONT_DOCUMENT_DRIFT')
    require(inside(root, contract['font']['asset']).is_file(), 'BUNDLED_FONT_MISSING')
    require(len(contract['viewports']) >= 2 and all(
        len(v) == 2 and all(type(n) is int and n > 0 for n in v) for v in contract['viewports']),
        'INVALID_VIEWPORTS')
    refs = {}
    statuses = {'owner-selected-design-input', 'composition-reference', 'behavior-reference',
                'owner-preference', 'owner-approved-frame'}
    for ref in register['references']:
        ident = ref['id']
        require(ident not in refs, 'DUPLICATE_REFERENCE:' + ident)
        refs[ident] = ref
        require(ref.get('status') in statuses, 'INVALID_REFERENCE_STATUS:' + ident)
        if ref.get('status') == 'owner-approved-frame':
            require(bool(ref.get('approvalDate')) and bool(ref.get('approvalSource')),
                    'MISSING_OWNER_APPROVAL_RECORD:' + ident)
            require(Path(ref['path']).suffix.lower() in ['.png', '.jpg', '.jpeg', '.webp'],
                    'APPROVED_FRAME_MUST_BE_IMAGE:' + ident)
        path = in_directory(root, ref['path'], 'docs/design/references')
        require(path.is_file(), 'REFERENCE_MISSING:' + ident)
        if path.is_file():
            data = path.read_bytes()
            require(digest(data) == ref.get('sha256'), 'REFERENCE_HASH_CHANGED:' + ident)
            if 'pixels' in ref:
                try:
                    require(png_size(data) == ref['pixels'], 'REFERENCE_SIZE_CHANGED:' + ident)
                except ValueError:
                    errors.append('REFERENCE_PNG_INVALID:' + ident)
    require(set(register.get('approvedFrames', [])) ==
            {r['id'] for r in refs.values() if r.get('status') == 'owner-approved-frame'},
            'APPROVAL_REGISTER_MISMATCH')
    for name, surface in contract['surfaces'].items():
        require('ready' in surface['cases'] and len(set(surface['cases'])) == len(surface['cases']),
                'INVALID_CASES:' + name)
        require(bool(surface['references']) and all(r in refs for r in surface['references']),
                'UNKNOWN_SURFACE_REFERENCE:' + name)
    return contract, refs, errors


def tools_only(root, contract, base):
    # Both staged and unstaged tracked changes are included; no mutation occurs.
    revision = git(root, 'rev-parse', '--verify', '--end-of-options', base + '^{commit}').decode().strip()
    paths = git(root, 'diff', '--name-only', '--no-renames', '-z', revision, '--').decode('utf-8').split('\0')
    allowed = set(contract['toolsOnlyPaths'])
    prefixes = tuple(contract['toolsOnlyPrefixes'])
    return ['OUT_OF_SCOPE:' + p for p in paths if p and p not in allowed and not p.startswith(prefixes)]


def validate_evidence(root, contract, refs, report, fingerprint):
    errors, seen = [], set()
    def require(condition, code):
        if not condition:
            errors.append(code)
    require(report.get('contractRevision') == contract['revision'], 'STALE_CONTRACT')
    require(report.get('designFingerprint') == design_fingerprint(root), 'STALE_DESIGN')
    require(report.get('sourceFingerprint') == fingerprint, 'STALE_SOURCE')
    require(report.get('targetStatus') in ['candidate', 'owner-approved-frame'], 'TARGET_STATUS_REQUIRED')
    surfaces = report.get('surfaces', [])
    require(bool(surfaces) and len(set(surfaces)) == len(surfaces), 'INVALID_SURFACE_SELECTION')
    require(all(s in contract['surfaces'] for s in surfaces), 'UNKNOWN_SURFACE')
    for case in report.get('cases', []):
        surface, state, viewport = case.get('surface'), case.get('case'), case.get('viewport')
        key = (surface, state, tuple(viewport) if isinstance(viewport, list) else ())
        require(key not in seen, 'DUPLICATE_CASE')
        seen.add(key)
        require(surface in surfaces and surface in contract['surfaces'], 'UNASSIGNED_SURFACE')
        if surface not in contract['surfaces']:
            continue
        require(state in contract['surfaces'][surface]['cases'], 'UNKNOWN_CASE:' + str(state))
        require(viewport in contract['viewports'], 'UNSUPPORTED_VIEWPORT')
        require(case.get('zoom') == 1, 'ZOOM_MISMATCH')
        scale = case.get('deviceScaleFactor')
        require(type(scale) in (int, float) and 0 < scale <= 4, 'INVALID_DEVICE_SCALE')
        require(case.get('role') in contract['roles'], 'ROLE_REQUIRED')
        if state == 'guest':
            require(case.get('role') == 'guest', 'GUEST_CASE_ROLE_MISMATCH')
        if surface == 'admin' and state != 'role-loss':
            require(case.get('role') == 'admin', 'ADMIN_CASE_ROLE_MISMATCH')
        used = case.get('references', [])
        require(bool(used) and all(r in refs for r in used), 'UNKNOWN_CASE_REFERENCE')
        require(any(r in contract['surfaces'][surface]['references'] for r in used), 'WRONG_SURFACE_REFERENCE')
        if report.get('targetStatus') == 'owner-approved-frame':
            require(any(refs.get(r, {}).get('status') == 'owner-approved-frame' for r in used),
                    'UNRECORDED_FRAME_APPROVAL')
        obs = case.get('observations', {})
        require(obs.get('canvas') == contract['tokens']['canvas'], 'NONWHITE_CANVAS')
        require(obs.get('uiFont') == contract['font']['family'] and obs.get('fontLoaded') is True,
                'FONT_NOT_CONFIRMED')
        require(obs.get('noPageOverflow') is True, 'PAGE_OVERFLOW_NOT_RESOLVED')
        if state == 'scroll':
            require(obs.get('headerCanvas') == '#FFFFFF', 'SCROLLED_HEADER_NOT_WHITE')
        if state == 'code-plain':
            require(obs.get('codeColorsOff') is True, 'CODE_DEFAULT_NOT_PLAIN')
        if state in ['role-change', 'role-loss']:
            require(obs.get('adminTabVisible') is False, 'STALE_ADMIN_TAB')
        require(set(contract['reviewDimensions']).issubset(case.get('reviewed', [])), 'INCOMPLETE_VISUAL_REVIEW')
        captures = case.get('captures', [])
        require(bool(captures), 'CAPTURE_MISSING')
        for capture in captures:
            try:
                path = in_directory(root, capture['path'], '.local-reports')
                require(path.is_file(), 'CAPTURE_MISSING')
                if not path.is_file():
                    continue
                data = path.read_bytes()
                require(bool(SHA.fullmatch(capture.get('sha256', ''))) and digest(data) == capture['sha256'],
                        'CAPTURE_HASH_MISMATCH')
                pixels = png_size(data)
                require(isinstance(viewport, list) and type(scale) in (int, float) and
                        pixels == [round(n * scale) for n in viewport], 'CAPTURE_VIEWPORT_MISMATCH')
            except (ValueError, KeyError, TypeError):
                errors.append('INVALID_CAPTURE')
    for surface in surfaces:
        if surface not in contract['surfaces']:
            continue
        for state in contract['surfaces'][surface]['cases']:
            require(any(key[0:2] == (surface, state) for key in seen), 'MISSING_CASE:' + surface + '/' + state)
        for viewport in contract['viewports']:
            require((surface, 'ready', tuple(viewport)) in seen, 'MISSING_READY_VIEWPORT:' + surface)
    require(isinstance(report.get('findings'), list), 'FINDINGS_REQUIRED')
    require(all(isinstance(f, dict) and f.get('resolved') is True and f.get('description') and
                f.get('surface') in surfaces for f in report.get('findings', [])), 'UNRESOLVED_FINDINGS')
    return sorted(set(errors))


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--fingerprint', action='store_true')
    parser.add_argument('--tools-only', action='store_true')
    parser.add_argument('--base', default='93ab711', help='Existing commit for tracked tools-only scope check')
    parser.add_argument('--evidence', help='Read an actual future UI evidence JSON report')
    args = parser.parse_args(argv)
    try:
        contract, refs, errors = validate_contract(ROOT)
        if args.tools_only:
            errors += tools_only(ROOT, contract, args.base)
        fingerprint = runtime_fingerprint(ROOT) if args.fingerprint or args.evidence else None
        if args.evidence:
            report_path = in_directory(ROOT, args.evidence, '.local-reports')
            errors += validate_evidence(ROOT, contract, refs, read_json(report_path), fingerprint)
        status = 'FAIL' if errors else 'EVIDENCE_COMPLETE_PENDING_REVIEW' if args.evidence else 'PASS'
        print(json.dumps({'status': status, 'referenceCount': len(refs), 'errors': sorted(set(errors)),
                          'sourceFingerprint': fingerprint, 'designFingerprint': design_fingerprint(ROOT),
                          'visualApproval': False,
                          'limits': 'Read-only contract/reference/evidence checks; no rendered-image judgment or owner approval. Tools-only checks tracked changes; untracked files require separate review.'}))
        return 1 if errors else 0
    except (OSError, ValueError, KeyError, TypeError, subprocess.TimeoutExpired) as error:
        print(json.dumps({'status': 'FAIL', 'error': type(error).__name__, 'visualApproval': False}))
        return 1


if __name__ == '__main__':
    sys.exit(main())
