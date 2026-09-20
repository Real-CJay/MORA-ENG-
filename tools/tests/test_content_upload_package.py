import contextlib
import io
import json
import sys
import tempfile
import subprocess
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import content_upload_package as package
import quiz_manager as manager

def question(qid='synthetic_1'):
    return dict(id=qid,text='Choose 2.',opts=['1','2'],ans=1,unit=1)

class PackageTests(unittest.TestCase):
    def test_four_buckets_and_immutable_inputs(self):
        buckets={b:[dict(question('synthetic_'+b),**({'year':'2026'} if b=='pastPaper' else {}))] for b in package.BUCKETS}
        original=json.dumps(buckets)
        files=package.build_package('synthetic',buckets,{1:'Synthetic'},'.')
        m=json.loads(files['manifest.json'])
        self.assertEqual({p['bucket'] for p in m['packs']},set(package.BUCKETS))
        self.assertIsNone(m['versionId'])
        self.assertEqual(json.dumps(buckets),original)
        for p in m['packs']:
            data=files[p['packId']+'.json'];self.assertEqual(package.digest(data),p['sha256']);self.assertEqual(len(data),p['bytes'])

    def test_manager_uses_real_array_names_and_parses_strings(self):
        observed=[]
        def read(source,var):
            observed.append(var)
            q=question('synthetic_'+str(len(observed)))
            if len(observed)==2:q['year']='2026'
            return 0,0,[json.dumps(q)]
        with tempfile.TemporaryDirectory() as tmp, contextlib.redirect_stdout(io.StringIO()), patch.object(manager,'read_array',side_effect=read),patch.object(manager,'get_subject_meta',return_value={'units':{1:'Synthetic'}}),patch.object(manager,'ask',return_value=str(Path(tmp)/'output')),patch.object(manager,'confirm',return_value=True):
            self.assertEqual(manager.export_for_admin_upload('unchanged','synthetic'),'unchanged')
            self.assertEqual(observed,[manager.get_array_var_name('synthetic',a) for a in manager.ARRAY_TYPE_TO_BUCKET])
            self.assertEqual(len(json.loads((Path(tmp)/'output/manifest.json').read_text())['packs']),4)

    def test_images_resolve_from_repo_not_output_and_deduplicate(self):
        from PIL import Image
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);(root/'IMAGES').mkdir();Image.new('RGB',(2,2),'white').save(root/'IMAGES/synthetic.png')
            buckets={'pastUnit':[dict(question('a'),img='IMAGES/synthetic.png'),dict(question('b'),img='IMAGES/synthetic.png')]}
            files=package.build_package('synthetic',buckets,{1:'Synthetic'},root);m=json.loads(files['manifest.json'])
            self.assertEqual(len(m['assets']),1);self.assertEqual(set(m['questionImages']),{'a','b'})
            self.assertEqual(len(files),3)
            with self.assertRaisesRegex(ValueError,'MISSING_IMAGE'):package.local_image(root,'IMAGES/../outside.png')

    def test_refuses_overwrite_invalid_answer_duplicate_id_and_absent_image(self):
        with tempfile.TemporaryDirectory() as tmp:
            with self.assertRaisesRegex(ValueError,'OUTPUT_ALREADY_EXISTS'):package.write_package(tmp,{})
            for q in [dict(question(),ans='1'),dict(question(),ans=99),dict(question(),opts=[]),dict(question(),unit=99),dict(question(),img='IMAGES/missing.png')]:
                with self.assertRaises(ValueError):package.build_package('synthetic',{'pastUnit':[q]},{1:'Synthetic'},tmp)
            with self.assertRaisesRegex(ValueError,'DUPLICATE'):package.build_package('synthetic',{'pastUnit':[question(),question()]},{1:'Synthetic'},tmp)

    def test_split_at_five_hundred_and_refuse_empty(self):
        files=package.build_package('synthetic',{'pastUnit':[question('q'+str(i)) for i in range(501)]},{1:'Synthetic'},'.')
        self.assertEqual([p['questionCount'] for p in json.loads(files['manifest.json'])['packs']],[500,1])
        with self.assertRaises(ValueError):package.build_package('synthetic',{}, {},'.')

    def test_python_export_passes_actual_server_contract_with_image(self):
        from PIL import Image
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);(root/'IMAGES').mkdir();Image.new('RGB',(2,2),'white').save(root/'IMAGES/synthetic.png')
            files=package.build_package('synthetic',{'pastUnit':[dict(question(),img='IMAGES/synthetic.png')]},{1:'Synthetic'},root)
            # Header validation here; pinned full decoders are exercised by Deno.
            script="""
import {validateDraft} from './supabase/functions/content-upload/validation.mjs';
import {sha256} from './supabase/functions/content-upload/core.mjs';
import {imageHeader} from './supabase/functions/content-upload/image-header.mjs';
let input='';for await(const part of process.stdin)input+=part;
const files=Object.fromEntries(Object.entries(JSON.parse(input)).map(([k,v])=>[k,new Uint8Array(v)]));
const id=crypto.randomUUID(),manifest=JSON.parse(new TextDecoder().decode(files['manifest.json']));manifest.versionId=id;
files['manifest.json']=new TextEncoder().encode(JSON.stringify(manifest));const uploads=[];
for(const [filename,bytes] of Object.entries(files))uploads.push({filename,bytes:bytes.length,sha256:await sha256(bytes),uploadId:crypto.randomUUID(),state:'stored_unvalidated',kind:filename==='manifest.json'?'manifest':filename.endsWith('.json')?'pack':'image',mime:filename.endsWith('.json')?'application/json':'image/png'});
const result=await validateDraft({draftId:id,moduleKey:'synthetic',uploads},{read:async s=>files[s.filename]},{inventory:{version:1,ids:{}},validateImage:imageHeader});
if(result.state!=='validated')throw Error(JSON.stringify(result.diagnostics));console.log('ROUNDTRIP_OK');
"""
            result=subprocess.run(['node','--input-type=module','-e',script],input=json.dumps({k:list(v) for k,v in files.items()}),text=True,capture_output=True,cwd=Path(__file__).resolve().parents[2],timeout=30)
            self.assertEqual(result.returncode,0,result.stderr);self.assertIn('ROUNDTRIP_OK',result.stdout)

if __name__=='__main__':unittest.main()
