"""Prepare private grading-key SQL without executing SQL or printing answers."""
import argparse
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def render_sql(groups):
    lines = ["begin;", "set local standard_conforming_strings=on;"]
    for group in groups:
        module = group['moduleKey']
        if not re.fullmatch(r'[A-Za-z0-9_-]{1,120}', module):
            raise ValueError('GRADING_INVALID_MODULE')
        unique = {}
        for key in group['keys']:
            identity = (key['versionId'], key['question']['id'])
            if identity in unique and unique[identity] != key:
                raise ValueError('GRADING_KEY_CONFLICT')
            unique[identity] = key
        keys = list(unique.values())
        for start in range(0, len(keys), 50):
            data = json.dumps(keys[start:start+50], ensure_ascii=False, separators=(',', ':')).replace("'", "''")
            lines.append(f"select public.register_grading_questions('{module}', '{data}'::jsonb);")
    return '\n'.join(lines + ['commit;', ''])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument('--bundled', action='store_true')
    mode.add_argument('--published-pack', type=Path)
    parser.add_argument('--version-id', help='Previously published immutable draft UUID for this pack')
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    try:
        if args.bundled:
            from export_legacy_subjects import extract_subject_chunk
            groups = []
            for file in sorted((ROOT/'subject_data').glob('*.js')):
                module, chunk = extract_subject_chunk(file)
                questions = [q for bucket in ('pastUnit','pastPaper','targetNormal','targetHard') for q in chunk.get(bucket, [])]
                if questions:
                    groups.append(dict(moduleKey=module, questions=questions))
        else:
            if not re.fullmatch(r'[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}', args.version_id or ''):
                raise ValueError('GRADING_PUBLISHED_UUID_REQUIRED')
            pack = json.loads(args.published_pack.read_text('utf-8-sig'))
            groups = [dict(moduleKey=pack['subject'],versionId=args.version_id,questions=pack['questions'])]
        result = subprocess.run(['node', str(ROOT/'tools/grading_keys.cjs')],
            input=json.dumps(groups), text=True, encoding='utf-8', capture_output=True, timeout=60, cwd=ROOT)
        if result.returncode:
            raise ValueError('GRADING_REGISTRY_BUILD_FAILED')
        output = render_sql(json.loads(result.stdout))
        target = args.output.resolve()
        # Never overwrite source or accidentally put answer keys into a web asset.
        private = (ROOT/'.local-reports').resolve()
        if not target.is_relative_to(private) or target.suffix != '.sql':
            raise ValueError('GRADING_PRIVATE_SQL_OUTPUT_REQUIRED')
        target.parent.mkdir(parents=True, exist_ok=True)
        if target.exists():
            raise ValueError('GRADING_OUTPUT_EXISTS')
        target.write_text(output, encoding='utf-8')
        print('Grading registry SQL prepared; not applied. Groups:', len(groups))
    except Exception:
        raise SystemExit('GRADING_REGISTRY_FAILED (no content or credentials printed)')


if __name__ == '__main__':
    main()
