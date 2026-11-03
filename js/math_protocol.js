// Shared, non-executing math job contract; classic script in page and worker.
(function(root){
 'use strict';
 const limits=Object.freeze({source:8192,expressions:64,input:131072,output:262144,pool:2,queue:64,startup:5000,compute:2000,waiting:30000});
 const delimiters=[['$$','$$',true],['\\[','\\]',true],['\\(','\\)',false],['$','$',false]];
 // Delimiter/brace rules follow KaTeX's MIT-licensed auto-render splitter.
 // See vendor/katex/LICENSE. This scanner does not compile or execute LaTeX.
 function split(text){
  const parts=[];let offset=0,cursor=0;
  while(cursor<text.length){
   const delimiter=delimiters.find(([left])=>text.startsWith(left,cursor));
   if(!delimiter){cursor++;continue;}
   const [left,right,displayMode]=delimiter;let end=cursor+left.length,depth=0;
   for(;end<text.length;end++){
    if(depth<=0&&text.startsWith(right,end))break;
    if(text[end]==='\\')end++;else if(text[end]==='{')depth++;else if(text[end]==='}')depth--;
   }
   if(end>=text.length)break;
   if(cursor>offset)parts.push({text:text.slice(offset,cursor)});
   parts.push({latex:text.slice(cursor+left.length,end),displayMode,raw:text.slice(cursor,end+right.length)});
   cursor=end+right.length;offset=cursor;
  }
  if(offset<text.length)parts.push({text:text.slice(offset)});
  return parts;
 }
 function valid(expressions){
  return Array.isArray(expressions)&&expressions.length>0&&expressions.length<=limits.expressions&&
   expressions.every(x=>x&&typeof x.latex==='string'&&x.latex.length<=limits.source&&typeof x.displayMode==='boolean')&&
   expressions.reduce((sum,x)=>sum+x.latex.length,0)<=limits.input;
 }
 const api={limits,split,valid};root.MoraMathProtocol=api;
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(globalThis);
