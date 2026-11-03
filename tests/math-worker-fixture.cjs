// Node bridge runs the actual classic browser worker in an isolated thread.
const {Worker}=require('node:worker_threads'),path=require('node:path');
const root=path.resolve(__dirname,'..');
function install(w,{limits,WorkerClass}={}){
 w.TextEncoder=TextEncoder;
 w.eval(require('node:fs').readFileSync(path.join(root,'js/math_protocol.js'),'utf8'));
 if(limits)w.MoraMathProtocol={...w.MoraMathProtocol,limits:{...w.MoraMathProtocol.limits,...limits}};
 w.Worker=WorkerClass||class{
  constructor(){
   this.worker=new Worker(`const {parentPort,workerData}=require('node:worker_threads'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
    const context=vm.createContext({TextEncoder,URL});context.self=context;context.location={href:'https://synthetic.invalid/js/math_worker.js?v=151'};
    context.importScripts=(...urls)=>{for(const url of urls)vm.runInContext(fs.readFileSync(path.resolve(workerData,'js',url.split('?')[0]),'utf8'),context);};
    context.postMessage=data=>parentPort.postMessage(data);parentPort.on('message',data=>context.onmessage({data}));
    vm.runInContext(fs.readFileSync(path.join(workerData,'js/math_worker.js'),'utf8'),context);`,{eval:true,workerData:root});
   this.worker.on('message',data=>this.onmessage?.({data}));this.worker.on('error',()=>this.onerror?.());
  }
  postMessage(data){this.worker.postMessage(data);}
  terminate(){this.worker.terminate();}
 };
 w.eval(require('node:fs').readFileSync(path.join(root,'js/math_worker_client.js'),'utf8'));
 const close=w.close.bind(w);w.close=()=>{w.MoraMathWorker.cancelAll();close();};
}
async function waitFor(predicate){for(let n=0;n<200;n++){if(predicate())return;await new Promise(r=>setTimeout(r,20));}throw Error('Synthetic render did not settle');}
module.exports={install,waitFor};
