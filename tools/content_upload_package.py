"""Pure packaging plus explicit output; no edits to source banks or images."""
import copy
import hashlib
import json
import re
from pathlib import Path

BUCKETS = ('pastUnit', 'pastPaper', 'targetNormal', 'targetHard')
def encoded(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':')).encode('utf-8')

def digest(data):
    return hashlib.sha256(data).hexdigest()

def local_image(root, path):
    root = Path(root).resolve()
    if not isinstance(path, str) or not path.replace('\\', '/').startswith('IMAGES/'):
        raise ValueError('INVALID_IMAGE_PATH')
    target = (root / path).resolve()
    if not target.is_relative_to(root / 'IMAGES') or not target.is_file():
        raise ValueError('MISSING_IMAGE')
    return target

def build_package(module, buckets, units, root):
    from PIL import Image
    if not re.fullmatch(r'[A-Za-z0-9_-]{1,120}', module):
        raise ValueError('INVALID_MODULE')
    manifest = dict(contentVersion=1, moduleKey=module, versionId=None, units=[], papers=[], packs=[], assets=[], questionImages={})
    files, seen, used_units, years, asset_ids = {}, set(), set(), set(), set()
    total = 0
    for bucket in BUCKETS:
        pending = []
        def flush():
            if not pending:
                return
            pack_id = f'{bucket}_{len(manifest["packs"])+1}'
            data = encoded(dict(schemaVersion=2, subject=module, bucket=bucket, questions=pending))
            if len(data) > 2097152:
                raise ValueError('PACK_SIZE_LIMIT')
            files[pack_id+'.json'] = data
            manifest['packs'].append(dict(packId=pack_id, bucket=bucket, sha256=digest(data), bytes=len(data), questionCount=len(pending)))
            pending.clear()
        for original in buckets.get(bucket, []):
            if not isinstance(original, dict):
                raise ValueError('INVALID_QUESTION_OBJECT')
            q = copy.deepcopy(original)
            if not isinstance(q.get('id'), str) or not re.fullmatch(r'[A-Za-z0-9_-]{1,120}', q['id']) or q['id'] in seen:
                raise ValueError('INVALID_OR_DUPLICATE_ID')
            seen.add(q['id']); total += 1
            if not isinstance(q.get('text'), str) or not q['text'].strip() or not isinstance(q.get('opts'), list) or len(q['opts']) < 2 or not all(isinstance(x,str) and x.strip() for x in q['opts']) or type(q.get('ans')) is not int or not 0 <= q['ans'] < len(q['opts']):
                raise ValueError('UNSUPPORTED_LIVE_QUESTION')
            if type(q.get('unit')) is not int or q['unit'] not in units:
                raise ValueError('UNDEFINED_UNIT')
            used_units.add(q['unit'])
            if bucket == 'pastPaper' and not q.get('year'):
                raise ValueError('MISSING_PAPER')
            if 'year' in q:
                if type(q['year']) not in (str, int) or not str(q['year']).strip(): raise ValueError('INVALID_PAPER')
                years.add(str(q['year']))
            image = q.pop('img', None); alt = q.pop('imgAlt', '')
            if image:
                source = local_image(root, image); data = source.read_bytes()
                if len(data) > 2097152: raise ValueError('IMAGE_SIZE_LIMIT')
                with Image.open(source) as im:
                    mime, extension = {'PNG':('image/png','png'), 'JPEG':('image/jpeg','jpg'), 'WEBP':('image/webp','webp')}.get(im.format, (None,None))
                    if mime is None or getattr(im,'n_frames',1) != 1 or max(im.size)>4096 or im.width*im.height>16000000: raise ValueError('INVALID_IMAGE')
                    width,height=im.size
                sha = digest(data); asset_id = 'asset_'+sha
                if asset_id not in asset_ids:
                    asset_ids.add(asset_id); files[asset_id+'.'+extension] = data
                    manifest['assets'].append(dict(assetId=asset_id,sha256=sha,bytes=len(data),mime=mime,width=width,height=height))
                manifest['questionImages'][q['id']] = dict(assetId=asset_id,alt=alt)
            if set(q)-{'id','text','opts','ans','unit','year','hard','exp','context','subject','type'}:
                raise ValueError('UNSUPPORTED_QUESTION_FIELDS')
            if len(encoded(q))>65536: raise ValueError('QUESTION_SIZE_LIMIT')
            candidate = dict(schemaVersion=2,subject=module,bucket=bucket,questions=pending+[q])
            if pending and (len(pending)>=500 or len(encoded(candidate))>2097152): flush()
            pending.append(q)
        flush()
    manifest['units'] = [dict(id=u,label=units[u]) for u in sorted(used_units)]
    manifest['papers'] = [dict(year=y,label=y) for y in sorted(years)]
    if not total or total>5000 or len(manifest['packs'])>20 or len(manifest['assets'])>200 or len(encoded(manifest))>262144 or sum(map(len,files.values()))+len(encoded(manifest))>104857600:
        raise ValueError('VERSION_LIMIT')
    files['manifest.json'] = encoded(manifest)
    return files

