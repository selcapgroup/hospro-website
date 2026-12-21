/* Estee dashboard runtime: serves the snapshot from Firestore to the dashboard code (same API as the Claude version). */
(function(){
  const S={datasets:{},calcs:{},draws:{},onData:[],params:{},cache:{},ready:false};
  const pal=['#2f6fb5','#d9822b','#2e9e6b','#9b59b6','#c0392b','#7f8c8d'];
  function compute(id,stack){
    if(id in S.cache)return S.cache[id];
    if(S.datasets[id]){return S.cache[id]={status:'ok',data:S.datasets[id],columns:Object.keys(S.datasets[id][0]||{})};}
    const c=S.calcs[id];
    if(!c)return {status:S.ready?'missing':'loading',data:[]};
    const ins=c.inputs.map((i)=>compute(i));
    if(ins.some((r)=>r.status==='loading'))return {status:'loading',data:null};
    if(ins.some((r)=>r.status!=='ok'))return S.cache[id]={status:'error',data:null,message:'An input is missing'};
    try{const v=c.fn(...ins.map((r)=>r.data));return S.cache[id]={status:'ok',data:v};}
    catch(e){console.error(id,e);return S.cache[id]={status:'error',data:null,message:String(e)};}
  }
  function render(){
    S.cache={};
    S.onData.forEach((f)=>{try{f();}catch(e){console.error(e);}});
    for(const name in S.draws){document.querySelectorAll('[data-draw="'+name+'"]').forEach((el)=>{
      if(el.closest('[hidden]'))return;
      try{S.draws[name](el);}catch(e){console.error('draw '+name,e);}
      if(S.ready)el.classList.remove('dash-skeleton');});}
  }
  let pending=false;const schedule=()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;render();});};
  window.dash={
    colors:pal,
    calc:(id,o)=>{S.calcs[id]=o;},
    loader:()=>{},
    draw:(name,fn)=>{if(fn===undefined){schedule();return;}S.draws[name]=fn;},
    data:(id)=>compute(id),
    onData:(fn)=>{S.onData.push(fn);},
    params:()=>Object.assign({},S.params),
    setParams:(o)=>{for(const k in o){if(o[k]==null)delete S.params[k];else S.params[k]=o[k];}
      const q=new URLSearchParams(S.params).toString();history.replaceState(null,'',location.pathname+(q?'?'+q:'')+location.hash);schedule();},
    resetParams:()=>{S.params={};schedule();},
    setLink:(t)=>{history.replaceState(null,'',location.pathname+location.search+'#'+t);},
    refresh:()=>{}
  };
  new URLSearchParams(location.search).forEach((v,k)=>{S.params[k]=v;});
  window.esteeLoad=(snapshot)=>{S.datasets=snapshot.datasets||{};S.ready=true;schedule();};
  new MutationObserver((ms)=>{if(ms.some((m)=>m.attributeName==='hidden'))schedule();}).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['hidden']});
  let w=window.innerWidth;window.addEventListener('resize',()=>{if(Math.abs(window.innerWidth-w)>20){w=window.innerWidth;schedule();}});
})();
