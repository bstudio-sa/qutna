/* Teaching simulations from the earlier version, scoped to .v3 blocks. Step logic unchanged. */
(function(){
'use strict';
const ROOTS=Array.from(document.querySelectorAll('.v3'));
const DUMMY=new Proxy(function(){},{get(t,k){if(k===Symbol.toPrimitive)return()=>'';if(k===Symbol.iterator)return function*(){};if(k==='then')return undefined;return DUMMY},set(){return true},apply(){return DUMMY}});
const $=(s,r)=>{if(r){if(r===DUMMY||!r.querySelector)return DUMMY;return r.querySelector(s)||DUMMY}for(const R of ROOTS){const e=R.querySelector(s);if(e)return e}return DUMMY};
const $$=(s,r)=>{if(r){if(r===DUMMY||!r.querySelectorAll)return[];return Array.from(r.querySelectorAll(s))}return ROOTS.flatMap(R=>Array.from(R.querySelectorAll(s)))};
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const NS='http://www.w3.org/2000/svg';
const svgCache={};
function loadSVG(name){if(!svgCache[name])svgCache[name]=fetch('assets/'+name).then(r=>r.text()).catch(()=>'');return svgCache[name]}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
function tween(ms,fn,tok){return new Promise(res=>{const t0=performance.now();(function f(now){if(tok&&tok.dead)return res(false);let t=Math.min(1,(now-t0)/ms);fn(ease(t),t);if(t<1)requestAnimationFrame(f);else res(true)})(t0)})}
const sleep=(ms,tok)=>new Promise(r=>setTimeout(()=>r(!(tok&&tok.dead)),ms));
function el(tag,attrs={},html){const e=document.createElement(tag);for(const k in attrs){if(k==='class')e.className=attrs[k];else if(k.startsWith('on'))e.addEventListener(k.slice(2),attrs[k]);else e.setAttribute(k,attrs[k])}if(html!=null)e.innerHTML=html;return e}
function pressGroup(btns,on){btns.forEach(b=>{const a=b===on;b.setAttribute('aria-pressed',a);if(b.classList.contains('btn'))b.classList.toggle('ghost',!a)})}
function parsePath(d){const t=d.match(/[MLHVQCZmlhvqcz]|-?\d*\.?\d+(?:e-?\d+)?/g);let i=0,cmd='',x=0,y=0,sx=0,sy=0;const segs=[];const num=()=>parseFloat(t[i++]);
  while(i<t.length){if(/[A-Za-z]/.test(t[i]))cmd=t[i++];
    switch(cmd){case'M':x=num();y=num();sx=x;sy=y;segs.push(['M',x,y]);cmd='L';break;case'L':x=num();y=num();segs.push(['L',x,y]);break;case'H':x=num();segs.push(['L',x,y]);break;case'V':y=num();segs.push(['L',x,y]);break;
      case'Q':{const a=num(),b=num();x=num();y=num();segs.push(['Q',a,b,x,y]);break}case'C':{const a=num(),b=num(),c=num(),e=num();x=num();y=num();segs.push(['C',a,b,c,e,x,y]);break}
      case'Z':case'z':segs.push(['Z']);x=sx;y=sy;cmd='';break;default:i++}}return segs}
function ser(segs){return segs.map(s=>s[0]+(s.length>1?s.slice(1).map(v=>+v.toFixed(2)).join(' '):'')).join('')}
function anchors(segs){const a=[];segs.forEach((s,k)=>{if(s[0]!=='Z')a.push({k,x:s[s.length-2],y:s[s.length-1]})});return a}
function baSlider(box){const h=$('.handle',box),c=$('.clip',box);function set(p){p=Math.max(0,Math.min(100,p));h.style.left=p+'%';c.style.clipPath=`inset(0 0 0 ${p}%)`;h.setAttribute('aria-valuenow',Math.round(p))}
  box.addEventListener('pointerdown',e=>{box.setPointerCapture(e.pointerId);const r=box.getBoundingClientRect();const mv=ev=>set((ev.clientX-r.left)/r.width*100);mv(e);const up=()=>{box.removeEventListener('pointermove',mv);box.removeEventListener('pointerup',up)};box.addEventListener('pointermove',mv);box.addEventListener('pointerup',up)});
  h.addEventListener('keydown',e=>{const v=+h.getAttribute('aria-valuenow');if(e.key==='ArrowLeft')set(v-5);if(e.key==='ArrowRight')set(v+5)});set(50)}
function flowerPts(off,C,r){const pts=[];for(let k=0;k<360;k++){const a=k*Math.PI/180;let best=0;for(const c of C){const ux=Math.cos(a),uy=Math.sin(a);const b=ux*c[0]+uy*c[1];const disc=b*b-(c[0]*c[0]+c[1]*c[1]-(r+off)*(r+off));if(disc>=0)best=Math.max(best,b+Math.sqrt(disc))}pts.push([best*Math.cos(a),best*Math.sin(a)])}return pts}
function smooth(p,n){let q=p;for(let k=0;k<n;k++)q=q.map((v,i)=>{const a=q[(i+q.length-1)%q.length],b=q[(i+1)%q.length];return[(a[0]+2*v[0]+b[0])/4,(a[1]+2*v[1]+b[1])/4]});return q}
const toD=(p,s=1,ox=0,oy=0)=>'M'+p.map(v=>(ox+v[0]*s).toFixed(2)+' '+(oy+v[1]*s).toFixed(2)).join('L')+'Z';
const FC=[...Array(5)].map((_,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;return[25*Math.cos(a),25*Math.sin(a)]});
const H=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function zoom(src,t){if(window.QLB)window.QLB(src,t)}
const INIT={};
INIT[2]=()=>{
  $('#platLinks').innerHTML=Q3.plat.map(p=>`<a href="${p.u}" target="_blank" rel="noopener">${p.n}</a>`).join('');
  $('#kwg').innerHTML=Q3.kw.map(c=>`<div class="col"><h3>${c.h}</h3><div class="chips">${c.ar.map(w=>`<button type="button">${w}</button>`).join('')}${c.en.map(w=>`<button type="button" class="en">${w}</button>`).join('')}</div></div>`).join('');
  $('#kwg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('#kwMsg').textContent='نُسخت: '+b.textContent;try{navigator.clipboard.writeText(b.textContent).catch(()=>{$('#kwMsg').textContent='انسخيها يدويًا: '+b.textContent})}catch(err){}$$('#kwg button').forEach(x=>x.classList.remove('cpd'));b.classList.add('cpd')});
  const st=$('#rs-stage');st.innerHTML=`<div class="br"><div class="site"><div class="url"><span class="lg"></span><span class="q"></span><span>🔍</span></div><div class="res"></div></div><div class="mood"><h6>لوحة الإلهام · Moodboard</h6><div class="g"></div></div></div>`;
  const lg=$('.lg',st),q=$('.q',st),res=$('.res',st),g=$('.g',st);let mood=[];
  const cardH=c=>c.img?`<img src="assets/${c.img}" alt="">`:`<div class="ph" style="background:${c.c}">${c.ph}</div>`;
  function site(k,typed,marked){const R=Q3.research[k];lg.textContent=R.site;lg.style.background=R.col;q.textContent=typed?R.q:'';
    res.innerHTML=typed?R.cards.map(c=>`<div class="c ${marked?(c.k?'keep':'rej'):''}">${cardH(c)}<span class="why">${c.k?'✓ ':'✕ '}${c.w}</span></div>`).join(''):''}
  function addMood(k){Q3.research[k].cards.filter(c=>c.k).forEach(c=>{if(mood.length<9&&!mood.includes(c))mood.push(c)});drawMood()}
  function drawMood(){g.innerHTML=mood.map(c=>`<div>${cardH(c)}</div>`).join('')}
  const steps=[];
  Q3.research.forEach((R,k)=>{
    steps.push({t:'البحث في '+R.site,goal:'نجمع مراجع للشكل والملمس من منصة مناسبة.',tool:`<span class="en">${R.site}</span> · شريط البحث`,act:`نكتب عبارة البحث: <span class="en">${R.q}</span>`,res:'نتائج كثيرة ومتنوعة، وليس كلها مناسبًا.',
      async run(c){site(k,false);await c.toEl(q,.3,.5);await c.click();await c.typeText(q,R.q,40);await c.wait(300);site(k,true);await c.wait(500)},end(){site(k,true)}});
    steps.push({t:'تحليل النتائج واستبعاد غير المناسب',goal:'نُبقي ما يخدم القيم: النعومة والطبيعة والنقاء.',tool:'عين المصممة + أسباب واضحة',act:'نقبل ✓ أو نرفض ✕ كل نتيجة مع ذكر السبب.',res:'المقبول ينتقل إلى لوحة الإلهام.',
      async run(c){site(k,true);const cs=$$('.c',res);for(let j=0;j<cs.length;j++){await c.toEl(cs[j],.5,.5,420);await c.click();cs[j].classList.add(R.cards[j].k?'keep':'rej');if(R.cards[j].k&&mood.length<9&&!mood.includes(R.cards[j])){mood.push(R.cards[j]);drawMood()}await c.wait(250)}},end(){site(k,true,true);addMood(k)}});
  });
  steps.push({t:'لوحة الإلهام مكتملة',goal:'مرجع بصري واحد نعود إليه في كل قرار.',tool:'Pinterest Board / Milanote / Figma',act:'نرتب المراجع ونكتب تحت كل صورة ما نأخذه منها.',res:'اتجاه بصري واضح قبل أي تصميم.',
    async run(c){await c.toEl(g,.5,.5);await c.click();await c.wait(600)},end(){}});
  Sim('rs',{prefix:'rs',steps,reset(){mood=[];drawMood();site(0,false)}});
};
/* ================= 3 ================= */
INIT[3]=()=>{
  const pw=$('#pw-stage');pw.innerHTML=`<div class="comp">${Q3.pcomp.map(c=>`<div class="ln"><b style="background:${c[1]}">${c[0]}</b><span></span></div>`).join('')}<span class="send">إرسال ↵</span></div>`;
  const lines=$$('.ln',pw);
  const psteps=Q3.pcomp.map((c,k)=>({t:'الجزء '+AR(k+1)+': '+c[0],goal:Q3.pcompWhy[k],tool:'حقل البرومت في Claude أو Magnific',act:'نكتب: «'+c[2]+'»',res:k<6?'سطر جديد واضح في البرومت.':'برومت كامل بسبعة أجزاء جاهز للإرسال.',
    async run(x){lines[k].classList.add('on');const sp=$('span',lines[k]);await x.toEl(sp,.9,.5);await x.click();await x.typeText(sp,c[2],22);if(k===6){const s=$('.send',pw);s.style.opacity=1;await x.toEl(s);await x.click()}},
    end(){lines[k].classList.add('on');$('span',lines[k]).textContent=c[2];if(k===6)$('.send',pw).style.opacity=1}}));
  Sim('pw',{prefix:'pw',steps:psteps,reset(){lines.forEach(l=>{l.classList.remove('on');$('span',l).textContent=''});$('.send',pw).style.opacity=0}});
  const b5=$('#brief5');b5.innerHTML=`<div class="lg">${Object.entries(Q3.b5keys).map(([k,v])=>`<button type="button" data-k="${k}" style="background:${v[1]}">${v[0]}</button>`).join('')}<button type="button" data-k="" style="background:var(--bg2);color:var(--ink)">الكل</button></div>`+Q3.brief5.map(s=>`<p><mark data-k="${s[0]}" style="background:${Q3.b5keys[s[0]][1]}">${s[1]}</mark></p>`).join('');
  b5.addEventListener('click',e=>{const b=e.target.closest('.lg button');if(!b)return;const k=b.dataset.k;b5.classList.toggle('f',!!k);$$('mark',b5).forEach(m=>m.classList.toggle('hl',m.dataset.k===k))});
  $('#brief5raw').textContent=Q3.brief5.map(s=>s[1]).join('\n\n');
  $('#tplAR').textContent=Q3.tplAR;$('#tplEN').textContent=Q3.tplEN;
  const it=$('#it-stage');it.innerHTML=`<div class="pane"><div class="pp"><h6 id="itH">البرومت</h6><div id="itP"></div></div><div class="im"><span class="lab" id="itL">المرفق</span><img id="itA" src="assets/ai_open_cg.webp" alt="رندر الشكل"><img id="itB" src="assets/ai_open_v1.webp" alt="النتيجة الأولى" style="opacity:0"><img id="itC" src="assets/ai_open_v2.webp" alt="النتيجة بعد التعديل" style="opacity:0"><svg id="itS" viewBox="0 0 1201 1400" preserveAspectRatio="xMidYMid meet"></svg></div></div>`;
  const itP=$('#itP'),itH=$('#itH'),itL=$('#itL'),A=$('#itA'),B=$('#itB'),C=$('#itC'),S=$('#itS');
  const probs=[[420,960,190,170,'١. الأعواد كتلة واحدة مكدّسة'],[640,430,270,240,'٢. داخل الغطاء وردي سادة: المطلوب Pattern Light'],[300,1170,260,110,'٣. الجدار الخارجي بخطوط: المطلوب Pattern Dark']];
  function show(a,b,c2){A.style.opacity=a;B.style.opacity=b;C.style.opacity=c2}
  function drawProbs(n){S.innerHTML=probs.slice(0,n).map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="${p[2]}" ry="${p[3]}" fill="none" stroke="#e2002b" stroke-width="9" stroke-dasharray="26 14"/><rect x="${Math.max(10,p[0]-330)}" y="${p[1]-p[3]-80}" width="660" height="64" rx="14" fill="#e2002b"/><text x="${Math.max(340,p[0])}" y="${p[1]-p[3]-36}" font-size="34" fill="#fff" text-anchor="middle" font-family="Readex Pro">${p[4]}</text>`).join('')}
  const isteps=[
    {t:'نرفق رندر الشكل',goal:'نعطي الأداة الشكل والزاوية الصحيحين بدل وصفهما.',tool:'Magnific · Nano Banana Pro · زر المرفقات',act:'نرفع رندر العبوة المفتوحة كصورة مرجعية.',res:'الأداة ترى الشكل الدقيق.',
      async run(c){show(1,0,0);itH.textContent='المرفق';itP.textContent='ai_open_cg.webp  ← الصورة ١: الشكل والزاوية';await c.toEl(A,.5,.5);await c.click();await c.wait(500)},end(){show(1,0,0);itP.textContent='ai_open_cg.webp  ← الصورة ١: الشكل والزاوية'}},
    {t:'برومت التحويل إلى صورة واقعية',goal:'تحويل الرندر إلى تصوير منتج حقيقي دون تغيير الشكل.',tool:'برومت إنجليزي · ١٥ ديسمبر',act:'نكتب البرومت الفعلي المستخدم (WD).',res:'برومت محدد: الزاوية والخامة والإضاءة، وما لا يتغير.',
      async run(c){itH.textContent='البرومت · Magnific · WD';await c.toEl(itP,.5,.2);await c.click();const t=MAG3.WD.p;itP.textContent='';for(let j=0;j<t.length;j+=6){itP.textContent=t.slice(0,j+6);await c.wait(14)}},end(){itH.textContent='البرومت · Magnific · WD';itP.textContent=MAG3.WD.p}},
    {t:'النتيجة الأولى',goal:'نرى ماذا فهمت الأداة.',tool:'زر Generate',act:'نولّد نسخة واحدة فقط.',res:'صورة واقعية، لكن فيها أخطاء.',
      async run(c){await c.toEl(itL,.5,.5);await c.click();itL.textContent='النتيجة ١ · v1';await c.tween(600,e=>show(1-e,e,0));await c.wait(400)},end(){show(0,1,0);itL.textContent='النتيجة ١ · v1'}},
    {t:'تحليل النتيجة: ما الخطأ بالضبط؟',goal:'نصف كل مشكلة بدقة قبل أي تعديل.',tool:'المقارنة بالمرجع المعتمد',act:'نحدد ثلاث مشكلات في أماكنها على الصورة.',res:'قائمة ملاحظات قابلة للتحويل إلى برومت.',
      async run(c){show(0,1,0);for(let n=1;n<=3;n++){const p=probs[n-1];const q=c.svgPt(S,p[0],p[1]);await c.to(q[0],q[1]);await c.click();drawProbs(n);await c.wait(700)}},end(){show(0,1,0);drawProbs(3)}},
    {t:'برومت التعديل (Retouch)',goal:'تعديل المشكلات فقط، مع الإبقاء على كل ما هو صحيح.',tool:'Magnific · Retouch · ١٥ ديسمبر',act:'نكتب برومت التعديل الفعلي (UP) مع إرفاق النتيجة الأولى.',res:'تعليمات تستهدف الأخطاء الثلاثة.',
      async run(c){itH.textContent='برومت التعديل · Retouch · UP';const t=MAG3.UP.p;itP.textContent='';await c.toEl(itP,.5,.2);await c.click();for(let j=0;j<t.length;j+=6){itP.textContent=t.slice(0,j+6);await c.wait(14)}},end(){itH.textContent='برومت التعديل · Retouch · UP';itP.textContent=MAG3.UP.p}},
    {t:'النتيجة بعد التعديل',goal:'نتحقق أن الأخطاء صُححت دون مشكلات جديدة.',tool:'Generate ثم مقارنة',act:'نولّد ونقارن بالنتيجة الأولى.',res:'نتيجة أقرب للمرجع. بعدها نركّب الشعار والباترن الأصليين.',
      async run(c){S.innerHTML='';await c.toEl(itL,.5,.5);await c.click();itL.textContent='النتيجة ٢ · v2';await c.tween(700,e=>show(0,1-e,e));await c.wait(500)},end(){S.innerHTML='';show(0,0,1);itL.textContent='النتيجة ٢ · v2'}}
  ];
  Sim('it',{prefix:'it',steps:isteps,reset(){show(1,0,0);S.innerHTML='';itL.textContent='المرفق';itH.textContent='البرومت';itP.textContent=''}});
};
/* ================= 4 ================= */
INIT[4]=async()=>{
  const art=$('#artSvg'),panel=$('#lg-panel');
  const logoTxt=await loadSVG('logo.svg');
  const logoInner=logoTxt.replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
  const LP=[...logoInner.matchAll(/<path fill="([^"]+)" d="([^"]+)"/g)].map(m=>({fill:m[1],d:m[2],segs:parsePath(m[2])}));
  const LOGO_VB='218.28 461.50 592.83 232.77';
  const qd=await fetch('assets/s3/qutna_outlines.json').then(r=>r.json());
  const glyphSegs=qd.parts.map(p=>({g:p[0],x:p[1],segs:parsePath(p[2])}));
  const GV='-2520 -960 2560 1040',GBOX='x="150" y="190" width="1300" height="528"';
  const glyphSVG=(o={})=>`<svg ${GBOX} viewBox="${GV}" overflow="visible"><g transform="scale(1,-1)">${glyphSegs.map((p,i)=>`<path data-i="${i}" transform="translate(${p.x},0)" d="${ser(p.segs)}" fill="${o.fill||'#783B50'}"/>`).join('')}</g></svg>`;
  const LBOX='x="150" y="195" width="1300" height="510"';
  function setPanel(h){panel.innerHTML=h}
  const charP=f=>`<h5>Character</h5><div class="lp sel">${f}</div><div class="lp">SemiBold 600</div><div class="lp">Size: 508 pt</div><div class="lp">Tracking: 0</div>`;
  const layP=n=>`<h5>Layers</h5>${n.map((x,i)=>`<div class="lp ${i===0?'sel':''}"><span class="eye">👁</span>${x}</div>`).join('')}`;
  function subpaths(segs){const out=[];let cur=null;segs.forEach(s=>{if(s[0]==='M'){cur=[s];out.push(cur)}else cur&&cur.push(s)});return out}
  const mainSubs=subpaths(LP[5].segs);
  async function trace(c,inner,segsArr,ms){
    for(const sp of segsArr){const p=document.createElementNS(NS,'path');p.setAttribute('fill','none');p.setAttribute('stroke','#2a7fff');p.setAttribute('stroke-width','1.4');inner.appendChild(p);
      const ag=document.createElementNS(NS,'g');inner.appendChild(ag);
      for(let k=0;k<sp.length;k++){const s=sp[k];if(s[0]==='Z'){p.setAttribute('d',ser(sp.slice(0,k+1)));continue}
        const x=s[s.length-2],y=s[s.length-1];const q=c.svgPt(inner,x,y);await c.to(q[0],q[1],ms);
        if(s[0]==='C')ag.innerHTML=`<line x1="${x}" y1="${y}" x2="${s[3]}" y2="${s[4]}" stroke="#2a7fff" stroke-width=".6"/><circle cx="${s[3]}" cy="${s[4]}" r="1.4" fill="#fff" stroke="#2a7fff" stroke-width=".5"/>`;
        p.setAttribute('d',ser(sp.slice(0,k+1)));const a=document.createElementNS(NS,'rect');a.setAttribute('x',x-1.3);a.setAttribute('y',y-1.3);a.setAttribute('width',2.6);a.setAttribute('height',2.6);a.setAttribute('fill','#fff');a.setAttribute('stroke','#2a7fff');a.setAttribute('stroke-width','.5');inner.appendChild(a);
        if(k%6===0)await c.click()}
      ag.remove()}
  }
  const fontList=[['Cairo','Cairo'],['Tajawal','Tajawal'],['Noto Naskh Arabic','Noto Naskh'],['Amiri','Amiri'],['Readex Pro','Readex Pro ✓']];
  const finalAll=()=>`<svg ${LBOX} viewBox="${LOGO_VB}" overflow="visible">${logoInner}</svg>`;
  const textEl=t=>`<text id="tt" x="1460" y="677" font-family="Readex Pro" font-weight="600" font-size="508" text-anchor="end" fill="#783B50">${t}</text>`;
  const gX=(gi,v)=>150+(v+glyphSegs[gi].x+2520)*.508,gY=v=>190+(960-v)*.508;
  const ptsOf=gi=>anchors(glyphSegs[gi].segs).map(a=>`<rect x="${gX(gi,a.x)-6}" y="${gY(a.y)-6}" width="12" height="12" fill="#fff" stroke="#2a7fff" stroke-width="2.5"/>`).join('');
  const steps=[
   {t:'كتابة الاسم بأداة النص',goal:'نبدأ من الاسم بخط العلامة كنقطة انطلاق.',tool:'Type Tool <span class="kbd">T</span>',act:'نضغط على لوح الرسم ونكتب «قطنة».',res:'نص حيّ قابل لتغيير الخط والحجم.',
    async run(c){art.innerHTML='';setPanel(charP('Readex Pro'));await c.tool('T');const p=c.svgPt(art,1400,520);await c.to(p[0],p[1]);await c.click();
      art.innerHTML=textEl('');const tt=$('#tt',art);for(const ch of ['ق','قط','قطن','قطنة']){tt.textContent=ch;await c.wait(420)}},
    end(){art.innerHTML=textEl('قطنة');setPanel(charP('Readex Pro'))}},
   {t:'تجربة الخطوط',goal:'نختار الخط الأقرب لقيم النعومة والحداثة.',tool:'Window › Type › Character <span class="kbd">Ctrl+T</span>',act:'نجرب خمسة خطوط على الكلمة نفسها ونقارن.',res:'Readex Pro: ناعم وحديث ويتسق مع الهوية.',
    async run(c){const tt=$('#tt',art);if(!tt)return;for(const f of fontList){setPanel(charP(f[1]));await c.toEl($('.lp.sel',panel),.5,.5,300);await c.click();tt.setAttribute('font-family',f[0]);await c.wait(900)}},
    end(){const tt=$('#tt',art);tt&&tt.setAttribute('font-family','Readex Pro');setPanel(charP('Readex Pro ✓'))}},
   {t:'تحويل النص إلى مسارات',goal:'نحوّل الحروف إلى أشكال قابلة للتعديل بالنقاط.',tool:'Type › Create Outlines <span class="kbd">Shift+Ctrl+O</span>',act:'نحدد النص بأداة التحديد ثم ننفذ الأمر من القائمة.',res:'النص أصبح مسارات، ولم يعد قابلًا للكتابة.',
    async run(c){await c.tool('V');const p=c.svgPt(art,800,520);await c.to(p[0],p[1]);await c.click();await c.menu('Type',[['Character…','Ctrl+T'],['Create Outlines','Shift+Ctrl+O'],['Find Font…','']],1);
      art.innerHTML=glyphSVG()+`<rect x="${150+101*.508}" y="${190+90*.508}" width="${2357*.508}" height="${870*.508}" fill="none" stroke="#2a7fff" stroke-width="2"/>`;setPanel(layP(['&lt;Group&gt; · 4 Paths']));await c.wait(500)},
    end(){art.innerHTML=glyphSVG();setPanel(layP(['&lt;Group&gt; · 4 Paths']))}},
   {t:'إظهار نقاط الارتكاز',goal:'نرى بنية الحرف: نقاط ومقابض.',tool:'Direct Selection <span class="kbd">A</span>',act:'نضغط على حرف الطاء لإظهار نقاطه.',res:'كل نقطة يمكن تحريكها وحدها.',
    async run(c){art.innerHTML=glyphSVG()+'<g id="pts"></g>';await c.tool('A');const an=anchors(glyphSegs[1].segs);const p=c.svgPt(art,gX(1,an[0].x),gY(an[0].y));await c.to(p[0],p[1]);await c.click();$('#pts',art).innerHTML=ptsOf(1);await c.wait(600)},
    end(){art.innerHTML=glyphSVG()+'<g id="pts">'+ptsOf(1)+'</g>'}},
   {t:'تحريك نقطة والمقابض',goal:'نفهم كيف يغيّر سحب نقطة شكل الحرف.',tool:'Direct Selection <span class="kbd">A</span> + سحب',act:'نسحب نقطة أعلى الطاء، ثم نعيدها بـ <span class="kbd">Ctrl+Z</span>.',res:'الحرف يتغير بنعومة لأن المقابض تتحرك معه.',
    async run(c){art.innerHTML=glyphSVG()+'<g id="ed"></g>';const gi=1,g=glyphSegs[gi];const P=$(`path[data-i="${gi}"]`,art);
      const an=anchors(g.segs);let best=an[0];an.forEach(a=>{if(a.y>best.y)best=a});const k=best.k;
      const pt=c.svgPt(art,gX(gi,best.x),gY(best.y));await c.to(pt[0],pt[1]);await c.click();
      const apply=(dx,dy)=>{const s=g.segs.map(q=>q.slice());const sk=s[k];sk[sk.length-2]+=dx;sk[sk.length-1]+=dy;if(sk[0]==='Q'){sk[1]+=dx*.5;sk[2]+=dy*.5}if(sk[0]==='C'){sk[3]+=dx;sk[4]+=dy}const nx=s[k+1];if(nx&&nx[0]==='Q'){nx[1]+=dx*.5;nx[2]+=dy*.5}if(nx&&nx[0]==='C'){nx[1]+=dx;nx[2]+=dy}P.setAttribute('d',ser(s));$('#ed',art).innerHTML=`<rect x="${gX(gi,best.x+dx)-7}" y="${gY(best.y+dy)-7}" width="14" height="14" fill="#2a7fff"/>`;return c.svgPt(art,gX(gi,best.x+dx),gY(best.y+dy))};
      await c.tween(1200,e=>{const q=apply(-180*e,120*e);c.jump(q[0],q[1])});await c.wait(700);await c.tween(700,e=>{const q=apply(-180*(1-e),120*(1-e));c.jump(q[0],q[1])})},
    end(){art.innerHTML=glyphSVG()}},
   {t:'إعادة رسم الحرف بأداة القلم',goal:'نرسم شكل الشعار بخطوط أنظف من الخط الأصلي.',tool:'Pen <span class="kbd">P</span> · نقرة = زاوية، سحب = منحنى',act:'نضع قالب الشكل بشفافية ٢٥٪ ونقفله، ثم نضع النقاط واحدة واحدة.',res:'مسار جديد بنقاط قليلة ومنحنيات ناعمة.',
    async run(c){art.innerHTML=glyphSVG({fill:'#783B5018'})+`<svg id="tr" ${LBOX} viewBox="${LOGO_VB}" overflow="visible"><g opacity=".25">${LP.slice(0,6).map(p=>`<path fill="#999" d="${p.d}"/>`).join('')}</g></svg>`;setPanel(layP(['رسم القلم','Template 25% 🔒']));
      await c.tool('P');await trace(c,$('#tr',art),mainSubs,140);await c.wait(400)},
    end(){art.innerHTML=`<svg ${LBOX} viewBox="${LOGO_VB}" overflow="visible"><path d="${LP[5].d}" fill="none" stroke="#2a7fff" stroke-width="1.4"/></svg>`;setPanel(layP(['رسم القلم','Template 25% 🔒']))}},
   {t:'رسم زهرة القطن',goal:'رمز الزهرة: لوزة قطن بفصوص منتفخة وأوراق كأس.',tool:'Pen <span class="kbd">P</span> · Curvature <span class="kbd">Shift+~</span>',act:'نرسم مسارات الزهرة فوق القالب.',res:'خمسة مسارات للزهرة.',
    async run(c){art.insertAdjacentHTML('beforeend',`<svg id="tr2" ${LBOX} viewBox="${LOGO_VB}" overflow="visible"><g opacity=".25">${LP.slice(6).map(p=>`<path fill="#999" d="${p.d}"/>`).join('')}</g></svg>`);
      const subs=[];LP.slice(6).forEach(p=>subpaths(p.segs).forEach(s=>subs.push(s)));await trace(c,$('#tr2',art),subs,90)},
    end(){art.innerHTML=`<svg ${LBOX} viewBox="${LOGO_VB}" overflow="visible"><path d="${LP[5].d}" fill="none" stroke="#2a7fff" stroke-width="1.4"/>${LP.slice(6).map(p=>`<path d="${p.d}" fill="none" stroke="#2a7fff" stroke-width="1"/>`).join('')}</svg>`}},
   {t:'دمج الرمز مع الحرف',goal:'نجعل الزهرة جزءًا من التاء المربوطة.',tool:'Shape Builder <span class="kbd">Shift+M</span>',act:'نحدد المسارات ثم نسحب فوق المناطق لدمجها، ونضغط Alt لحذف الزائد.',res:'شكل واحد متصل، وتعبئة بألوان الهوية.',
    async run(c){const sv=art.querySelector('svg');await c.tool('SM');const a=c.svgPt(sv,560,600),b=c.svgPt(sv,300,600);await c.to(a[0],a[1]);await c.click();await c.tween(1200,e=>c.jump(a[0]+(b[0]-a[0])*e,a[1]));
      sv.innerHTML=`<path d="${LP[5].d}" fill="#732F4B"/>`+LP.slice(6).map(p=>`<path d="${p.d}" fill="${p.fill}"/>`).join('');await c.wait(500)},
    end(){art.innerHTML=`<svg ${LBOX} viewBox="${LOGO_VB}" overflow="visible"><path d="${LP[5].d}" fill="#732F4B"/>${LP.slice(6).map(p=>`<path d="${p.d}" fill="${p.fill}"/>`).join('')}</svg>`}},
   {t:'النقاط بشكل بتلة',goal:'نقاط الحروف تتبع لغة الزهرة نفسها.',tool:'Pen <span class="kbd">P</span> ثم نسخ <span class="kbd">Alt+سحب</span>',act:'نرسم نقطة واحدة بشكل بتلة، ونكررها في أماكن النقاط الخمس.',res:'اسم كامل بلغة بصرية واحدة.',
    async run(c){const sv=art.querySelector('svg');await c.tool('P');for(let k=0;k<5;k++){const a=anchors(LP[k].segs)[0];const q=c.svgPt(sv,a.x,a.y);await c.to(q[0],q[1]);await c.click();sv.insertAdjacentHTML('afterbegin',`<path d="${LP[k].d}" fill="#732F4B"/>`);await c.wait(300)}},
    end(){art.innerHTML=finalAll()}},
   {t:'التوازن والمسافات',goal:'نضبط المسافات بين الحروف ونحدد المساحة الآمنة.',tool:'Smart Guides <span class="kbd">Ctrl+U</span> · Align',act:'نقيس المسافات بين النقاط، ونرسم المساحة الآمنة بمقدار x.',res:'المساحة الآمنة = ارتفاع النقطة.',
    async run(c){const s=1300/592.83;const LX=v=>150+(v-218.28)*s,LY=v=>195+(v-461.5)*s;const x=41*s;art.innerHTML=finalAll()+`<g id="dl" opacity="0">${[[710,467],[752,467],[316,467],[358,467],[461,524]].map(d=>`<rect x="${LX(d[0])-4}" y="${LY(d[1])-4}" width="${41*s+8}" height="${41*s+8}" fill="none" stroke="#2a7fff" stroke-width="3"/>`).join('')}</g><rect id="cs" x="${LX(224.28)-x}" y="${LY(467.5)-x}" width="${(805.11-224.28)*s+2*x}" height="${(688.26-467.5)*s+2*x}" fill="none" stroke="#e6007e" stroke-width="3" stroke-dasharray="12 9" opacity="0"/>`;
      for(const d of [[710,467],[316,467],[461,524]]){const q=c.svgPt(art,LX(d[0]+20),LY(d[1]+20));await c.to(q[0],q[1]);await c.click()}$('#dl',art).setAttribute('opacity',1);await c.wait(400);await c.tween(600,e=>$('#cs',art).setAttribute('opacity',e))},
    end(){const s=1300/592.83;const LX=v=>150+(v-218.28)*s,LY=v=>195+(v-461.5)*s;const x=41*s;art.innerHTML=finalAll()+`<rect x="${LX(224.28)-x}" y="${LY(467.5)-x}" width="${(805.11-224.28)*s+2*x}" height="${(688.26-467.5)*s+2*x}" fill="none" stroke="#e6007e" stroke-width="3" stroke-dasharray="12 9"/>`}},
   {t:'الفحص النهائي',goal:'نتأكد من نظافة المسارات قبل التسليم.',tool:'View › Outline <span class="kbd">Ctrl+Y</span>',act:'نعرض الهياكل فقط ونعدّ النقاط.',res:'شعار نظيف جاهز للنسخ اللونية.',
    async run(c){await c.menu('Select',[['All','Ctrl+A'],['Deselect','Shift+Ctrl+A'],['Same › Fill Color','']],0);let n=0;LP.forEach(p=>n+=anchors(p.segs).length);art.innerHTML=`<svg ${LBOX} viewBox="${LOGO_VB}" overflow="visible">${LP.map(p=>`<path d="${p.d}" fill="none" stroke="#111" stroke-width=".8"/>`).join('')}</svg><text x="800" y="840" font-family="Readex Pro" font-size="34" text-anchor="middle" fill="#6e4a57">${AR(n)} نقطة ارتكاز في ${AR(LP.length)} مسارًا</text>`;await c.wait(1600);art.innerHTML=finalAll()},
    end(){art.innerHTML=finalAll()}}
  ];
  Sim('lg',{prefix:'lg',steps,reset(){art.innerHTML='';setPanel(layP(['Layer 1']))}});
  const bz=$('#bz');const P0={A0:[70,250],H0:[120,110],H1a:[220,90],A1:[300,140],H1b:[380,190],H2:[470,60],A2:[530,250]};let P=JSON.parse(JSON.stringify(P0));
  function draw(){bz.innerHTML=`<path d="M${P.A0} C${P.H0} ${P.H1a} ${P.A1} C${P.H1b} ${P.H2} ${P.A2}" fill="none" stroke="#783B50" stroke-width="5"/>`+[['A0','H0'],['A1','H1a'],['A1','H1b'],['A2','H2']].map(([a,h])=>`<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[h][0]}" y2="${P[h][1]}" stroke="#2a7fff" stroke-width="1.5"/>`).join('')+
    Object.keys(P).map(k=>k[0]==='A'?`<rect data-k="${k}" x="${P[k][0]-11}" y="${P[k][1]-11}" width="22" height="22" fill="${k==='A1'?'#2a7fff':'#fff'}" stroke="#2a7fff" stroke-width="2" style="cursor:move"/>`:`<circle data-k="${k}" cx="${P[k][0]}" cy="${P[k][1]}" r="11" fill="#fff" stroke="#2a7fff" stroke-width="2" style="cursor:move"/>`).join('')+'<text x="16" y="345" font-size="15" fill="#6e4a57" font-family="Readex Pro">■ Anchor Point   ● Direction Handle</text>'}
  draw();let dk=null;
  bz.addEventListener('pointerdown',e=>{const k=e.target.dataset&&e.target.dataset.k;if(!k)return;dk=k;bz.setPointerCapture(e.pointerId)});
  bz.addEventListener('pointermove',e=>{if(!dk)return;const r=bz.getBoundingClientRect();const sc=Math.min(r.width/600,r.height/360);const ox=(r.width-600*sc)/2,oy=(r.height-360*sc)/2;const x=(e.clientX-r.left-ox)/sc,y=(e.clientY-r.top-oy)/sc;const dx=x-P[dk][0],dy=y-P[dk][1];P[dk]=[x,y];
    if(dk==='A1'){P.H1a=[P.H1a[0]+dx,P.H1a[1]+dy];P.H1b=[P.H1b[0]+dx,P.H1b[1]+dy]}if(dk==='A0'){P.H0=[P.H0[0]+dx,P.H0[1]+dy]}if(dk==='A2'){P.H2=[P.H2[0]+dx,P.H2[1]+dy]}
    if(dk==='H1a'){P.H1b=[2*P.A1[0]-x,2*P.A1[1]-y]}if(dk==='H1b'){P.H1a=[2*P.A1[0]-x,2*P.A1[1]-y]}draw()});
  bz.addEventListener('pointerup',()=>dk=null);$('#bzReset').onclick=()=>{P=JSON.parse(JSON.stringify(P0));draw()};
  $('#logoVars').innerHTML=[['#F5EEE5',null],['#783B50',{'#732F4B':'#F5EEE5','#F7F1E6':'#783B50','#D99BA4':'#D9A6A8'}],['#F0CE83',null],['#ffffff',{'#732F4B':'#111','#F7F1E6':'#fff','#D99BA4':'#fff'}]].map(v=>{let inner=logoInner;if(v[1])for(const c in v[1])inner=inner.split(c).join(v[1][c]);return `<div style="background:${v[0]}"><svg viewBox="${LOGO_VB}">${inner}</svg></div>`}).join('');
};
/* ================= 5 ================= */
INIT[5]=async()=>{
  const sst=$('#sw-stage'),spn=$('#sw-panel');
  const shapes=[[60,60,300,200],[380,60,180,200],[580,60,120,200],[60,280,320,140],[400,280,300,140]];
  sst.innerHTML=`<div class="ab" style="inset:16px"><svg id="swArt" viewBox="0 0 760 460" style="width:100%;height:100%">${shapes.map((s,i)=>`<rect data-i="${i}" x="${s[0]}" y="${s[1]}" width="${s[2]}" height="${s[3]}" rx="14" fill="#fff" stroke="#bbb" stroke-dasharray="6 5"/>`).join('')}</svg></div>`;
  const swArt=$('#swArt');
  function rpSw(n){spn.innerHTML=`<h5>Swatches</h5><div id="swL">${Q3.palette.slice(0,n).map(c=>`<div class="lp"><i style="width:22px;height:22px;border-radius:4px;background:${c.hex};border:1px solid #555;flex:none"></i>${c.n}</div>`).join('')}</div><div style="display:flex;gap:6px;margin-top:8px;justify-content:flex-end"><span id="swNew" style="border:1px solid #666;border-radius:4px;padding:0 8px">＋</span></div>`}
  const ssteps=[{t:'فتح لوحة Swatches',goal:'لوحة واحدة تحفظ ألوان الهوية.',tool:'Window › Swatches',act:'نفتح اللوحة من قائمة Window.',res:'لوحة فارغة جاهزة لألوان قُطنة.',async run(c){await c.menu('Window',[['Color','F6'],['Swatches',''],['Layers','F7']],1);rpSw(0)},end(){rpSw(0)}}];
  Q3.palette.forEach((col,k)=>{const cm=col.cmyk.split('/').map(s=>s.trim());ssteps.push({t:'لون جديد: '+col.n,goal:col.ar+' · '+AR(col.p)+'٪ من التصميم.',tool:'زر New Swatch ＋ في لوحة Swatches',act:`نكتب الاسم وقيم CMYK (${cm.join(' / ')})، ونفعّل Global.`,res:'لون عالمي: تعديله لاحقًا يحدّث كل العناصر.',
    async run(c){rpSw(k);await c.toEl($('#swNew',spn));await c.click();c.dialog('New Swatch',[{l:'Swatch Name',v:''},{l:'Color Type',v:'Process Color'},{l:'Global',chk:false},{l:'C',v:''},{l:'M',v:''},{l:'Y',v:''},{l:'K',v:''}]);
      await c.typeIn(0,col.n);await c.check(2);for(let j=0;j<4;j++)await c.typeIn(3+j,cm[j]);await c.ok();rpSw(k+1)},end(){rpSw(k+1)}})});
  ssteps.push({t:'تطبيق الألوان',goal:'نرى الألوان معًا بنسب استخدامها.',tool:'Selection <span class="kbd">V</span> + نقر على اللون',act:'نحدد كل شكل ثم نضغط على اللون في اللوحة.',res:'لوحة ألوان مطبقة جاهزة للتصميم.',
    async run(c){for(let i=0;i<5;i++){const r=$(`rect[data-i="${i}"]`,swArt);await c.toEl(r);await c.click();await c.toEl($$('#swL .lp',spn)[i],.3,.5);await c.click();r.setAttribute('fill',Q3.palette[i].hex);r.setAttribute('stroke','none')}},
    end(){$$('rect',swArt).forEach((r,i)=>{r.setAttribute('fill',Q3.palette[i].hex);r.setAttribute('stroke','none')})}});
  Sim('sw',{prefix:'sw',steps:ssteps,reset(){spn.innerHTML='<h5>—</h5>';$$('rect',swArt).forEach(r=>{r.setAttribute('fill','#fff');r.setAttribute('stroke','#bbb')})}});
  let mode='rgb';const pal=$('#pal5');
  function rp(){pal.innerHTML=Q3.palette.map(c=>`<div style="background:${c.hex};color:${c.dark?'#F5EEE5':'#3B1C28'}"><b>${c.n}</b>${c.ar}<span>${c.hex}</span><span>${mode==='rgb'?'RGB '+c.rgb:'CMYK '+c.cmyk}</span></div>`).join('')}
  rp();$('#ratio').innerHTML=Q3.palette.map(c=>`<i style="background:${c.hex};flex:${c.p};color:${c.dark?'#fff':'#3B1C28'}">${c.p>=7?AR(c.p)+'٪':''}</i>`).join('');
  $('#mRGB').onclick=()=>{mode='rgb';rp();pressGroup([$('#mRGB'),$('#mCMYK')],$('#mRGB'))};$('#mCMYK').onclick=()=>{mode='cmyk';rp();pressGroup([$('#mRGB'),$('#mCMYK')],$('#mCMYK'))};
  $('#typeRow').innerHTML=Q3.type.map(t=>`<div><span>${t.r}</span><p style="margin:0;font-weight:${t.w};font-size:${Math.min(t.fs,28)}px;color:var(--berryX)">${t.s}</p></div>`).join('');
  const ib=$('#icons'),big=$('#icBig');const svgs=[];
  for(const [n,t] of Q3.icons){const s=await loadSVG('icon_'+n+'.svg');svgs.push(s);ib.insertAdjacentHTML('beforeend',`<figure data-k="${svgs.length-1}"><div>${s}</div><figcaption>${t}</figcaption></figure>`)}
  let ik=0,itok={dead:true};
  function showIc(k){ik=k;$$('figure',ib).forEach((f,j)=>f.classList.toggle('on',j===k));big.innerHTML=svgs[k].replace('<svg','<svg class="ic"')+`<svg class="pen" viewBox="0 0 30 30"><path d="M3 27 L7 18 L22 3 L27 8 L12 23 Z" fill="#c9953d" stroke="#3B1C28" stroke-width="1.5"/><path d="M3 27 L7 18 L12 23 Z" fill="#3B1C28"/></svg>`;$('.pen',big).style.display='none'}
  async function drawIc(){itok.dead=true;const t=itok={dead:false};showIc(ik);const sv=$('svg.ic',big),pen=$('.pen',big);const ps=$$('path',sv);
    ps.forEach(p=>{p.style.fillOpacity=0;if(!p.getAttribute('stroke')||p.getAttribute('stroke')==='none'){p.style.stroke='#783B50';p.style.strokeWidth='1.5px'}const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L});pen.style.display='block';
    const br=big.getBoundingClientRect();
    for(const p of ps){const L=p.getTotalLength();const m=p.getScreenCTM();await tween(Math.max(500,Math.min(2200,L*14)),e=>{p.style.strokeDashoffset=L*(1-e);const q=p.getPointAtLength(L*e);const pt=sv.createSVGPoint();pt.x=q.x;pt.y=q.y;const s=pt.matrixTransform(m);pen.style.left=(s.x-br.left)+'px';pen.style.top=(s.y-br.top)+'px'},t);if(t.dead)return}
    pen.style.display='none';await tween(500,e=>ps.forEach(p=>p.style.fillOpacity=e),t)}
  ib.addEventListener('click',e=>{const f=e.target.closest('figure');if(f){showIc(+f.dataset.k);drawIc()}});
  $('#icDraw').onclick=drawIc;$('#icNext').onclick=()=>{showIc((ik+1)%svgs.length);drawIc()};showIc(1);
  const pst=$('#pt-stage'),ppn=$('#pt-panel');const T='assets/pattern_tile_light.svg';
  pst.innerHTML=`<div class="ab" id="ptAb" style="inset:14px;overflow:hidden;background:#F5EEE5"><div id="ptRep" style="position:absolute;inset:0;opacity:0;background:url(${T}) center/120px 120px repeat"></div><img id="ptTile" src="${T}" alt="بلاطة النمط" style="position:absolute;left:50%;top:50%;width:120px;height:120px;transform:translate(-50%,-50%)"><div id="ptBox" style="position:absolute;left:50%;top:50%;width:120px;height:120px;transform:translate(-50%,-50%);border:2px solid #4b6ef5;display:none"></div><div id="ptRect" style="position:absolute;left:8%;top:12%;width:0;height:0;border:2px solid #4b6ef5;background:url(${T}) 0 0/60px 60px repeat;background-color:transparent"></div></div>`;
  const rep=$('#ptRep'),tile=$('#ptTile'),box=$('#ptBox'),rect=$('#ptRect');
  const popt=(tt,w)=>`<h5>Pattern Options</h5><div class="lp">Name: Qutna Light</div><div class="lp sel" id="ptTT">Tile Type: ${tt}</div><div class="lp" id="ptW">Width: ${w}</div><div class="lp">Height: ${w}</div><div class="lp">Copies: 5 x 5</div><div class="lp" id="ptDone" style="justify-content:center;background:#4b6ef5;color:#fff;margin-top:6px">✓ Done</div>`;
  const swP='<h5>Swatches</h5><div class="lp sel"><i style="width:22px;height:22px;background:url(assets/pattern_tile_light.svg) 0 0/22px;border:1px solid #555;flex:none"></i>Qutna Light</div><div class="lp"><i style="width:22px;height:22px;background:#783B50;flex:none"></i>Qutna Dark</div>';
  const sz=v=>{tile.style.width=tile.style.height=box.style.width=box.style.height=v};
  const psteps=[
   {t:'تحديد عناصر البلاطة',goal:'البلاطة: زهرة وأوراق ونقاط مرتبة داخل مربع.',tool:'Selection <span class="kbd">V</span>',act:'نحدد كل عناصر البلاطة.',res:'العناصر محددة.',async run(c){await c.tool('V');await c.toEl(tile);await c.click();box.style.display='block';ppn.innerHTML='<h5>Layers</h5><div class="lp sel">Tile · 14 objects</div>'},end(){box.style.display='block';ppn.innerHTML='<h5>Layers</h5><div class="lp sel">Tile · 14 objects</div>'}},
   {t:'إنشاء النمط',goal:'نحوّل العناصر إلى نمط متكرر بلا فواصل.',tool:'Object › Pattern › Make',act:'ننفذ الأمر من القائمة.',res:'يظهر تكرار النمط ولوحة Pattern Options.',async run(c){await c.menu('Object',[['Transform',''],['Path',''],['Pattern › Make',''],['Expand…','']],2);rep.style.opacity=.55;ppn.innerHTML=popt('Grid','100 pt')},end(){rep.style.opacity=.55;ppn.innerHTML=popt('Grid','100 pt')}},
   {t:'نوع التكرار والمقاس',goal:'حجم الزهرة في النمط يطابق المنتج النهائي.',tool:'Pattern Options · Tile Type / Width',act:'نجرب Brick by Row، ثم نعود إلى Grid، ونكتب العرض ٤٠ مم (١١٣٫٣٩ pt).',res:'نمط متوازن بحجم مناسب للعبوة.',
    async run(c){ppn.innerHTML=popt('Grid','100 pt');await c.toEl($('#ptTT',ppn),.5,.5);await c.click();$('#ptTT',ppn).textContent='Tile Type: Brick by Row';await c.wait(900);await c.click();$('#ptTT',ppn).textContent='Tile Type: Grid';await c.toEl($('#ptW',ppn),.5,.5);await c.click();await c.typeText($('#ptW',ppn),'Width: 40 mm',60);rep.style.backgroundSize='136px 136px';sz('136px')},
    end(){ppn.innerHTML=popt('Grid','40 mm');rep.style.backgroundSize='136px 136px';sz('136px')}},
   {t:'الحفظ في Swatches',goal:'النمط يصبح لونًا يمكن تطبيقه على أي شكل.',tool:'زر Done',act:'نضغط Done أعلى لوح الرسم.',res:'نمط «Qutna Light» في لوحة Swatches.',async run(c){await c.toEl($('#ptDone',ppn));await c.click();rep.style.opacity=0;box.style.display='none';tile.style.opacity=0;ppn.innerHTML=swP},
    end(){rep.style.opacity=0;box.style.display='none';tile.style.opacity=0;ppn.innerHTML=swP}},
   {t:'تعبئة شكل بالنمط',goal:'نختبر النمط على مساحة حقيقية.',tool:'Rectangle <span class="kbd">M</span> + Swatch',act:'نرسم مستطيلًا ثم نضغط على النمط في Swatches.',res:'مساحة مغطاة بالنمط بلا فواصل.',
    async run(c){await c.tool('M');const r=pst.getBoundingClientRect(),R=c.root.getBoundingClientRect();const x0=r.left-R.left+r.width*.1,y0=r.top-R.top+r.height*.14,x1=r.left-R.left+r.width*.88,y1=r.top-R.top+r.height*.86;await c.to(x0,y0);await c.click();
      await c.tween(1000,e=>{c.jump(x0+(x1-x0)*e,y0+(y1-y0)*e);rect.style.width=(78*e)+'%';rect.style.height=(72*e)+'%'});await c.toEl($('.lp.sel',ppn),.3,.5);await c.click();Object.assign(rect.style,{backgroundColor:'#F5EEE5',backgroundSize:'136px 136px',borderColor:'transparent'})},
    end(){Object.assign(rect.style,{width:'78%',height:'72%',backgroundColor:'#F5EEE5',backgroundSize:'136px 136px',borderColor:'transparent'})}}
  ];
  Sim('pt',{prefix:'pt',steps:psteps,reset(){rep.style.opacity=0;rep.style.backgroundSize='120px 120px';tile.style.opacity=1;sz('120px');box.style.display='none';Object.assign(rect.style,{width:'0',height:'0',backgroundColor:'transparent',backgroundSize:'60px 60px',borderColor:'#4b6ef5'});ppn.innerHTML='<h5>Layers</h5><div class="lp">Tile</div>'}});
  const g=$('#idGal');g.innerHTML=[1,2,3,4,5,6,7,8,9].map(i=>`<figure><img src="assets/id_${i}.webp" alt="دليل الهوية صفحة ${i}" loading="lazy"><figcaption class="cap">صفحة ${AR(i)}</figcaption></figure>`).join('');
  $$('img',g).forEach(im=>im.onclick=()=>zoom(im.src,im.alt));
};
const PT=2.834646;
/* pencil drawing helper for sims */
async function drawPath(c,svg,d,o={}){const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('fill',o.fill||'none');p.setAttribute('stroke',o.color||'#3B1C28');p.setAttribute('stroke-width',o.w||3);p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');if(o.dash)p.setAttribute('stroke-dasharray',o.dash);svg.appendChild(p);
  if(o.inst)return p;const L=p.getTotalLength();if(!o.dash){p.style.strokeDasharray=L;p.style.strokeDashoffset=L}const fo=o.fill?1:0;if(o.fill)p.style.fillOpacity=0;
  const s0=p.getPointAtLength(0);const q0=c.svgPt(svg,s0.x,s0.y);await c.to(q0[0],q0[1],o.ms0||400);
  await c.tween(o.ms||Math.min(2600,300+L*2.2),e=>{if(!o.dash)p.style.strokeDashoffset=L*(1-e);const q=p.getPointAtLength(L*e);const s=c.svgPt(svg,q.x,q.y);c.jump(s[0],s[1])});
  p.style.strokeDasharray=o.dash||'';p.style.strokeDashoffset='';if(o.fill)await c.tween(300,e=>p.style.fillOpacity=e*fo);return p}
function addText(svg,x,y,t,o={}){const e=document.createElementNS(NS,'text');e.setAttribute('x',x);e.setAttribute('y',y);e.setAttribute('font-family','Readex Pro');e.setAttribute('font-size',o.fs||26);e.setAttribute('fill',o.color||'#3B1C28');e.setAttribute('text-anchor',o.anchor||'middle');if(o.w)e.setAttribute('font-weight',o.w);e.textContent=t;svg.appendChild(e);return e}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647-.5};
const wob=(pts,a=2.2)=>'M'+pts.map(p=>(p[0]+rnd()*a).toFixed(1)+' '+(p[1]+rnd()*a).toFixed(1)).join(' L');
const line=(x0,y0,x1,y1,n=8)=>[...Array(n+1)].map((_,i)=>[x0+(x1-x0)*i/n,y0+(y1-y0)*i/n]);
const poly=pts=>{let o=[];for(let i=0;i<pts.length-1;i++)o=o.concat(line(...pts[i],...pts[i+1]).slice(i?1:0));return o};
const ell=(cx,cy,rx,ry,a0=0,a1=360,n=40)=>[...Array(n+1)].map((_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return[cx+rx*Math.cos(a),cy+ry*Math.sin(a)]});
const sampled=(pts,k=6)=>pts.filter((_,i)=>i%k===0).concat([pts[0]]);

/* ================= 6 ================= */
INIT[6]=async()=>{
  /* ---- sketch sim ---- */
  const sk=$('#skSvg');
  const C4=[...Array(4)].map((_,i)=>{const a=Math.PI/4+i*Math.PI/2;return[25*Math.cos(a),25*Math.sin(a)]});
  const cloud=sampled(smooth(flowerPts(0,C4,22),4),6).map(p=>[600+p[0]*2.6,300+p[1]*2.6]);
  const flower=sampled(smooth(flowerPts(2.2,FC,22),6),6).map(p=>[1000+p[0]*2.3,270+p[1]*2.3]);
  const SK=[
   {t:'المفهوم أ: درج وأسطوانة',goal:'نبدأ بالحل المألوف لنفهم المشكلة.',tool:'ورقة ورصاص · رسم سريع',act:'نرسم علبة درج منزلقة وعلبة أسطوانية.',res:'حل عملي، لكنه بلا شخصية.',
    async run(c){seed=11;await drawPath(c,sk,wob(poly([[90,260],[290,260],[290,380],[90,380],[90,260]])));await drawPath(c,sk,wob(poly([[90,260],[140,220],[340,220],[290,260]])));await drawPath(c,sk,wob(poly([[290,380],[340,340],[340,220]])));
      await drawPath(c,sk,wob(poly([[60,300],[90,300]]),1),{w:2});await drawPath(c,sk,wob(ell(200,470,70,18)));await drawPath(c,sk,wob(poly([[130,470],[130,590]])));await drawPath(c,sk,wob(poly([[270,470],[270,590]])));await drawPath(c,sk,wob(ell(200,590,70,18,0,180,20)));addText(sk,200,660,'أ. درج وأسطوانة')},
    end(){}},
   {t:'المفهوم ب: السحابة',goal:'نجرب شكلًا ناعمًا له شخصية.',tool:'رصاص · منظر علوي',act:'نرسم منظرًا علويًا بأربعة فصوص منحنية.',res:'أنعم وأوضح، لكن الصلة بالقطن غير مباشرة.',
    async run(c){seed=23;await drawPath(c,sk,wob(cloud,2.5),{ms:2400});await drawPath(c,sk,wob(ell(600,300,40,40),1.5),{w:2,color:'#8a6d78'});addText(sk,600,520,'ب. سحابة · ٤ فصوص')},end(){}},
   {t:'المفهوم ج: زهرة بخمس بتلات',goal:'نربط الشكل مباشرة بزهرة القطن.',tool:'رصاص · منظر علوي',act:'نرسم خمس بتلات من مركز واحد.',res:'شكل يحكي قصة العلامة.',
    async run(c){seed=37;await drawPath(c,sk,wob(flower,2.5),{ms:2600});for(const f of FC){await drawPath(c,sk,wob(line(1000,270,1000+f[0]*2.3*.7,270+f[1]*2.3*.7,4),1.2),{w:1.6,color:'#8a6d78',ms:350})}addText(sk,1000,420,'ج. زهرة · ٥ بتلات')},end(){}},
   {t:'منظر جانبي: الغطاء والإغلاق',goal:'نفكر كيف تُفتح العبوة وتُغلق.',tool:'رصاص · منظر جانبي',act:'نرسم الجسم والغطاء والمفصل الخلفي وشريط الإغلاق.',res:'فكرة الغطاء المتصل بزر أمامي.',
    async run(c){seed=41;await drawPath(c,sk,wob(poly([[900,560],[1100,560],[1100,620],[900,620],[900,560]])));await drawPath(c,sk,wob(poly([[895,500],[1105,500],[1105,560],[895,560]])));await drawPath(c,sk,wob(ell(1105,560,7,7),1),{w:2});
      await drawPath(c,sk,wob(poly([[930,500],[890,500],[890,590]]),1.4),{color:'#783B50',w:4});await drawPath(c,sk,wob(ell(890,592,8,8),1),{color:'#c9953d',w:3});addText(sk,1000,665,'مفصل خلفي + شريط بزر',{fs:20})},end(){}},
   {t:'المقارنة والاختيار',goal:'نختار بمعايير البريف، لا بالذوق فقط.',tool:'قلم أحمر · ملاحظات',act:'نستبعد أ وب مع السبب، ونحيط ج.',res:'الزهرة هي الاتجاه المعتمد.',
    async run(c){seed=5;await drawPath(c,sk,wob(poly([[110,200],[300,420]]),2),{color:'#c8352f',w:4,ms:500});await drawPath(c,sk,wob(poly([[300,200],[110,420]]),2),{color:'#c8352f',w:4,ms:500});addText(sk,200,170,'بلا شخصية',{color:'#c8352f',fs:22});
      await drawPath(c,sk,wob(poly([[500,170],[700,430]]),2),{color:'#c8352f',w:4,ms:500});await drawPath(c,sk,wob(poly([[700,170],[500,430]]),2),{color:'#c8352f',w:4,ms:500});addText(sk,600,150,'لا صلة بالقطن',{color:'#c8352f',fs:22});
      await drawPath(c,sk,wob(ell(1000,400,175,300),3),{color:'#2f8a4a',w:4,ms:1400});addText(sk,1000,80,'✓ المعتمد',{color:'#2f8a4a',fs:28,w:600})},end(){}}
  ];
  /* end(): re-draw instantly by replaying run with an instant ctx */
  const instCtx={wait:async()=>{},tween:async(ms,fn)=>fn(1,1),to:async()=>{},jump(){},click:async()=>{},svgPt:()=>[0,0]};
  SK.forEach(s=>{const r=s.run;s.end=()=>{const n=sk.childNodes.length;s.__inst=true;r(instCtx)}});
  Sim('sk',{prefix:'sk',pencil:true,steps:SK,reset(){sk.innerHTML='<rect width="1200" height="700" fill="#f3ede3"/>'+[...Array(14)].map((_,i)=>`<line x1="0" y1="${50*i+40}" x2="1200" y2="${50*i+40}" stroke="#e4d9c8" stroke-width="1"/>`).join('')}});
  /* ---- evolution ---- */
  let ei=0;const em=$('#evoMain'),es=$('#evoStrip');
  const cloudSVG=`<svg viewBox="0 0 400 300" style="position:absolute;inset:0;width:100%;height:100%"><rect width="400" height="300" fill="#f3ede3"/><path d="${toD(smooth(flowerPts(2.2,[...Array(4)].map((_,i)=>{const a=Math.PI/4+i*Math.PI/2;return[25*Math.cos(a),25*Math.sin(a)]}),22),6),1.7,200,150)}" fill="#783B50" stroke="#3B1C28" stroke-width="2"/><text x="200" y="285" text-anchor="middle" font-family="Readex Pro" font-size="15" fill="#6e4a57">رسم توضيحي</text></svg>`;
  const vis=x=>x.svg?cloudSVG:`<img src="assets/${x.img}" alt="${x.t}">`;
  es.style.gridTemplateColumns=`repeat(${Q3.evo.length},minmax(0,1fr))`;
  es.innerHTML=Q3.evo.map((x,i)=>`<button type="button" data-i="${i}">${x.svg?`<div style="aspect-ratio:4/3;position:relative">${cloudSVG}</div>`:`<img src="assets/${x.img}" alt="">`}<span>${AR(i+1)}. ${x.t}</span></button>`).join('');
  function evo(i){ei=(i+Q3.evo.length)%Q3.evo.length;const x=Q3.evo[ei];em.innerHTML=vis(x);$('#evoT').textContent=AR(ei+1)+'. '+x.t;$('#evoD').textContent=x.d;$$('button',es).forEach((b,k)=>b.classList.toggle('on',k===ei))}
  es.onclick=e=>{const b=e.target.closest('button');if(b)evo(+b.dataset.i)};$('#evoPrev').onclick=()=>evo(ei-1);$('#evoNext').onclick=()=>evo(ei+1);evo(0);
  /* ---- dimensions ---- */
  const C=FC,r=22;const ds=$('#dimSvg');const S=3.1;
  function dimDraw(){const fl=smooth(flowerPts(2.2,C,r),6);const cx=200,cy=250;const X0=440,B=450,W=94*S/1.3;const y=v=>B-v*S;
    ds.innerHTML=`<text x="${cx}" y="40" text-anchor="middle" font-size="18" fill="#6e4a57" font-family="Readex Pro">منظر علوي</text>
<path class="a" d="${toD(fl,S,cx,cy)}" fill="#F5EEE5" stroke="#783B50" stroke-width="2"/>
<g class="a"><line x1="${cx-47.98*S}" y1="${cy+60*S/1.2}" x2="${cx+47.98*S}" y2="${cy+60*S/1.2}" stroke="#e6007e" stroke-width="2"/><text x="${cx}" y="${cy+60*S/1.2+26}" text-anchor="middle" font-size="20" fill="#e6007e" font-family="Readex Pro">≈ ٩٤ مم</text></g>
<text x="${X0+W/2}" y="40" text-anchor="middle" font-size="18" fill="#6e4a57" font-family="Readex Pro">مقطع جانبي</text>
<g class="a"><rect x="${X0}" y="${y(26)}" width="${W}" height="${26*S}" fill="#783B50" stroke="#3B1C28" stroke-width="1.5"/><text x="${X0+W+10}" y="${y(13)+6}" font-size="15" fill="#3B1C28" font-family="Readex Pro">شريط ٢٦</text></g>
<g class="a"><rect x="${X0}" y="${y(74)}" width="${W}" height="${48*S}" fill="#F5EEE5" fill-opacity=".8" stroke="#783B50" stroke-width="1.5"/><text x="${X0+W+10}" y="${y(50)+6}" font-size="15" fill="#3B1C28" font-family="Readex Pro">حافة الغطاء ٤٨</text></g>
<g class="a"><rect x="${X0+6}" y="${y(40)}" width="${W-12}" height="${38*S}" fill="none" stroke="#00a651" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${X0+W/2}" y="${y(30)}" text-anchor="middle" font-size="14" fill="#00a651" font-family="Readex Pro">جدار ٣٨</text></g>
<g class="a"><line x1="${X0+W/2-20}" y1="${y(72)}" x2="${X0+W/2-20}" y2="${y(2)}" stroke="#c9953d" stroke-width="6" stroke-linecap="round"/><circle cx="${X0+W/2-20}" cy="${y(70.5)}" r="5" fill="#fff" stroke="#c9953d"/><circle cx="${X0+W/2-20}" cy="${y(3.5)}" r="5" fill="#fff" stroke="#c9953d"/><text x="${X0+W/2-8}" y="${y(56)}" font-size="14" fill="#8a6520" font-family="Readex Pro">عود ٧٠</text></g>
<g class="a"><line x1="${X0-24}" y1="${y(74)}" x2="${X0-24}" y2="${y(0)}" stroke="#e6007e" stroke-width="2"/><line x1="${X0-32}" y1="${y(74)}" x2="${X0-16}" y2="${y(74)}" stroke="#e6007e" stroke-width="2"/><line x1="${X0-32}" y1="${y(0)}" x2="${X0-16}" y2="${y(0)}" stroke="#e6007e" stroke-width="2"/><text x="${X0-30}" y="${y(37)}" font-size="18" fill="#e6007e" text-anchor="end" font-family="Readex Pro">٧٤</text></g>
<g class="a"><line x1="${X0+W-30}" y1="${y(74)}" x2="${X0+W-30}" y2="${y(2)}" stroke="#2a7fff" stroke-width="1.5" stroke-dasharray="4 3"/><text x="${X0+W-36}" y="${y(64)}" font-size="14" fill="#2a7fff" text-anchor="end" font-family="Readex Pro">داخلي ٧٢</text></g>
<line x1="${X0-40}" y1="${B}" x2="${X0+W+40}" y2="${B}" stroke="#3B1C28" stroke-width="1"/><text x="400" y="505" text-anchor="middle" font-size="15" fill="#6e4a57" font-family="Readex Pro">أرقام تقديرية للتعليم · ليست للتصنيع</text>`;return $$('.a',ds)}
  let parts=dimDraw();
  $('#dimPlay').onclick=async()=>{parts=dimDraw();parts.forEach(p=>{p.style.opacity=0;p.style.transition='opacity .45s'});for(const p of parts){await sleep(380);p.style.opacity=1}};
  /* ---- geometry sim ---- */
  const geo=$('#geoArt');
  function render(s,o={}){let h='<rect x="-70" y="-70" width="140" height="140" fill="#fff"/><g stroke="#eee2d5" stroke-width=".3">'+C.map(c=>`<line x1="0" y1="0" x2="${c[0]*2.3}" y2="${c[1]*2.3}"/>`).join('')+'</g><circle r="1.2" fill="#e6007e"/>';
    const nC=o.n!=null?o.n:5;
    if(s>=1)h+=C.slice(0,s>=2?5:nC).map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke="${s>=3?'#d8c7bd':'#2a7fff'}" stroke-width=".5" stroke-dasharray="${s>=3?'1.5 1':''}"/><circle cx="${c[0]}" cy="${c[1]}" r=".8" fill="#2a7fff"/>`).join('');
    if(s===1&&nC>=1)h+=`<line x1="0" y1="0" x2="${C[0][0]}" y2="${C[0][1]}" stroke="#e6007e" stroke-width=".5"/><text x="2" y="-12" font-size="4" fill="#e6007e">d=25</text><text x="${C[0][0]+6}" y="${C[0][1]-1.5}" font-size="4" fill="#2a7fff">Ø44</text>`;
    if(s>=3){const u=flowerPts(0,C,r);h+=`<path d="${toD(s>=4?smooth(u,6):u)}" fill="#783B5022" stroke="#783B50" stroke-width="${s>=4?1:.7}"/>`}
    if(s===4)h+=`<text x="-62" y="62" font-size="4.5" fill="#783B50">fillet r = 6 mm</text>`;
    if(s>=5){[[-1,'#00a651'],[2.2,'#e2002b']].forEach(([of,c])=>{h+=`<path d="${toD(smooth(flowerPts(of,C,r),6))}" fill="none" stroke="${c}" stroke-width=".5" stroke-dasharray="${of<0?'1.5 1':''}"/>`});h+=`<text x="-62" y="-60" font-size="4" fill="#00a651">−1 mm جدار</text><text x="-62" y="-55" font-size="4" fill="#e2002b">+2.2 mm حافة</text>`}
    if(s>=6)h+=`<line x1="-47.98" y1="62" x2="47.98" y2="62" stroke="#3B1C28" stroke-width=".4"/><line x1="-47.98" y1="59" x2="-47.98" y2="65" stroke="#3B1C28" stroke-width=".4"/><line x1="47.98" y1="59" x2="47.98" y2="65" stroke="#3B1C28" stroke-width=".4"/><text x="0" y="68" font-size="4.5" text-anchor="middle" fill="#3B1C28">≈ 94 mm</text>`;
    geo.innerHTML=h}
  const P=(c,x,y)=>c.svgPt(geo,x,y);
  const GM=[
   {t:'المركز والمحاور',goal:'نقطة مركز ومحاور كل ٧٢° لتوزيع البتلات بالتساوي.',tool:'View › Rulers <span class="kbd">Ctrl+R</span> · Guides',act:'نضع نقطة المركز ونسحب أدلة بزوايا ٧٢°.',res:'شبكة بناء دقيقة.',async run(c){render(0);const p=P(c,0,0);await c.to(p[0],p[1]);await c.click()},end(){render(0)}},
   {t:'دائرة البتلة الأولى',goal:'البتلة دائرة قطرها ٤٤ مم، مركزها على بعد ٢٥ مم.',tool:'Ellipse <span class="kbd">L</span> + نقرة لفتح الحوار',act:'ننقر على لوح الرسم ونكتب العرض والارتفاع ٤٤ مم.',res:'دائرة دقيقة بالمليمتر.',
    async run(c){await c.tool('L');const p=P(c,C[0][0],C[0][1]);await c.to(p[0],p[1]);await c.click();c.dialog('Ellipse',[{l:'Width',v:''},{l:'Height',v:''}]);await c.typeIn(0,'44 mm');await c.typeIn(1,'44 mm');await c.ok();render(1,{n:1})},end(){render(1,{n:1})}},
   {t:'تدوير ونسخ ٧٢°',goal:'خمس بتلات متطابقة حول المركز.',tool:'Rotate <span class="kbd">R</span> + <span class="kbd">Alt</span> نقرة على المركز · تكرار <span class="kbd">Ctrl+D</span>',act:'نكتب الزاوية ٧٢° ونضغط Copy، ثم Ctrl+D ثلاث مرات.',res:'خمس دوائر.',
    async run(c){await c.tool('R');const p=P(c,0,0);await c.to(p[0],p[1]);await c.click();c.dialog('Rotate',[{l:'Angle',v:''},{l:'Transform Objects',chk:true}],'Copy');await c.typeIn(0,'72°');await c.ok();render(1,{n:2});for(let n=3;n<=5;n++){await c.wait(450);await c.click();render(1,{n})}},end(){render(2)}},
   {t:'دمج الدوائر',goal:'نحوّل الدوائر الخمس إلى شكل واحد.',tool:'Shape Builder <span class="kbd">Shift+M</span>',act:'نحدد الدوائر ونسحب فوقها كلها.',res:'شكل زهرة واحد.',
    async run(c){render(2);await c.tool('SM');const a=P(c,-40,-20),b=P(c,40,30);await c.to(a[0],a[1]);await c.click();await c.tween(1400,e=>{const pt=P(c,-40+80*e,-20+50*Math.sin(e*Math.PI)*.6+50*e*.4);c.jump(pt[0],pt[1])});render(3)},end(){render(3)}},
   {t:'تنعيم الزوايا الداخلية',goal:'زوايا مستديرة يلتف عليها الكرتون دون أن ينكسر.',tool:'Direct Selection <span class="kbd">A</span> · Live Corners',act:'نحدد نقاط الالتقاء الخمس ونكتب نصف القطر ٦ مم.',res:'انتقال ناعم بين البتلات.',
    async run(c){await c.tool('A');const u=flowerPts(0,C,r);for(let k=0;k<5;k++){const a=(-Math.PI/2+Math.PI/5+k*2*Math.PI/5);let best=null,bd=1e9;u.forEach(p=>{const d=Math.hypot(p[0],p[1]);const ang=Math.atan2(p[1],p[0]);const da=Math.abs(((ang-a+Math.PI*3)%(Math.PI*2))-Math.PI);if(da<.05&&d<bd){bd=d;best=p}});if(best){const q=P(c,best[0],best[1]);await c.to(q[0],q[1],300);await c.click()}}
      c.dialog('Corners',[{l:'Radius',v:''},{l:'Corner',v:'Round'}]);await c.typeIn(0,'6 mm');await c.ok();render(4)},end(){render(4)}},
   {t:'إزاحة الجدار والحافة',goal:'نشتق أشكال الجدار والحافة من الشكل نفسه.',tool:'Object › Path › Offset Path',act:'إزاحة −١ مم للجدار، و+٢٫٢ مم للحافة الخارجية.',res:'ثلاثة أشكال متوازية بدقة.',
    async run(c){await c.menu('Object',[['Transform',''],['Path › Offset Path…',''],['Pattern','']],1);c.dialog('Offset Path',[{l:'Offset',v:''},{l:'Joins',v:'Round'}]);await c.typeIn(0,'-1 mm');await c.ok();await c.wait(300);await c.menu('Object',[['Transform',''],['Path › Offset Path…',''],['Pattern','']],1);c.dialog('Offset Path',[{l:'Offset',v:''},{l:'Joins',v:'Round'}]);await c.typeIn(0,'2.2 mm');await c.ok();render(5)},end(){render(5)}},
   {t:'قياس البصمة',goal:'نتحقق من المقاس الخارجي قبل رسم القطع.',tool:'Window › Info <span class="kbd">F8</span> · Measure',act:'نقيس بين طرفي البتلتين.',res:'≈ ٩٤ مم (رقم تقديري).',
    async run(c){const a=P(c,-47.98,62),b=P(c,47.98,62);await c.to(a[0],a[1]);await c.click();await c.tween(900,e=>c.jump(a[0]+(b[0]-a[0])*e,a[1]));render(6)},end(){render(6)}}
  ];
  Sim('gm',{prefix:'gm',steps:GM,reset(){render(0)}});
  /* ---- pieces sim ---- */
  const pcs=await fetch('assets/s3/pieces.json').then(r=>r.json());
  const ab=$('#pcAb');ab.innerHTML=`<svg id="pcSvg" viewBox="0 0 1683.07 1479.69" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block"><image href="assets/dlA.webp" width="1683.07" height="1479.69" opacity=".12" id="pcImg"/><g id="pcG"></g></svg>`;
  const pcSvg=$('#pcSvg'),pcG=$('#pcG'),pcImg=$('#pcImg');
  const PI=[['base','قاعدة العبوة','الوجه الخارجي للقاعدة: Pattern Dark.','#73304C'],['floor','الأرضية الداخلية','داخل القاعدة: كريمي سادة دون باترن.','#F5EEE5'],['wall','الجدار الداخلي','خارجه Pattern Dark، وداخله كريمي. لسان لصق ١٢ مم.','#73304C'],['band','شريط القاعدة','يلتف على أسفل الجسم: Pattern Dark.','#73304C'],['skirt','حافة الغطاء','خارجها Pattern Dark، وداخلها Pattern Light. ألسنة تثبيت للأعلى.','#73304C'],['lid','لوحة الغطاء','الوجه الخارجي: التصميم المعتمد للعبوة.','#F5EEE5'],['lidin','بطانة الغطاء','الوجه الداخلي للغطاء: Pattern Light.','#F7F1E6'],['strap','شريط الإغلاق','Pattern Dark، مع فتحة الزر.','#73304C']];
  const mm=k=>{const b=pcs[k].bb;return '≈ '+AR(Math.round((b[2]-b[0])/PT))+' × '+AR(Math.round((b[3]-b[1])/PT))+' مم'};
  function piece(k,col,inst){const p=document.createElementNS(NS,'path');p.setAttribute('d',pcs[k].d);p.setAttribute('fill',col);p.setAttribute('fill-opacity',inst?.55:0);p.setAttribute('stroke','#e2002b');p.setAttribute('stroke-width','2.2');pcG.appendChild(p);
    const b=pcs[k].bb;const t=document.createElementNS(NS,'text');t.setAttribute('x',(b[0]+b[2])/2);t.setAttribute('y',(b[1]+b[3])/2+8);t.setAttribute('text-anchor','middle');t.setAttribute('font-family','Readex Pro');t.setAttribute('font-size','26');t.setAttribute('fill',col==='#73304C'?'#fff':'#3B1C28');t.setAttribute('paint-order','stroke');t.setAttribute('stroke',col==='#73304C'?'#3B1C28':'#fff');t.setAttribute('stroke-width','4');t.textContent=PI.find(x=>x[0]===k)[1];t.style.opacity=inst?1:0;pcG.appendChild(t);return[p,t]}
  const PC=PI.map(([k,name,d,col])=>({t:name+' · '+mm(k),goal:d,tool:'Pen <span class="kbd">P</span> على طبقة Cut (أحمر)',act:'نرسم حد القص من أشكال الزهرة المشتقة، ثم نعبئ الطلاء.',res:'قطعة مغلقة على طبقة القص. المقاس تقديري للشرح.',
    async run(c){await c.tool('P');const [p,t]=piece(k,col,false);const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;const s0=p.getPointAtLength(0);const q=c.svgPt(pcSvg,s0.x,s0.y);await c.to(q[0],q[1]);await c.click();
      await c.tween(Math.min(2400,600+L*1.2),e=>{p.style.strokeDashoffset=L*(1-e);const q2=p.getPointAtLength(L*e);const s=c.svgPt(pcSvg,q2.x,q2.y);c.jump(s[0],s[1])});p.style.strokeDasharray='';await c.tween(400,e=>{p.setAttribute('fill-opacity',.55*e);t.style.opacity=e})},
    end(){piece(k,col,true)}}));
  PC.push({t:'القالب الكامل بالطلاء المصحح',goal:'نرى كل القطع معًا على الوجه الخارجي.',tool:'طبقات: Art · Cut · Fold · Score · Bleed',act:'نُظهر طبقة التصميم تحت خطوط القص.',res:'الوجه الخارجي للقالب المصحح (مثال تعليمي).',
    async run(c){await c.tween(900,e=>{pcImg.setAttribute('opacity',.12+.88*e);$$('path,text',pcG).forEach(x=>x.style.opacity=1-e*.9)})},end(){pcImg.setAttribute('opacity',1);$$('path,text',pcG).forEach(x=>x.style.opacity=.1)}});
  Sim('pc',{prefix:'pc',steps:PC,reset(){pcG.innerHTML='';pcImg.setAttribute('opacity',.12)}});
  /* ---- dieline viewer ---- */
  const dv=$('#dv'),inn=$('#dvIn');const W=1290,Hh=1010;inn.style.width=W+'px';inn.style.height=Hh+'px';
  Q3.dieLayers.forEach(([k,t,c])=>{inn.appendChild(el('img',{src:k==='art'?'assets/dlA_crop.webp':'assets/die_'+k+'.svg',alt:t,'data-l':k,draggable:'false'}));
    const lab=el('label',{},`<input type="checkbox" checked> ${c?`<i style="border-color:${c};border-top-style:${k==='fold'||k==='safe'?'dashed':k==='score'?'dotted':'solid'}"></i>`:''}${t}`);$('#dvLayers').appendChild(lab);$('input',lab).onchange=e=>{$(`img[data-l="${k}"]`,inn).style.display=e.target.checked?'':'none'}});
  Q3.hots.forEach((h,i)=>{const b=el('button',{class:'hot',type:'button','aria-label':h.t},AR(i+1));b.style.left=h.x+'%';b.style.top=h.y+'%';b.onclick=e=>{e.stopPropagation();$('#hotInfo').innerHTML=`<b style="color:var(--berryX)">${AR(i+1)}. ${h.t}</b><br>${h.d}`};inn.appendChild(b)});
  let sc=1,tx=0,ty=0;function apply(){inn.style.transform=`translate(${tx}px,${ty}px) scale(${sc})`;$$('.hot',inn).forEach(b=>b.style.transform=`translate(-50%,-50%) scale(${1/sc})`)}
  function fit(){const rr=dv.getBoundingClientRect();if(!rr.width)return;sc=Math.min(rr.width/W,rr.height/Hh);tx=(rr.width-W*sc)/2;ty=(rr.height-Hh*sc)/2;apply()}
  function zoomAt(f,cx,cy){const ns=Math.max(.2,Math.min(8,sc*f));tx=cx-(cx-tx)*ns/sc;ty=cy-(cy-ty)*ns/sc;sc=ns;apply()}
  dv.addEventListener('wheel',e=>{e.preventDefault();const rr=dv.getBoundingClientRect();zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX-rr.left,e.clientY-rr.top)},{passive:false});
  const ptrs=new Map();
  dv.addEventListener('pointerdown',e=>{if(e.target.closest('.hot'))return;dv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY])});
  dv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;const p=ptrs.get(e.pointerId);if(ptrs.size===1){tx+=e.clientX-p[0];ty+=e.clientY-p[1];apply()}ptrs.set(e.pointerId,[e.clientX,e.clientY])});
  const end=e=>ptrs.delete(e.pointerId);dv.addEventListener('pointerup',end);dv.addEventListener('pointercancel',end);
  const cz=f=>{const rr=dv.getBoundingClientRect();zoomAt(f,rr.width/2,rr.height/2)};$('#dvIn1').onclick=()=>cz(1.4);$('#dvOut1').onclick=()=>cz(1/1.4);$('#dvFit').onclick=fit;
  if(dv instanceof Element)new ResizeObserver(fit).observe(dv);
  /* ---- section ---- */
  const sec=$('#sec');let lidA=0;const S2=3.8,X0=130,B=470,W2=94*S2*0.82,Y=v=>B-v*S2;const HX=X0+W2,HY=Y(26);
  function secDraw(){const a=lidA;sec.innerHTML=`<line x1="60" y1="${B}" x2="740" y2="${B}" stroke="#3B1C28"/>
<text x="${X0-10}" y="${B+30}" font-size="18" fill="#6e4a57" font-family="Readex Pro">الأمام</text><text x="${HX-30}" y="${B+30}" font-size="18" fill="#6e4a57" font-family="Readex Pro">الخلف</text>
<rect x="${X0+8}" y="${Y(40)}" width="${W2-16}" height="${38*S2}" fill="#F5EEE5" stroke="#783B50" stroke-width="2"/>
<rect x="${X0+2}" y="${Y(40)}" width="10" height="${12*S2}" fill="#fff" stroke="#e2002b" stroke-dasharray="4 3"/>
<text x="${X0+22}" y="${Y(36)}" font-size="14" fill="#e2002b" font-family="Readex Pro">الفتحة ١٢ مم</text>
<rect x="${X0}" y="${Y(26)}" width="${W2}" height="${26*S2}" fill="#783B50" stroke="#3B1C28" stroke-width="2"/>
<circle cx="${X0-2}" cy="${Y(13)}" r="9" fill="#c9953d" stroke="#8a6520" stroke-width="1.5"/>
<g transform="rotate(${a} ${HX} ${HY})"><rect x="${X0}" y="${Y(74)}" width="${W2}" height="${48*S2}" fill="#783B50" fill-opacity=".9" stroke="#3B1C28" stroke-width="2.5"/><rect x="${X0+3}" y="${Y(74)+3}" width="${W2-6}" height="8" fill="#F7F1E6"/><rect x="${X0}" y="${Y(74)-5}" width="${W2}" height="5" fill="#F5EEE5" stroke="#c9953d"/>
 <path d="M${X0+40} ${Y(74)-5} H${X0-6} V${Y(13)}" fill="none" stroke="#5a2a3b" stroke-width="7" stroke-linecap="round" opacity="${a>2?0:1}"/></g>
<circle cx="${HX}" cy="${HY}" r="7" fill="#2a7fff"/><text x="${HX+12}" y="${HY+5}" font-size="15" fill="#2a7fff" font-family="Readex Pro">المفصل</text>
<text x="${X0-16}" y="${Y(55)}" font-size="14" fill="#5a2a3b" text-anchor="end" font-family="Readex Pro">شريط الإغلاق</text>
<text x="${X0-16}" y="${Y(13)+5}" font-size="14" fill="#8a6520" text-anchor="end" font-family="Readex Pro">زر Ø١٠</text>
<text x="${X0+W2/2}" y="${Y(18)}" font-size="15" fill="#fff" text-anchor="middle" font-family="Readex Pro">شريط القاعدة</text>
<text x="${X0+W2/2}" y="${Y(31)}" font-size="13" fill="#00a651" text-anchor="middle" font-family="Readex Pro">خلوص ١٫٢ مم بين الحافة والجدار</text>`}
  secDraw();let open=false;$('#secOpen').onclick=async()=>{open=!open;$('#secOpen').textContent=open?'أغلقي الغطاء':'افتحي الغطاء';const a0=lidA,a1=open?105:0;await tween(1200,e=>{lidA=a0+(a1-a0)*e;secDraw()})};
  /* ---- fold + fix ---- */
  try{window.QFold&&window.QFold.init()}catch(e){console.error(e)}
  baSlider($('#baFix'));
  $$('#fixTabs [data-fx]').forEach(b=>b.onclick=()=>{pressGroup($$('#fixTabs [data-fx]'),b);$('#baFix').style.display=b.dataset.fx==='cmp'?'':'none';$('#fxOut').style.display=b.dataset.fx==='out'?'':'none';$('#fxIn').style.display=b.dataset.fx==='in'?'':'none'});
};
INIT[10]=()=>{
  /* InDesign sim */
  const st=$('#ids-stage');st.innerHTML=`<div class="spread"><div class="pg" id="idPg"><div class="mg"></div><img id="idPgImg" src="assets/ind_1.webp" alt="الصفحة الأولى"><div class="fr" id="idFr"></div><span class="bx" id="idBx" style="left:22.7%;top:93.1%;width:18.1%;height:5.4%">التالي</span></div></div>`;
  const pg=$('#idPg'),mg=$('.mg',pg),img=$('#idPgImg'),fr=$('#idFr'),bx=$('#idBx'),pages=$('#idPages'),bf=$('#idBF');
  function pagesP(n,filled){pages.innerHTML=[...Array(9)].map((_,i)=>`<div class="${i<n?'on':''}">${i<filled?`<img src="assets/ind_${i+1}.webp" alt="">`:''}</div>`).join('')}
  function btnState(s){const m={normal:['#F5EEE5','#783B50'],rollover:['#D9A6A8','#3B1C28'],click:['#783B50','#F5EEE5']}[s];bx.style.background=m[0];bx.style.color=m[1]}
  function apply(k){pg.style.visibility=k>=0?'visible':'hidden';mg.style.opacity=k>=0&&k<3?1:0;pagesP(k>=1?9:k>=0?1:0,k>=3?9:k>=2?1:0);img.style.opacity=k>=2?1:0;fr.style.display='none';bx.style.display=k>=4?'grid':'none';btnState('normal');
    bf.innerHTML=k>=6?'Name: Next<br>Event: On Release or Tap<br>Action: <b>Go To Next Page</b><br>States: Normal · Rollover · Click':k>=5?'Name: Next<br>States: Normal · Rollover · Click':k>=4?'Name: Next<br>Event: On Release or Tap':'—';img.src=k>=9?'assets/ind_2.webp':'assets/ind_1.webp'}
  const ID=[
   {t:'مستند جديد',goal:'مستند رقمي بأبعاد البوستر وعدد الصفحات.',tool:'File › New › Document <span class="kbd">Ctrl+N</span> · Intent: Web',act:'نكتب العرض ١٠٨٠ px والارتفاع ١٣٥٠ px وعدد الصفحات ٩.',res:'صفحة بهوامش وأعمدة.',
    async run(c){await c.menu('File',[['New › Document…','Ctrl+N'],['Place…','Ctrl+D'],['Export…','Ctrl+E']],0);c.dialog('New Document',[{l:'Intent',v:'Web'},{l:'Width',v:''},{l:'Height',v:''},{l:'Pages',v:''},{l:'Facing Pages',chk:false}],'Create');await c.typeIn(1,'1080 px');await c.typeIn(2,'1350 px');await c.typeIn(3,'9');await c.ok();apply(0)},end(){apply(0)}},
   {t:'ترتيب الصفحات',goal:'تسلسل يحكي القصة: الرئيسية ثم الفصول.',tool:'Window › Pages <span class="kbd">F12</span>',act:'نرتب الصفحات التسع ونسمّيها.',res:'تسع صفحات في لوحة Pages.',async run(c){await c.menu('Window',[['Pages','F12'],['Links','Shift+Ctrl+D'],['Interactive','']],0);for(let n=1;n<=9;n++){pagesP(n,0);await c.wait(120)}await c.toEl(pages,.5,.5);await c.click()},end(){apply(1)}},
   {t:'استيراد الملفات',goal:'نضع التصاميم المرتبطة بدل نسخها.',tool:'Rectangle Frame <span class="kbd">F</span> · File › Place <span class="kbd">Ctrl+D</span>',act:'نرسم إطارًا ثم نضع صورة البوستر داخله.',res:'صورة مرتبطة تظهر في لوحة Links.',
    async run(c){await c.tool('F');const r=pg.getBoundingClientRect(),R=c.root.getBoundingClientRect();const x0=r.left-R.left+r.width*.05,y0=r.top-R.top+r.height*.05;await c.to(x0,y0);await c.click();fr.style.display='block';await c.tween(800,e=>{fr.style.left='5%';fr.style.top='5%';fr.style.width=90*e+'%';fr.style.height=90*e+'%';c.jump(x0+r.width*.9*e,y0+r.height*.9*e)});
      await c.menu('File',[['New › Document…','Ctrl+N'],['Place…','Ctrl+D'],['Export…','Ctrl+E']],1);fr.style.display='none';await c.tween(500,e=>img.style.opacity=e);pagesP(9,1)},end(){apply(2)}},
   {t:'بقية الصفحات',goal:'كل صفحة لها تصميمها المعتمد.',tool:'Place <span class="kbd">Ctrl+D</span> لعدة ملفات',act:'نحدد الصور الثمانية ونضعها صفحة صفحة.',res:'تسع صفحات مكتملة.',async run(c){for(let n=2;n<=9;n++){const d=pages.children[n-1];await c.toEl(d,.5,.5,260);await c.click();pagesP(9,n)}},end(){apply(3)}},
   {t:'تحويل شكل إلى زر',goal:'زر «التالي» يتنقل بين الصفحات.',tool:'Object › Interactive › Convert to Button',act:'نرسم شكلًا بنص «التالي» ثم نحوله.',res:'زر يظهر في لوحة Buttons and Forms.',
    async run(c){bx.style.display='grid';btnState('normal');await c.toEl(bx);await c.click();await c.menu('Object',[['Arrange',''],['Interactive › Convert to Button',''],['Fitting','']],1);bf.innerHTML='Name: Next<br>Event: On Release or Tap'},end(){apply(4)}},
   {t:'حالات الزر',goal:'الزر يتجاوب مع المرور والضغط.',tool:'Buttons and Forms › Appearance',act:'نضيف Rollover بلون وردي، وClick بلون توتي.',res:'ثلاث حالات: Normal · Rollover · Click.',
    async run(c){for(const s of ['rollover','click','normal']){await c.toEl(bf,.5,.8,300);await c.click();btnState(s);await c.wait(700)}bf.innerHTML='Name: Next<br>States: Normal · Rollover · Click'},end(){apply(5)}},
   {t:'ربط الصفحات',goal:'كل زر يذهب إلى مكانه الصحيح.',tool:'Actions › ＋ › Go To Next Page / Go To Page',act:'نضيف الإجراء للزر، وأزرار القائمة تذهب إلى الصفحات ٢ إلى ٩.',res:'تنقل كامل داخل الملف.',
    async run(c){await c.toEl(bf,.3,.6);await c.click();await c.wait(300);bf.innerHTML='Name: Next<br>Event: On Release or Tap<br>Action: <b>Go To Next Page</b><br>States: Normal · Rollover · Click'},end(){apply(6)}},
   {t:'إضافة الفيديو',goal:'صفحة الفيديو تعرض الإعلان.',tool:'Window › Interactive › Media',act:'نضع ملف MP4 في إطار، ونختار Play on Page Load وصورة Poster.',res:'فيديو داخل الملف التفاعلي.',
    async run(c){await c.menu('Window',[['Pages','F12'],['Interactive › Media',''],['Links','']],1);const d=pages.children[8];await c.toEl(d,.5,.5);await c.click();bf.innerHTML+='<br>Media: اعلان_قطنة.mp4 · Poster: Frame'},end(){apply(7)}},
   {t:'التصدير التفاعلي',goal:'ملف PDF تعمل فيه الأزرار والفيديو.',tool:'File › Export <span class="kbd">Ctrl+E</span> › Adobe PDF (Interactive)',act:'نختار All Pages، وView: Fit Page، وتضمين الأزرار والوسائط.',res:'ملف PDF تفاعلي.',
    async run(c){await c.menu('File',[['New › Document…','Ctrl+N'],['Place…','Ctrl+D'],['Export…','Ctrl+E']],2);c.dialog('Export to Interactive PDF',[{l:'Pages',v:'All'},{l:'View',v:'Fit Page'},{l:'Buttons and Media',v:'Include All'},{l:'Open in Full Screen',chk:false}],'Export');await c.check(3);await c.ok()},end(){apply(8)}},
   {t:'الاختبار',goal:'نتأكد أن كل زر يعمل قبل التسليم.',tool:'Adobe Acrobat (وليس متصفح Chrome)',act:'نمرّر الفأرة على الزر ثم نضغط.',res:'الانتقال إلى الصفحة ٢: الملف جاهز.',
    async run(c){apply(8);await c.toEl(bx);btnState('rollover');await c.wait(700);await c.click();btnState('click');await c.wait(400);await c.tween(400,e=>img.style.opacity=1-e);img.src='assets/ind_2.webp';await c.tween(400,e=>img.style.opacity=e);btnState('normal')},end(){apply(9)}}
  ];
  Sim('ids',{prefix:'ids',steps:ID,reset(){apply(-1)}});
  /* viewer */
  let p=1;const vp=$('#idPage'),vimg=$('#idImg');let forced=null;
  const names={1:'الطبيعة ترسم الشكل',2:'زهرة بين يديك',3:'من مسطّح إلى مجسّم',4:'من طيّة تولد زهرة',5:'زهرة واحدة بأكثر من وجه',6:'عن قرب: تفاصيل النعومة',7:'احتفظي بالزهرة وجدّدي الأعواد',8:'بتلة للتذكير',9:'من الرف إلى يدك'};
  const menu=[[2,656,892],[3,452,892],[4,242,892],[5,38,892],[6,656,1004],[7,452,1004],[8,242,1004],[9,38,1004]];
  function btn(label,act,x,y,w,h,name,actName){const b=el('button',{class:'hb normal',type:'button'},label);Object.assign(b.style,{left:x/900*100+'%',top:y/1125*100+'%',width:w/900*100+'%',height:h/1125*100+'%'});b.addEventListener('mouseenter',()=>{$('#bfName').textContent=name;$('#bfAct').textContent=actName});b.onclick=act;vp.appendChild(b);return b}
  function render(){$$('.hb',vp).forEach(b=>b.remove());vimg.src='assets/ind_'+p+'.webp';vimg.alt=names[p];$('#idPn').textContent=`صفحة ${AR(p)} من ٩ · ${names[p]}`;
    if(p===1)menu.forEach(([t,x,y])=>{const b=btn('',()=>{p=t;render()},x,y,194,98,'Btn_'+t,'Go To Page '+t);b.classList.add('menu');b.style.borderRadius='10px';b.style.background='transparent'});
    else{btn('التالي',()=>{p=p<9?p+1:1;render()},204,1047,163,61,'Next','Go To Next Page');btn('الرئيسية',()=>{p=1;render()},367,1047,164,61,'Home','Go To First Page');btn('السابق',()=>{p=Math.max(1,p-1);render()},531,1047,164,61,'Previous','Go To Previous Page')}
    applyF()}
  function applyF(){$$('.hb',vp).forEach(b=>{b.classList.remove('rollover','click');if(b.classList.contains('menu')){b.style.background=forced==='rollover'?'#D9A6A866':forced==='click'?'#F5EEE599':'transparent';return}if(forced)b.classList.add(forced)});$$('#bfPanel .st button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.st===(forced||'normal')))}
  $$('#bfPanel .st button').forEach(x=>x.onclick=()=>{forced=x.dataset.st==='normal'?null:x.dataset.st;applyF()});
  vp.addEventListener('mouseover',e=>{const b=e.target.closest('.hb.menu');if(b&&!forced)b.style.background='#D9A6A855'});vp.addEventListener('mouseout',e=>{const b=e.target.closest('.hb.menu');if(b&&!forced)b.style.background='transparent'});
  $('#idShowBtn').onchange=e=>vp.classList.toggle('showBtn',e.target.checked);render();
};
const done={};
window.SIM3=k=>{if(done[k])return;done[k]=1;try{const r=INIT[k]&&INIT[k]();if(r&&r.catch)r.catch(e=>console.error('sim3',k,e))}catch(e){console.error('sim3',k,e)}};
})();
