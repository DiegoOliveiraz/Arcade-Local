/* Ninja Fruta - corte de frutas estilo Fruit Ninja */
(() => {
"use strict";
const A = window.ArcadeGames;
const FRUITS=[
 {n:"melancia",c:"#16a34a",in:"#ef4444",r:46},{n:"laranja",c:"#f97316",in:"#fdba74",r:36},
 {n:"maca",c:"#dc2626",in:"#fef3c7",r:34},{n:"limao",c:"#eab308",in:"#fef9c3",r:32},
 {n:"kiwi",c:"#65a30d",in:"#a3e635",r:30},{n:"morango",c:"#e11d48",in:"#fda4af",r:28},
 {n:"abacaxi",c:"#ca8a04",in:"#fde047",r:42},{n:"pera",c:"#84cc16",in:"#ecfccb",r:34},
 {n:"coco",c:"#78350f",in:"#fff7ed",r:38},{n:"banana",c:"#facc15",in:"#fefce8",r:34},
 {n:"ameixa",c:"#7c3aed",in:"#c4b5fd",r:30},{n:"pessego",c:"#fb923c",in:"#ffedd5",r:34},
];
function ninjaFruta(root,end){
  root.innerHTML="";
  const wrap=document.createElement("div"); wrap.style.cssText="text-align:center;width:98vw;max-width:none;margin:0 auto";
  wrap.innerHTML=`<h3 style="font-size:34px;margin:6px">🥷 Ninja Fruta</h3>
  <p style="color:#cbd5e1">Arraste o mouse ou o dedo pra cortar as frutas. Não corte a bomba! 3 frutas caídas = fim.</p>
  <div style="display:flex;gap:8px;justify-content:center;margin:8px">
   <button class="dle-mode on" data-m="classico">Clássico</button>
   <button class="dle-mode" data-m="zen">Zen 90s</button>
   <button class="dle-mode" data-m="arcade">Arcade 60s</button><button class="dle-mode" id="ninjaRestart">↻ Jogar de novo</button></div>`;
  const cv=document.createElement("canvas"); cv.width=1760; cv.height=1120;
  cv.style.cssText="width:98vw;height:calc(100vh - 150px);object-fit:contain;border-radius:16px;touch-action:none;cursor:crosshair;background:linear-gradient(#451a03,#78350f 60%,#451a03)";
  wrap.append(cv); root.append(wrap);
  const x=cv.getContext("2d");x.scale(2,2);
  let mode="classico", fruits=[], halves=[], parts=[], trail=[], score=0,lives=3,time=0,timer=0,spawn=0,over=false,combo=0,comboT=0,shake=0,freeze=0,doubleT=0,frenzy=0,last=performance.now(),raf;
  const AC=window.AudioContext?new AudioContext():null;
  function sfx(f,d,type="sine",v=.15){ if(!AC)return; const o=AC.createOscillator(),g=AC.createGain();
    o.type=type;o.frequency.setValueAtTime(f,AC.currentTime);o.frequency.exponentialRampToValueAtTime(Math.max(40,f*.4),AC.currentTime+d);
    g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);
    o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d); }
  function reset(m){ mode=m; fruits=[];halves=[];parts=[];score=0;lives=3;time=0;over=false;combo=0;
    timer=m==="zen"?90:m==="arcade"?60:0; freeze=doubleT=frenzy=0; }
  wrap.querySelector("#ninjaRestart").onclick=()=>reset(mode);
  wrap.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{  wrap.querySelectorAll("[data-m]").forEach(q=>q.classList.remove("on"));b.classList.add("on");reset(b.dataset.m)});
  function launch(){
    const bomb=mode!=="zen"&&Math.random()<.16;
    const special=mode==="arcade"&&Math.random()<.08;
    const f=FRUITS[Math.floor(Math.random()*FRUITS.length)];
    fruits.push({x:80+Math.random()*720,y:600,vx:(Math.random()-.5)*260,vy:-(720+Math.random()*260),
      r:bomb?34:f.r,f,bomb,special:special?["frenzy","freeze","double"][Math.floor(Math.random()*3)]:null,
      rot:Math.random()*6,vr:(Math.random()-.5)*4,cut:false});
  }
  function drawFruit(o){
    x.save();x.translate(o.x,o.y);x.rotate(o.rot);
    if(o.bomb){ const g=x.createRadialGradient(-10,-12,4,0,0,o.r);g.addColorStop(0,"#6b7280");g.addColorStop(1,"#030712");
      x.fillStyle=g;x.beginPath();x.arc(0,0,o.r,0,7);x.fill();
      x.strokeStyle="#a16207";x.lineWidth=4;x.beginPath();x.moveTo(0,-o.r);x.quadraticCurveTo(14,-o.r-18,26,-o.r-10);x.stroke();
      x.fillStyle="#fbbf24";x.beginPath();x.arc(28,-o.r-10,5+Math.random()*3,0,7);x.fill();
      x.fillStyle="#fff";x.font="bold 22px sans-serif";x.textAlign="center";x.fillText("💣",0,8);
    } else {
      const g=x.createRadialGradient(-o.r*.35,-o.r*.4,4,0,0,o.r);g.addColorStop(0,"#ffffff88");g.addColorStop(.25,o.f.c);g.addColorStop(1,o.f.c);
      x.fillStyle=o.special?(o.special==="freeze"?"#7dd3fc":o.special==="double"?"#3b82f6":"#f97316"):g;
      x.beginPath();x.ellipse(0,0,o.r,o.r*.92,0,0,7);x.fill();
      x.fillStyle="#166534";x.beginPath();x.ellipse(8,-o.r*.95,14,6,-.5,0,7);x.fill();
      x.strokeStyle="#713f12";x.lineWidth=4;x.beginPath();x.moveTo(0,-o.r*.85);x.lineTo(3,-o.r-8);x.stroke();
      x.fillStyle="rgba(255,255,255,.55)";x.beginPath();x.ellipse(-o.r*.35,-o.r*.4,o.r*.22,o.r*.12,-.6,0,7);x.fill();
      if(o.f.n==="melancia"){x.strokeStyle="#14532d";x.lineWidth=5;for(let i=-2;i<=2;i++){x.beginPath();x.ellipse(i*o.r*.35,0,o.r*.16,o.r*.9,0,0,7);x.stroke()}}
      if(o.f.n==="laranja"||o.f.n==="limao"){x.fillStyle="rgba(0,0,0,.18)";for(let i=0;i<26;i++){const a=i*2.4,d=o.r*(.25+.65*((i*37)%10)/10);x.beginPath();x.arc(Math.cos(a)*d,Math.sin(a)*d*.92,1.8,0,7);x.fill()}}
      if(o.f.n==="morango"){x.fillStyle="#fef9c3";for(let i=0;i<18;i++){const a=i*2.1,d=o.r*(.3+.6*((i*29)%10)/10);x.beginPath();x.ellipse(Math.cos(a)*d,Math.sin(a)*d*.9,2,3.4,a,0,7);x.fill()}}
      if(o.f.n==="abacaxi"){x.strokeStyle="rgba(113,63,18,.55)";x.lineWidth=2;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(i*o.r*.3,-o.r);x.lineTo(i*o.r*.3+o.r*.5,o.r);x.stroke();x.beginPath();x.moveTo(i*o.r*.3,-o.r);x.lineTo(i*o.r*.3-o.r*.5,o.r);x.stroke()}}
      if(o.f.n==="kiwi"){x.strokeStyle="rgba(69,26,3,.5)";for(let i=0;i<40;i++){const a=i*1.7;x.beginPath();x.moveTo(Math.cos(a)*o.r*.92,Math.sin(a)*o.r*.85);x.lineTo(Math.cos(a)*o.r*1.02,Math.sin(a)*o.r*.94);x.stroke()}}
      if(o.f.n==="banana"){x.strokeStyle="rgba(161,98,7,.6)";x.lineWidth=3;x.beginPath();x.arc(0,-o.r*.2,o.r*.75,.4,2.7);x.stroke()}
      x.fillStyle="rgba(0,0,0,.16)";x.beginPath();x.ellipse(o.r*.3,o.r*.55,o.r*.55,o.r*.3,-.5,0,7);x.fill();
      for(let i=0;i<46;i++){const a=i*2.399,d=o.r*Math.sqrt((i%17)/17)*.88;x.fillStyle=i%3?"rgba(255,255,255,.13)":"rgba(0,0,0,.14)";x.beginPath();x.arc(Math.cos(a)*d,Math.sin(a)*d*.92,1.4+(i%3),0,7);x.fill()}
      x.strokeStyle="rgba(0,0,0,.22)";x.lineWidth=2;x.beginPath();x.ellipse(0,0,o.r-1,o.r*.92-1,0,0,7);x.stroke();
    }
    x.restore();
  }
  function slice(o,ang){
    o.cut=true;
    if(o.bomb){ shake=18;sfx(90,.6,"sawtooth",.3);
      for(let i=0;i<60;i++)parts.push({x:o.x,y:o.y,vx:(Math.random()-.5)*700,vy:(Math.random()-.5)*700,l:1,c:["#f97316","#ef4444","#fbbf24"][i%3],r:3+Math.random()*6});
      if(mode==="classico"){over=true;setTimeout(()=>end(score,"loss",Math.floor(time)),900)}
      else {score=Math.max(0,score-10);fruits.forEach(q=>q.cut=true)}
      return;
    }
    combo++;comboT=.45;
    let pts=doubleT>0?2:1; if(Math.random()<.03&&mode!=="zen"){pts+=10}
    score+=pts; sfx(700+Math.random()*500,.12,"triangle",.18);
    if(o.special==="freeze")freeze=5; if(o.special==="double")doubleT=10; if(o.special==="frenzy")frenzy=5;
    [-1,1].forEach(s=>halves.push({x:o.x,y:o.y,vx:o.vx+s*130,vy:o.vy*.55,rot:o.rot,vr:s*5,r:o.r,f:o.f,side:s,ang}));
    for(let i=0;i<26;i++)parts.push({x:o.x,y:o.y,vx:(Math.random()-.5)*520,vy:(Math.random()-.7)*520,l:1,c:o.f.in,r:2+Math.random()*5});
    if(score>0&&score%100===0&&lives<3)lives++;
  }
  let px=null,py=null;
  function pos(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*880/r.width,(e.clientY-r.top)*560/r.height]}
  cv.addEventListener("pointerdown",e=>{[px,py]=pos(e);trail=[{x:px,y:py,l:1}]});
  cv.addEventListener("pointermove",e=>{
    if(px==null)return; const [nx,ny]=pos(e); trail.push({x:nx,y:ny,l:1}); if(trail.length>18)trail.shift();
    const ang=Math.atan2(ny-py,nx-px);
    fruits.forEach(o=>{ if(o.cut)return;
      const d=Math.hypot(o.x-nx,o.y-ny); if(d<o.r+8&&Math.hypot(nx-px,ny-py)>6)slice(o,ang); });
    px=nx;py=ny;
  });
  addEventListener("pointerup",()=>{px=py=null;
    if(combo>=3){score+=combo; } combo=0;});
  function frame(now){
    const dt=Math.min(.033,(now-last)/1000)*(freeze>0?.35:1); last=now;
    if(!document.body.contains(cv)){cancelAnimationFrame(raf);return}
    if(!over){ time+=dt; if(timer>0){timer-=dt;if(timer<=0){over=true;end(score,"win",Math.floor(time))}}
      freeze=Math.max(0,freeze-dt);doubleT=Math.max(0,doubleT-dt);frenzy=Math.max(0,frenzy-dt);
      comboT-=dt; if(comboT<=0)combo=0;
      spawn-=dt; const rate=frenzy>0?.12:Math.max(.6,1.2-time*.005);
      if(spawn<=0){spawn=rate;const n=frenzy>0?3:1+Math.floor(Math.random()*(time>40?4:3));for(let i=0;i<n;i++)launch()}
    }
    x.save(); if(shake>0){x.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake*=.85}
    const bg=x.createLinearGradient(0,0,0,560);bg.addColorStop(0,"#451a03");bg.addColorStop(.6,"#92400e");bg.addColorStop(1,"#451a03");
    x.fillStyle=bg;x.fillRect(-20,-20,920,600);
    x.strokeStyle="rgba(0,0,0,.25)";for(let i=0;i<9;i++){x.beginPath();x.moveTo(0,i*70);x.lineTo(880,i*70);x.stroke()}
    fruits=fruits.filter(o=>{ if(o.cut)return false;
      o.vy+=980*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.rot+=o.vr*dt;
      if(o.y>640){ if(mode==="classico"&&!o.bomb){lives--;sfx(160,.3,"sawtooth",.2);
        if(lives<=0){over=true;end(score,"loss",Math.floor(time))}} return false }
      drawFruit(o); return true; });
    halves=halves.filter(h=>{h.vy+=980*dt;h.x+=h.vx*dt;h.y+=h.vy*dt;h.rot+=h.vr*dt;
      x.save();x.translate(h.x,h.y);x.rotate(h.rot);
      x.fillStyle=h.f.c;x.beginPath();x.arc(0,0,h.r,h.side>0?-Math.PI/2:Math.PI/2,h.side>0?Math.PI/2:Math.PI*1.5);x.closePath();x.fill();
      x.fillStyle=h.f.in;x.beginPath();x.ellipse(0,0,h.r*.82,h.r*.28,Math.PI/2,0,7);x.fill();x.restore();
      return h.y<660});
    parts=parts.filter(p=>{p.l-=dt*1.4;p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
      x.globalAlpha=Math.max(0,p.l);x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();x.globalAlpha=1;return p.l>0});
    if(trail.length>1){x.lineCap="round";for(let i=1;i<trail.length;i++){x.strokeStyle=`rgba(224,242,254,${i/trail.length})`;x.lineWidth=i/trail.length*9;x.beginPath();x.moveTo(trail[i-1].x,trail[i-1].y);x.lineTo(trail[i].x,trail[i].y);x.stroke()}}
    x.fillStyle="#fff";x.font="900 34px sans-serif";x.textAlign="left";x.fillText("🍉 "+score,22,44);
    x.textAlign="right";x.fillText(mode==="classico"?"❌".repeat(3-lives)+" "+"🍉".repeat(lives):"⏱ "+Math.ceil(timer),858,44);
    if(combo>=3){x.textAlign="center";x.fillStyle="#fde047";x.font="900 40px sans-serif";x.fillText("COMBO x"+combo+"!",440,90)}
    if(freeze>0||doubleT>0||frenzy>0){x.textAlign="center";x.fillStyle="#bae6fd";x.font="800 22px sans-serif";
      x.fillText([freeze>0?"❄️ CONGELADO":"",doubleT>0?"✖️2 PONTOS":"",frenzy>0?"🔥 FRENESI":""].filter(Boolean).join("  "),440,530)}
    if(over){x.fillStyle="rgba(0,0,0,.55)";x.fillRect(0,0,880,560);x.fillStyle="#fff";x.textAlign="center";
      x.font="900 54px sans-serif";x.fillText("FIM DE JOGO",440,270);x.font="700 30px sans-serif";x.fillText(score+" pontos — clique em Jogar de novo",440,325)}
    x.restore(); raf=requestAnimationFrame(frame);
  }
  reset("classico"); raf=requestAnimationFrame(frame);
  return {dbg:()=>({score,lives,mode,fruits:fruits.length})};
}
const G={id:"ninja-fruta",name:"Ninja Fruta",desc:"Corte as frutas, desvie da bomba!",icon:"🥷",color:"#16a34a",tint:"#16a34a20",cat:"Ação",fn:ninjaFruta};
if(!A.catalog.some(q=>q.id===G.id))A.catalog.push(G);
const prev=A.launch;
A.launch=(id,root,end)=>id===G.id?(A.stop&&A.stop(),window.__ninja=G.fn(root,end)):prev(id,root,end);
})();

