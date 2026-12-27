// Shared content policy. Question source and scoring identities are never rewritten.
(function(root){
 'use strict';
 const tags='a abbr b bdi bdo big blockquote br caption center cite code col colgroup dd del details dfn div dl dt em figcaption figure font h1 h2 h3 h4 h5 h6 hr i img ins kbd li mark ol p pre q rp rt ruby s samp small span strike strong sub summary sup table tbody td tfoot th thead time tr tt u ul var'.split(' ');
 const common=['title','lang','dir','style','class'];
 const specific={a:['href','target','rel'],img:['src','alt','width','height','loading','decoding'],font:['color','face','size'],
  table:['width','border','cellpadding','cellspacing','align','bgcolor','summary'],td:['colspan','rowspan','width','height','align','valign','bgcolor'],
  th:['colspan','rowspan','width','height','align','valign','bgcolor','scope'],tr:['align','valign','bgcolor'],col:['span','width'],colgroup:['span','width'],
  ol:['start','reversed','type'],ul:['type'],li:['value'],details:['open'],time:['datetime'],blockquote:['cite'],q:['cite']};
 const tagSet=new Set(tags),allAttrs=[...new Set([...common,...Object.values(specific).flat()])];
 const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 // Escape mathematical source as text BEFORE parsing HTML. No placeholder is
 // restored into sanitized markup; inequalities and \text{<...>} stay literal.
 const mathPattern=()=>/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$|(?<!\\)\$(?:\\.|[^$\\])+\$/g;
 const protectMath=text=>String(text??'').replace(mathPattern(),math=>escape(root.MoraEntityDecoder?.decodeHTML(math)||math));
 const color=value=>/^(?:#[\da-f]{3,8}|[a-z]{1,24}|(?:rgb|hsl)a?\([\d\s.,%+\-]+\))$/i.test(value);
 const length=value=>/^(?:0|(?:\d{1,3}(?:\.\d{1,3})?)(?:px|pt|em|rem|%))$/.test(value);
 function styles(value){
  const out=[];let blocked=false;
  if(/[\\<>@{}]|\/\*/.test(value))return {value:'',blocked:true};
  for(const declaration of value.split(';')){
   if(!declaration.trim())continue;
   const colon=declaration.indexOf(':'),key=declaration.slice(0,colon).trim().toLowerCase(),v=declaration.slice(colon+1).trim();
   let ok=colon>0;
   if(['color','background-color'].includes(key))ok&&=color(v);
   else if(['font-size','width','height','max-width','min-width','max-height','min-height','line-height','text-indent','letter-spacing','word-spacing'].includes(key))ok&&=length(v)||key==='line-height'&&/^[0-9](?:\.\d{1,3})?$/.test(v);
   else if(/^(?:margin|padding)(?:-(?:top|right|bottom|left))?$/.test(key))ok&&=v.split(/\s+/).length<=4&&v.split(/\s+/).every(x=>length(x)||key.startsWith('margin')&&x==='auto');
   else if(key==='border-radius')ok&&=v.split(/\s+/).length<=4&&v.split(/\s+/).every(length);
   else if(key==='font-family')ok&&=/^[a-z\d\s,'"\-]{1,120}$/i.test(v);
   else if(key==='font-weight')ok&&=/^(?:normal|bold|bolder|lighter|[1-9]00)$/.test(v);
   else if(key==='font-style')ok&&=/^(?:normal|italic|oblique)$/.test(v);
   else if(key==='text-align')ok&&=/^(?:left|right|center|justify|start|end)$/.test(v);
   else if(key==='vertical-align')ok&&=/^(?:baseline|sub|super|top|text-top|middle|bottom|text-bottom)$/.test(v)||length(v);
   else if(key==='text-decoration')ok&&=/^(?:(?:none|underline|overline|line-through)\s*)+$/.test(v);
   else if(key==='white-space')ok&&=/^(?:normal|pre|pre-wrap|pre-line|break-spaces)$/.test(v);
   else if(key==='border-collapse')ok&&=/^(?:collapse|separate)$/.test(v);
   else if(key==='border-spacing')ok&&=v.split(/\s+/).length<=2&&v.split(/\s+/).every(length);
   else if(key==='filter')ok&&=/^(?:none|(?:(?:(?:brightness|contrast|grayscale|invert|opacity|saturate|sepia)\(\d{1,3}(?:\.\d{1,3})?%?\)|hue-rotate\(-?\d{1,3}(?:\.\d{1,3})?deg\)|blur\(\d{1,2}(?:\.\d{1,2})?px\))\s*)+)$/i.test(v);
   else if(/^border(?:-(?:top|right|bottom|left))?$/.test(key)){
    const parts=v.split(/\s+/);ok&&=parts.length===3&&length(parts[0])&&/^(?:solid|dashed|dotted|double|none)$/.test(parts[1])&&color(parts[2]);
   }else ok=false;
   if(ok)out.push(key+':'+v);else blocked=true;
  }
  return {value:out.join(';'),blocked};
 }
 function urlAllowed(value,attribute){
  if(typeof value!=='string'||!value.trim())return false;
  const v=value.trim();
  if(/[\u0000-\u001f\u007f]/.test(v)||/^[\\/]{2}/.test(v))return false;
  if(attribute==='src'&&/^data:image\/(?:png|jpeg|gif|webp);base64,[a-z\d+/=\s]+$/i.test(v))return true;
  try{const protocol=new URL(v,'https://mora.invalid/').protocol;
   return ['http:','https:'].includes(protocol)||attribute==='src'&&protocol==='blob:'||attribute!=='src'&&protocol==='mailto:';
  }catch{return false;}
 }
 function attribute(tag,name,value){
  if(!common.includes(name)&&!specific[tag]?.includes(name))return {allowed:false};
  let ok=true,result=value;
  if(name==='style'){const s=styles(value);return {allowed:!!s.value,value:s.value,blocked:s.blocked};}
  if(name==='class')ok=value.split(/\s+/).filter(Boolean).every(x=>/^(?:q-intro|q-stmt-block|math|tex|language-[a-z\d-]{1,25}|text-(?:left|right|center|justify)|table(?:-bordered|-striped)?)$/.test(x));
  if(['href','src','cite'].includes(name))ok=urlAllowed(value,name);
  if(['width','height'].includes(name))ok=/^(?:[1-9]\d{0,3}|(?:\d{1,2}|100)%)$/.test(value);
  if(['colspan','rowspan','span','cellpadding','cellspacing','border'].includes(name))ok=/^\d{1,3}$/.test(value);
  if(['start','value'].includes(name))ok=/^-?\d{1,5}$/.test(value);
  if(['align'].includes(name))ok=/^(?:left|right|center|justify)$/.test(value);
  if(name==='valign')ok=/^(?:top|middle|bottom|baseline)$/.test(value);
  if(['bgcolor','color'].includes(name))ok=color(value);
  if(name==='face')ok=/^[a-z\d\s,'"\-]{1,120}$/i.test(value);
  if(name==='size')ok=/^[+\-]?[1-7]$/.test(value);
  if(name==='type')ok=tag==='ol'?/^[1aAiI]$/.test(value):/^(?:disc|circle|square)$/.test(value);
  if(name==='target')ok=/^_(?:blank|self)$/.test(value);
  if(name==='rel')ok=value.split(/\s+/).every(x=>['noopener','noreferrer','nofollow'].includes(x));
  if(name==='dir')ok=/^(?:ltr|rtl|auto)$/.test(value);
  if(name==='lang')ok=/^[a-z\d-]{1,35}$/i.test(value);
  if(name==='scope')ok=/^(?:row|col|rowgroup|colgroup)$/.test(value);
  if(name==='loading')ok=/^(?:lazy|eager)$/.test(value);
  if(name==='decoding')ok=/^(?:async|sync|auto)$/.test(value);
  return {allowed:ok,value:result};
 }
 function bounded(text){return text.length<=131072&&(text.match(/</g)||[]).length<=4000;}
 const hooked=new WeakSet();let policyBlocked=false;
 function purifier(){
  const p=root.DOMPurify;
  if(!p?.isSupported||typeof p.sanitize!=='function')return null;
  if(!hooked.has(p)){
   p.addHook('uponSanitizeAttribute',(node,data)=>{
    const check=attribute(node.nodeName.toLowerCase(),data.attrName,data.attrValue);
    if(!check.allowed||check.blocked)policyBlocked=true;
    data.keepAttr=check.allowed;if(check.allowed)data.attrValue=check.value;
   });
   p.addHook('afterSanitizeAttributes',node=>{if(node.nodeName==='A'&&node.hasAttribute('href'))node.setAttribute('rel','noopener noreferrer');});
   hooked.add(p);
  }
  return p;
 }
 const config={ALLOWED_TAGS:tags,ALLOWED_ATTR:allAttrs,ALLOW_DATA_ATTR:false,ALLOW_ARIA_ATTR:false,
  SANITIZE_DOM:true,SANITIZE_NAMED_PROPS:true,RETURN_TRUSTED_TYPE:false,
  ALLOWED_URI_REGEXP:/^(?:(?:https?|mailto|blob|data):|[^a-z]|[a-z+.-]+(?:[^a-z+.-:]|$))/i};
 const removedContent=p=>p.removed?.some(item=>item.attribute||item.element?.nodeName!=='BODY');
 function html(value,notice=false){
  const text=String(value??'');if(!bounded(text))return '<span role="note">Formatting needs review: content exceeds display limits.</span>';
  const p=purifier();if(!p)return escape(text);
  policyBlocked=false;const clean=p.sanitize(protectMath(text),config);
  const removed=policyBlocked||removedContent(p);
  return clean+(notice&&removed?'<span class="format-warning" role="note"> Some unsupported formatting was blocked.</span>':'');
 }
 function inspect(value){
  const text=String(value??''),codes=new Set();if(!bounded(text))return {safe:false,codes:['HTML_LIMIT']};
  if(root.MoraFormatParser?.parseFragment){
   const tree=root.MoraFormatParser.parseFragment(protectMath(text)),todo=[{node:tree,depth:0}];
   while(todo.length){const {node,depth}=todo.pop();if(depth>100){codes.add('HTML_DEPTH');continue;}
    if(node.tagName){
     if(node.namespaceURI!=='http://www.w3.org/1999/xhtml'||!tagSet.has(node.tagName))codes.add('HTML_TAG_BLOCKED');
     for(const a of node.attrs||[]){const check=attribute(node.tagName,a.name,a.value);if(a.namespace||!check.allowed||check.blocked)codes.add('HTML_ATTRIBUTE_BLOCKED');}
    }
    for(const child of node.childNodes||[])todo.push({node:child,depth:depth+1});
    if(node.content)todo.push({node:node.content,depth:depth+1});
   }
  }else{const p=purifier();if(!p)return {safe:false,codes:['HTML_POLICY_UNAVAILABLE']};html(text);if(policyBlocked||removedContent(p))codes.add('HTML_FORMATTING_BLOCKED');}
  return {safe:codes.size===0,codes:[...codes].sort()};
 }
 const delimiters=[{left:'$$',right:'$$',display:true},{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false},{left:'$',right:'$',display:false}];
 function mathOptions(extra={}){
  return Object.assign(Object.create(null),{delimiters:delimiters.map(x=>({...x})),throwOnError:false,strict:'ignore',output:'htmlAndMathml',
   maxExpand:1000,maxSize:30,macros:Object.create(null)},extra,{trust:false});
 }
 function clearMathFailure(host,kind){
  for(const child of [...(host.children||[])])if(child.getAttribute?.('data-mora-math-warning')===kind)child.remove();
 }
 function mathFailure(host,kind='inline'){
  clearMathFailure(host,kind);
  const doc=host.ownerDocument||root.document;if(!doc?.createElement)return;
  const note=doc.createElement('span');note.className='format-warning';note.setAttribute('role','note');
  note.setAttribute('data-mora-math-warning',kind);note.style.display='block';
  note.textContent='Some math could not be rendered. The original text is retained.';host.appendChild(note);
 }
 const pending=new WeakMap();
 const ignoredTags=new Set(['SCRIPT','NOSCRIPT','STYLE','TEXTAREA','PRE','CODE','OPTION']);
 const ignoredClasses=['katex','katex-error','mora-math-scope','mora-math-output','mq-math-display','mq-math-inline'];
 const displayInlineCmd=/\\(?:d?frac|cfrac|lim(?:sup|inf)?|sum|prod|coprod|i{1,3}nt|oint|binom|dbinom|bigcup|bigcap)(?![A-Za-z])/;
 const explicitMathStyle=/^\s*\\(?:displaystyle|textstyle|scriptstyle|scriptscriptstyle)(?![A-Za-z])/;
 function isDisplayInlineNode(node){
  for(let el=node;el&&el.nodeType===1;el=el.parentNode){
   if(el.getAttribute?.('data-mora-displaystyle-inline')==='1')return true;
  }
  return false;
 }
 function collectMath(target){
  const records=[],expressions=[];let size=0,visited=0;
  const maxSrc=root.MoraMathProtocol?.limits?.source||8192;
  const targetDisplayInline=isDisplayInlineNode(target);
  function walk(parent,displayInline){
   for(let node=parent.firstChild;node;){
    if(++visited>10000)throw Error('LIMIT');
    if(node.nodeType===3){
     const nodes=[];let text='';
     while(node?.nodeType===3){nodes.push(node);text+=node.textContent;node=node.nextSibling;}
     size+=text.length;if(size>131072)throw Error('LIMIT');
     const parts=root.MoraMathProtocol.split(text);
     if(parts.some(p=>p.latex!==undefined)){
      for(const part of parts)if(part.latex!==undefined){
       let latex=part.latex;
       if(displayInline&&!part.displayMode&&!explicitMathStyle.test(latex)&&displayInlineCmd.test(latex)&&latex.length+14<=maxSrc){
        latex='\\displaystyle '+latex;
        part.displayInline=true;
       }
       part.index=expressions.length;expressions.push({latex,displayMode:part.displayMode});
      }
      if(expressions.length>64)throw Error('LIMIT');records.push({nodes,text,parent,parts});
     }
    }else{
     const next=node.nextSibling;
     if(node.nodeType===1&&!ignoredTags.has(node.tagName)&&!ignoredClasses.some(c=>node.classList.contains(c))&&!node.hasAttribute('data-mora-math-warning')){
      walk(node,displayInline||node.getAttribute?.('data-mora-displaystyle-inline')==='1');
     }
     node=next;
    }
   }
  }
  walk(target,targetDisplayInline);return {records,expressions};
 }
 function recordsCurrent(records){return records.every(({nodes,text,parent})=>nodes.every((n,i)=>n.parentNode===parent&&(!i||nodes[i-1].nextSibling===n))&&nodes.map(n=>n.textContent).join('')===text);}
 function renderOne(target){
  const previous=pending.get(target);if(previous?.current())return previous.promise;
  previous?.cancel();clearMathFailure(target,'inline');
  if(!root.MoraMathProtocol||!root.MoraMathWorker){mathFailure(target);return Promise.resolve(false);}
  let data;try{data=collectMath(target);}catch{mathFailure(target);return Promise.resolve(false);}
  if(!data.expressions.length)return Promise.resolve(true);
  const ownerCurrent=root.MoraMathWorker.captureOwner();
  const current=()=>ownerCurrent()&&target.isConnected&&recordsCurrent(data.records);
  let job,cancelled=false;const state={current,cancel:()=>{cancelled=true;job?.cancel();}};pending.set(target,state);
  // V2 renderers assemble detached question trees and attach them synchronously.
  // Start in the next microtask, then require a connected/current target.
  state.promise=Promise.resolve().then(()=>{
   if(cancelled||!current())return {status:'CANCELLED'};
   job=root.MoraMathWorker.submit(data.expressions,{current});return job.promise;
  }).then(result=>{
   if(pending.get(target)!==state||!current()||result.status==='CANCELLED')return false;
   if(result.status!=='OK'){mathFailure(target);return false;}
   for(const record of data.records){
    const fragment=target.ownerDocument.createDocumentFragment();
    for(const part of record.parts){
     if(part.latex===undefined)fragment.appendChild(target.ownerDocument.createTextNode(part.text));
     else{
      const span=target.ownerDocument.createElement('span');
      if(part.displayInline)span.className='mora-math-di';
      span.innerHTML=result.output[part.index];
      fragment.appendChild(span);
     }
    }
    record.parent.insertBefore(fragment,record.nodes[0]);for(const node of record.nodes)node.remove();
   }
   return true;
  }).finally(()=>{if(pending.get(target)===state)pending.delete(target);});
  return state.promise;
 }
 function renderMath(host){
  if(!host)return Promise.resolve(false);
  const scopes=[host,...(host.querySelectorAll?.('.mora-math-scope')||[])];
  // Directory/review pages may contain many questions. Feed them gradually
  // instead of overflowing the bounded worker queue with one page scan.
  let cursor=0,complete=true;
  const run=async()=>{while(cursor<scopes.length){const target=scopes[cursor++];complete=(await renderOne(target))&&complete;}};
  const typed=[...(host.querySelectorAll?.('.mq-math-display,.mq-math-inline')||[])].map(node=>pending.get(node)?.promise).filter(Boolean);
  return Promise.all([run(),run(),...typed]).then(()=>complete);
 }
 function renderExpression(host,latex,{displayMode=true,strict=false,current:external=()=>true}={}){
  pending.get(host)?.cancel();host.textContent=latex;
  const ownerCurrent=root.MoraMathWorker?.captureOwner()||(()=>true);
  const source=host.firstChild,current=()=>ownerCurrent()&&host.isConnected&&host.firstChild===source&&host.textContent===latex&&external();
  if(!root.MoraMathWorker){mathFailure(host,'block');return Promise.resolve({status:'UNAVAILABLE'});}
  let job,cancelled=false;const state={current,cancel:()=>{cancelled=true;job?.cancel();}};pending.set(host,state);
  state.promise=Promise.resolve().then(()=>{
   if(cancelled||!current())return {status:'CANCELLED'};
   job=root.MoraMathWorker.submit([{latex,displayMode}],{current,strict});return job.promise;
  }).then(result=>{
   if(pending.get(host)!==state||!current()||result.status==='CANCELLED')return {status:'CANCELLED'};
   if(result.status==='OK')host.innerHTML=result.output[0];else mathFailure(host,'block');
   return result;
  }).finally(()=>{if(pending.get(host)===state)pending.delete(host);});
  return state.promise;
 }
 const api={html,inspect,protectMath,mathPattern,mathOptions,renderMath,renderExpression,mathFailure,attribute,styles,urlAllowed,tags:tags.slice()};
 root.MoraFormatting=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
