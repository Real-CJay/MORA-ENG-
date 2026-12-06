// Content Studio formula palette. It edits only an explicitly selected content string.
(function(root){
 'use strict';
 function targetString(source,start,end){
  if(source.length>2097152||start>end)throw Error('Select a text position inside a valid JSON question.');
  const parsed=(root.MoraContentSchema?.parse||JSON.parse)(source);let i=0,found=null;
  const space=()=>{while(/\s/.test(source[i]||'')&&i<source.length)i++;};
  function string(path,key=false){const begin=i++;while(i<source.length){const ch=source[i++];if(ch==='\\'){i++;continue;}if(ch==='"')break;}
   const value=JSON.parse(source.slice(begin,i));if(!key&&start>=begin+1&&end<=i-1)found={path,begin:begin+1,end:i-1};return value;}
  function value(path,depth=0){if(depth>100)throw Error('JSON is too deeply nested.');space();
   if(source[i]==='"'){string(path);return;}
   if(source[i]==='{'){i++;space();const seen=new Set();if(source[i]==='}'){i++;return;}
    while(i<source.length){space();const key=string(path,true);if(seen.has(key))throw Error('Duplicate JSON fields must be fixed before insertion.');seen.add(key);space();i++;value([...path,key],depth+1);space();if(source[i++]==='}')return;}
   }else if(source[i]==='['){i++;space();if(source[i]===']'){i++;return;}let n=0;while(i<source.length){value([...path,n++],depth+1);space();if(source[i++]===']')return;}}
   else{const m=/^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:e[+\-]?\d+)?)/i.exec(source.slice(i));if(!m)throw Error('Fix the JSON before inserting.');i+=m[0].length;}
  }
  value([]);
  if(!found)throw Error('Place the cursor inside a question text or math string.');
  const at=path=>path.reduce((item,key)=>item?.[key],parsed),p=found.path,last=p.at(-1);let allowed=false,math=false;
  if(p[0]==='questions'&&Number.isInteger(p[1])){
   if(p.length===3&&['text','context','exp'].includes(last))allowed=true;
   if(p.length===4&&p[2]==='opts'&&Number.isInteger(last))allowed=true;
  }
  if(p[0]==='questions'||p[0]==='stimuli')for(let n=2;n<p.length;n++){
   if(!['body','explanation'].includes(p[n])||!Number.isInteger(p[n+1]))continue;
   const prefix=p.slice(2,n);
   if(prefix.length && !(prefix.length===2&&prefix[0]==='options'&&Number.isInteger(prefix[1])) &&
      !(prefix.length===3&&prefix[0]==='matching'&&['left','right'].includes(prefix[1])&&Number.isInteger(prefix[2])))continue;
   const block=at(p.slice(0,n+2));
   if(block?.type==='math'&&p.length===n+3&&['latex','value'].includes(last)){allowed=true;math=true;}
   if(block?.type==='text'&&p.length===n+3&&['text','value'].includes(last))allowed=true;
   if(block?.type==='table'&&p[n+2]==='rows'&&p.length===n+5&&Number.isInteger(last))allowed=true;
  }
  if(!allowed)throw Error('Insert into question text, an option, a table cell or a math block—not an ID, answer or setting.');
  const boundary=position=>{let j=found.begin;while(j<found.end){const ch=source[j];if(j===position)return true;j+=ch==='\\'?(source[j+1]==='u'?6:2):1;}return position===found.end;};
  if(!boundary(start)||!boundary(end))throw Error('Move the selection outside a JSON escape sequence.');
  return {math,path:p};
 }
 function insert(source,start,end,latex,display){
  const target=targetString(source,start,end),text=target.math?latex:display?'$$'+latex+'$$':'$'+latex+'$';
  const encoded=JSON.stringify(text).slice(1,-1),result=source.slice(0,start)+encoded+source.slice(end);
  JSON.parse(result);return {value:result,cursor:start+encoded.length,path:target.path};
 }
 function mount({host,textarea,current=()=>true}){
  const valid=()=>host.isConnected&&textarea.isConnected&&current();
  const node=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
  const box=node('details');box.className='math-authoring';const summary=node('summary','Math & symbol toolbar');box.append(summary);
  box.append(node('p','Choose a formula or type any supported KaTeX command. Place the JSON cursor in a question text or math string, then insert.'));
  const controls=node('div'),category=node('select'),search=node('input'),list=node('select');
  controls.className='math-authoring-controls';
  category.setAttribute('aria-label','Math category');search.setAttribute('aria-label','Find a math symbol or command');search.placeholder='Search: integral, matrix, alpha…';
  const all=root.MoraMathCatalogue?.examples||[],categories=[...new Set(all.map(x=>x.category))].sort();
  for(const name of ['All functions',...categories]){const option=node('option',name);option.value=name;category.append(option);}
  list.className='math-authoring-list';
  list.setAttribute('aria-label','Formula templates');list.size=7;
  const quick=node('div');quick.className='math-authoring-quick';quick.setAttribute('aria-label','Common formulas');
  controls.append(category,search);const count=node('p');count.className='math-authoring-count';box.append(quick,controls,count,list);
  const label=node('label','LaTeX expression'),input=node('textarea');label.className='math-authoring-latex';input.setAttribute('aria-label','LaTeX expression');input.value='\\frac{a}{b}';input.rows=3;
  label.append(input);box.append(label);
  const displayLabel=node('label'),display=node('input');displayLabel.className='math-authoring-toggle';display.type='checkbox';display.checked=true;displayLabel.append(display,document.createTextNode(' Display equation on its own line'));box.append(displayLabel);
  const preview=node('div'),status=node('p'),button=node('button','Insert equation into JSON');preview.className='mora-math-output math-authoring-preview';preview.setAttribute('aria-label','Equation preview');status.setAttribute('role','status');
  button.type='button';button.className='studio-ui-button studio-ui-primary math-authoring-insert';box.append(preview,button,status);
  const link=node('a','KaTeX supported-functions reference');link.className='math-authoring-link';link.href='https://katex.org/docs/supported.html';link.target='_blank';link.rel='noopener noreferrer';box.append(link);host.append(box);
  let ready=false,timer,generation=0;
  function invalidate(){ready=false;button.disabled=true;generation++;}
  async function render(){
   if(!valid())return;invalidate();const token=generation,latex=input.value,displayMode=display.checked;
   status.textContent='Rendering preview…';
   const result=await root.MoraFormatting.renderExpression(preview,latex,{displayMode,strict:true,
    current:()=>valid()&&token===generation&&input.value===latex&&display.checked===displayMode});
   if(!valid()||token!==generation)return;
   ready=result.status==='OK';button.disabled=!ready;
   status.textContent=ready?'Preview ready. Insert into a text or math string; validate the JSON afterward.':
    'Could not render this expression within the display limits. Check its syntax or simplify it; the source is retained.';
  }
  function filter(build=false){
   if(build!==true&&!valid())return;const q=search.value.trim().toLowerCase(),rows=all.filter(x=>(category.value==='All functions'||x.category===category.value)&&
    (!q||(x.category+' '+x.latex).toLowerCase().includes(q)));list.replaceChildren();
   for(const row of rows){const option=node('option',row.latex);option.value=row.latex;option.title=row.category+' · '+row.latex;list.append(option);}
   count.textContent=rows.length+' templates · '+all.length+' available offline. You can also type any supported command.';
  }
  for(const [label,latex] of [['Fraction','\\frac{a}{b}'],['Power','x^{n}'],['Root','\\sqrt{x}'],['Integral','\\int_a^b f(x)\\,dx'],['Matrix','\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}'],['Cases','f(x)=\\begin{cases}x^2&x\\ge0\\\\-x&x<0\\end{cases}']]){
   const preset=node('button',label);preset.type='button';preset.addEventListener('click',()=>{if(valid()){input.value=latex;render();}});quick.append(preset);
  }
  search.addEventListener('input',filter);category.addEventListener('change',filter);
  list.addEventListener('change',()=>{if(!valid())return;input.value=list.value;render();});
  input.addEventListener('input',()=>{invalidate();clearTimeout(timer);timer=setTimeout(render,120);});display.addEventListener('change',render);box.addEventListener('toggle',()=>{if(box.open)render();});
  button.addEventListener('click',()=>{
   if(!valid()||!ready)return;
   try{const result=insert(textarea.value,textarea.selectionStart,textarea.selectionEnd,input.value,display.checked);
    if(!valid())return;textarea.value=result.value;textarea.setSelectionRange(result.cursor,result.cursor);textarea.dispatchEvent(new Event('input',{bubbles:true}));
    textarea.focus();status.textContent='Equation inserted into the draft. Validate the JSON to apply it.';
   }catch(error){status.textContent=error.message;}
  });
  filter(true);render();return {close:()=>{invalidate();clearTimeout(timer);box.remove();}};
 }
 const api={mount,insert,targetString};root.MoraMathAuthoring=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
