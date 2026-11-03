const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
function environment(){
 const {JSDOM}=require('jsdom'),dom=new JSDOM('<!doctype html><body></body>',{url:'https://synthetic.invalid',runScripts:'outside-only'}),w=dom.window;
 w.DOMPurify=require('dompurify')(w);require('./math-worker-fixture.cjs').install(w);
 for(const file of ['vendor/format-parser/entities.min.js','js/safe_formatting.js','vendor/katex/katex.min.js','vendor/katex/contrib/auto-render.min.js',
  'js/app_helpers.js','js/content_schema.js','js/math_catalogue.js','js/app_math_authoring.js'])w.eval(read(file));
 return {dom,w,f:w.MoraFormatting,author:w.MoraMathAuthoring};
}
module.exports={environment,read};
