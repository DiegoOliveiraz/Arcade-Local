(()=>{const G=window.GAMES=window.GAMES||[];
G.push({id:"eduardo-2",name:"Cinco Noites com Eduardo 2",icon:"🎭",cat:"Terror",color:"#7c3aed",
 desc:"Sem portas: máscara, lanterna, dutos e caixinha de música.",
 create(root,end){
  const wrap=document.createElement("div");wrap.style.cssText="width:98vw;text-align:center";
  wrap.innerHTML='<h3>🎭 Cinco Noites com Eduardo 2</h3><p>Sem portas! Máscara pra enganar, lanterna no corredor, dutos dos lados e enrole a caixinha de música do Palhaço.</p><div></div>';
  const bar=wrap.querySelector("div");
  const cv=document.createElement("canvas");cv.width=1840;cv.height=1120;
  cv.style.cssText="width:min(98vw,calc((100vh - 230px)*920/560));height:auto;display:block;margin:0 auto;background:#020617;touch-action:none";
  wrap.append(cv);root.append(wrap);
  const x=cv.getContext("2d");x.scale(2,2);
  let night=1,time=0,power=100,mask=false,light=false,cam=-1,over=false,msg="Noite 1",music=100,shake=0,last=performance.now(),raf=0,dead=false;
  const BOTS=[
   {n:"Eduardo Toy",col:"#b45309",side:"C",pos:0,path:[0,2,6],ai:0},
   {n:"Severino Toy",col:"#2563eb",side:"R",pos:0,path:[0,2,7],ai:0},
   {n:"Maria Toy",col:"#eab308",side:"L",pos:0,path:[0,2,8],ai:0},
   {n:"Cangaceiro",col:"#b91c1c",side:"C",pos:0,path:[9,9,6],ai:0},
   {n:"Palhaço",col:"#f8fafc",side:"C",pos:0,path:[10,10,10],ai:0}];
  let bots=[];
  const AI=[[0,0,0,0,0],[1,2,2,1,2],[2,3,3,2,3],[3,4,4,3,4],[4,5,5,5,5]];
  function reset(n){night=n;time=0;power=100;music=100;mask=false;light=false;cam=-1;over=false;dead=false;msg="Noite "+n;
   bots=BOTS.map((b,i)=>({...b,pos:0,timer:4+Math.random()*4,ai:AI[n-1][i]}));}
  [1,2,3,4,5].forEach(n=>{const b=document.createElement("button");b.className="dle-mode"+(n===1?" on":"");b.textContent="Noite "+n;
   b.onclick=()=>{bar.querySelectorAll(".dle-mode").forEach(o=>o.classList.remove("on"));b.classList.add("on");reset(n)};bar.append(b)});
  let AC=null;function sfx(f,d=.2,t="square",v=.15){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();
   const o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);
   g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
  function jumpscare(b){if(dead)return;dead=true;over=true;shake=40;msg="💀 "+b.n+" TE PEGOU!";
   sfx(55,1.4,"sawtooth",.6);sfx(1400,1.1,"square",.45);sfx(80,1.6,"square",.6);
   setTimeout(()=>end(Math.floor(time*10),"lose",Math.floor(time)),1600)}
  const btns=[["🎭 Máscara",40,470,150,44],["🔦 Lanterna",210,470,150,44],["📷 Câmeras",380,470,150,44],["🎵 Enrolar caixinha",550,470,190,44]];
  function pos(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*920,(e.clientY-r.top)/r.height*560]}
  cv.addEventListener("pointerdown",e=>{const[px,py]=pos(e);
   btns.forEach(b=>{if(px>b[1]&&px<b[1]+b[3]&&py>b[2]&&py<b[2]+b[4]){
     if(b[0].includes("Máscara")){mask=!mask;sfx(mask?500:350,.12)}
     if(b[0].includes("Lanterna")){light=!light;sfx(900,.08)}
     if(b[0].includes("Câmeras")){cam=cam>=0?-1:10;mask=false}
     if(b[0].includes("caixinha")&&cam===10){music=Math.min(100,music+35);sfx(1046,.25,"triangle",.2);msg="🎵 Caixinha enrolada!"}
   }});
   if(cam>=0&&px>650&&py>330){cam=px<760?10:6}
  });
  function face(b,cx,cy,R){x.save();x.translate(cx,cy);
   x.fillStyle=b.col;x.beginPath();x.ellipse(0,R*1.45,R*.62,R*.55,0,0,7);x.fill();
   x.fillStyle="rgba(254,243,199,.55)";x.beginPath();x.ellipse(0,R*1.5,R*.36,R*.4,0,0,7);x.fill();
   const g=x.createRadialGradient(-R*.3,-R*.4,R*.2,0,0,R*1.25);g.addColorStop(0,"#ffffff55");g.addColorStop(.35,b.col);g.addColorStop(1,"#00000088");
   x.fillStyle=g;x.beginPath();x.ellipse(0,0,R,R*.92,0,0,7);x.fill();
   [-1,1].forEach(s=>{x.fillStyle=b.col;x.beginPath();x.arc(s*R*.72,-R*.72,R*.3,0,7);x.fill();
     x.fillStyle="#fda4af";x.beginPath();x.arc(s*R*.72,-R*.72,R*.15,0,7);x.fill()});
   [-.38,.38].forEach(o=>{x.fillStyle="#000";x.beginPath();x.ellipse(o*R,-R*.18,R*.2,R*.26,0,0,7);x.fill();
     x.fillStyle="#fff";x.beginPath();x.arc(o*R,-R*.18,R*.07,0,7);x.fill()});
   x.fillStyle="#fda4af";[-1,1].forEach(s=>{x.beginPath();x.arc(s*R*.62,R*.25,R*.16,0,7);x.fill()});
   x.fillStyle="#1a0505";x.beginPath();x.ellipse(0,R*.48,R*.5,R*.28,0,0,7);x.fill();
   x.fillStyle="#fefce8";for(let i=-3;i<=3;i++)x.fillRect(i*R*.13-R*.055,R*.55,R*.11,R*.16);
   if(b.n.includes("Eduardo")){x.fillStyle="#111";x.fillRect(-R*.42,-R*1.28,R*.84,R*.16);x.fillRect(-R*.3,-R*1.72,R*.6,R*.48)}
   if(b.n==="Palhaço"){x.fillStyle="#fff";x.beginPath();x.ellipse(0,0,R*.85,R*1.05,0,0,7);x.fill();
     x.fillStyle="#000";[-.35,.35].forEach(o=>{x.beginPath();x.ellipse(o*R,-R*.25,R*.14,R*.3,0,0,7);x.fill()});
     x.strokeStyle="#7c3aed";x.lineWidth=R*.08;[-.35,.35].forEach(o=>{x.beginPath();x.moveTo(o*R,R*.05);x.lineTo(o*R,R*.55);x.stroke()});
     x.fillStyle="#dc2626";x.beginPath();x.ellipse(0,R*.35,R*.42,R*.16,0,0,7);x.fill()}
   x.restore()}
  function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;
   if(!over){time+=dt;const hour=Math.floor(time/45);
    power-=dt*((light?2:1)*.16);music-=dt*(2+night*.7);
    if(music<=0){music=0;const p=bots[4];if(p.pos<2)p.pos=2;msg="🎵 A caixinha parou..."}
    if(hour>=6){over=true;msg="🎉 6 AM — SOBREVIVEU À NOITE "+night+"!";setTimeout(()=>end(1200+night*500,"win",Math.floor(time)),1200)}
    bots.forEach(b=>{b.timer-=dt;if(b.timer<=0){b.timer=3.5+Math.random()*4;
      if(Math.random()*20<b.ai){
       if(b.n==="Palhaço"){if(music<=0)jumpscare(b)}
       else if(b.pos<b.path.length-1)b.pos++;
       else if(mask){b.pos=0;msg="🎭 "+b.n+" foi enganado pela máscara!"}
       else if(light&&b.side==="C"){b.pos=Math.max(0,b.pos-1);msg="🔦 Lanterna espantou "+b.n}
       else jumpscare(b)}}});
   }
   x.save();if(shake>0){x.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake*=.9}
   x.fillStyle="#020617";x.fillRect(-20,-20,960,600);
   if(cam>=0){x.fillStyle="#111827";x.fillRect(60,70,800,390);
    x.fillStyle="#f87171";x.font="900 24px monospace";x.textAlign="left";
    x.fillText("● REC  CAM "+(cam===10?"PRÊMIO — CAIXINHA":"CORREDOR"),80,110);
    const here=bots.filter(b=>b.path[b.pos]===cam);
    here.forEach((b,i)=>face(b,300+i*280,280,80));
    if(cam===10){x.fillStyle="#334155";x.fillRect(120,400,680,18);
     x.fillStyle=music>30?"#22c55e":"#ef4444";x.fillRect(120,400,680*music/100,18);
     x.fillStyle="#fff";x.font="900 18px sans-serif";x.textAlign="center";x.fillText("🎵 Caixinha "+Math.ceil(music)+"% — clique Enrolar",460,390)}
   }else{
    x.fillStyle="#1f2937";x.fillRect(330,50,260,410);
    if(light){const g=x.createRadialGradient(460,260,20,460,260,300);g.addColorStop(0,"rgba(254,249,195,.95)");g.addColorStop(1,"rgba(0,0,0,0)");
     x.fillStyle=g;x.fillRect(160,0,600,520)}
    bots.filter(b=>b.pos>=b.path.length-1&&b.n!=="Palhaço").forEach((b,i)=>face(b,b.side==="L"?150:b.side==="R"?770:460,300,72));
    x.fillStyle="#111827";x.fillRect(40,300,150,160);x.fillRect(730,300,150,160);
    x.fillStyle="#9ca3af";x.font="900 16px sans-serif";x.textAlign="center";
    x.fillText("DUTO ESQ.",115,290);x.fillText("DUTO DIR.",805,290);
    if(mask){x.fillStyle="rgba(0,0,0,.82)";x.fillRect(0,0,920,560);
     x.fillStyle="#000";x.beginPath();x.ellipse(340,250,95,70,0,0,7);x.ellipse(580,250,95,70,0,0,7);
     x.globalCompositeOperation="destination-out";x.fill();x.globalCompositeOperation="source-over";
     x.fillStyle="#fbbf24";x.font="900 22px sans-serif";x.fillText("🎭 MÁSCARA DO EDUARDO",460,90)}
   }
   x.fillStyle="#fff";x.font="900 26px sans-serif";x.textAlign="left";
   x.fillText((12+Math.floor(time/45))%12||12,24,42);
   x.fillText("⚡ "+Math.max(0,Math.ceil(power))+"%",24,76);
   x.fillStyle="#fbbf24";x.textAlign="center";x.fillText(msg,460,42);
   btns.forEach(b=>{x.fillStyle="#1e3a5f";x.strokeStyle="#f59e0b";x.lineWidth=2;
     x.beginPath();x.roundRect(b[1],b[2],b[3],b[4],10);x.fill();x.stroke();
     x.fillStyle="#fff";x.font="900 17px sans-serif";x.fillText(b[0],b[1]+b[3]/2,b[2]+28)});
   x.restore();raf=requestAnimationFrame(frame)}
  reset(1);raf=requestAnimationFrame(frame);
  return()=>cancelAnimationFrame(raf);
 }});
})();
