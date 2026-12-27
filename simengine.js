/* Teaching simulation engine: animated cursor, menus, dialogs, step cards, speed and step control. */
(function(){
'use strict';
const STOP={stop:1};
const CURSOR='<svg width="28" height="28" viewBox="0 0 28 28"><path d="M3 2 L3 22 L8.5 17 L12 25 L16 23.3 L12.5 15.5 L20 15.5 Z" fill="#111" stroke="#fff" stroke-width="2"/></svg><span class="rip"></span>';
const PENCIL='<svg width="28" height="28" viewBox="0 0 28 28"><path d="M4 24 L7 17 L20 4 L24 8 L11 21 Z" fill="#c9953d" stroke="#3B1C28" stroke-width="1.5"/><path d="M4 24 L7 17 L11 21 Z" fill="#3B1C28"/></svg><span class="rip"></span>';
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
window.SIMS=[];
window.Sim=function(id,cfg){
  const root=document.getElementById(id);if(!root)return null;
  const stage=root.querySelector('.sim-stage');
  let cur=root.querySelector('.sim-cursor');if(!cur){cur=document.createElement('div');cur.className='sim-cursor';cur.innerHTML=cfg.pencil?PENCIL:CURSOR;root.appendChild(cur)}
  let menu=root.querySelector('.sim-menu');if(!menu){menu=document.createElement('div');menu.className='sim-menu';root.appendChild(menu)}
  let dlg=root.querySelector('.sim-dialog');if(!dlg){dlg=document.createElement('div');dlg.className='sim-dialog';root.appendChild(dlg)}
  const ctrl=root.querySelector('.sim-ctrl');
  ctrl.innerHTML='<button class="play" type="button">▶ تشغيل</button><button type="button" data-a="prev" title="الخطوة السابقة">→</button><button type="button" data-a="next" title="الخطوة التالية">←</button><button type="button" data-a="restart" title="إعادة من البداية">↺</button><select aria-label="السرعة"><option value="0.5">٠٫٥×</option><option value="1" selected>١×</option><option value="1.5">١٫٥×</option><option value="2">٢×</option></select><span class="sc"></span>';
  const playB=ctrl.querySelector('.play'),sc=ctrl.querySelector('.sc'),sel=ctrl.querySelector('select');
  const P=cfg.prefix;const card=document.getElementById(P+'-card'),list=document.getElementById(P+'-list'),title=document.getElementById(P+'-t');
  const S=cfg.steps;let i=0,speed=1,tok={dead:true},auto=false,running=false,cx=40,cy=40;
  sel.onchange=()=>speed=+sel.value;
  if(list){list.innerHTML=S.map((s,k)=>`<button type="button" title="${s.t}">${AR(k+1)}</button>`).join('');list.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=[...list.children].indexOf(b);stopAuto();go(k,true)}}
  function showCard(k){const s=S[k];if(title)title.textContent=AR(k+1)+'. '+s.t;
    if(card)card.innerHTML=`<div><b>الهدف</b><span>${s.goal}</span></div><div><b>الأداة</b><span>${s.tool||'—'}</span></div><div><b>الإجراء</b><span>${s.act}</span></div><div><b>النتيجة</b><span>${s.res}</span></div>`;
    if(list)[...list.children].forEach((b,j)=>b.classList.toggle('on',j===k));sc.textContent=`الخطوة ${AR(k+1)} من ${AR(S.length)}`;
    document.dispatchEvent(new CustomEvent('simstep',{detail:{id,k,step:s}}))}
  function rel(el){const r=el.getBoundingClientRect(),R=root.getBoundingClientRect();return{x:r.left-R.left,y:r.top-R.top,w:r.width,h:r.height}}
  function setCur(x,y){cx=x;cy=y;cur.style.left=x+'px';cur.style.top=y+'px'}
  const ctx={
    root,stage,
    get dead(){return tok.dead},
    async wait(ms){const t=tok;await new Promise(r=>setTimeout(r,ms/speed));if(t.dead)throw STOP},
    async tween(ms,fn){const t=tok;const t0=performance.now();await new Promise(res=>{(function f(now){if(t.dead)return res();const k=Math.min(1,(now-t0)/(ms/speed));fn(ease(k),k);if(k<1)requestAnimationFrame(f);else res()})(t0)});if(t.dead)throw STOP},
    async to(x,y,ms=550){const x0=cx,y0=cy;const d=Math.hypot(x-x0,y-y0);ms=Math.min(ms,180+d*1.1);await ctx.tween(ms,e=>setCur(x0+(x-x0)*e,y0+(y-y0)*e))},
    jump(x,y){setCur(x,y)},
    async click(){cur.classList.remove('click');void cur.offsetWidth;cur.classList.add('click');await ctx.wait(260)},
    stagePt(px,py){const r=rel(stage);return[r.x+px*r.w,r.y+py*r.h]},
    svgPt(svg,x,y){const m=svg.getScreenCTM();if(!m)return[cx,cy];const R=root.getBoundingClientRect();const p=svg.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(m);return[q.x-R.left,q.y-R.top]},
    elPt(el,fx=.5,fy=.5){const r=rel(el);return[r.x+r.w*fx,r.y+r.h*fy]},
    async toEl(el,fx,fy,ms){const p=ctx.elPt(el,fx,fy);await ctx.to(p[0],p[1],ms)},
    async tool(t){const b=root.querySelector(`.sim-tools b[data-t="${t}"]`);if(!b)return;await ctx.toEl(b);await ctx.click();ctx.setTool(t)},
    setTool(t){root.querySelectorAll('.sim-tools b').forEach(x=>x.classList.toggle('on',x.dataset.t===t))},
    async menu(top,items,pick){const m=root.querySelector(`.sim-bar span[data-m="${top}"]`);if(!m)return;await ctx.toEl(m);await ctx.click();m.classList.add('on');
      const r=rel(m);menu.style.left=r.x+'px';menu.style.top=(r.y+r.h+2)+'px';menu.innerHTML=items.map(it=>{const [a,k]=Array.isArray(it)?it:[it,''];return `<div>${a}<em>${k}</em></div>`}).join('');menu.style.display='block';
      await ctx.wait(250);const el=menu.children[pick];if(el){await ctx.toEl(el,.3,.5,450);el.classList.add('hl');await ctx.wait(200);await ctx.click()}menu.style.display='none';m.classList.remove('on')},
    closeMenu(){menu.style.display='none';root.querySelectorAll('.sim-bar span.on').forEach(x=>x.classList.remove('on'))},
    dialog(title,rows,okText='OK'){dlg.innerHTML=`<h5>${title}</h5>`+rows.map((r,k)=>r.chk!==undefined?`<div class="f"><span>${r.l}</span><span><i class="chk${r.chk?' on':''}" data-k="${k}"></i></span></div>`:`<div class="f"><span>${r.l}</span><span class="v" data-k="${k}">${r.v||''}</span></div>`).join('')+`<div class="ok"><span class="c">Cancel</span><span class="okb">${okText}</span></div>`;dlg.style.display='block';return dlg},
    async typeIn(k,text){const v=dlg.querySelector(`.v[data-k="${k}"]`);if(!v)return;await ctx.toEl(v,.8,.5,400);await ctx.click();dlg.querySelectorAll('.v').forEach(x=>x.classList.remove('focus'));v.classList.add('focus');v.textContent='';for(const ch of String(text)){v.textContent+=ch;await ctx.wait(70)}v.classList.remove('focus')},
    async check(k){const c=dlg.querySelector(`.chk[data-k="${k}"]`);if(!c)return;await ctx.toEl(c);await ctx.click();c.classList.add('on')},
    async ok(){const b=dlg.querySelector('.okb');if(b){await ctx.toEl(b);await ctx.click()}dlg.style.display='none'},
    closeDialog(){dlg.style.display='none'},
    async typeText(el,text,ms=45){el.textContent='';for(const ch of String(text)){el.textContent+=ch;await ctx.wait(ms)}}
  };
  function resetAll(){ctx.closeMenu();ctx.closeDialog();cfg.reset&&cfg.reset(ctx)}
  async function go(k,run){tok.dead=true;tok={dead:false};i=Math.max(0,Math.min(S.length-1,k));resetAll();
    for(let j=0;j<i;j++){try{S[j].end&&S[j].end(ctx)}catch(e){console.error(e)}}
    showCard(i);
    if(!run){if(cfg.preview)cfg.preview(ctx,i);return}
    running=true;try{await S[i].run(ctx)}catch(e){if(e!==STOP)console.error(e);running=false;return}
    running=false;ctx.closeMenu();
    if(auto&&!tok.dead){if(i<S.length-1){await new Promise(r=>setTimeout(r,900/speed));if(auto&&!tok.dead)go(i+1,true)}else stopAuto()}}
  function stopAuto(){auto=false;playB.textContent='▶ تشغيل'}
  function toggle(){if(auto||running){stopAuto();tok.dead=true;running=false;playB.textContent='▶ استكمال';return}auto=true;playB.textContent='❚❚ إيقاف';go(i,true)}
  playB.onclick=toggle;
  ctrl.querySelector('[data-a=next]').onclick=()=>{stopAuto();go(Math.min(S.length-1,i+1),true)};
  ctrl.querySelector('[data-a=prev]').onclick=()=>{stopAuto();go(i-1,true)};
  ctrl.querySelector('[data-a=restart]').onclick=()=>{stopAuto();auto=true;playB.textContent='❚❚ إيقاف';go(0,true)};
  const api={id,root,toggle,stop(){stopAuto();tok.dead=true;running=false},init(){setCur(30,30);go(0,false)},go,get i(){return i}};
  // mark completed steps so "next" moves forward after a step finishes
  const origRun=S.map(s=>s.run);S.forEach((s,k)=>{s.run=async c=>{s.__done=false;await origRun[k](c);s.__done=true}});
  window.SIMS.push(api);api.init();return api;
};
window.Sim.STOP=STOP;
})();
