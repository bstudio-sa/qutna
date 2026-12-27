(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const NS='http://www.w3.org/2000/svg';
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function tween(ms,fn,tok){return new Promise(res=>{const t0=performance.now();(function f(now){if(tok&&tok.dead)return res(false);const k=Math.min(1,(now-t0)/ms);fn(ease(k));if(k<1)requestAnimationFrame(f);else res(true)})(t0)})}
const svgCache={};const loadSVG=n=>svgCache[n]||(svgCache[n]=fetch('assets/'+n).then(r=>r.text()).catch(()=>''));
function el(tag,attrs={},html){const e=document.createElement(tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e}
function pressGroup(bs,on){bs.forEach(b=>b.setAttribute('aria-pressed',b===on))}
function parsePath(d){const t=d.match(/[MLHVQCZmlhvqcz]|-?\d*\.?\d+(?:e-?\d+)?/g);let i=0,cmd='',x=0,y=0,sx=0,sy=0;const segs=[];const num=()=>parseFloat(t[i++]);
  while(i<t.length){if(/[A-Za-z]/.test(t[i]))cmd=t[i++];
    switch(cmd){case'M':x=num();y=num();sx=x;sy=y;segs.push(['M',x,y]);cmd='L';break;case'L':x=num();y=num();segs.push(['L',x,y]);break;case'H':x=num();segs.push(['L',x,y]);break;case'V':y=num();segs.push(['L',x,y]);break;
      case'Q':{const a=num(),b=num();x=num();y=num();segs.push(['Q',a,b,x,y]);break}case'C':{const a=num(),b=num(),c=num(),e=num();x=num();y=num();segs.push(['C',a,b,c,e,x,y]);break}
      case'Z':case'z':segs.push(['Z']);x=sx;y=sy;cmd='';break;default:i++}}return segs}
function flowerPts(off,C,r){const pts=[];for(let k=0;k<360;k++){const a=k*Math.PI/180;let best=0;for(const c of C){const ux=Math.cos(a),uy=Math.sin(a);const b=ux*c[0]+uy*c[1];const disc=b*b-(c[0]*c[0]+c[1]*c[1]-(r+off)*(r+off));if(disc>=0)best=Math.max(best,b+Math.sqrt(disc))}pts.push([best*Math.cos(a),best*Math.sin(a)])}return pts}
function smooth(p,n){let q=p;for(let k=0;k<n;k++)q=q.map((v,i)=>{const a=q[(i+q.length-1)%q.length],b=q[(i+1)%q.length];return[(a[0]+2*v[0]+b[0])/4,(a[1]+2*v[1]+b[1])/4]});return q}
const toD=(p,s=1,ox=0,oy=0)=>'M'+p.map(v=>(ox+v[0]*s).toFixed(2)+' '+(oy+v[1]*s).toFixed(2)).join('L')+'Z';
const FC=[...Array(5)].map((_,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;return[25*Math.cos(a),25*Math.sin(a)]});

/* ============ presenter tab ============ */
const chan=(()=>{try{return new BroadcastChannel('qutna-deck')}catch(e){return null}})();
function send(m){try{chan&&chan.postMessage(m)}catch(e){}try{localStorage.setItem('qutna:msg',JSON.stringify({...m,ts:Date.now()}))}catch(e){}}
function onMsg(fn){if(chan)chan.onmessage=e=>fn(e.data);window.addEventListener('storage',e=>{if(e.key==='qutna:msg'&&e.newValue){try{fn(JSON.parse(e.newValue))}catch(err){}}})}
const blocks=$$('main [data-n]');
const titleOf=b=>((b.querySelector('h1,h2,h3,h4')||{}).textContent||'').replace(/\s+/g,' ').trim();
const chOf=b=>{const c=b.closest('.ch');return c?c.dataset.nav:''};
if(location.hash==='#presenter'){
  const info=blocks.map(b=>({t:chOf(b),n:b.dataset.n,h:titleOf(b)}));
  document.body.style.overflow='auto';
  document.body.innerHTML=`<style>#pp{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:24px;padding:28px;min-height:100vh;background:#2A1A20;color:#F5EEE5;font-family:"IBM Plex Sans Arabic"}#pp h1{font:500 30px "Readex Pro";color:#F0CE83;margin:6px 0 14px}#pp .n{font-size:24px;line-height:1.8;background:#3a2830;border-radius:14px;padding:22px}#pp .b{background:#3a2830;border-radius:14px;padding:18px}#pp .tm{font:600 54px ui-monospace,Consolas,monospace;color:#F0CE83}#pp button{background:#783B50;color:#fff;border:0;border-radius:999px;padding:12px 20px;font:500 17px "Readex Pro";min-height:50px}#pp .row{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}#pp .k{color:#d6bcc4;font-size:15px}#pp .side{display:grid;gap:14px;align-content:start}</style>
  <div id="pp"><div><div class="k" id="a"></div><h1 id="b"></h1><div class="n" id="c"></div></div><div class="side"><div class="b"><div class="k">المؤقت</div><div class="tm" id="tm">00:00</div><div class="row"><button id="ts">إيقاف/تشغيل</button><button id="tr">تصفير</button></div><div class="k" id="bud"></div></div><div class="b"><div class="k">التالي</div><h3 id="nx" style="font:500 21px Readex Pro;margin-top:6px"></h3></div><div class="row"><button id="pv">→ السابق</button><button id="nxB">التالي ←</button></div><p class="k">يتزامن هذا التبويب مع الموقع المفتوح في التبويب الآخر: التمرير هناك يحدّث الملاحظات هنا.</p></div></div>`;
  let i=0;const tot=info.reduce((a,x)=>a+((NOTES[x.n]||{}).m||0),0);
  const show=k=>{i=Math.max(0,Math.min(info.length-1,k));const x=info[i],nt=NOTES[x.n]||{t:'—'};$('#a').textContent=`${AR(i+1)} / ${AR(info.length)} · ${x.t}${nt.m?' · '+AR(nt.m)+' د':''}`;$('#b').textContent=x.h;$('#c').textContent=nt.t;$('#nx').textContent=info[i+1]?info[i+1].h:'النهاية';let s=0;for(let j=0;j<i;j++)s+=(NOTES[info[j].n]||{}).m||0;$('#bud').textContent=`المخطط حتى هنا: ${AR(s)} من ${AR(tot)} دقيقة`};
  let t0=Date.now(),run=true,acc=0;setInterval(()=>{const s=Math.floor((acc+(run?Date.now()-t0:0))/1000);$('#tm').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},500);
  $('#ts').onclick=()=>{if(run){acc+=Date.now()-t0;run=false}else{t0=Date.now();run=true}};$('#tr').onclick=()=>{acc=0;t0=Date.now()};
  $('#pv').onclick=()=>{show(i-1);send({cmd:'go',i})};$('#nxB').onclick=()=>{show(i+1);send({cmd:'go',i})};
  document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='PageDown'){show(i+1);send({cmd:'go',i})}if(e.key==='ArrowRight'||e.key==='PageUp'){show(i-1);send({cmd:'go',i})}});
  onMsg(m=>{if(m&&m.cmd==='at')show(m.i)});show(0);send({cmd:'hello'});return;
}