def write_package(folder, files):
    folder = Path(folder)
    if folder.exists(): raise ValueError('OUTPUT_ALREADY_EXISTS')
    folder.mkdir(parents=True)
    for name, data in files.items():
        (folder / name).write_bytes(data)

def bundled_inventory(root):
    # Content is processed locally; output contains IDs/hashes only, never prose.
    from export_legacy_subjects import extract_subject_chunk
    root = Path(root); ids = {}
    subject_dir = root / 'subject_data'
    if not subject_dir.is_dir():
        return dict(version=1,ids=ids)
    for source in sorted(subject_dir.glob('*.js')):
        module, chunk = extract_subject_chunk(source)
        for bucket in BUCKETS:
            for q in chunk.get(bucket, []):
                qid = q.get('id')
                if not isinstance(qid,str) or not re.fullmatch(r'[A-Za-z0-9_-]{1,120}',qid): continue
                image_hash = None; valid = True
                if q.get('img'):
                    try: image_hash = digest(local_image(root,q['img']).read_bytes())
                    except (ValueError,OSError): valid = False
                score = digest(encoded([q.get('text'),q.get('opts'),q.get('ans'),q.get('context') or '',image_hash])) if valid else None
                entry = dict(moduleKey=module,scoredHash=score)
                if entry not in ids.setdefault(qid,[]): ids[qid].append(entry)
    return dict(version=1,ids=ids)

def validate_frozen_inventory(data):
    if not isinstance(data, dict) or data.get('version') != 1:
        return False
    ids = data.get('ids')
    if not isinstance(ids, dict) or not ids:
        return False
    for qid, entries in ids.items():
        if not isinstance(qid, str) or not re.fullmatch(r'[A-Za-z0-9_-]{1,120}', qid):
            return False
        if not isinstance(entries, list) or not entries:
            return False
        for entry in entries:
            if not isinstance(entry, dict) or not isinstance(entry.get('moduleKey'), str) or not entry['moduleKey']:
                return False
            sh = entry.get('scoredHash')
            if sh is not None and (not isinstance(sh, str) or not re.fullmatch(r'[a-f0-9]{64}', sh)):
                return False
    return True

if __name__ == '__main__':
    import argparse
    parser=argparse.ArgumentParser(description='Generate/check content-safe bundled ID inventory')
    parser.add_argument('--inventory',action='store_true',required=True)
    parser.add_argument('--check',action='store_true')
    args=parser.parse_args(); root=Path(__file__).resolve().parents[1]
    output=root/'supabase/functions/content-upload/bundled-ids.json'
    has_bundled = (root/'subject_data').is_dir() and any((root/'subject_data').glob('*.js'))
    if not has_bundled:
        # Legacy bundled banks are retired; keep bundled-ids.json frozen as historical collision guard.
        if not output.exists():
            raise SystemExit('BUNDLED_INVENTORY_MISSING')
        frozen = json.loads(output.read_text('utf-8'))
        if not validate_frozen_inventory(frozen):
            raise SystemExit('BUNDLED_INVENTORY_INVALID')
        print('Frozen retired bundled identity guard OK; IDs:', len(frozen['ids']))
        raise SystemExit(0)
    result=bundled_inventory(root)
    if args.check:
        if not output.exists() or json.loads(output.read_text('utf-8')) != result: raise SystemExit('BUNDLED_INVENTORY_STALE')
    else: output.write_bytes(encoded(result))
    print('Bundled identity inventory OK; IDs:',len(result['ids']))
