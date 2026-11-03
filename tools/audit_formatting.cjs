// stdin is parsed question data; stdout is fixed-code metadata only, never prose.
require('../vendor/format-parser/parser.min.js');require('../vendor/format-parser/entities.min.js');
const formatting=require('../js/safe_formatting.js'),protocol=require('../js/math_protocol.js'),katex=require('../tests/node_modules/katex');let input='';
const cssNames=new Set(Object.keys(require('../tests/node_modules/css-tree').lexer.properties));
process.stdin.setEncoding('utf8');process.stdin.on('data',s=>input+=s);process.stdin.on('end',()=>{
 try{const rows=JSON.parse(input),report={questions:rows.length,fields:0,blockedFields:0,codes:{},tags:{},styles:{}};
  report.math={expressions:0,maxSourceChars:0,maxScopeExpressions:0,maxScopeOutputBytes:0,inputLimitedScopes:0,outputLimitedScopes:0,renderFailures:0};
  const scopeMath=[];
  const safeProperties=new Set('color background background-color font-size font-family font-weight font-style font-variant font-variant-numeric text-transform text-align vertical-align text-decoration text-decoration-line text-decoration-color text-decoration-style white-space width height max-width min-width max-height min-height font text-shadow mso-spacerun margin margin-top margin-right margin-bottom margin-left padding padding-top padding-right padding-bottom padding-left border border-top border-right border-bottom border-left border-collapse border-spacing border-radius line-height letter-spacing word-spacing text-indent display position float clear overflow overflow-wrap word-break object-fit list-style-type'.split(' '));
  for(const row of rows){const expressions=[];scopeMath.push(expressions);for(const text of [row.text,row.exp,row.context,...(row.opts||[])]){
   if(typeof text!=='string')continue;report.fields++;const result=formatting.inspect(text);
   if(!result.safe)report.blockedFields++;for(const code of result.codes)report.codes[code]=(report.codes[code]||0)+1;
   const todo=[globalThis.MoraFormatParser.parseFragment(formatting.protectMath(text))];
   while(todo.length){const n=todo.pop();if(n.tagName){const tag=formatting.tags.includes(n.tagName)?n.tagName:'other';report.tags[tag]=(report.tags[tag]||0)+1;
    for(const a of n.attrs||[])if(a.name==='style')for(const d of a.value.split(';')){const key=d.split(':')[0].trim().toLowerCase();if(!key)continue;const name=safeProperties.has(key)||cssNames.has(key)?key:'other';report.styles[name]=(report.styles[name]||0)+1;}}
    if(n.nodeName==='#text')for(const part of protocol.split(n.value))if(part.latex!==undefined)expressions.push({latex:part.latex,displayMode:part.displayMode});
    if(!['pre','code','script','style','textarea'].includes(n.tagName))todo.push(...n.childNodes||[]);if(n.content)todo.push(n.content);
   }
  }
  }
  for(const expressions of scopeMath){const m=report.math;m.expressions+=expressions.length;m.maxScopeExpressions=Math.max(m.maxScopeExpressions,expressions.length);
   for(const e of expressions)m.maxSourceChars=Math.max(m.maxSourceChars,e.latex.length);
   if(expressions.length&&!protocol.valid(expressions)){m.inputLimitedScopes++;continue;}
   let bytes=0;const macros=Object.create(null);for(const e of expressions)try{bytes+=Buffer.byteLength(katex.renderToString(e.latex,{displayMode:e.displayMode,trust:false,throwOnError:false,strict:'ignore',maxExpand:1000,maxSize:30,macros}));}catch{m.renderFailures++;}
   m.maxScopeOutputBytes=Math.max(m.maxScopeOutputBytes,bytes);if(bytes>protocol.limits.output)m.outputLimitedScopes++;
  }
  process.stdout.write(JSON.stringify(report));
 }catch{process.stdout.write(JSON.stringify({error:'FORMATTING_PROFILE_UNAVAILABLE'}));process.exitCode=1;}
});