(() => {"use strict";const A=window.ArcadeGames;
function bate(root,end){root.innerHTML="";const wrap=document.createElement("div");wrap.style.cssText="text-align:center;width:98vw;margin:0 auto";
wrap.innerHTML=`<h3 style="font-size:34px;margin:6px">👊 Bate no Muse</h3><p style="color:#cbd5e1">Clique no Muse pra meter a porrada. Combo rápido dá mais dano!</p><button class="dle-mode" id="bateReset">↻ Jogar de novo</button>`;
const cv=document.createElement("canvas");cv.width=1760;cv.height=1120;cv.style.cssText="width:98vw;height:calc(100vh - 150px);object-fit:contain;border-radius:16px;background:#111827;cursor:pointer";wrap.append(cv);root.append(wrap);
const x=cv.getContext("2d");x.scale(2,2);let hp=1000,hits=0,combo=0,lastHit=0,shake=0,over=false,raf,last=performance.now(),parts=[];
function reset(){hp=1000;hits=0;combo=0;over=false;parts=[]}
wrap.querySelector("#bateReset").onclick=reset;
cv.addEventListener("pointerdown",e=>{if(over)return;const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)*880/r.width,py=(e.clientY-r.top)*560/r.height;
 if(Math.hypot(px-440,py-290)<170){const now=performance.now();combo=now-lastHit<700?combo+1:1;lastHit=now;const dmg=8+combo*2;hp=Math.max(0,hp-dmg);hits++;shake=14;
  for(let i=0;i<16;i++)parts.push({x:px,y:py,vx:(Math.random()-.5)*420,vy:-Math.random()*320,l:1});
  if(hp<=0){over=true;end(hits,"win",hits)}}});
function frame(now){if(!document.body.contains(cv)){cancelAnimationFrame(raf);return}const dt=Math.min(.033,(now-last)/1000);last=now;
 x.save();if(shake>0){x.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake*=.85}
 x.fillStyle="#111827";x.fillRect(-20,-20,920,600);x.fillStyle="#fff";x.font="900 34px sans-serif";x.textAlign="left";x.fillText("👊 "+hits+" porradas",24,46);
 x.fillStyle="#374151";x.fillRect(240,70,400,24);x.fillStyle=hp>300?"#22c55e":"#ef4444";x.fillRect(240,70,400*hp/1000,24);
 x.fillStyle="#fff";x.font="800 18px sans-serif";x.textAlign="center";x.fillText("MUSE "+hp+"/1000",440,88);
 const bob=Math.sin(now/280)*8;x.font="230px sans-serif";x.fillText(over?"😵":"🤖",440,390+bob);
 x.font="900 30px sans-serif";x.fillText(over?"MUSE NOCAUTEADO! Clique em Jogar de novo":"COMBO x"+combo,440,500);
 parts=parts.filter(p=>{p.l-=dt*1.5;p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;x.globalAlpha=Math.max(0,p.l);x.fillStyle="#fde047";x.beginPath();x.arc(p.x,p.y,5,0,7);x.fill();x.globalAlpha=1;return p.l>0});
 x.restore();raf=requestAnimationFrame(frame)}reset();raf=requestAnimationFrame(frame);return{dbg:()=>({hp,hits})}}
const G={id:"bate-no-Muse",name:"Bate no Muse",desc:"Mete a porrada no Muse!",icon:"👊",color:"#ef4444",tint:"#ef444420",cat:"Ação",fn:bate};
if(!A.catalog.some(q=>q.id===G.id))A.catalog.push(G);const prev=A.launch;A.launch=(id,root,end)=>id===G.id?(A.stop&&A.stop(),G.fn(root,end)):prev(id,root,end);})();
