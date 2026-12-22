let T=null,asr=null,cur='';
const LIB='https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js';
self.onmessage=async e=>{const d=e.data;try{
 if(d.t==='load'){if(asr&&cur===d.id){postMessage({t:'ready'});return}
  postMessage({t:'st',s:'lib'});if(!T){T=await import(LIB);T.env.allowLocalModels=false;try{T.env.backends.onnx.wasm.numThreads=1}catch(_){}}
  const F={};asr=null;
  asr=await T.pipeline('automatic-speech-recognition',d.id,{dtype:'q8',device:'wasm',progress_callback:p=>{if(p.file&&p.total){F[p.file]=[p.loaded||0,p.total];let a=0,b=0;for(const k in F){a+=F[k][0];b+=F[k][1]}postMessage({t:'pr',a,b})}}});
  cur=d.id;postMessage({t:'st',s:'warm'});await asr(new Float32Array(16000),{language:'arabic',task:'transcribe'});postMessage({t:'ready'})}
 else if(d.t==='asr'){const s=Date.now();const o=await asr(d.a,{language:'arabic',task:'transcribe'});postMessage({t:'txt',id:d.id,txt:(o.text||'').trim(),ms:Date.now()-s})}
}catch(err){postMessage({t:'err',m:String(err&&err.message||err)})}};
