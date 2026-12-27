/* Fold simulation: tiny WebGL renderer, geometry from the original dieline (outlines.json) and its artwork textures. Units: mm, y up, back = -z. */
(function(){
'use strict';
const $=s=>document.querySelector(s);
let started=false;
window.QFold={init(){if(started)return;started=true;start().catch(e=>{console.error(e);const m=$('#foldMsg');if(m)m.textContent='تعذّر تشغيل المحاكاة ثلاثية الأبعاد على هذا الجهاز.'})}};

/* ---- math ---- */
function persp(f,a,n,fr){const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(fr+n)/(n-fr),-1,0,0,2*fr*n/(n-fr),0]}
function look(e,c,u){let z=norm(sub(e,c)),x=norm(cross(u,z)),y=cross(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1]}
function mul(a,b){const o=new Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o}
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,E=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const seg=(T,a,b)=>cl((T-a)/(b-a));

async function start(){
  const box=$('#fold');const msg=$('#foldMsg');const cv=document.createElement('canvas');box.prepend(cv);
  const gl=cv.getContext('webgl',{antialias:true,alpha:false,preserveDrawingBuffer:true});if(!gl)throw new Error('no webgl');
  gl.getExtension('OES_standard_derivatives');
  const O=await fetch('assets/outlines.json').then(r=>r.json());
  const vs=`attribute vec3 p;attribute vec2 uv;uniform mat4 M;varying vec2 v;varying vec3 w;void main(){v=uv;w=p;gl_Position=M*vec4(p,1.);}`;
  const fs=`#extension GL_OES_standard_derivatives : enable
precision mediump float;varying vec2 v;varying vec3 w;uniform sampler2D T;uniform sampler2D T2;uniform vec3 C;uniform vec3 C2;uniform float useT;uniform float useB;uniform vec3 eye;uniform float alpha;uniform float flt;
void main(){vec3 n=normalize(cross(dFdx(w),dFdy(w)));vec3 vd=normalize(eye-w);if(dot(n,vd)<0.)n=-n;vec3 L=normalize(vec3(-.45,.85,.55));float d=max(dot(n,L),0.);float l=flt>.5?1.:.58+.5*d;
vec4 c=useT>.5?texture2D(T,v):vec4(C,1.);if(!gl_FrontFacing&&useB>-.5){c=useB>.5?texture2D(T2,v):vec4(C2,1.);}if(useT>1.5){float r=length(v-.5)*2.;gl_FragColor=vec4(0.23,.11,.16,(1.-smoothstep(.3,1.,r))*alpha);return;}gl_FragColor=vec4(c.rgb*l,alpha);}`;
  function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o}
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
  const A={p:gl.getAttribLocation(pr,'p'),uv:gl.getAttribLocation(pr,'uv')},U={};['M','T','T2','C','C2','useT','useB','eye','alpha','flt'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));
  function tex(src){return new Promise(res=>{const im=new Image();im.onload=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);res(t)};im.onerror=()=>res(null);im.src='assets/'+src})}
  const TX={};await Promise.all([['wall','tx_wall_out'],['band','tx_band_out'],['skirt','tx_skirt_out'],['skirtIn','tx_skirt_in'],['lidplate','tx_lid'],['base','tx_base'],['strap','tx_strap'],['lidIn','tx_lidin']].map(async ([k,f])=>TX[k]=await tex(f+'.webp')));
  function mesh(nv,idx){const b=gl.createBuffer(),u=gl.createBuffer(),i=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);return{b,u,i,n:idx.length,P:new Float32Array(nv*3),UV:new Float32Array(nv*2)}}
  function upload(m){gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.bufferData(gl.ARRAY_BUFFER,m.P,gl.DYNAMIC_DRAW)}
  function uploadUV(m){gl.bindBuffer(gl.ARRAY_BUFFER,m.u);gl.bufferData(gl.ARRAY_BUFFER,m.UV,gl.STATIC_DRAW)}
  /* outline helpers */
  const NP=O.wall.x.length; // 361
  function ol(name){const o=O[name];return{x:o.x,z:o.z,L:o.L}}
  const W=ol('wall'),OU=ol('outer'),FL=ol('floor');
  const ZF=OU.z[Math.round((NP-1)/2)]; // front z
  /* strip: rows = 2 (bottom/top) + extra columns */
  function strip(o,uvf,yb,yt,top){const nv=NP*2,idx=[];for(let j=0;j<NP-1;j++){const a=j*2,b=a+1,c=a+2,d=a+3;idx.push(a,c,b,b,c,d)}const m=mesh(nv,idx);
    for(let j=0;j<NP;j++){const sf=j/(NP-1);const y1=top?top(sf*o.L,o.L):yt;const u0=uvf(sf,yb),u1=uvf(sf,y1);m.UV.set([u0[0],u0[1],u1[0],u1[1]],j*4)}uploadUV(m);m.o=o;m.yb=yb;m.yt=yt;m.top=top;return m}
  const scoop=(s,L)=>{const d=s-L/2;return Math.abs(d)<17?12*Math.sqrt(1-(d/17)*(d/17)):0};
  const mWall=strip(W,(sf,y)=>[sf*286.6/298.51,(38-(y-2))/48],2,40,(s,L)=>40-scoop(s,L));
  const mBand=strip(OU,(sf,y)=>[(3+sf*306.8)/312.61,(3+(26-y))/32.07],0,26);
  const mSkirt=strip(OU,(sf,y)=>[(3+sf*306.8)/312.61,(0.5+(74-y))/51.05],26,74);
  function plate(o,uvf){const nv=NP+1,idx=[];for(let j=0;j<NP-1;j++)idx.push(0,j+1,j+2);const m=mesh(nv,idx);m.UV.set(uvf(0,0),0);for(let j=0;j<NP;j++)m.UV.set(uvf(o.x[j],o.z[j]),(j+1)*2);uploadUV(m);m.o=o;return m}
  const lpUV=(x,z)=>[(8.5+(x+47.98)/95.96*283)/300.5,(8.5+(z+49.2)/93.6*284)/301.5];const sqUV=(x,z)=>[(x+51)/102,(z+51)/102];
  const mLid=plate(OU,lpUV),mBase=plate(OU,sqUV),mFloor=plate(FL,()=>[0,0]),mLidIn=plate(OU,sqUV);
  /* strap 110x35: polyline along length */
  const SN=40;const mStrap=(()=>{const idx=[];for(let j=0;j<SN;j++){const a=j*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}const m=mesh((SN+1)*2,idx);for(let j=0;j<=SN;j++){const u=j/SN;m.UV.set([u,0,u,1],j*4)}uploadUV(m);return m})();
  /* shadow quad */
  const mSh=(()=>{const m=mesh(4,[0,1,2,0,2,3]);m.UV.set([0,0,1,0,1,1,0,1]);uploadUV(m);const R=78;m.P.set([-R,.05,-R+4,R,.05,-R+4,R,.05,R+4,-R,.05,R+4]);upload(m);return m})();
  const mTable=(()=>{const m=mesh(4,[0,1,2,0,2,3]);const R=900;m.P.set([-R,-.2,-R,R,-.2,-R,R,-.2,R,-R,-.2,R]);upload(m);uploadUV(m);return m})();
  /* hinge rotation */
  const HY=26,HZ=-49.2;function hinge(p,ang){const y=p[1]-HY,z=p[2]-HZ,c=Math.cos(-ang),s=Math.sin(-ang);return[p[0],HY+y*c-z*s,HZ+y*s+z*c]}
  /* ---- per-frame geometry ---- */
  function stripPos(m,P,lying,lid){const o=m.o,L=o.L;
    // P in [0,1]: 0..0.35 lift from table to standing (tangent plane at front), 0.35..1 wrap
    const up=E(cl(P/0.35)),wr=cl((P-0.35)/0.65);
    for(let j=0;j<NP;j++){const sf=j/(NP-1),s=sf*L;const ys=[m.yb,m.top?m.top(s,L):m.yt];
      for(let r=0;r<2;r++){const y=ys[r];
        // lying on table: printed side up, top edge toward back
        const lx=(sf-.5)*L,lz=lying.z+(m.yt-y),ly=.3+lying.y;
        const sx=(sf-.5)*L,sy=y,sz=ZF+ (lying.dz||0);
        let px=lerp(lx,sx,up),py=lerp(ly,sy,up)+Math.sin(up*Math.PI)*25,pz=lerp(lz,sz,up);
        if(wr>0){const w=Math.abs(sf-.5)*2;const q=E(cl((wr-w*.55)/.45));px=lerp(px,o.x[j],q);pz=lerp(pz,o.z[j],q)}
        let p=[px,py,pz];if(lid)p=hinge(p,lid);m.P.set(p,(j*2+r)*3)}}upload(m)}
  function platePos(m,y,flipDown,from,P,lid){const k=E(P);const o=m.o;const cx=lerp(from[0],0,k),cy=lerp(from[1],y,k)+Math.sin(k*Math.PI)*40,cz=lerp(from[2],0,k);
    const set=(i,x,z)=>{let p=[cx+x,cy,cz+z];if(flipDown&&k<1){/* rotate printed face: start face up, end face down -> mirror z during flip */const a=Math.PI*k;const zz=z*Math.cos(a);p=[cx+x,cy+z*Math.sin(a)*0.0,cz+zz]}if(lid)p=hinge(p,lid);m.P.set(p,i*3)};
    set(0,0,0);for(let j=0;j<NP;j++)set(j+1,o.x[j],o.z[j]);upload(m)}
  function strapPos(P,lid){const m=mStrap;const k=E(P);const ytop=73.95,zf=ZF+0.35;const topLen=49,len=110;
    for(let j=0;j<=SN;j++){const u=j/SN,s=u*len;let p;if(s<topLen)p=[0,ytop,zf-topLen+s];else{const d=s-topLen;const a=Math.min(1,d/6)*Math.PI/2;p=[0,ytop-d,zf+Math.sin(a)*0.4]}
      // flat on table start
      const fl=[ -150+s,.3,-60];const q=[lerp(fl[0],p[0],k),lerp(fl[1],p[1],k)+Math.sin(k*Math.PI)*40,lerp(fl[2],p[2],k)];
      for(let r=0;r<2;r++){const x=(r?17.5:-17.5);let pp=[q[0]+(k<1?0:0)+x*(k>0.999?1:1),q[1],q[2]];
        // strap width along x when installed, along z when flat
        pp=[lerp(fl[0],p[0]+x,k),q[1],lerp(fl[2]+x,p[2],k)];if(lid)pp=hinge(pp,lid);m.P.set(pp,(j*2+r)*3)}}upload(m)}
  /* ---- camera ---- */
  let yaw=-0.55,pitch=0.5,dist=420,userDist=null,T=0,lid=0,lidTarget=0;
  function resize(){const r=box.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.max(2,r.width*d);cv.height=Math.max(2,r.height*d);gl.viewport(0,0,cv.width,cv.height)}
  new ResizeObserver(()=>{resize();draw()}).observe(box);resize();
  function draw(){const autoD=lerp(470,240,E(seg(T,.2,.95)));const D=userDist||autoD;const tgt=[0,lerp(10,38,E(seg(T,.2,.95))),lerp(0,0,1)];
    const eye=[tgt[0]+D*Math.cos(pitch)*Math.sin(yaw),tgt[1]+D*Math.sin(pitch),tgt[2]+D*Math.cos(pitch)*Math.cos(yaw)];
    const M=mul(persp(0.62,cv.width/cv.height,5,4000),look(eye,tgt,[0,1,0]));
    gl.clearColor(.95,.92,.88,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
    gl.uniformMatrix4fv(U.M,false,M);gl.uniform3fv(U.eye,eye);gl.uniform1f(U.alpha,1);gl.uniform1f(U.flt,0);
    const lidA=lid;
    // geometry
    const lay={wall:{z:30,y:0},band:{z:95,y:0},skirt:{z:150,y:0}};
    stripPos(mWall,seg(T,.06,.34),{z:20,y:0,dz:0},0);
    stripPos(mBand,seg(T,.34,.54),{z:70,y:0,dz:3.2},0);
    stripPos(mSkirt,seg(T,.54,.74),{z:125,y:0,dz:0},lidA);
    platePos(mBase,0,false,[110,0.3,-110],seg(T,0,.06),0);
    platePos(mFloor,2.1,false,[-110,0.3,-110],seg(T,0,.06),0);
    platePos(mLid,74.2,false,[110,0.3,-230],seg(T,.74,.84),lidA);
    platePos(mLidIn,73.4,false,[110,-5,-230],seg(T,.74,.84),lidA);
    strapPos(seg(T,.84,.97),lidA);
    // table
    gl.uniform1f(U.useB,-1);gl.uniform1f(U.useT,0);gl.uniform3fv(U.C,[.93,.89,.84]);gl.uniform1f(U.flt,1);drawM(mTable);gl.uniform1f(U.flt,0);
    // shadow
    const sa=E(seg(T,.3,.8));if(sa>0){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.uniform1f(U.useT,2);gl.uniform1f(U.alpha,.55*sa);drawM(mSh);gl.depthMask(true);gl.disable(gl.BLEND);gl.uniform1f(U.alpha,1)}
    const IV=[.96,.93,.89];
    dt(mBase,TX.base,null);dt(mFloor,null,null,IV);
    dt(mWall,TX.wall,null,null,IV);dt(mBand,TX.band,null,null,[.85,.8,.74]);dt(mSkirt,TX.skirt,TX.skirtIn);dt(mLid,TX.lidplate,null);dt(mLidIn,TX.lidIn,null);
    if(seg(T,.84,.97)>0)dt(mStrap,TX.strap,null,null,[.45,.19,.3]);
  }
  function dt(m,t,t2,col,col2){gl.activeTexture(gl.TEXTURE0);if(t){gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(U.T,0);gl.uniform1f(U.useT,1)}else{gl.uniform1f(U.useT,0);gl.uniform3fv(U.C,col||[.8,.7,.7])}
    gl.activeTexture(gl.TEXTURE1);if(t2){gl.bindTexture(gl.TEXTURE_2D,t2);gl.uniform1i(U.T2,1);gl.uniform1f(U.useB,1)}else if(col2){gl.uniform3fv(U.C2,col2);gl.uniform1f(U.useB,0)}else gl.uniform1f(U.useB,-1);gl.activeTexture(gl.TEXTURE0);drawM(m)}
  function drawM(m){gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.enableVertexAttribArray(A.p);gl.vertexAttribPointer(A.p,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,m.u);gl.enableVertexAttribArray(A.uv);gl.vertexAttribPointer(A.uv,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.i);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0)}
  /* ---- UI ---- */
  const stages=[[0,'مسطّح: القطع كما تخرج من القص'],[.06,'١. الأرضية وغطاء القاعدة'],[.1,'٢. جدار الجسم يلتف حول الأرضية (الدرز في الخلف)'],[.34,'٣. شريط الموجات يلتف حول القاعدة'],[.54,'٤. حافة الغطاء تلتف (كرتون ١ مم)'],[.74,'٥. لوحة الغطاء تُلصق فوق الألسنة'],[.84,'٦. شريط الإغلاق والزر'],[.98,'مجسّم ✓ جرّبي «فتح الغطاء» واسحبي للدوران']];
  const range=$('#foldT'),stg=$('#foldStage');
  function setT(v){T=v;range.value=Math.round(v*1000);let s=stages[0][1];stages.forEach(x=>{if(T>=x[0])s=x[1]});stg.textContent=s;draw()}
  range.addEventListener('input',()=>{stopPlay();setT(range.value/1000)});
  let playing=false,raf=0;function stopPlay(){playing=false;$('#foldPlay').textContent='تشغيل الطي'}
  $('#foldPlay').onclick=()=>{if(playing){stopPlay();return}playing=true;$('#foldPlay').textContent='إيقاف';if(T>=.999)T=0;let last=performance.now();(function f(now){if(!playing)return;T=Math.min(1,T+(now-last)/14000);last=now;setT(T);if(T<1)requestAnimationFrame(f);else stopPlay()})(last)};
  $('#foldOpen').onclick=()=>{if(T<.98){setT(1)}lidTarget=lidTarget?0:105*Math.PI/180;$('#foldOpen').textContent=lidTarget?'إغلاق الغطاء':'فتح الغطاء';const a0=lid,t0=performance.now();(function f(now){const k=Math.min(1,(now-t0)/1200);lid=a0+(lidTarget-a0)*E(k);draw();if(k<1)requestAnimationFrame(f)})(t0)};
  /* orbit */
  const ptr=new Map();cv.style.touchAction='none';cv.style.cursor='grab';
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY])});
  cv.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;const p=ptr.get(e.pointerId);if(ptr.size===1){yaw-=(e.clientX-p[0])*0.008;pitch=cl(pitch+(e.clientY-p[1])*0.006,0.05,1.45);ptr.set(e.pointerId,[e.clientX,e.clientY]);draw()}else{const o=[...ptr.values()];const d0=Math.hypot(o[0][0]-o[1][0],o[0][1]-o[1][1]);ptr.set(e.pointerId,[e.clientX,e.clientY]);const n=[...ptr.values()];const d1=Math.hypot(n[0][0]-n[1][0],n[0][1]-n[1][1]);userDist=cl((userDist||cur())*d0/d1,120,900);draw()}});
  const up=e=>ptr.delete(e.pointerId);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  function cur(){return lerp(470,240,E(seg(T,.2,.95)))}
  cv.addEventListener('wheel',e=>{e.preventDefault();userDist=cl((userDist||cur())*(e.deltaY>0?1.1:1/1.1),120,900);draw()},{passive:false});
  cv.addEventListener('dblclick',()=>{userDist=null;yaw=-0.55;pitch=0.5;draw()});
  msg.textContent='اسحبي للدوران · العجلة للتكبير · نقرتان للإرجاع';setT(0);
  window.QFold.setT=setT;window.QFold.setLid=a=>{lid=a;draw()};window.QFold.view=(y,p,d)=>{yaw=y;pitch=p;userDist=d||null;draw()};
}
})();
