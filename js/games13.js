/* Cinco Noites com Eduardo - terror de cameras/portas */
(() => {
"use strict";
const A=window.ArcadeGames;
const CAMS=["Palco","Bastidores","Salão","Banheiros","Cozinha","Corredor Oeste","Corredor Leste","Despensa","Canto Leste","Pirata"];
const CAM_LABEL=["1A","5","1B","7","6","2A","4A","3","4B","1C"];
const MP=[[735,300],[650,300],[735,350],[835,300],[835,350],[650,450],[800,400],[650,400],[800,450],[650,350]];;
const BOTS=[
 {n:"Eduardo",icon:"🐻",col:"#92400e",path:[0,2,6,8],side:"R"},
 {n:"Severino",icon:"🐰",col:"#7c3aed",path:[0,1,2,5],side:"L"},
 {n:"Maria Bonita",icon:"🐥",col:"#eab308",path:[0,2,3,6],side:"R"},
 {n:"Cangaceiro",icon:"🦊",col:"#b91c1c",path:[9,9,5,5],side:"L"},
];
function eduardo(root,end){
 root.innerHTML="";
 const wrap=document.createElement("div");wrap.style.cssText="text-align:center;width:98vw;max-width:none;margin:0 auto";
 wrap.innerHTML=`<h3 style="font-size:32px;margin:6px">🐻 Cinco Noites com Eduardo</h3>
 <p style="color:#cbd5e1">Sobreviva das 12h às 6h. Feche as portas, use as luzes e olhe as câmeras. Energia acaba = sem portas!</p>
 <div style="display:flex;gap:8px;justify-content:center;margin:8px">${[1,2,3,4,5].map(n=>`<button class="dle-mode${n===1?" on":""}" data-n="${n}">Noite ${n}</button>`).join("")}</div>`;
 const cv=document.createElement("canvas");cv.width=1840;cv.height=1120;cv.style.cssText="width:min(98vw,calc((100vh - 230px)*920/560));height:auto;border-radius:16px;touch-action:none;background:#020617";
 wrap.append(cv);root.append(wrap);
 const x=cv.getContext("2d");x.scale(2,2);
 let powerOutT=0,lastCam=0,night=1,time=0,power=100,doorL=false,doorR=false,lightL=false,lightR=false,cam=-1,over=false,bots=[],last=performance.now(),raf,msg="";
 const AC=window.AudioContext?new AudioContext():null;
 function sfx(f,d,type="sine",v=.15){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}
 function reset(n){night=n;time=0;power=100;doorL=doorR=lightL=lightR=false;cam=-1;over=false;msg="Noite "+n;
  bots=BOTS.map((b,i)=>({...b,pos:0,timer:4+Math.random()*8-i,ai:[[0,0,0,0],[0,3,1,1],[1,0,5,2],[2,2,4,6],[3,5,7,5]][n-1][i]}));}
 wrap.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{wrap.querySelectorAll("[data-n]").forEach(q=>q.classList.remove("on"));b.classList.add("on");reset(+b.dataset.n)});
 const btns=[["🚪 Porta Esq.",40,470,150,56,()=>{doorL=!doorL;sfx(120,.2,"square",.2)}],
  ["💡 Luz Esq.",40,400,150,56,()=>{lightL=!lightL;sfx(900,.05)}],
  ["🚪 Porta Dir.",730,470,150,56,()=>{doorR=!doorR;sfx(120,.2,"square",.2)}],
  ["💡 Luz Dir.",730,400,150,56,()=>{lightR=!lightR;sfx(900,.05)}],
  ["📷 Câmeras",385,486,150,56,()=>{cam=cam<0?lastCam:-1;sfx(600,.08)}]];
 cv.addEventListener("pointerdown",e=>{AC&&AC.resume();const r=cv.getBoundingClientRect();
  const px=(e.clientX-r.left)*920/r.width,py=(e.clientY-r.top)*560/r.height;
  if(cam>=0){
    const mi=MP.findIndex(m=>px>m[0]&&px<m[0]+52&&py>m[1]&&py<m[1]+30);if(mi>=0){cam=mi;lastCam=mi;sfx(700,.05);return}
    if(Math.hypot(px-460,py-150)<40){sfx(880,.12);setTimeout(()=>sfx(660,.15),90);msg='buzinou o nariz do Eduardo! 🤡';return}}
  btns.forEach(b=>{if(cam>=0&&!b[0].includes("Câmeras"))return;if(px>b[1]&&px<b[1]+b[3]&&py>b[2]&&py<b[2]+b[4])b[5]()});});
 let scare=null;
 function jumpscare(b){over=true;shake=40;scare=b;sfx(60,1.2,"sawtooth",.9);sfx(1200,.8,"square",.6);sfx(90,1,"square",.9);msg=b.icon+" "+b.n+" TE PEGOU! Clique numa noite pra reiniciar.";
  setTimeout(()=>end(Math.floor(time*10+night*100),"loss",Math.floor(time)),1400)}

 function face(b,cx,cy,R){
  x.save();x.translate(cx,cy);
  const g=x.createRadialGradient(-R*.3,-R*.3,R*.1,0,0,R);g.addColorStop(0,"#fff8");g.addColorStop(.25,b.col);g.addColorStop(1,"#000");
  x.fillStyle=g;x.beginPath();x.ellipse(0,0,R,R*.92,0,0,7);x.fill();
  // orelhas
  x.fillStyle=b.col;
  if(b.n==="Severino"){[-.45,.45].forEach(o=>{x.beginPath();x.ellipse(o*R,-R*1.25,R*.22,R*.75,o*.2,0,7);x.fill();
    x.fillStyle="#f9a8d4";x.beginPath();x.ellipse(o*R,-R*1.25,R*.1,R*.5,o*.2,0,7);x.fill();x.fillStyle=b.col})}
  else{[-.75,.75].forEach(o=>{x.beginPath();x.arc(o*R,-R*.75,R*.34,0,7);x.fill();
    x.fillStyle="#0008";x.beginPath();x.arc(o*R,-R*.75,R*.17,0,7);x.fill();x.fillStyle=b.col})}
  if(b.n==="Maria Bonita"){x.fillStyle="#f97316";x.beginPath();x.moveTo(-R*.35,R*.05);x.lineTo(R*.35,R*.05);x.lineTo(0,R*.55);x.closePath();x.fill()}
  if(b.n==="Cangaceiro"){x.fillStyle="#fff7ed";x.beginPath();x.ellipse(0,R*.45,R*.55,R*.4,0,0,7);x.fill()}
  // olhos pretos com brilho
  [-.38,.38].forEach(o=>{x.fillStyle="#000";x.beginPath();x.ellipse(o*R,-R*.18,R*.2,R*.26,0,0,7);x.fill();
    const ec=b.n==="Eduardo"?"#38bdf8":b.n==="Cangaceiro"?"#facc15":"#e879f9";x.fillStyle=ec;x.shadowColor=ec;x.shadowBlur=18;x.beginPath();x.arc(o*R,-R*.18,R*.07,0,7);x.fill();x.shadowBlur=0});
  // boca com dentes
  x.fillStyle="#1a0505";x.beginPath();x.ellipse(0,R*.48,R*.52,R*.3,0,0,7);x.fill();
  x.fillStyle="#fefce8";
  if(b.n==="Cangaceiro"){for(let i=-4;i<=4;i++){x.beginPath();x.moveTo(i*R*.11-R*.045,R*.34);x.lineTo(i*R*.11+R*.045,R*.34);x.lineTo(i*R*.11,R*.5);x.closePath();x.fill();
    x.beginPath();x.moveTo(i*R*.11-R*.045,R*.68);x.lineTo(i*R*.11+R*.045,R*.68);x.lineTo(i*R*.11,R*.55);x.closePath();x.fill()}}
  else{for(let i=-3;i<=3;i++)x.fillRect(i*R*.13-R*.055,R*.55,R*.11,R*.16)}
  // corpo despedaçado com garras e item
  x.fillStyle=b.col;x.beginPath();x.ellipse(0,R*1.45,R*.62,R*.55,0,0,7);x.fill();x.fillStyle="rgba(254,243,199,.55)";x.beginPath();x.ellipse(0,R*1.5,R*.36,R*.4,0,0,7);x.fill();
  x.fillStyle="#0007";x.beginPath();x.ellipse(R*.25,R*1.4,R*.2,R*.3,.4,0,7);x.fill();
  x.strokeStyle="#e5e7eb";x.lineWidth=Math.max(2,R*.035);
  [-1,1].forEach(sd=>{for(let i=0;i<3;i++){x.beginPath();
    x.moveTo(sd*R*.62,R*1.55+i*R*.09);x.lineTo(sd*R*.8,R*1.66+i*R*.1);x.stroke()}});
  x.font=(R*.55)+"px sans-serif";x.textAlign="center";
  x.fillText(b.n==="Severino"?"🎸":b.n==="Maria Bonita"?"🧁":b.n==="Cangaceiro"?"🪝":"🎤",R*.78,R*1.35);
  x.fillStyle="#111";[-1,1].forEach(sg=>{for(let i=0;i<3;i++){x.beginPath();x.arc(sg*R*(.18+i*.13),R*.22+(i%2)*R*.08,R*.025,0,7);x.fill()}});
  x.strokeStyle="#111";x.lineWidth=R*.09;x.lineCap="round";
  if(b.n!=="Severino"){x.beginPath();x.moveTo(-R*.58,-R*.52);x.lineTo(-R*.2,-R*.46);x.moveTo(R*.2,-R*.46);x.lineTo(R*.58,-R*.52);x.stroke()}
  if(b.n==="Maria Bonita"){x.strokeStyle="#eab308";x.lineWidth=R*.1;for(let i=-1;i<=2;i++){x.beginPath();x.moveTo(i*R*.16,-R*.92);x.quadraticCurveTo(i*R*.2,-R*1.22,(i+.4)*R*.18,-R*1.3);x.stroke()}}
  if(b.n==="Cangaceiro"){x.strokeStyle="#7f1d1d";x.lineWidth=R*.08;for(let i=-1;i<=1;i++){x.beginPath();x.moveTo(i*R*.14,-R*.95);x.lineTo(i*R*.2,-R*1.28);x.stroke()}
    x.strokeStyle="#9ca3af";x.lineWidth=R*.05;x.beginPath();x.moveTo(-R*.75,R*.95);x.lineTo(-R*1.05,R*1.45);x.moveTo(R*.7,R*1.05);x.lineTo(R*1.02,R*1.5);x.stroke()}
  if(b.n==="Eduardo"){x.fillStyle="#111";x.beginPath();x.moveTo(-R*.16,R*.92);x.lineTo(0,R*1.08);x.lineTo(R*.16,R*.92);x.lineTo(R*.16,R*1.2);x.lineTo(0,R*1.08);x.lineTo(-R*.16,R*1.2);x.closePath();x.fill()}
  x.fillStyle="#111";[-1,1].forEach(sg=>{for(let i=0;i<3;i++){x.beginPath();x.arc(sg*R*(.18+i*.13),R*.22+(i%2)*R*.08,R*.025,0,7);x.fill()}});
  x.strokeStyle="#111";x.lineWidth=R*.09;x.lineCap="round";
  if(b.n!=="Severino"){x.beginPath();x.moveTo(-R*.58,-R*.52);x.lineTo(-R*.2,-R*.46);x.moveTo(R*.2,-R*.46);x.lineTo(R*.58,-R*.52);x.stroke()}
  if(b.n==="Maria Bonita"){x.strokeStyle="#eab308";x.lineWidth=R*.1;for(let i=-1;i<=2;i++){x.beginPath();x.moveTo(i*R*.16,-R*.92);x.quadraticCurveTo(i*R*.2,-R*1.22,(i+.4)*R*.18,-R*1.3);x.stroke()}}
  if(b.n==="Cangaceiro"){x.strokeStyle="#7f1d1d";x.lineWidth=R*.08;for(let i=-1;i<=1;i++){x.beginPath();x.moveTo(i*R*.14,-R*.95);x.lineTo(i*R*.2,-R*1.28);x.stroke()}
    x.strokeStyle="#9ca3af";x.lineWidth=R*.05;x.beginPath();x.moveTo(-R*.75,R*.95);x.lineTo(-R*1.05,R*1.45);x.moveTo(R*.7,R*1.05);x.lineTo(R*1.02,R*1.5);x.stroke()}
  if(b.n==="Eduardo"){x.fillStyle="#111";x.fillRect(-R*.42,-R*1.28,R*.84,R*.16);x.fillRect(-R*.3,-R*1.72,R*.6,R*.48)}
  if(b.n==="Cangaceiro"){x.fillStyle="#111";x.beginPath();x.arc(R*.38,-R*.18,R*.24,0,7);x.fill();x.strokeStyle="#111";x.lineWidth=R*.07;x.beginPath();x.moveTo(-R*.7,-R*.62);x.lineTo(R*.62,R*.05);x.stroke()}
  if(b.n==="Maria Bonita"){x.fillStyle="#fff";x.beginPath();x.ellipse(0,R*1.28,R*.42,R*.34,0,0,7);x.fill();x.fillStyle="#7c3aed";x.font="900 "+(R*.22)+"px sans-serif";x.textAlign="center";x.fillText("LET'S EAT!",0,R*1.34)}
  x.restore();
 }
 let shake=0;
 function frame(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(!document.body.contains(cv)){cancelAnimationFrame(raf);return}
  if(!over){
   time+=dt; const hour=Math.floor(time/45);
   const use=1+(doorL?1:0)+(doorR?1:0)+(lightL?.5:0)+(lightR?.5:0)+(cam>=0?1:0);
   power-=dt*(use*.104*2+[0,0,1.5,1.8,2.25,3][night]/45);
   if(power<=0&&!over){power=0;doorL=doorR=lightL=lightR=false;cam=-1;msg="⚠️ SEM ENERGIA!";
     if(!powerOutT){powerOutT=performance.now();sfx(523,.4);setTimeout(()=>sfx(659,.4),450);setTimeout(()=>sfx(784,.6),900)}
     if(performance.now()-powerOutT>3000+Math.random()*5000){jumpscare(BOTS[0])}}
   if(hour>=6){over=true;msg="🎉 6 AM — VOCÊ SOBREVIVEU À NOITE "+night+"! 🎉";sfx(880,.5,"triangle",.25);
     setTimeout(()=>end(1000+night*500+Math.floor(power*5),"win",Math.floor(time)),1200)}
   bots.forEach(b=>{ b.timer-=dt;
     if(b.timer<=0){ b.timer=3.5+Math.random()*4;
       if(Math.random()*20<b.ai&&!(b.n==="Cangaceiro"&&cam===9)){
         if(b.pos<b.path.length-1)b.pos++;
         else { const closed=b.side==="L"?doorL:doorR;
           if(closed){if(b.n==="Cangaceiro"){foxHits++;power-=1+foxHits*5;b.pos=0;msg="💥 Cangaceiro bateu na porta! -"+(1+foxHits*5)+"% energia"}
             else b.pos=Math.max(0,b.pos-2);sfx(120,.35,"square",.3);if(b.n!=="Cangaceiro")msg="💥 "+b.n+" bateu na porta!"}
           else jumpscare(b); }
       } }});
  }
  x.save();if(shake>0){x.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake*=.9}
  x.fillStyle="#020617";x.fillRect(-20,-20,960,600);
  if(cam>=0){
   x.fillStyle="#111827";x.fillRect(60,90,800,360);
   x.strokeStyle="rgba(255,255,255,.15)";for(let i=0;i<12;i++){x.beginPath();x.moveTo(60,90+i*32+Math.random()*3);x.lineTo(860,90+i*32);x.stroke()}
   x.fillStyle="#f87171";x.font="900 24px monospace";x.textAlign="left";x.fillText("● REC  CAM "+CAM_LABEL[cam]+" — "+CAMS[cam],80,130);
   const here=bots.filter(b=>b.path[b.pos]===cam&&!(cam===9&&b.n==="Cangaceiro"));
   here.forEach((b,i)=>{face(b,300+i*280,300,85);x.textAlign="center";
     });
   x.save();const cang=bots[3]||{pos:0};
   const room=(fn)=>fn();
   if(cam===0){x.fillStyle="#7f1d1d";x.fillRect(40,80,150,380);x.fillRect(730,80,150,380);
     x.fillStyle="#991b1b";for(let i=0;i<6;i++){x.fillRect(60+i*22,80,9,380);x.fillRect(750+i*22,80,9,380)}
     x.fillStyle="#451a03";x.fillRect(40,430,840,26);x.fillStyle="#fbbf24";x.font="900 20px sans-serif";x.textAlign="center";x.fillText("★ PALCO ★",460,120)}
   else if(cam===2){for(let r=0;r<2;r++)for(let i=0;i<4;i++){const tx=110+i*200,ty=300+r*110;
       x.fillStyle="#e7e5e4";x.beginPath();x.ellipse(tx+60,ty,70,20,0,0,7);x.fill();
       x.fillStyle="#44403c";x.fillRect(tx+52,ty,16,60);
       x.fillStyle="#dc2626";x.beginPath();x.arc(tx+60,ty-14,16,0,7);x.fill()}}
   else if(cam===9){x.fillStyle="#7f1d1d";x.fillRect(280,90,360,360);
     x.fillStyle="#991b1b";for(let i=0;i<8;i++)x.fillRect(300+i*42,90,16,360);
     x.fillStyle="#fef3c7";x.fillRect(360,220,200,70);x.fillStyle="#000";x.font="900 22px sans-serif";x.textAlign="center";
     x.fillStyle="#fef3c7";x.fillRect(370,225,180,54);x.strokeStyle="#92400e";x.strokeRect(370,225,180,54);x.fillStyle="#451a03";x.font="900 20px sans-serif";x.textAlign="center";x.fillText(cang.pos>=3?"ELE SAIU!":"FORA DE SERVIÇO",460,260);
     const ab=cang.pos===0?.18:cang.pos===1?.5:cang.pos===2?.82:1;
     if(cang.pos<3)face(cang,460,300,78);
     x.fillStyle="#450a0a";x.fillRect(280,90,180*(1-ab)+40,360);x.fillRect(600-40,90,180*(1-ab)+40,360);
     x.fillStyle="#7f1d1d";for(let i=0;i<5;i++){x.fillRect(292+i*34,90,12,360);x.fillRect(612+i*34,90,12,360)}}
   else if(cam===5||cam===6){x.fillStyle="#292524";x.fillRect(330,60,260,420);
     x.strokeStyle="#57534e";x.lineWidth=6;x.strokeRect(330,60,260,420);
     x.fillStyle="#1c1917";x.fillRect(410,140,100,340);
     x.fillStyle="#fbbf24";x.font="900 18px sans-serif";x.textAlign="center";x.fillText(cam===5?"CORREDOR OESTE":"CORREDOR LESTE",460,110);
     if(cam===5&&cang.pos>=2){const run=(performance.now()/6)%700;face(cang,120+run,330,54);
       x.fillStyle="#ef4444";x.font="900 24px sans-serif";x.fillText("O CANGACEIRO ESTÁ CORRENDO! FECHA A PORTA!",460,470)}}
   else if(cam===8){x.fillStyle="#1c1917";x.fillRect(120,90,300,330);
     x.fillStyle="#fde68a";x.font="900 44px sans-serif";x.textAlign="center";x.fillText("★",270,240);
     x.fillStyle="#a8a29e";x.font="700 18px sans-serif";x.fillText("Canto Leste",460,120)}
   else if(cam===7){x.strokeStyle="#78716c";x.lineWidth=5;
     for(let i=0;i<3;i++){x.strokeRect(140,140+i*110,640,90)}
     x.fillStyle="#d6d3d1";x.font="700 20px sans-serif";x.textAlign="left";
     x.fillText("🧹 vassouras   📦 caixas   🧴 produtos",170,195);x.fillText("🍕 ingredientes",170,305);x.fillText("🔧 ferramentas",170,415)}
   else if(cam===1){x.fillStyle="#292524";x.fillRect(100,120,720,300);
     BOTS.forEach((b,i)=>face(b,220+i*160,250,52));
     x.fillStyle="#a8a29e";x.font="700 18px sans-serif";x.textAlign="center";x.fillText("Cabeças reserva — Bastidores",460,140)}
   else if(cam===4){x.fillStyle="#000";x.fillRect(40,80,840,380);x.fillStyle="#a8a29e";x.font="900 30px sans-serif";x.textAlign="center";x.fillText("🔊 COZINHA — SÓ ÁUDIO",460,290)}
   else if(cam===3){x.fillStyle="#e7e5e4";for(let i=0;i<3;i++){x.fillRect(180+i*220,180,120,200);
       x.strokeStyle="#a8a29e";x.strokeRect(180+i*220,180,120,200)}
     x.fillStyle="#44403c";x.font="900 22px sans-serif";x.textAlign="center";x.fillText("BANHEIROS",460,140)}
   x.restore();
   
   // mapa igual ao original (canto inferior direito)
   x.fillStyle="rgba(0,0,0,.55)";x.fillRect(625,275,300,250);x.strokeStyle="#fff";x.lineWidth=2;x.strokeRect(625,275,300,250);
   x.fillStyle="#fff";x.font="800 13px sans-serif";x.textAlign="left";x.fillText("MAPA",635,293);
   x.strokeStyle="rgba(255,255,255,.8)";x.lineWidth=3;
   [[1,0],[0,2],[2,3],[2,9],[9,5],[2,6],[6,8],[3,4],[7,5]].forEach(([a,b])=>{
     x.beginPath();x.moveTo(MP[a][0]+24,MP[a][1]+14);x.lineTo(MP[b][0]+24,MP[b][1]+14);x.stroke()});
   MP.forEach((m,i)=>{x.fillStyle=i===cam?"#dc2626":"rgba(15,23,42,.85)";x.fillRect(m[0],m[1],52,30);x.strokeStyle="#fff";x.lineWidth=2;x.strokeRect(m[0],m[1],52,30);
     x.fillStyle="#fff";x.font="800 13px sans-serif";x.textAlign="center";x.fillText(CAM_LABEL[i],m[0]+26,m[1]+20)});
   x.strokeStyle="#fff";x.beginPath();x.moveTo(676,480);x.lineTo(735,500);x.moveTo(826,480);x.lineTo(785,500);x.stroke();x.fillStyle="#f59e0b";x.fillRect(720,492,80,22);x.strokeRect(720,492,80,22);x.fillStyle="#000";x.font="900 12px sans-serif";x.textAlign="center";x.fillText("VOCÊ",760,506);
  } else {
   const g=x.createLinearGradient(0,0,0,560);g.addColorStop(0,"#1c1917");g.addColorStop(1,"#0c0a09");
   x.fillStyle=g;x.fillRect(200,60,520,420);
   x.fillStyle="#292524";x.fillRect(230,110,150,220);x.fillRect(540,110,150,220);
   // mesa + ventilador girando + monitor + telefone
   x.fillStyle="#3f2d1d";x.fillRect(300,380,320,22);x.fillRect(330,402,18,80);x.fillRect(572,402,18,80);
   x.fillStyle="#111827";x.fillRect(520,300,110,80);x.fillStyle="#14532d";x.fillRect(528,308,94,64);
   x.fillStyle="#000";x.fillRect(320,350,60,30);
   const fa=power>0?performance.now()/28:0.7;
   x.strokeStyle="#9ca3af";x.lineWidth=5;x.beginPath();x.moveTo(400,380);x.lineTo(400,330);x.stroke();
   x.save();x.translate(400,305);x.strokeStyle="#d1d5db";x.lineWidth=3;x.beginPath();x.arc(0,0,42,0,7);x.stroke();
   x.fillStyle="rgba(209,213,219,.75)";
   for(let i=0;i<3;i++){x.save();x.rotate(fa+i*2.09);x.beginPath();x.ellipse(22,0,24,10,.5,0,7);x.fill();x.restore()}
   x.fillStyle="#374151";x.beginPath();x.arc(0,0,8,0,7);x.fill();x.restore();
   face(BOTS[0],460,150,34);
   if(power<=0){x.fillStyle="rgba(0,0,0,.88)";x.fillRect(0,0,920,560);
     if(Math.floor(performance.now()/500)%2===0){face(BOTS[0],120,300,80)}
     x.fillStyle="#fff";x.font="italic 20px serif";x.textAlign="center";x.fillText("🎵 ...",460,120)}
   if(Math.random()<0.0006){x.fillStyle="#facc15";x.font="900 90px sans-serif";x.textAlign="center";x.fillText("🐻",460,330);
     x.fillStyle="#ef4444";x.font="900 28px sans-serif";x.fillText("É ELE...",460,380)}
   
   // portas laterais
   [[40,doorL,lightL,"L"],[730,doorR,lightR,"R"]].forEach(([dx,closed,lit,side])=>{
     x.fillStyle=lit?"#fef9c3":"#000";x.fillRect(dx,110,150,300);
     const atDoor=bots.find(b=>b.side===side&&b.pos===b.path.length-1);
     if(lit&&atDoor){face(atDoor,dx+75,250,72)}
     if(closed){x.fillStyle="#475569";x.fillRect(dx,110,150,300);
       if(atDoor){x.fillStyle="#000";x.fillRect(dx+45,180,60,44);
         x.fillStyle="#ef4444";x.beginPath();x.arc(dx+62,202,5,0,7);x.arc(dx+88,202,5,0,7);x.fill();
         x.fillStyle="#fde047";x.font="800 14px sans-serif";x.textAlign="center";x.fillText("ELE ESTÁ AÍ!",dx+75,245)}
       x.strokeStyle="#94a3b8";for(let i=0;i<6;i++){x.beginPath();x.moveTo(dx,150+i*45);x.lineTo(dx+150,150+i*45);x.stroke()}}
   });
  }
  const hour=Math.min(6,Math.floor(time/45));
  x.fillStyle="#fff";x.font="900 30px monospace";x.textAlign="right";
  x.fillText((hour===0?12:hour)+" AM",900,50);
  x.textAlign="left";x.fillStyle=power<20?"#ef4444":"#4ade80";
  x.fillText("⚡ "+Math.ceil(power)+"%",24,50);
  const usoB=1+(doorL?1:0)+(doorR?1:0)+(lightL?1:0)+(lightR?1:0)+(cam>=0?1:0);
  x.fillStyle="#fff";x.font="700 15px sans-serif";x.fillText("Uso:",24,78);
  for(let i=0;i<usoB;i++){x.fillStyle=i<2?"#4ade80":i<4?"#facc15":"#ef4444";x.fillRect(72+i*24,64,20,18)}
  x.fillStyle="#fde047";x.font="800 20px sans-serif";x.textAlign="center";x.fillText(msg,460,92);
  btns.forEach(b=>{if(cam>=0&&!b[0].includes("Câmeras"))return;x.fillStyle="#1e293b";x.strokeStyle="#f59e0b";x.lineWidth=2;
    x.beginPath();x.roundRect(b[1],b[2],b[3],b[4],12);x.fill();x.stroke();
    x.fillStyle="#fff";x.font="800 19px sans-serif";x.textAlign="center";x.fillText(b[0],b[1]+b[3]/2,b[2]+36)});
  if(doorL){x.fillStyle="#ef4444";x.fillText("FECHADA",115,465)}
  if(doorR){x.fillStyle="#ef4444";x.fillText("FECHADA",805,465)}
  if(scare){x.fillStyle="#000";x.fillRect(0,0,920,560);x.font="420px sans-serif";x.textAlign="center";
    face(scare,460+(Math.random()-.5)*50,320+(Math.random()-.5)*50,230);
    x.fillStyle="#ef4444";x.font="900 54px sans-serif";x.fillText(scare.n.toUpperCase()+" TE PEGOU!",460,80);}
  x.restore();raf=requestAnimationFrame(frame);
 }
 reset(1);scare=null;raf=requestAnimationFrame(frame);
 return {dbg:()=>({night,power,time,bots:bots.map(b=>b.pos)})};
}
const G={id:"cinco-noites-eduardo",name:"Cinco Noites com Eduardo",desc:"Sobreviva às 5 noites na pizzaria.",icon:"🐻",color:"#92400e",tint:"#92400e20",cat:"Terror",fn:eduardo};
if(!A.catalog.some(q=>q.id===G.id))A.catalog.push(G);
const prev=A.launch;
A.launch=(id,root,end)=>id===G.id?(A.stop&&A.stop(),window.__edu=G.fn(root,end)):prev(id,root,end);
})();
