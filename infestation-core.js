(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.XGCInfestationCore=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const weapons=[["m15-mod-0", "M15 Mod 0"], ["m10-breacher", "M10 Breacher"], ["mk-78", "MK.78"], ["jager-45", "Jäger 45"], ["vs-recon", "VS Recon"], ["ryden-45k", "Ryden 45K"], ["aarow-109", "AAROW 109"], ["knife", "Knife"], ["ak-27", "AK-27"], ["rk-9", "RK-9"], ["m8a1", "M8A1"], ["shadow-sk", "Shadow SK"], ["velox-5-7", "Velox 5.7"], ["mxr-17", "MXR-17"], ["razor-9mm", "Razor 9mm"], ["echo-12", "Echo 12"], ["arc-m1", "A.R.C. M1"], ["warden-308", "Warden 308"], ["x9-maverick", "X9 Maverick"], ["xm325", "XM325"], ["dravec-45", "Dravec 45"], ["coda-9", "CODA 9"], ["ds20-mirage", "DS20 Mirage"], ["akita", "Akita"], ["xr-3-ion", "XR-3 Ion"], ["carbon-57", "Carbon 57"], ["flatline-mk-ii", "Flatline MK.II"], ["m34-novaline", "M34 Novaline"], ["peacekeeper-mk1", "Peacekeeper Mk1"], ["mpc-25", "MPC-25"], ["sokol-545", "Sokol 545"], ["ballistic-knife", "Ballistic Knife"], ["kogot-7", "Kogot-7"], ["maddox-rfb", "Maddox RFB"], ["hawker-hx", "Hawker HX"], ["sturmwolf-45", "Sturmwolf 45"], ["egrt-17", "EGRT-17"], ["rev-46", "REV-46"], ["h311-saw", "H311-SAW"], ["gdl-havoc", "GDL Havoc"]].map(([id,name])=>Object.freeze({id,name}));
  const tiers=Object.freeze(['golden','bloodstone','doomsteel','infestation']);
  const keys=Object.freeze(['belt','relics','skins','toys','darkops','pap','camos','research','infestation']);
  const format='xgc-bo7-tracker-progress';
  const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  const object=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
  const entry=(id,tier)=>id+':'+tier;
  const ids=weapons.flatMap(w=>tiers.map(t=>entry(w.id,t)));
  const allowed=new Set(ids);
  function list(value,label){
    if(!Array.isArray(value)||value.length>100000||value.some(id=>typeof id!=='string'||id.length>256))throw Error('Invalid entries for '+label);
    if(new Set(value).size!==value.length)throw Error('Duplicate entries for '+label);
    return value.slice();
  }
  function createModel(initial=[]){
    let done=new Set(list(initial,'Infestation Grind'));
    function doomCount(){return weapons.filter(w=>done.has(entry(w.id,'doomsteel'))).length;}
    function eligible(id){return doomCount()>=30&&done.has(entry(id,'doomsteel'));}
    return {
      ids:()=>ids.slice(),read:()=>[...done],
      write(values){done=new Set(list(values,'Infestation Grind'));},
      has:(id,tier)=>done.has(entry(id,tier)),doomCount,eligible,
      set(id,tier,checked){
        const key=entry(id,tier);
        if(!allowed.has(key)||typeof checked!=='boolean')throw Error('Invalid weapon or camo');
        if(tier==='infestation'&&checked&&!eligible(id))throw Error('Infestation requires 30 Doomsteel weapons and Doomsteel on this weapon');
        checked?done.add(key):done.delete(key);
      },
      effective(){return [...done].filter(id=>allowed.has(id)&&(!id.endsWith(':infestation')||eligible(id.slice(0,-12))));},
      unknown:()=>[...done].filter(id=>!allowed.has(id))
    };
  }
  function validateSave(value){
    if(!object(value)||value.format!==format)throw Error('Not an XGC BO7 progress save');
    const plan=Object.create(null);
    if(value.version===1){
      if(!keys.includes(value.tracker))throw Error('Unknown legacy tracker');
      plan[value.tracker]=list(value.entries,value.tracker);
      return {plan,combined:false};
    }
    if(![2,3].includes(value.version)||value.tracker!=='all'||!object(value.trackers)||!Object.keys(value.trackers).length)throw Error('Unsupported or invalid combined save');
    for(const key of Object.keys(value.trackers)){
      if(!keys.includes(key))throw Error('Unknown category '+key+'; use a compatible newer tracker');
      plan[key]=list(value.trackers[key],key);
    }
    for(const key of keys)if(!own(plan,key))plan[key]=[];
    return {plan,combined:true};
  }
  function createSaveService(adapters){
    const retained=Object.create(null);
    function ready(key){const a=adapters[key];if(!a||typeof a.ids!=='function'||typeof a.read!=='function'||typeof a.write!=='function')throw Error(key+' tracker is not ready');return a;}
    function snapshot(){
      const trackers=Object.create(null);
      for(const key of keys){const a=ready(key),valid=new Set(a.ids());trackers[key]=[...new Set([...list(a.read(),key),...(retained[key]||[]).filter(id=>!valid.has(id))])];}
      return {format,version:3,tracker:'all',categoryCount:9,exportedAt:new Date().toISOString(),trackers};
    }
    function apply(value){
      const {plan,combined}=validateSave(value),affected=Object.keys(plan),before=Object.create(null),extraBefore=Object.create(null),known=Object.create(null),extra=Object.create(null);
      for(const key of affected){const a=ready(key),valid=new Set(a.ids());before[key]=list(a.read(),key);extraBefore[key]=(retained[key]||[]).slice();known[key]=plan[key].filter(id=>valid.has(id));extra[key]=plan[key].filter(id=>!valid.has(id));}
      const attempted=[];
      try{for(const key of affected){attempted.push(key);adapters[key].write(known[key]);retained[key]=extra[key];}}
      catch(error){const rollback=[];for(const key of attempted.reverse()){try{adapters[key].write(before[key]);retained[key]=extraBefore[key];}catch(e){rollback.push(key);}}if(rollback.length)throw Error('Import failed; rollback failed for '+rollback.join(', ')+'. Reload your backup. '+error.message);throw error;}
      return {combined,categories:affected.length,retained:affected.reduce((n,k)=>n+extra[k].length,0)};
    }
    return {snapshot,apply,validate:validateSave};
  }
  return Object.freeze({weapons:Object.freeze(weapons),tiers,keys,format,entry,createModel,validateSave,createSaveService});
});