/* ============ scroll journey ============ */
const chs=$$('.ch[data-nav]');const nav=$('#nav');
chs.forEach(c=>{const a=el('a',{href:'#'+c.id},c.dataset.nav);a.onclick=()=>{nav.classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false')};nav.appendChild(a)});
$('#menuBtn').onclick=()=>{const o=nav.classList.toggle('open');$('#menuBtn').setAttribute('aria-expanded',o)};
let cur=-1,curCh=-1,notesOn=false;
function renderNotes(){const b=blocks[Math.max(0,cur)];const n=NOTES[b.dataset.n]||{t:'—'};$('#notesP').innerHTML=`<h4>ملاحظات المحاضِرة · ${chOf(b)}${n.m?' · '+AR(n.m)+' د':''}</h4><div></div>`;$('#notesP div').textContent=n.t}
function toggleNotes(){notesOn=!notesOn;$('#notesP').classList.toggle('on',notesOn);$('#notesBtn').setAttribute('aria-pressed',notesOn);if(notesOn)renderNotes()}
function update(){const y=innerHeight*.38;let ci=0;chs.forEach((c,i)=>{if(c.getBoundingClientRect().top<=y)ci=i});
  if(ci!==curCh){curCh=ci;$$('#nav a').forEach((a,i)=>{a.classList.toggle('on',i===ci);if(i===ci)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});$('#curSec').textContent=chs[ci].dataset.nav}
  let bi=0;blocks.forEach((b,i)=>{if(b.getBoundingClientRect().top<=y)bi=i});if(bi!==cur){cur=bi;if(notesOn)renderNotes();send({cmd:'at',i:cur})}
  const h=document.documentElement,mx=h.scrollHeight-innerHeight;$('#progB').style.width=(mx>0?h.scrollTop/mx*100:0)+'%'}
let rq=0;addEventListener('scroll',()=>{if(!rq)rq=requestAnimationFrame(()=>{rq=0;update()})},{passive:true});addEventListener('resize',update);
function goBlock(i){i=Math.max(0,Math.min(blocks.length-1,i));blocks[i].scrollIntoView({behavior:'smooth',block:'start'})}
onMsg(m=>{if(!m)return;if(m.cmd==='go')goBlock(m.i);if(m.cmd==='hello')send({cmd:'at',i:cur})});
$('#notesBtn').onclick=toggleNotes;
$('#presBtn').onclick=()=>{const a=el('a',{href:location.href.split('#')[0]+'#presenter',target:'_blank',rel:'noopener'});document.body.appendChild(a);a.click();a.remove();if(!notesOn)toggleNotes()};
function fs(){try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}}
$('#fsBtn').onclick=fs;document.addEventListener('fullscreenchange',()=>{$('#fsBtn').textContent=document.fullscreenElement?'خروج من ملء الشاشة':'ملء الشاشة'});
document.addEventListener('keydown',e=>{if(e.target.closest('input,select,textarea,[role=slider]'))return;if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;
  if($('#lb').classList.contains('on')){if(k==='Escape')lbClose();if(k==='ArrowLeft')lbStep(1);if(k==='ArrowRight')lbStep(-1);return}
  if(k==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');return}
  if(k==='ArrowLeft'||k==='PageDown'){e.preventDefault();goBlock(cur+1)}
  else if(k==='ArrowRight'||k==='PageUp'){e.preventDefault();goBlock(cur-1)}
  else if(k==='f'||k==='F'||k==='ب')fs();else if(k==='n'||k==='N'||k==='ى')toggleNotes()});
/* copy */
document.addEventListener('click',async e=>{const b=e.target.closest('.cp');if(!b)return;const pre=b.parentNode.querySelector('pre');try{await navigator.clipboard.writeText(pre.textContent);b.textContent='تم النسخ ✓'}catch(err){const r=document.createRange();r.selectNodeContents(pre);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='محدد: Ctrl+C'}setTimeout(()=>b.textContent='نسخ',1800)});
/* lightbox */
let lbList=[],lbI=0;
function lbShow(){const x=lbList[lbI];const box=$('#lbIn');box.innerHTML='';if(x.video){box.appendChild(el('video',{src:x.src,controls:'',autoplay:'',playsinline:''}))}else box.appendChild(el('img',{src:x.src,alt:x.t||''}));$('#lb p').textContent=x.t||'';$('#lb .pv').style.display=$('#lb .nx').style.display=lbList.length>1?'':'none'}
function lbOpen(list,i){lbList=list;lbI=i;lbShow();$('#lb').classList.add('on')}
function lbClose(){$('#lb').classList.remove('on');$('#lbIn').innerHTML=''}
function lbStep(d){lbI=(lbI+d+lbList.length)%lbList.length;lbShow()}
$('#lb .x').onclick=lbClose;$('#lb .pv').onclick=e=>{e.stopPropagation();lbStep(-1)};$('#lb .nx').onclick=e=>{e.stopPropagation();lbStep(1)};
$('#lb').addEventListener('click',e=>{if(e.target.id==='lb')lbClose()});
document.addEventListener('click',e=>{const im=e.target.closest('img.zoomable');if(!im)return;const s=im.closest('.blk')||im.closest('.ch')||document;const list=$$('img.zoomable',s).filter(x=>x.offsetParent);lbOpen(list.map(x=>({src:x.currentSrc||x.src,t:x.alt})),Math.max(0,list.indexOf(im)))});
/* before/after */
function ba(box){if(!box||box.dataset.ok)return;box.dataset.ok=1;const h=$('.handle',box),c=$('.clip',box);const set=p=>{p=Math.max(0,Math.min(100,p));h.style.left=p+'%';c.style.clipPath=`inset(0 0 0 ${p}%)`;h.setAttribute('aria-valuenow',Math.round(p))};
  box.addEventListener('pointerdown',e=>{box.setPointerCapture(e.pointerId);const r=box.getBoundingClientRect();const mv=ev=>set((ev.clientX-r.left)/r.width*100);mv(e);const up=()=>{box.removeEventListener('pointermove',mv);box.removeEventListener('pointerup',up)};box.addEventListener('pointermove',mv);box.addEventListener('pointerup',up)});
  h.addEventListener('keydown',e=>{const v=+h.getAttribute('aria-valuenow');if(e.key==='ArrowLeft')set(v-5);if(e.key==='ArrowRight')set(v+5)});set(50)}
$$('.ba').forEach(ba);
/* hotspots */
function hotspots(fig,pts,info){pts.forEach((p,i)=>{const b=el('button',{class:'pt',type:'button','aria-label':p.t},AR(i+1));b.style.left=p.x+'%';b.style.top=p.y+'%';b.onclick=()=>{$$('.pt',fig).forEach(x=>x.classList.toggle('on',x===b));info.innerHTML=`<b>${AR(i+1)}. ${p.t}</b><br>${p.d}`};fig.appendChild(b)})}
/* downloads */
let dlNS=null;(async()=>{try{if(window.claude&&window.claude.use)dlNS=await Promise.race([window.claude.use('downloads'),new Promise(r=>setTimeout(()=>r(null),15000))])}catch(e){dlNS=null}})();
function openFile(f){const a=el('a',{href:'files/'+f,target:'_blank',rel:'noopener'});document.body.appendChild(a);a.click();a.remove()}
document.addEventListener('click',async e=>{const b=e.target.closest('.dl[data-file]');if(!b)return;const f=b.dataset.file;if(dlNS){try{const blob=await(await fetch('files/'+f)).blob();await dlNS.save({filename:f,data:blob});return}catch(err){if(/declin|cancel|abort/i.test(String(err&&(err.code||err.message)||'')))return}}openFile(f)});

/* ============ stepper (pencil drawings) ============ */
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647-.5};
const wob=(pts,a=2)=>'M'+pts.map(p=>(p[0]+rnd()*a).toFixed(1)+' '+(p[1]+rnd()*a).toFixed(1)).join(' L');
const line=(x0,y0,x1,y1,n=8)=>[...Array(n+1)].map((_,i)=>[x0+(x1-x0)*i/n,y0+(y1-y0)*i/n]);
const poly=pts=>{let o=[];for(let i=0;i<pts.length-1;i++)o=o.concat(line(...pts[i],...pts[i+1]).slice(i?1:0));return o};
const ell=(cx,cy,rx,ry,a0=0,a1=360,n=44)=>[...Array(n+1)].map((_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return[cx+rx*Math.cos(a),cy+ry*Math.sin(a)]});
function stepper(root,svg,textEl,steps,base){
  const ctrl=$('.st-ctrl',root);ctrl.innerHTML='<button type="button" data-a="p">→</button><button type="button" class="pri" data-a="n">الخطوة التالية ←</button><button type="button" data-a="r">إعادة الرسم</button><div class="st-dots"></div>';
  const dots=$('.st-dots',ctrl);dots.innerHTML=steps.map(()=>'<i></i>').join('');let k=-1,tok={dead:true};
  async function draw(items,anim,t){for(const it of items){if(it.text){const e=document.createElementNS(NS,'text');for(const a in it.attr)e.setAttribute(a,it.attr[a]);e.textContent=it.text;e.setAttribute('font-family','Readex Pro');svg.appendChild(e);if(anim){e.style.opacity=0;await tween(300,v=>e.style.opacity=v,t)}continue}
      if(it.raw){const g=document.createElementNS(NS,'g');g.innerHTML=it.raw;svg.appendChild(g);if(anim){g.style.opacity=0;await tween(500,v=>g.style.opacity=v,t)}continue}
      const p=document.createElementNS(NS,'path');p.setAttribute('d',it.d);p.setAttribute('fill',it.fill||'none');p.setAttribute('stroke',it.c||'#3B2A30');p.setAttribute('stroke-width',it.w||2.6);p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');if(it.op)p.setAttribute('opacity',it.op);svg.appendChild(p);
      if(anim){const L=p.getTotalLength();if(it.dash){p.style.opacity=0;await tween(350,v=>p.style.opacity=v,t)}else{p.style.strokeDasharray=L;p.style.strokeDashoffset=L;await tween(Math.min(1600,250+L*1.4),v=>p.style.strokeDashoffset=L*(1-v),t);p.style.strokeDasharray=''}}
      if(it.dash)p.setAttribute('stroke-dasharray',it.dash);
      if(t&&t.dead)return}}
  async function show(n,anim){tok.dead=true;const t=tok={dead:false};k=Math.max(0,Math.min(steps.length-1,n));svg.innerHTML=base||'';seed=11;
    if(!steps[k].clear)for(let j=0;j<k;j++)await draw(steps[j].items(),false,t);
    const s=steps[k];textEl.innerHTML=`<span class="k">الخطوة ${AR(k+1)} من ${AR(steps.length)}</span><h4>${s.t}</h4><p>${s.d}</p>`;
    $$('i',dots).forEach((d,j)=>d.classList.toggle('on',j<=k));$('[data-a=n]',ctrl).textContent=k<steps.length-1?'الخطوة التالية ←':'من البداية ↺';
    await draw(s.items(),anim,t)}
  ctrl.onclick=e=>{const a=e.target.closest('button');if(!a)return;const x=a.dataset.a;if(x==='n')show(k<steps.length-1?k+1:0,true);if(x==='p')show(k-1,true);if(x==='r')show(k,true)};
  return {show}
}

/* ============ INIT per section ============ */
const INIT={};
INIT[3]=()=>{
  $('#pWD').textContent=MAG.WD.p;$('#pUP').textContent=MAG.UP.p;$('#pBH').textContent=MAG.BH.p;
  
  hotspots($('#hsFig'),[{x:35,y:69,t:'الأعواد كتلة واحدة مكدّسة',d:'المطلوب أعواد مرتبة في طبقات أفقية تملأ شكل الزهرة.'},{x:53,y:31,t:'داخل الغطاء وردي سادة',d:'المرجع المعتمد: Pattern Light داخل الغطاء.'},{x:25,y:84,t:'الجدار الخارجي لا يطابق المرجع',d:'المطلوب Pattern Dark على الجدران الخارجية.'}],$('#hsInfo'));
  const L=$('#libList');L.innerHTML=MAG.lib.map((x,i)=>`<span role="button" tabindex="0" data-i="${i}" style="cursor:pointer">${x.t}</span>`).join('');
  const sel=i=>{const x=MAG.lib[i];$('#libP').textContent=x.p;$('#libSrc').textContent=`Magnific · ${x.model} · ${x.date}`;$$('span',L).forEach((s,j)=>{s.style.background=j===i?'var(--ink)':'';s.style.color=j===i?'#fff':''})};
  L.addEventListener('click',e=>{const s=e.target.closest('[data-i]');if(s)sel(+s.dataset.i)});sel(0);
};
INIT[4]=()=>{
  /* evolution */
  const E=[
   {k:'نوفمبر ٢٠٢٦ · دليل الهوية',t:'علبة درج وأسطوانة',d:'الاتجاه الأول في صفحة التغليف بدليل الهوية. عملي ومألوف، لكنه لا يحمل شخصية قُطنة.',img:'m_drawer_old.webp',s:'من ملفات المشروع'},
   {k:'ديسمبر ٢٠٢٦ · مرجع أسلوب',t:'اتجاه الغيمة بفواصل داخلية',d:'صندوق على شكل غيمة بكتل لونية وحافة ذهبية وشريط إغلاق وفواصل داخلية. استُخدم مرجعًا للأسلوب.',img:'cloud_reference.webp',s:'لقطة من محادثة المشروع'},
   {k:'ديسمبر ٢٠٢٦ · قرار الشكل',t:'زهرة بخمس بتلات، بدون فواصل',d:'تحوّل الشكل إلى زهرة القطن، ونُقل إليها أسلوب المرجع. ثم أُزيلت الفواصل فصار الداخل مساحة واحدة مفتوحة.',img:'shot_claude_renders.webp',s:'لقطة من محادثة المشروع'},
   {k:'١٦ ديسمبر ٢٠٢٦ · الاعتماد',t:'المرجع المعتمد',d:'جدران توتية بـ Pattern Dark، وغطاء عاجي بالشعار والموجات، وPattern Light داخل الغطاء، وجدران داخلية عاجية.',img:'m_box_approved.webp',s:'من ملفات المشروع'},
   {k:'ديسمبر ٢٠٢٦ · التوليد',t:'من المرجع إلى صورة واقعية',d:'توليد في Magnific من المرجع، ثم تعديل الأخطاء، ثم تركيب الشعار والباترن الأصليين.',img:'ai_open_v2.webp',s:'من سجل Magnific'},
   {k:'النتيجة',t:'صور المنتج النهائية',d:'العبوة مغلقة ومفتوحة، مع كيس إعادة التعبئة.',img:'final_open.webp',s:'من ملفات المشروع'}];
  let ei=0;const dots=$('#evoDots');dots.innerHTML=E.map(()=>'<i></i>').join('');
  const show=i=>{ei=(i+E.length)%E.length;const x=E[ei];$('#evoMain').innerHTML=`<img class="zoomable" src="assets/${x.img}" alt="${x.t}" style="max-height:100%;max-width:100%;object-fit:contain;border-radius:6px">`;$('#evoK').textContent=AR(ei+1)+' · '+x.k;$('#evoT').textContent=x.t;$('#evoD').textContent=x.d;$('#evoS').innerHTML=`<span class="bd ${x.s.startsWith('لقطة')?'shot':'rec'}">${x.s}</span>`;$$('i',dots).forEach((d,j)=>d.classList.toggle('on',j===ei))};
  $('#evoPrev').onclick=()=>show(ei-1);$('#evoNext').onclick=()=>show(ei+1);show(0);
  /* packaging sketch */
  const P='#3B2A30',R='#c0392b',LT='#b9aaa0';
  const T=(x,y,t,o={})=>({text:t,attr:{x,y,'font-size':o.fs||22,fill:o.c||'#6e5a60','text-anchor':o.a||'middle'}});
  const C5=FC.map(c=>[c[0]*2.4,c[1]*2.4]);
  const fl=(cx,cy,s)=>smooth(flowerPts(0,FC,22),5).filter((_,i)=>i%6===0).concat([[0,0]]).slice(0,-1).map(p=>[cx+p[0]*s,cy+p[1]*s]);
  const PS=[
   {t:'لاحظي الطبيعة',d:'ابدئي من الشيء الحقيقي: لوزة القطن مفتوحة بفصوص منتفخة، وأوراق كأس مدببة تحتها. لا ترسمي بدقة؛ ارسمي ما يلفت النظر.',items:()=>{seed=3;const o=[];[[0,-48],[46,-14],[28,40],[-28,40],[-46,-14]].forEach(c=>o.push({d:wob(ell(200+c[0],230+c[1],38,36),2.4)}));o.push({d:wob(poly([[200,300],[180,330],[205,318],[215,345],[222,312],[248,322]]),1.5)},T(200,400,'لوزة القطن'),T(200,430,'٥ فصوص منتفخة',{fs:18}));return o}},
   {t:'بسّطي إلى أشكال هندسية',d:'حوّلي الفصوص إلى خمس دوائر متساوية حول مركز واحد. هذا هو الهيكل الذي سيُبنى عليه الشكل بالمليمتر لاحقًا.',items:()=>{seed=5;const o=[{d:wob(ell(600,230,3,3),.5),w:4}];C5.forEach(c=>o.push({d:wob(ell(600+c[0],230+c[1],53,53),1.2),c:LT,w:1.8}));C5.forEach(c=>o.push({d:wob(line(600,230,600+c[0],230+c[1],3),.6),c:LT,w:1.2,dash:'5 5'}));o.push(T(600,400,'٥ دوائر حول مركز'),T(600,430,'كل ٧٢°',{fs:18}));return o}},
   {t:'ارسمي المحيط',d:'مرّي بالقلم على الحافة الخارجية للدوائر لتظهر الزهرة. نعّمي نقاط الالتقاء بين البتلات.',items:()=>{seed=7;return[{d:wob(fl(600,230,2.4),1.6)+'Z',w:3.2},T(600,465,'المنظر العلوي',{c:P})]}},
   {t:'المنظر الجانبي',d:'الصندوق قاعدة وغطاء بنفس المحيط. ارسمي الارتفاع: الجسم يتسع لطول العود، والغطاء ينزل فوقه.',items:()=>{seed=9;return[{d:wob(poly([[880,300],[1120,300],[1120,400],[880,400],[880,300]]),1.8)},{d:wob(poly([[872,220],[1128,220],[1128,300],[872,300],[872,220]]),1.8)},{d:wob(line(880,345,1120,345,8),1),c:LT,w:1.4,dash:'6 6'},T(1000,440,'قاعدة + غطاء')]}},
   {t:'آلية الفتح والإغلاق',d:'أين يدور الغطاء؟ مفصل في الخلف. وكيف يُغلق؟ شريط من الغطاء ينزل إلى الأمام ويُثبَّت بزر.',items:()=>{seed=13;return[{d:wob(ell(1128,300,8,8),.8),c:R,w:2.4},T(1150,290,'مفصل',{fs:17,c:R,a:'start'}),{d:wob(poly([[905,222],[866,222],[866,340]]),1.2),c:'#783B50',w:5},{d:wob(ell(866,345,9,9),.6),c:'#c9953d',w:3},T(845,360,'شريط وزر',{fs:17,c:'#783B50',a:'end'})]}},
   {t:'وزّعي الأسطح',d:'حدّدي مكان الشعار على الغطاء، والموجات في أسفله، والنقش على الجدران. هنا تُتخذ قرارات الطباعة.',items:()=>{seed=17;const o=[{d:wob(poly([[555,175],[645,175],[645,215],[555,215],[555,175]]),1),c:'#783B50',w:2},T(600,200,'الشعار',{fs:16,c:'#783B50'})];o.push({d:wob(poly([[520,270],[560,258],[600,272],[640,258],[680,270]]),1.5),c:'#d9a6a8',w:3},{d:wob(poly([[525,288],[565,276],[605,290],[645,276],[675,288]]),1.5),c:'#a9bbc0',w:3});[[920,370],[980,360],[1040,372],[1090,362]].forEach(p=>o.push({d:wob(ell(p[0],p[1],9,9),1),c:'#783B50',w:1.8}));o.push(T(1000,520,'نقش على الجدران',{fs:17}));return o}},
   {t:'القياسات الأولى',d:'أضيفي الأبعاد التقريبية: البصمة وارتفاع الجسم. هذه أرقام للتفكير، وتُحسم لاحقًا في Illustrator ثم بنموذج ورقي.',items:()=>{seed=19;return[{d:wob(line(478,560,722,560,8),.8),c:'#e6007e',w:2},T(600,595,'≈ ٩٤ مم',{c:'#e6007e'}),{d:wob(line(840,220,840,400,6),.8),c:'#e6007e',w:2},T(830,310,'≈ ٧٤',{c:'#e6007e',a:'end'}),T(600,700,'أرقام تقديرية للتعليم، تُختبر بنموذج ورقي',{fs:18,c:'#8a6520'})]}}
  ];
  const base='<rect width="1200" height="760" fill="#FCFAF6"/>'+[...Array(15)].map((_,i)=>`<line x1="0" y1="${50*i+30}" x2="1200" y2="${50*i+30}" stroke="#efe6da"/>`).join('');
  stepper($('#skP'),$('#skPSvg'),$('#skPText'),PS,base).show(0,true);
  /* logo sketch */
  loadSVG('logo.svg').then(txt=>{const inner=txt.replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');const LP=[...inner.matchAll(/<path fill="([^"]+)" d="([^"]+)"/g)].map(m=>({f:m[1],d:m[2]}));
    const VB='218.28 461.50 592.83 232.77',BOX='x="250" y="170" width="700" height="275"';
    const dotC=LP.slice(0,5).map(p=>{const s=parsePath(p.d);let xs=0,ys=0,n=0;s.forEach(q=>{if(q.length>2){xs+=q[q.length-2];ys+=q[q.length-1];n++}});return[xs/n,ys/n]});
    const mx=x=>250+(x-218.28)*700/592.83,my=y=>170+(y-461.5)*275/232.77;
    const LS=[
     {t:'اكتبي الاسم',d:'ابدئي بالكلمة نفسها بخط بسيط. انظري إلى أشكال الحروف قبل أي إضافة.',items:()=>[{text:'قطنة',attr:{x:600,y:410,'font-size':300,fill:'none',stroke:'#b9aaa0','stroke-width':2,'text-anchor':'middle','font-weight':600}}]},
     {t:'ابحثي عن فرصة داخل الحروف',d:'التاء المربوطة دائرية مثل لوزة القطن. هنا يمكن أن يلتقي الرمز بالكلمة.',items:()=>{seed=23;return[{d:wob(ell(330,330,110,95),2.4),c:'#c0392b',w:3},{text:'التاء المربوطة ≈ لوزة القطن',attr:{x:330,y:470,'font-size':22,fill:'#c0392b','text-anchor':'middle'}}]}},
     {t:'ارسمي الرمز مكانها',d:'جرّبي فصوص القطن داخل التاء المربوطة. ارسمي أكثر من نسخة سريعة واختاري الأوضح.',items:()=>{seed=29;const o=[];[[290,320,40],[340,300,44],[385,330,36]].forEach(c=>o.push({d:wob(ell(c[0],c[1],c[2],c[2]*.9,180,360,20),2),w:3}));o.push({d:wob(poly([[255,335],[300,372],[360,375],[410,345]]),1.6),w:3},{d:wob(poly([[320,375],[335,350],[350,378]]),1),w:2.4});return o}},
     {t:'نقّحي في Illustrator',d:'بعد اختيار الفكرة يُعاد رسم الكلمة والرمز بمسارات نظيفة بأداة القلم، فيصبح الرمز جزءًا من الحرف.',items:()=>[{raw:`<svg ${BOX} viewBox="${VB}" overflow="visible">${LP.map(p=>`<path d="${p.d}" fill="none" stroke="#783B50" stroke-width="1.3"/>`).join('')}</svg>`}]},
     {t:'اضبطي النقاط',d:'النقاط مربعات مائلة (معيّنات) بزوايا مستديرة، تكرر إيقاعًا ودودًا في الكلمة.',items:()=>{const o=[];dotC.forEach(c=>{const x=mx(c[0]),y=my(c[1]);o.push({raw:`<rect x="${x-15}" y="${y-15}" width="30" height="30" fill="none" stroke="#c0392b" stroke-width="2" transform="rotate(45 ${x} ${y})"/>`})});o.push({text:'٥ نقاط معيّنة',attr:{x:600,y:520,'font-size':22,fill:'#c0392b','text-anchor':'middle'}});return o}},
     {clear:1,t:'التعبئة والاختبار',d:'تعبئة بلون الهوية، ثم اختبار المقاس الصغير والنسخ اللونية.',items:()=>[{raw:`<svg ${BOX} viewBox="${VB}" overflow="visible">${inner}</svg>`},{raw:`<svg x="540" y="500" width="120" height="47" viewBox="${VB}">${inner}</svg>`},{text:'اختبار المقاس الصغير',attr:{x:600,y:580,'font-size':18,fill:'#6e5a60','text-anchor':'middle'}}]}
    ];
    stepper($('#skL'),$('#skLSvg'),$('#skLText'),LS,'<rect width="1200" height="620" fill="#FCFAF6"/>').show(0,true)});
};
INIT[5]=async()=>{
  /* logo layers */
  const txt=await loadSVG('logo.svg');const inner=txt.replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');const LP=[...inner.matchAll(/<path fill="([^"]+)" d="([^"]+)"/g)].map(m=>({f:m[1],d:m[2]}));
  const anchors=[];LP.forEach(p=>parsePath(p.d).forEach(s=>{if(s.length>2)anchors.push([s[s.length-2],s[s.length-1]])}));
  const v=$('#lgView');const x=41;
  v.innerHTML=`<g data-l="safe"><rect x="${224.28-x}" y="${467.5-x}" width="${805.11-224.28+2*x}" height="${688.26-467.5+2*x}" fill="none" stroke="#e6007e" stroke-width="1.4" stroke-dasharray="6 5"/><text x="${224.28-x+4}" y="${467.5-x-6}" font-size="13" fill="#e6007e" font-family="Readex Pro">x = ارتفاع النقطة</text></g>
   <g data-l="body"><path d="${LP[5].d}" fill="#732F4B"/></g><g data-l="boll">${LP.slice(6).map(p=>`<path d="${p.d}" fill="${p.f}"/>`).join('')}</g><g data-l="dots">${LP.slice(0,5).map(p=>`<path d="${p.d}" fill="#732F4B"/>`).join('')}</g>
   <g data-l="pts">${anchors.map(a=>`<rect x="${a[0]-1.6}" y="${a[1]-1.6}" width="3.2" height="3.2" fill="#fff" stroke="#2a7fff" stroke-width=".8"/>`).join('')}</g>`;
  const LY=[['body','الحروف','#732F4B',1],['boll','زهرة القطن','#D99BA4',1],['dots','النقاط الخمس','#732F4B',1],['pts',`نقاط الارتكاز (${AR(anchors.length)})`,'#2a7fff',0],['safe','المساحة الآمنة','#e6007e',0]];
  $('#lgLayers').innerHTML=LY.map(l=>`<label><input type="checkbox" data-l="${l[0]}" ${l[3]?'checked':''}><i style="background:${l[2]}"></i>${l[1]}</label>`).join('');
  const sync=()=>$$('#lgLayers input').forEach(c=>{$(`g[data-l="${c.dataset.l}"]`,v).style.display=c.checked?'':'none'});$('#lgLayers').onchange=sync;sync();
  /* palette */
  let mode='rgb';const rp=()=>$('#pal').innerHTML=Q.palette.map(c=>`<div style="background:${c.hex};color:${c.dark?'#F5EEE5':'#2A1A20'};flex:${c.p}"><b>${c.n}</b>${c.ar}<span>${c.hex}</span><span>${mode==='rgb'?'RGB '+c.rgb:'CMYK '+c.cmyk}</span><span style="font-family:Readex Pro;direction:rtl;text-align:right">${AR(c.p)}٪ من التصميم</span></div>`).join('');rp();
  $('#mRGB').onclick=()=>{mode='rgb';rp();pressGroup([$('#mRGB'),$('#mCMYK')],$('#mRGB'))};$('#mCMYK').onclick=()=>{mode='cmyk';rp();pressGroup([$('#mRGB'),$('#mCMYK')],$('#mCMYK'))};
  $('#typeRow').innerHTML=Q.type.map(t=>`<div style="border-top:1px solid var(--line);padding:16px 0"><span class="cap" style="margin:0">${t.r}</span><p style="margin:4px 0 0;font-family:'Readex Pro';font-weight:${t.w};font-size:${Math.round(t.fs*1.25)}px;line-height:1.3;color:var(--ink)">${t.s}</p></div>`).join('');
  /* icons */
  const ib=$('#icons'),big=$('#icBig');const svgs=[];
  for(const [n,t] of Q.icons){const s=await loadSVG('icon_'+n+'.svg');svgs.push(s);ib.insertAdjacentHTML('beforeend',`<figure data-k="${svgs.length-1}" style="background:#fff;border:1px solid var(--line);border-radius:8px;padding:8px;cursor:pointer;display:grid;justify-items:center;gap:4px"><div style="width:52%">${s}</div><figcaption class="cap" style="margin:0;font-size:12px">${t}</figcaption></figure>`)}
  let ik=1,it={dead:true};
  const showIc=k=>{ik=k;$$('figure',ib).forEach((f,j)=>f.style.outline=j===k?'2px solid var(--berry)':'');big.innerHTML=svgs[k].replace('<svg','<svg style="position:absolute;inset:12%;width:76%;height:76%"')+'<svg class="pen" viewBox="0 0 30 30" style="position:absolute;left:0;top:0;width:30px;height:30px;transform:translate(-3px,-27px);display:none;pointer-events:none"><path d="M3 27 L7 18 L22 3 L27 8 L12 23 Z" fill="#c9953d" stroke="#2A1A20" stroke-width="1.5"/></svg>'};
  async function drawIc(){it.dead=true;const t=it={dead:false};showIc(ik);const sv=$('svg',big),pen=$('.pen',big);const ps=$$('path',sv);
    ps.forEach(p=>{p.style.fillOpacity=0;if(!p.getAttribute('stroke')||p.getAttribute('stroke')==='none'){p.style.stroke='#783B50';p.style.strokeWidth='1.5px'}const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L});pen.style.display='block';const br=big.getBoundingClientRect();
    for(const p of ps){const L=p.getTotalLength(),m=p.getScreenCTM();await tween(Math.max(400,Math.min(2000,L*12)),e=>{p.style.strokeDashoffset=L*(1-e);const q=p.getPointAtLength(L*e);const pt=sv.createSVGPoint();pt.x=q.x;pt.y=q.y;const s=pt.matrixTransform(m);pen.style.left=(s.x-br.left)+'px';pen.style.top=(s.y-br.top)+'px'},t);if(t.dead)return}
    pen.style.display='none';await tween(500,e=>ps.forEach(p=>p.style.fillOpacity=e),t)}
  ib.addEventListener('click',e=>{const f=e.target.closest('figure');if(f){showIc(+f.dataset.k);drawIc()}});$('#icDraw').onclick=drawIc;$('#icNext').onclick=()=>{showIc((ik+1)%svgs.length);drawIc()};showIc(1);
  $('#guideStrip').innerHTML=[1,2,3,4,5,6,7,8].map(i=>`<img class="zoomable" src="assets/id_${i}.webp" alt="دليل الهوية صفحة ${i}" style="border-radius:6px;border:1px solid var(--line)" loading="lazy">`).join('');
};
INIT[6]=async()=>{
  hotspots($('#surfFig'),[{x:28,y:86,t:'الأسطح الخارجية',d:'Pattern Dark على الجدران وحافة الغطاء.'},{x:57,y:33,t:'داخل الغطاء',d:'Pattern Light فقط.'},{x:21,y:63,t:'داخل القاعدة',d:'كريمي سادة بدون باترن.'}],{set innerHTML(v){}});
  /* geometry stepper */
  const geo=$('#geoSvg'),r=22,C=FC;
  function render(s){let h='<rect x="-70" y="-72" width="140" height="144" fill="#FCFAF6"/><g stroke="#eadfd3" stroke-width=".3">'+C.map(c=>`<line x1="0" y1="0" x2="${c[0]*2.4}" y2="${c[1]*2.4}"/>`).join('')+'</g><circle r="1.1" fill="#e6007e"/>';
    if(s>=1)h+=C.slice(0,s>=2?5:1).map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke="${s>=3?'#d8c7bd':'#2a7fff'}" stroke-width=".5" ${s>=3?'stroke-dasharray="1.5 1"':''}/>`).join('');
    if(s===1)h+=`<line x1="0" y1="0" x2="${C[0][0]}" y2="${C[0][1]}" stroke="#e6007e" stroke-width=".5"/><text x="2" y="-11" font-size="4" fill="#e6007e">25 mm</text><text x="${C[0][0]+7}" y="${C[0][1]-2}" font-size="4" fill="#2a7fff">r 22</text>`;
    if(s===2)h+=`<text x="0" y="-60" font-size="4.5" text-anchor="middle" fill="#2a7fff">Rotate 72° × 4</text>`;
    if(s>=3){const u=flowerPts(0,C,r);h+=`<path d="${toD(s>=4?smooth(u,6):u)}" fill="#783B5018" stroke="#783B50" stroke-width="${s>=4?1:.7}"/>`}
    if(s===4)h+=`<text x="-64" y="64" font-size="4.5" fill="#783B50">fillet r 6 mm</text>`;
    if(s>=5){[[-1,'#00a651'],[2.2,'#e2002b']].forEach(([of,c])=>h+=`<path d="${toD(smooth(flowerPts(of,C,r),6))}" fill="none" stroke="${c}" stroke-width=".5" ${of<0?'stroke-dasharray="1.5 1"':''}/>`);h+=`<text x="-64" y="-62" font-size="4" fill="#00a651">−1 mm جدار</text><text x="-64" y="-57" font-size="4" fill="#e2002b">+2.2 mm حافة</text>`}
    if(s>=6)h+=`<line x1="-47.98" y1="62" x2="47.98" y2="62" stroke="#2A1A20" stroke-width=".4"/><line x1="-47.98" y1="59" x2="-47.98" y2="65" stroke="#2A1A20" stroke-width=".4"/><line x1="47.98" y1="59" x2="47.98" y2="65" stroke="#2A1A20" stroke-width=".4"/><text x="0" y="69" font-size="4.5" text-anchor="middle" fill="#2A1A20">≈ 94 mm</text>`;
    return h}
  const GS=[['المركز والمحاور','نقطة مركز، ومحاور كل ٧٢° لتوزيع البتلات بالتساوي. View › Rulers ثم الأدلة.'],['دائرة البتلة','Ellipse Tool (L) ثم نقرة: عرض وارتفاع ٤٤ مم، والمركز على بعد ٢٥ مم.'],['تدوير ونسخ','Rotate Tool (R) مع Alt على المركز: زاوية ٧٢° ثم Copy، ثم Ctrl+D ثلاث مرات.'],['الدمج','Shape Builder (Shift+M): اسحبي فوق الدوائر لتصبح شكلًا واحدًا.'],['تنعيم الالتقاء','Live Corners بنصف قطر ٦ مم في نقاط الالتقاء، ليلتف الكرتون بلا كسر.'],['الجدار والحافة','Object › Path › Offset Path: −١ مم للجدار، و+٢٫٢ مم لحافة الغطاء.'],['قياس البصمة','نقيس بين طرفي بتلتين: ≈ ٩٤ مم.']];
  const steps=GS.map((g,i)=>({t:g[0],d:g[1],items:()=>[{raw:render(i)}]}));
  stepper($('#geo'),geo,$('#geoText'),steps,'').show(0,false);
  /* dieline viewer */
  const dv=$('#dv'),inn=$('#dvIn');const W=1290,Hh=1010;inn.style.width=W+'px';inn.style.height=Hh+'px';
  Q.dieLayers.forEach(([k,t,c])=>{inn.appendChild(el('img',{src:k==='art'?'assets/dlA_crop.webp':'assets/die_'+k+'.svg',alt:t,'data-l':k,draggable:'false'}));const lab=el('label',{},`<input type="checkbox" checked> ${c?`<i style="width:22px;height:0;border-radius:0;border-top:2px ${k==='fold'||k==='safe'?'dashed':k==='score'?'dotted':'solid'} ${c}"></i>`:''}${t}`);$('#dvLayers').appendChild(lab);$('input',lab).onchange=e=>{$(`img[data-l="${k}"]`,inn).style.display=e.target.checked?'':'none'}});
  Q.hots.forEach((h,i)=>{const b=el('button',{class:'hot',type:'button','aria-label':h.t},AR(i+1));b.style.left=h.x+'%';b.style.top=h.y+'%';b.onclick=e=>{e.stopPropagation();$('#hotInfo').innerHTML=`<b style="color:var(--berry)">${AR(i+1)}. ${h.t}</b><br>${h.d}`};inn.appendChild(b)});
  let sc=1,tx=0,ty=0;const apply=()=>{inn.style.transform=`translate(${tx}px,${ty}px) scale(${sc})`;$$('.hot',inn).forEach(b=>b.style.transform=`translate(-50%,-50%) scale(${1/sc})`)};
  const fit=()=>{const r=dv.getBoundingClientRect();if(!r.width)return;sc=Math.min(r.width/W,r.height/Hh);tx=(r.width-W*sc)/2;ty=(r.height-Hh*sc)/2;apply()};
  const zoomAt=(f,cx,cy)=>{const ns=Math.max(.2,Math.min(8,sc*f));tx=cx-(cx-tx)*ns/sc;ty=cy-(cy-ty)*ns/sc;sc=ns;apply()};
  dv.addEventListener('wheel',e=>{e.preventDefault();const r=dv.getBoundingClientRect();zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX-r.left,e.clientY-r.top)},{passive:false});
  let drag=null;dv.addEventListener('pointerdown',e=>{if(e.target.closest('.hot'))return;dv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]});dv.addEventListener('pointermove',e=>{if(!drag)return;tx+=e.clientX-drag[0];ty+=e.clientY-drag[1];drag=[e.clientX,e.clientY];apply()});dv.addEventListener('pointerup',()=>drag=null);
  const cz=f=>{const r=dv.getBoundingClientRect();zoomAt(f,r.width/2,r.height/2)};$('#dvIn1').onclick=()=>cz(1.4);$('#dvOut1').onclick=()=>cz(1/1.4);$('#dvFit').onclick=fit;new ResizeObserver(fit).observe(dv);
  /* dims */
  const ds=$('#dimSvg'),S=3.1;const fl=smooth(flowerPts(2.2,C,r),6);const cx=200,cy=250,X0=440,B=450,Wd=94*S/1.3,y=v=>B-v*S;const T=(x,yy,t,c,a='middle',f=15)=>`<text x="${x}" y="${yy}" font-size="${f}" fill="${c}" text-anchor="${a}" font-family="Readex Pro">${t}</text>`;
  ds.innerHTML=T(cx,40,'منظر علوي','#8E7D82','middle',17)+`<path d="${toD(fl,S,cx,cy)}" fill="#F5EEE5" stroke="#783B50" stroke-width="2"/><line x1="${cx-47.98*S}" y1="${cy+180}" x2="${cx+47.98*S}" y2="${cy+180}" stroke="#e6007e" stroke-width="2"/>`+T(cx,cy+206,'≈ ٩٤ مم','#e6007e','middle',19)+
   T(X0+Wd/2,40,'مقطع جانبي','#8E7D82','middle',17)+`<rect x="${X0}" y="${y(26)}" width="${Wd}" height="${26*S}" fill="#783B50"/><rect x="${X0}" y="${y(74)}" width="${Wd}" height="${48*S}" fill="#F5EEE5" fill-opacity=".85" stroke="#783B50" stroke-width="1.5"/><rect x="${X0+6}" y="${y(40)}" width="${Wd-12}" height="${38*S}" fill="none" stroke="#00a651" stroke-width="1.5" stroke-dasharray="6 4"/><line x1="${X0+Wd/2-20}" y1="${y(72)}" x2="${X0+Wd/2-20}" y2="${y(2)}" stroke="#c9953d" stroke-width="6" stroke-linecap="round"/>`+
   T(X0+Wd+10,y(13)+5,'شريط القاعدة ٢٦','#2A1A20','start',14)+T(X0+Wd+10,y(50)+5,'حافة الغطاء ٤٨','#2A1A20','start',14)+T(X0+Wd/2+2,y(30),'جدار ٣٨','#00a651','start',13)+T(X0+Wd/2-8,y(58),'عود ٧٠','#8a6520','end',13)+
   `<line x1="${X0-24}" y1="${y(74)}" x2="${X0-24}" y2="${y(0)}" stroke="#e6007e" stroke-width="2"/>`+T(X0-30,y(37),'٧٤','#e6007e','end',19)+`<line x1="${X0-40}" y1="${B}" x2="${X0+Wd+40}" y2="${B}" stroke="#2A1A20"/>`+T(400,505,'أرقام تقديرية للتعليم · ليست للتصنيع','#8E7D82','middle',14);
  try{window.QFold&&window.QFold.init()}catch(e){console.error(e)}
  ba($('#baFix'));
  $$('#fixTabs [data-fx]').forEach(b=>b.onclick=()=>{pressGroup($$('#fixTabs [data-fx]'),b);$('#baFix').style.display=b.dataset.fx==='cmp'?'':'none';$('#fxOut').style.display=b.dataset.fx==='out'?'':'none';$('#fxIn').style.display=b.dataset.fx==='in'?'':'none'});
};
function seeker(v){return t=>{if(v.readyState>=1)v.currentTime=t;else{v.addEventListener('loadedmetadata',()=>{v.currentTime=t},{once:true});try{v.load()}catch(e){}}}}
INIT[9]=()=>{
  const v=$('#vid'),sk=seeker(v),D=30.016;
  $('#sb').innerHTML=Q.scenes.map((s,i)=>`<button type="button" data-t="${s.t+.05}"><img src="assets/sc2_${i+1}.webp" alt="${s.name}"><span>${AR(i+1)} · ${s.name}</span></button>`).join('');
  $('#sb').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sk(+b.dataset.t);try{v.play().catch(()=>{})}catch(err){}});
  v.addEventListener('timeupdate',()=>{let k=0;Q.scenes.forEach((s,i)=>{if(v.currentTime>=s.t)k=i});$$('#sb button').forEach((b,i)=>b.classList.toggle('on',i===k))});
  const cols=['#783B50','#8e4a63','#a35a74','#6d3448','#b86b86','#8e4a63','#5E2C3E'];
  const lane=(n,c)=>`<div class="tr"><span>${n}</span><div class="lane">${c}</div></div>`;
  $('#tracks').innerHTML=lane('الفيديو',Q.scenes.map((s,i)=>`<div class="clip" style="left:${s.t/D*100}%;width:calc(${(s.e-s.t)/D*100}% - 2px);background:${cols[i]}">${s.name}</div>`).join(''))+lane('التعليق',`<div class="clip" style="left:1%;width:98%;background:#5b8a96">ElevenLabs · Sara</div>`)+lane('الموسيقى',`<div class="clip" style="left:0;width:100%;background:#b8893a">Qutna Quiet Luxury</div>`);
  $$('#tracks .lane')[0].addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect();sk((e.clientX-r.left)/r.width*D)});
  $('#scP').innerHTML=Q.scenes.map((s,i)=>`<div style="display:grid;grid-template-columns:120px 1fr;gap:12px;align-items:start"><img src="assets/sc2_${i+1}.webp" alt="${s.name}" style="border-radius:4px;aspect-ratio:16/9;object-fit:cover"><div class="prompt" style="margin:0"><button class="cp">نسخ</button><span class="src">${AR(i+1)} · ${s.name}</span><pre style="max-height:none"></pre></div></div>`).join('');
  $$('#scP pre').forEach((p,i)=>p.textContent=Q.scenes[i].p);
};
INIT[10]=()=>{
  const PL=[['الصفحة الرئيسية','الطبيعة ترسم الشكل'],['الموك أب','زهرة بين يديك'],['الداي لاين','من مسطّح إلى مجسّم'],['الخامات','من طيّة تولد زهرة'],['تطبيقات الهوية','زهرة واحدة بأكثر من وجه'],['الفيديو','عن قرب: تفاصيل النعومة'],['استدامة التغليف','احتفظي بالزهرة وجدّدي الأعواد'],['بوست إت','بتلة للتذكير'],['بوب باكيجنج','من الرف إلى يدك']];
  $('#pages9').innerHTML=PL.map((p,i)=>`<figure><img class="zoomable" src="assets/ind_${i+1}.webp" alt="صفحة ${AR(i+1)}: ${p[1]}" loading="lazy"><figcaption><b>${AR(i+1)} · ${p[0]}</b>${p[1]}</figcaption></figure>`).join('');
  let p=1,forced=null;const vp=$('#idPage'),vimg=$('#idImg');
  const names={1:'الطبيعة ترسم الشكل',2:'زهرة بين يديك',3:'من مسطّح إلى مجسّم',4:'من طيّة تولد زهرة',5:'زهرة واحدة بأكثر من وجه',6:'عن قرب: تفاصيل النعومة',7:'احتفظي بالزهرة وجدّدي الأعواد',8:'بتلة للتذكير',9:'من الرف إلى يدك'};
  const menu=[[2,656,892],[3,452,892],[4,242,892],[5,38,892],[6,656,1004],[7,452,1004],[8,242,1004],[9,38,1004]];
  const btn=(label,act,x,y,w,h,n,a)=>{const b=el('button',{class:'hb normal',type:'button'},label);Object.assign(b.style,{left:x/900*100+'%',top:y/1125*100+'%',width:w/900*100+'%',height:h/1125*100+'%'});b.addEventListener('mouseenter',()=>{$('#bfName').textContent=n;$('#bfAct').textContent=a});b.onclick=act;vp.appendChild(b);return b};
  function render(){$$('.hb',vp).forEach(b=>b.remove());vimg.src='assets/ind_'+p+'.webp';vimg.alt=names[p];$('#idPn').textContent=`صفحة ${AR(p)} من ٩ · ${names[p]}`;
    if(p===1)menu.forEach(([t,x,y])=>{const b=btn('',()=>{p=t;render()},x,y,194,98,'Btn_'+t,'Go To Page '+t);b.classList.add('menu');b.style.borderRadius='10px';b.style.background='transparent'});
    else{btn('التالي',()=>{p=p<9?p+1:1;render()},204,1047,163,61,'Next','Go To Next Page');btn('الرئيسية',()=>{p=1;render()},367,1047,164,61,'Home','Go To First Page');btn('السابق',()=>{p=Math.max(1,p-1);render()},531,1047,164,61,'Previous','Go To Previous Page')}applyF()}
  function applyF(){$$('.hb',vp).forEach(b=>{b.classList.remove('rollover','click');if(b.classList.contains('menu')){b.style.background=forced==='rollover'?'#D9A6A866':forced==='click'?'#F5EEE599':'transparent';return}if(forced)b.classList.add(forced)});$$('#bfPanel .st button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.st===(forced||'normal')))}
  $$('#bfPanel .st button').forEach(x=>x.onclick=()=>{forced=x.dataset.st==='normal'?null:x.dataset.st;applyF()});
  vp.addEventListener('mouseover',e=>{const b=e.target.closest('.hb.menu');if(b&&!forced)b.style.background='#D9A6A855'});vp.addEventListener('mouseout',e=>{const b=e.target.closest('.hb.menu');if(b&&!forced)b.style.background='transparent'});
  $('#idShowBtn').onchange=e=>vp.classList.toggle('showBtn',e.target.checked);render();
};
INIT[11]=()=>{
  const G=[['الهوية','id_1.webp','اسم العلامة'],['الهوية','id_2.webp','الشعار'],['الهوية','id_3.webp','الشعار الأساسي'],['الهوية','id_4.webp','النسخ اللونية'],['الهوية','id_5.webp','الخطوط'],['الهوية','id_6.webp','لوحة الألوان'],['الهوية','id_7.webp','الأيقونات'],['الهوية','id_8.webp','النمط البصري'],
    ['العبوة','final_closed.webp','العبوة مغلقة'],['العبوة','final_open.webp','العبوة مفتوحة'],['العبوة','ai_closed_v3.webp','العبوة مغلقة · صورة واقعية'],['العبوة','m_box_approved.webp','المرجع المعتمد'],['إعادة التعبئة','final_pouch.webp','كيس إعادة التعبئة'],
    ['القرطاسية','stationery_board.webp','لوحة القرطاسية'],['القرطاسية','m_bcards.webp','بطاقة العمل'],['القرطاسية','m_envelope.webp','المغلف'],['القرطاسية','m_thanks.webp','بطاقة الشكر'],
    ['الهدايا والعرض','m_gift_women.webp','هدية · نسائية'],['الهدايا والعرض','m_gift_men.webp','هدية · رجالية'],['الهدايا والعرض','m_pop.webp','ستاند العرض'],
    ['الفيديو','sc2_7.webp','الإعلان المرئي · ٣٠ ثانية','video'],
    ['الدليل التفاعلي','ind_1.webp','الصفحة الرئيسية'],['الدليل التفاعلي','ind_2.webp','زهرة بين يديك'],['الدليل التفاعلي','ind_3.webp','من مسطّح إلى مجسّم'],['الدليل التفاعلي','ind_4.webp','من طيّة تولد زهرة'],['الدليل التفاعلي','ind_6.webp','تفاصيل النعومة'],['الدليل التفاعلي','ind_9.webp','من الرف إلى يدك']];
  const cats=['الكل',...new Set(G.map(g=>g[0]))];let curC='الكل';
  $('#filters').innerHTML=cats.map(c=>`<button type="button" aria-pressed="${c==='الكل'}">${c}</button>`).join('');
  const render=()=>{const list=G.filter(g=>curC==='الكل'||g[0]===curC);$('#gal').innerHTML=list.map((g,i)=>`<figure data-i="${i}"><img src="assets/${g[1]}" alt="${g[2]}" loading="lazy"><figcaption><span>${g[2]}</span><span>${g[3]?'▶ ':''}${g[0]}</span></figcaption></figure>`).join('');
    $$('#gal figure').forEach((f,i)=>f.onclick=()=>lbOpen(list.map(g=>g[3]?{src:'assets/qutna_ad.mp4',t:g[2],video:1}:{src:'assets/'+g[1],t:g[2]}),i))};
  $('#filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;curC=b.textContent;pressGroup($$('#filters button'),b);render()};render();
  $('#dls').innerHTML=Q.dls.map(d=>`<div><img src="assets/${d[1]}" alt=""><div><h4>${d[2]}</h4><p>${d[3]}</p></div><button class="dl" data-file="${d[0]}">تحميل</button></div>`).join('');
};

/* ============ general guide content ============ */
function renderGuide(){
  $('#srcs').innerHTML=Q.plat.map(p=>`<a class="src" href="${p.u}" target="_blank" rel="noopener"><b>${p.n}</b><span>${p.d}</span><code>${p.q}</code></a>`).join('');
  $('#kwg').innerHTML=Q.kw.map(k=>`<div><b>${k.h}</b><div class="chips">${k.ar.map(x=>`<span>${x}</span>`).join('')}${k.en.map(x=>`<span class="en">${x}</span>`).join('')}</div></div>`).join('');
  $('#parts').innerHTML=G.parts.map(p=>`<div style="border-color:${p[2]}"><b>${p[0]}</b><em>${p[1]}</em><span>${p[3]}</span></div>`).join('');
  const F=$('#pbForm');F.innerHTML=G.fields.map((f,i)=>`<label><span><i style="background:${G.parts[i][2]}"></i>${f[1]} <em>${f[2]}</em></span><textarea data-k="${f[0]}" rows="2"></textarea></label>`).join('');
  let lang='ar';
  const build=()=>{const L=lang==='en'?G.labelsEN:Object.fromEntries(G.fields.map(f=>[f[0],f[1]]));const out=$$('textarea',F).filter(t=>t.value.trim()).map(t=>`${L[t.dataset.k]}: ${t.value.trim()}`).join('\n\n');const pre=$('#pbOut');pre.textContent=out||'اكتبي في الحقول ليظهر البرومت هنا.';pre.classList.toggle('ar',lang!=='en')};
  $$('textarea',F).forEach(t=>{t.addEventListener('input',()=>{t.style.height='auto';t.style.height=t.scrollHeight+2+'px';build()})});
  const P=$('#pbPresets');P.innerHTML=G.presets.map((p,i)=>`<button type="button" aria-pressed="${i===0}" data-i="${i}">${p.n}</button>`).join('');
  const setP=i=>{const p=G.presets[i];lang=p.lang;$$('textarea',F).forEach(t=>{t.value=p.v[t.dataset.k]||'';t.dir=lang==='en'?'ltr':'rtl';t.style.height='auto';t.style.height=Math.max(46,t.scrollHeight+2)+'px'});$('#pbSrc').textContent=p.n;pressGroup($$('button',P),$$('button',P)[i]);build()};
  P.onclick=e=>{const b=e.target.closest('button');if(b)setP(+b.dataset.i)};setP(0);
  $('#toolGuides').innerHTML=G.tools.map(t=>`<div class="tg"><div><h3>${t.n} <span class="bd rec">${t.tag}</span></h3><p class="use">${t.use}</p><div class="links"><a class="lnk" href="${t.u}" target="_blank" rel="noopener">${t.u.replace(/^https:\/\/(www\.)?/,'')}</a></div></div><div><ol class="num-list">${t.steps.map(s=>`<li><div>${s}</div></li>`).join('')}</ol><div class="tip"><b>نصيحة</b>${t.tip}</div></div></div>`).join('');
}
try{renderGuide()}catch(e){console.error('guide',e)}
/* lazy init of interactive parts */
const INITMAP={3:'#hsFig',4:'#evo',5:'#lgView',6:'#dv',9:'#vid',10:'#pages9',11:'#gal'};const inited={};
const runInit=k=>{if(inited[k])return;inited[k]=1;try{const r=INIT[k]&&INIT[k]();if(r&&r.catch)r.catch(e=>console.error(e))}catch(e){console.error('init',k,e)}};
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){runInit(en.target.dataset.init);io.unobserve(en.target)}}),{rootMargin:'900px 0px'});
for(const k in INITMAP){const t=$(INITMAP[k]);if(t){t.dataset.init=k;io.observe(t)}}
$$('.v3[data-sim3]').forEach(t=>{const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){o.disconnect();const go=()=>window.SIM3?window.SIM3(t.dataset.sim3):setTimeout(go,200);go()}},{rootMargin:'600px 0px'});o.observe(t)});
$$('details.more').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('[data-init]',d).forEach(t=>runInit(t.dataset.init))}));
/* reveal + counters */
const rvT=$$('.ch-head, .blk > .stage, .blk > .thumbs, .blk > .g3, .blk > .road, .blk > .pal, .blk > .outs, .blk > .camp-flow, .blk > figure, .blk > .pages9, .sub, .tg, .conn, .safe, .parts, .wiprow, .dls, #gal').filter(e=>!e.closest('.hero-band'));
const rvIO=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');rvIO.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px'});
rvT.forEach(e=>{e.classList.add('rv');rvIO.observe(e)});
$$('.stats b[data-c]').forEach(b=>{const n=+b.dataset.c;b.textContent=AR(0);tween(1400,k=>b.textContent=AR(Math.round(n*k)))});
window.QDeck={go:goBlock,get cur(){return cur},N:blocks.length};
update();
})();
