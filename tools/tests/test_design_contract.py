import contextlib
import copy
import importlib.util
import io
import json
from pathlib import Path
import struct
import subprocess
import tempfile
import unittest
from unittest.mock import patch
import zlib

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location('check_design', ROOT / 'tools/check_design.py')
design = importlib.util.module_from_spec(spec)
spec.loader.exec_module(design)


def png(width, height):
    def chunk(kind, data):
        return struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind + data))
    return b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', width, height, 8, 0, 0, 0, 0)) + \
        chunk(b'IDAT', zlib.compress((b'\0' + b'\xff' * width) * height)) + chunk(b'IEND', b'')


class DesignContractTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporary.cleanup)
        self.root = Path(self.temporary.name)
        self.contract = copy.deepcopy(design.read_json(ROOT / 'docs/design/contract.json'))
        self.contract['surfaces'] = {
            'home': {'references': ['frame'], 'cases': ['ready', 'error']},
            'shell': {'references': ['frame'], 'cases': ['ready', 'scroll']},
            'question': {'references': ['frame'], 'cases': ['ready', 'code-plain']}}
        self.write('DESIGN.md', '\n'.join(f'| `{key}` | `{value}` |' for key, value in self.contract['tokens'].items()) + '\nMora Inter')
        self.write(self.contract['font']['asset'], b'synthetic font existence fixture')
        self.write('docs/design/references/frame.png', png(10, 10))
        self.refs = {'frame': {'id': 'frame', 'path': 'docs/design/references/frame.png',
                              'sha256': design.digest(png(10, 10)), 'pixels': [10, 10],
                              'status': 'composition-reference'}}
        self.save_contract()

    def write(self, name, data):
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data if isinstance(data, bytes) else data.encode('utf-8'))

    def save_contract(self):
        self.write('docs/design/contract.json', json.dumps(self.contract))
        self.write('docs/design/references.json', json.dumps({'revision': 1, 'approvedFrames': [], 'references': list(self.refs.values())}))

    def repo(self):
        def run(*args):
            subprocess.run(['git', *args], cwd=self.root, capture_output=True, check=True)
        run('init', '--quiet')
        run('config', 'user.name', 'Synthetic design check')
        run('config', 'user.email', 'design@example.invalid')
        self.write('app.js', '/* synthetic runtime */')
        run('add', '--', 'app.js', 'DESIGN.md')
        run('commit', '-m', 'synthetic baseline', '--quiet')
        return run

    def report(self, surface='home'):
        cases = []
        for state in self.contract['surfaces'][surface]['cases']:
            sizes = self.contract['viewports'] if state == 'ready' else self.contract['viewports'][:1]
            for viewport in sizes:
                data = png(*viewport)
                path = '.local-reports/' + str(viewport[0]) + '.png'
                self.write(path, data)
                cases.append({'surface': surface, 'case': state, 'viewport': viewport,
                              'zoom': 1, 'deviceScaleFactor': 1, 'role': 'student', 'references': ['frame'],
                              'captures': [{'path': path, 'sha256': design.digest(data)}],
                              'observations': {'canvas': '#FFFFFF', 'uiFont': 'Mora Inter', 'fontLoaded': True,
                                               'noPageOverflow': True, 'headerCanvas': '#FFFFFF', 'codeColorsOff': True},
                              'reviewed': self.contract['reviewDimensions'][:]})
        return {'contractRevision': 1, 'targetStatus': 'candidate', 'sourceFingerprint': 'a' * 64,
                'designFingerprint': design.design_fingerprint(self.root),
                'surfaces': [surface], 'cases': cases, 'findings': []}

    def evidence_errors(self, report):
        return design.validate_evidence(self.root, self.contract, self.refs, report, 'a' * 64)

    def test_repository_contract_and_archived_references_validate(self):
        self.assertEqual(design.validate_contract(ROOT)[2], [])

    def test_approval_requires_an_image_record_and_matching_register(self):
        self.refs['frame']['status'] = 'owner-approved-frame'
        self.save_contract()
        errors = design.validate_contract(self.root)[2]
        self.assertIn('MISSING_OWNER_APPROVAL_RECORD:frame', errors)
        self.assertIn('APPROVAL_REGISTER_MISMATCH', errors)
        self.refs['frame'].update(approvalDate='2026-11-07', approvalSource='synthetic owner approval fixture', path='docs/design/references/source.txt')
        self.write('docs/design/references/source.txt', 'synthetic text, not a frame')
        self.save_contract()
        self.assertIn('APPROVED_FRAME_MUST_BE_IMAGE:frame', design.validate_contract(self.root)[2])

    def test_reference_bytes_and_dimensions_cannot_silently_drift(self):
        self.write('docs/design/references/frame.png', png(20, 10))
        errors = design.validate_contract(self.root)[2]
        self.assertIn('REFERENCE_HASH_CHANGED:frame', errors)
        self.assertIn('REFERENCE_SIZE_CHANGED:frame', errors)

    def test_doc_json_token_disagreement_is_rejected(self):
        self.write('DESIGN.md', (self.root / 'DESIGN.md').read_text().replace('#FFFFFF', '#FEFEFE'))
        self.assertIn('DOCUMENT_TOKEN_DRIFT:canvas', design.validate_contract(self.root)[2])

    def test_low_contrast_source_pair_is_rejected_even_when_doc_matches(self):
        self.contract['tokens']['secondary'] = '#999999'
        self.write('DESIGN.md', (self.root / 'DESIGN.md').read_text().replace('`secondary` | `#666666`', '`secondary` | `#999999`'))
        self.save_contract()
        self.assertIn('LOW_CONTRAST:secondary/canvas', design.validate_contract(self.root)[2])
        self.assertLess(design.contrast('#FFFFFF', '#28CC75'), 4.5)

    def test_complete_candidate_evidence_does_not_equal_owner_approval(self):
        self.repo()
        report = self.report()
        self.assertEqual(self.evidence_errors(report), [])
        report['sourceFingerprint'] = design.runtime_fingerprint(self.root)
        self.write('.local-reports/report.json', json.dumps(report))
        output = io.StringIO()
        with patch.object(design, 'ROOT', self.root), contextlib.redirect_stdout(output):
            code = design.main(['--evidence', '.local-reports/report.json'])
        result = json.loads(output.getvalue())
        self.assertEqual(code, 0)
        self.assertEqual(result['status'], 'EVIDENCE_COMPLETE_PENDING_REVIEW')
        self.assertFalse(result['visualApproval'])

    def test_both_ready_viewports_and_failure_case_are_required(self):
        report = self.report()
        report['cases'] = report['cases'][:1]
        errors = self.evidence_errors(report)
        self.assertIn('MISSING_READY_VIEWPORT:home', errors)
        self.assertIn('MISSING_CASE:home/error', errors)

    def test_wrong_screenshot_size_and_tampered_capture_are_rejected(self):
        report = self.report()
        self.write(report['cases'][0]['captures'][0]['path'], png(614, 900))
        errors = self.evidence_errors(report)
        self.assertIn('CAPTURE_VIEWPORT_MISMATCH', errors)
        self.assertIn('CAPTURE_HASH_MISMATCH', errors)

    def test_unknown_references_and_unrecorded_approval_are_rejected(self):
        report = self.report()
        report['targetStatus'] = 'owner-approved-frame'
        self.assertIn('UNRECORDED_FRAME_APPROVAL', self.evidence_errors(report))
        report['cases'][0]['references'] = ['made-up-frame']
        self.assertIn('UNKNOWN_CASE_REFERENCE', self.evidence_errors(report))

    def test_undeclared_surface_and_unknown_case_are_rejected(self):
        report = self.report()
        report['cases'][0]['surface'] = 'admin'
        self.assertIn('UNASSIGNED_SURFACE', self.evidence_errors(report))
        report = self.report()
        report['cases'][0]['case'] = 'hero-only'
        self.assertIn('UNKNOWN_CASE:hero-only', self.evidence_errors(report))

    def test_student_capture_cannot_certify_admin_or_guest_case(self):
        report = self.report()
        self.contract['surfaces']['admin'] = self.contract['surfaces']['home']
        report['surfaces'] = ['admin']
        for case in report['cases']:
            case['surface'] = 'admin'
        self.assertIn('ADMIN_CASE_ROLE_MISMATCH', self.evidence_errors(report))
        self.contract['surfaces']['home']['cases'].append('guest')
        report = self.report()
        self.assertIn('GUEST_CASE_ROLE_MISMATCH', self.evidence_errors(report))

    def test_dark_scroll_header_and_colored_code_default_are_rejected(self):
        report = self.report('shell')
        report['cases'][-1]['observations']['headerCanvas'] = '#111111'
        self.assertIn('SCROLLED_HEADER_NOT_WHITE', self.evidence_errors(report))
        report = self.report('question')
        report['cases'][-1]['observations']['codeColorsOff'] = False
        self.assertIn('CODE_DEFAULT_NOT_PLAIN', self.evidence_errors(report))

    def test_stale_source_unloaded_font_and_open_findings_do_not_pass(self):
        report = self.report()
        report['sourceFingerprint'] = 'b' * 64
        self.write('DESIGN.md', (self.root / 'DESIGN.md').read_text() + '\nChanged design intent.')
        report['cases'][0]['observations']['fontLoaded'] = False
        report['findings'] = [{'surface': 'home', 'description': 'wrong title size', 'resolved': False}]
        errors = self.evidence_errors(report)
        self.assertIn('STALE_SOURCE', errors)
        self.assertIn('STALE_DESIGN', errors)
        self.assertIn('FONT_NOT_CONFIRMED', errors)
        self.assertIn('UNRESOLVED_FINDINGS', errors)

    def test_capture_path_cannot_escape_workspace(self):
        report = self.report()
        report['cases'][0]['captures'][0]['path'] = '../private.png'
        self.assertIn('INVALID_CAPTURE', self.evidence_errors(report))
        with self.assertRaises(ValueError):
            design.inside(self.root, '../private.png')
        report['cases'][0]['captures'][0]['path'] = '.local-reports/../app.js'
        self.assertIn('INVALID_CAPTURE', self.evidence_errors(report))

    def test_runtime_changes_fail_tools_only_and_change_source_fingerprint(self):
        self.repo()
        before = design.runtime_fingerprint(self.root)
        self.write('DESIGN.md', 'synthetic documentation edit')
        self.assertEqual(design.runtime_fingerprint(self.root), before)
        self.assertEqual(design.tools_only(self.root, self.contract, 'HEAD'), [])
        self.write('app.js', '/* changed synthetic runtime */')
        self.assertNotEqual(design.runtime_fingerprint(self.root), before)
        self.assertEqual(design.tools_only(self.root, self.contract, 'HEAD'), ['OUT_OF_SCOPE:app.js'])

    def test_design_artifacts_are_excluded_from_deployment_input(self):
        self.repo()
        self.write('.gitignore', (ROOT / '.vercelignore').read_bytes())
        design_files = ['DESIGN.md', '.agents/skills/mora-design/SKILL.md', 'docs/design/references/paper-home.png',
                        'tools/check_design.py', 'tools/tests/test_design_contract.py']
        runtime_files = ['index.html', 'desktop_ui.css', 'vendor/inter/InterVariable.woff2']
        result = subprocess.run(['git', '-c', 'core.excludesFile=', 'check-ignore', '--no-index', '--stdin', '-z'],
                                cwd=self.root, capture_output=True,
                                input=('\0'.join(design_files + runtime_files) + '\0').encode(), check=True)
        self.assertEqual(set(result.stdout.decode().rstrip('\0').split('\0')), set(design_files))


if __name__ == '__main__':
    unittest.main()
