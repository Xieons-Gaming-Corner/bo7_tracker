(()=>{'use strict';
const $=id=>document.getElementById(id),api=window.XGCProgress,meta=window.XGCDashboardMeta;
const keys=['belt','relics','skins','toys','darkops','camos'];
if(!meta||keys.some(k=>!api[k]))throw Error('Dashboard: tracker data unavailable');
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
function count(key,filter=()=>true){const ids=[...new Set(api[key].ids())].filter(filter),owned=new Set(api[key].read());return {done:ids.filter(id=>owned.has(id)).length,total:ids.length};}
const complete=s=>s.total>0&&s.done===s.total;
function snapshot(){
 const categories=keys.map(key=>({key,...count(key,key==='darkops'?id=>!meta.beta.includes(id):()=>true)}));
 const total=categories.reduce((s,c)=>({done:s.done+c.done,total:s.total+c.total}),{done:0,total:0});
 const best=count('relics',id=>id!=='relic-mrpeeks'),pap=count('camos');
 const missing=meta.skins.filter(s=>s.name==='Memento Mori'&&api.skins.ids().includes(s.id)&&!new Set(api.skins.read()).has(s.id));
 const mori=count('skins',id=>meta.skins.some(s=>s.id===id&&s.name==='Memento Mori'));
 const challenges=count('darkops',id=>!meta.beta.includes(id)&&!meta.master.includes(id));
 const master=count('darkops',id=>meta.master.includes(id));
 return {categories,total,best,pap,mori,missing,challenges,master,achieved:complete(total)&&complete(best)&&complete(pap)&&complete(master)};
}
const style=make('style');style.textContent='#dashboard{margin:24px 0;padding:20px;border:1px solid var(--line);border-radius:16px;background:var(--panel)}#dashboard h2{font-size:1.4rem}#dashboard h3{margin:0 0 8px}#dashboard .dashboard-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin:16px 0}#dashboard .dashboard-card{padding:16px;border:1px solid var(--line);border-radius:12px;background:var(--bg)}#dashboard .dashboard-card.achieved{border-color:#7be0b5}#dashboard .dashboard-hero{border:2px solid var(--accent)}#dashboard .dashboard-percent{font-size:1.4rem;font-weight:750;color:var(--accent)}#dashboard details{margin-left:0}#dashboard p{margin:8px 0}#dashboard progress{display:block}';document.head.append(style);
const root=make('section');root.id='dashboard';root.setAttribute('aria-labelledby','dashboard-title');const title=make('h2','Overall Dashboard');title.id='dashboard-title';root.append(title,make('p','Every required entry contributes to your overall progress. This is a custom XGC goal, not an official in-game achievement.'));
const hero=make('div'),grid=make('div',undefined,'dashboard-grid'),milestones=make('div',undefined,'dashboard-grid');
root.append(hero,make('h3','Tracker completion'),grid,make('h3','Linked rewards and milestones'),milestones);
root.append(make('p','Linked universal rewards and milestone summaries reuse the work already counted above; they do not add duplicate entries. All relics, including Mister Peeks, are required for Zombie Master. The expired beta Dark Ops card and PaP ability notes / hide preferences do not count.'));
const note=make('p','Optional: If you manage to prove you’re a zombie-slaying god in the eyes of XGC by completing EVERYTHING we track (with the exception of the beta Dark Ops card), you will get a custom role, if you want it, in the XGC Discord—provided you can prove via video proof that you indeed have all of the requirements. Alternatively, you can arrange to have Xieon join your game and show him you have everything.','notice');
const link=make('a','XGC Discord');link.href='https://discord.gg/Xieon';link.target='_blank';link.rel='noopener noreferrer';root.append(note,link);
document.querySelector('nav[aria-label="Tracker mode"]').before(root);
const labels={belt:'Wrestling Belt weapon requirements',relics:'All relic unlocks',skins:'Operator skins and unlocks',toys:'Super Easter Egg toys',darkops:'Active Dark Ops + mastery reward',camos:'Map camos'};
function card(parent,name,s,detail,achieved=complete(s)){
 const n=make('article',undefined,'dashboard-card'+(achieved?' achieved':''));n.append(make('h3',name));
 const pct=s.total?s.done/s.total*100:0;
 n.append(make('span',`${achieved?'100':Math.min(99.9,pct).toFixed(1)}%`,'dashboard-percent'));
 const bar=make('progress');bar.max=s.total||1;bar.value=s.done;bar.setAttribute('aria-label',name+' completion');n.append(bar,make('p',`${s.done}/${s.total} completed · ${Math.max(0,s.total-s.done)} remaining`),make('p',achieved?'Achieved':'In progress'));
 if(detail)n.append(make('p',detail));parent.append(n);return n;
}
let last='';function draw(force=false){const s=snapshot(),signature=JSON.stringify(s);if(!force&&signature===last)return;last=signature;hero.replaceChildren();grid.replaceChildren();milestones.replaceChildren();
 card(hero,'XGC Zombie Master Achievement Progress',s.total,'Complete every required tracker entry and linked reward milestone.',s.achieved).classList.add('dashboard-hero');
 s.categories.forEach(c=>card(grid,labels[c.key],c,c.key==='darkops'?'Includes the manually tracked mastery reward; beta excluded.':''));
 card(milestones,'PaP 4 universal camo',s.pap,`${s.pap.total-s.pap.done} map camos remaining.`);
 card(milestones,'Best Friends universal camo',s.best,`${s.best.total-s.best.done} required relics remaining. Mister Peeks excluded for this reward only.`);
 card(milestones,'Dark Ops mastery challenge milestone',{done:Math.min(15,s.challenges.done),total:15},`${Math.max(0,15-s.challenges.done)} challenges to reach 15. The existing tracker does not verify which challenges count in-game. Mastery reward ${complete(s.master)?'marked obtained':'not yet marked obtained'}; check it after receiving it.`);
 card(milestones,'Memento Mori skins',s.mori,s.missing.length?`${s.missing.length} operator-specific boss-rush completions remaining: ${s.missing.map(x=>x.operator).join(', ')}.`:'All tracked Memento Mori skins collected.');
}
let pending=false;function schedule(){if(pending)return;pending=true;queueMicrotask(()=>{pending=false;draw();});}
keys.forEach(k=>{const write=api[k].write;api[k].write=function(...args){const result=write.apply(this,args);schedule();return result;};});
document.addEventListener('change',schedule);document.addEventListener('click',schedule);window.addEventListener('xgc-progress-restored',schedule);window.addEventListener('pageshow',schedule);
window.XGCDashboard={snapshot,refresh:()=>draw(true)};draw();
})();