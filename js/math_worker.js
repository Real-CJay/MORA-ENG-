// Only this same-origin classic worker compiles untrusted mathematical source.
'use strict';
const assetVersion=new URL(self.location.href).searchParams.get('v')||'151';
importScripts('./math_protocol.js?v='+encodeURIComponent(assetVersion),'../vendor/katex/katex.min.js?v='+encodeURIComponent(assetVersion));
self.onmessage=event=>{
 const {id,expressions,strict}=event.data||{},protocol=self.MoraMathProtocol;
 if(!Number.isSafeInteger(id)||!protocol.valid(expressions)){self.postMessage({id,status:'INPUT_LIMIT'});return;}
 // No caller options/macros/trust settings cross this boundary.
 const macros=Object.create(null),output=[];let bytes=0;
 try{
  for(const expression of expressions){
   const html=katex.renderToString(expression.latex,{displayMode:expression.displayMode,throwOnError:strict===true,
    trust:false,strict:'ignore',output:'htmlAndMathml',maxExpand:1000,maxSize:30,macros});
   bytes+=new TextEncoder().encode(html).length;
   if(bytes>protocol.limits.output){self.postMessage({id,status:'OUTPUT_LIMIT'});return;}
   output.push(html);
  }
  self.postMessage({id,status:'OK',output});
 }catch{self.postMessage({id,status:'RENDER_FAILED'});}
};
self.postMessage({status:'READY'});
