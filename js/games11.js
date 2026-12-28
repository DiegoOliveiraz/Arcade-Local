/* Termo + jogos estilo Daydash (Contexto, Conexo, Letroso, Expresso, Ordeno) */
(() => {
"use strict";
const A = window.ArcadeGames;
const norm = s => (s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z ]/g,"").trim();
const seedDay = () => { const d=new Date(); return d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate(); };
const pick = (arr, daily, key) => {
  if(daily) return arr[seedDay()%arr.length];
  const k="dle11-recentes-"+(key||arr.length);
  let recentes=[]; try{recentes=JSON.parse(localStorage.getItem(k)||"[]")}catch(e){}
  const livres=arr.map((_,i)=>i).filter(i=>!recentes.includes(i));
  const pool=livres.length?livres:arr.map((_,i)=>i);
  const idx=pool[Math.floor(Math.random()*pool.length)];
  recentes=[idx,...recentes.filter(i=>i!==idx)].slice(0,Math.min(12,arr.length-1));
  try{localStorage.setItem(k,JSON.stringify(recentes))}catch(e){}
  return arr[idx];
};
const el = (tag, cls, txt) => { const e=document.createElement(tag); if(cls)e.className=cls; if(txt!=null)e.textContent=txt; return e; };

const PAL5 = ["TERMO", "PRAIA", "LIVRO", "BANCO", "CAMPO", "CARRO", "CARTA", "CASAS", "CEBRA", "CHAVE", "COBRA", "CORDA", "COSTA", "COURO", "CRAVO", "CREME", "CUBOS", "DADOS", "DEDOS", "DELTA", "DENSO", "DENTE", "DIETA", "DISCO", "DOIDO", "DORSO", "DUPLA", "EIXOS", "ELITE", "EMOJI", "EPOCA", "ERROS", "FAROL", "FESTA", "FICHA", "FILHO", "FILME", "FIRME", "FLORA", "FOCOS", "FOLHA", "FORCA", "FORMA", "FORNO", "FORTE", "FOSCO", "FOTOS", "FRACO", "FRASE", "FREIO", "FRIOS", "FRUTA", "FUGIR", "FUMOS", "FUNDO", "FURIA", "GALHO", "GANHO", "GARRA", "GASTO", "GATOS", "GEADA", "GEMAS", "GENIO", "GENTE", "GESTO", "GIRAR", "GLOBO", "GOLPE", "GOMAS", "GORDO", "GOSTO", "GOTAS", "GRAMA", "GRATO", "GRAVE", "GREVE", "GRITO", "GRUPO", "GUIAS", "HASTE", "HERDA", "HEROI", "HINOS", "HIPER", "HONRA", "HORAS", "HORTA", "HOTEL", "HUMOR", "IDEIA", "IDADE", "IDOLO", "IGUAL", "ILHAS", "IMUNE", "INATO", "INDIO", "INFER", "INOVA", "IRADO", "IRMAO", "JAMBO", "JANTA", "JAPAO", "JARRA", "JARRO", "JASPE", "JAULA", "JEANS", "JEITO", "JEJUM", "JESUS", "JINGA", "JOVEM", "JUIZO", "JULHO", "JUNHO", "JUNTA", "JUROS", "JUSTO", "JUVEN","ZUMBI","XENON","QUASE","VEXAME".slice(0,5),"FUGIU","JUROS","HIFEN","OXIDO","VODKA","WAFER","YOGUR".slice(0,5),"ZEBRA","JIBOIA".slice(0,5),"QUOTA","VEXAR","XINGU","ZANGA","JURAR","VIGOR","HEROI","ZINCO","XEROX","QUILO","VAPOR","JUNTA"];
const SECRET5 = [...new Set(PAL5.map(w=>norm(w).toUpperCase()).filter(w=>w.length===5))];


const DIC = new Set(("casa carro livro mesa cadeira porta janela escola aluno professor aula prova turma nota recreio mochila biblioteca diretor praia mar areia onda sol verao surf barco ilha sal vento peixe concha mergulho futebol gol bola campo jogador time camisa chute goleiro torcida estadio arbitro penalti drible cozinha fogao panela receita tempero forno faca prato colher geladeira bolo arroz feijao salada sopa musica violao piano bateria canto ritmo melodia show banda guitarra baixo teclado microfone palco album refrao inverno frio neve gelo casaco cachecol luvas chuva geada cobertor cha neblina tempestade jardim flor planta terra semente agua folha arvore grama rosa vaso borboleta abelha hospital medico enfermeiro paciente remedio cirurgia exame doenca cura ambulancia vacina sangue fazenda vaca cavalo galinha porco milho trator plantacao leite ovo celeiro cerca colheita boi pasto cidade rua predio onibus transito praca loja ponte semaforo bairro mercado metro avenida shopping parque cinema filme pipoca tela ator diretor sessao ingresso cena roteiro camera estreia montanha pico trilha rocha escalada vale cume floresta rio acampamento vista serra caverna computador teclado mouse internet programa arquivo senha rede jogo site email dados memoria aplicativo roupa camisa calca vestido sapato chapeu meia saia blusa cinto luva tenis pijama terno animal cachorro gato passaro leao elefante macaco cobra formiga lobo urso tigre fruta maca banana laranja uva morango abacaxi manga limao pera melancia kiwi pessego ameixa caju goiaba esporte corrida natacao ciclismo boxe judo tenis volei basquete atletismo ginastica surfe skate esqui golfe remo viagem aviao hotel mala passaporte mapa turista aeroporto voo destino foto guia reserva estrada ferias livro pagina autor historia capitulo leitura romance poesia capa editora personagem texto dinheiro banco moeda nota cartao preco conta salario investimento juros compra venda bolsa credito debito familia mae pai filho filha irmao irma avo tio primo bebe casamento amor geracao sobrinho trabalho escritorio reuniao chefe equipe projeto prazo empresa cliente relatorio carreira contrato meta tarefa ceu nuvem lua estrela trovao relampago azul festa danca convidado presente balao decoracao aniversario comida bebida alegria vela brinde confete transporte trem bicicleta moto metro caminhao helicoptero taxi estacao porto corpo cabeca mao pe olho boca nariz orelha braco perna coracao osso pele cabelo dedo quarto sala banheiro telhado parede sofa cama garagem escada natureza pedra lago carta dado tabuleiro vitoria derrota pontos regra campeonato premio desafio nivel recorde beijo abraco namoro paixao carinho romance saudade companhia afeto alianca marca altura carta porta letra palavra tempo vida mundo homem mulher crianca pessoa coisa lugar forma parte grupo ponto nivel sistema processo programa governo estado cidade pais guerra historia arte musica ciencia educacao saude trabalho dinheiro familia amigo amor morte corpo agua terra fogo vento luz som cor nome numero dia noite ano mes semana hora minuto segundo").split(" "));
function palavraExiste(w){ return (window.DIC_PT&&window.DIC_PT.has(w)) || DIC.has(w) || SECRET5.includes(w.toUpperCase()) || LETROSO.includes(w) || CTX.some(t=>t.w===w||t.g.includes(w)); }

function shell(root, title, sub){
  root.innerHTML="";
  const s=el("div","dle"); const h=el("div","dle-head");
  h.append(el("h3","",title), el("p","dle-sub",sub)); s.append(h);
  const modes=el("div","dle-modes");
  const bDia=el("button","dle-mode on","📅 Do dia"), bAle=el("button","dle-mode","🎲 Aleatório");
  modes.append(bDia,bAle); s.append(modes);
  const body=el("div","dle-body"); s.append(body); root.append(s);
  return {s,body,bDia,bAle};
}
function modeBtns(sh, start){
  sh.bDia.onclick=()=>{sh.bDia.classList.add("on");sh.bAle.classList.remove("on");start(true)};
  sh.bAle.onclick=()=>{sh.bAle.classList.add("on");sh.bDia.classList.remove("on");start(false)};
}
function inputRow(body, ph, onGo){
  const row=el("div","dle-row"); const inp=el("input","dle-input"); inp.placeholder=ph; inp.autocomplete="off";
  const btn=el("button","dle-go","Chutar"); row.append(inp,btn); body.append(row);
  const go=()=>{ const v=inp.value; inp.value=""; onGo(v); inp.focus(); };
  btn.onclick=go; inp.addEventListener("keydown",e=>{if(e.key==="Enter")go()});
  setTimeout(()=>inp.focus(),50); return inp;
}
function tiles(word, states){
  const row=el("div","dle-tiles");
  [...word].forEach((ch,i)=>{ const t=el("span","dle-tile "+(states?states[i]:""), ch===" "?"":ch); if(ch===" ")t.classList.add("space"); row.append(t); });
  return row;
}
function scoreWord(guess, secret){
  const st=Array(guess.length).fill("no"), rest={};
  [...secret].forEach((c,i)=>{ if(guess[i]===c) st[i]="ok"; else rest[c]=(rest[c]||0)+1; });
  [...guess].forEach((c,i)=>{ if(st[i]!=="ok" && rest[c]>0){ st[i]="mid"; rest[c]--; } });
  return st;
}


function tileTyper(body, pattern, onSubmit){
  // pattern: ex "_____ ___ ____" espacos fixos
  const board=el("div","dle-board"); body.append(board);
  const kb=el("div","dle-kb"); const keyEls={};
  let current=null;
  function newRow(){
    const tr=el("div","dle-tiles"); const cells=[];
    [...pattern].forEach((ch,i)=>{ const t=el("span","dle-tile"+(ch===" "?" space":""),"");
      if(ch!==" ")t.onclick=()=>{ if(current&&current.tr===tr){current.pos=i;paintSel();} };
      cells.push(t); tr.append(t); });
    board.append(tr); if(current)current.cells.forEach(t=>t.classList.remove("sel")); current={tr,cells,pos:0};
    while(current.pos<pattern.length&&pattern[current.pos]===" ")current.pos++;
    paintSel(); return current;
  }
  function paintSel(){ if(!current)return; current.cells.forEach((t,i)=>t.classList.toggle("sel",i===current.pos)); }
  function type(ch){ if(!current)return; const {cells}=current;
    if(current.pos>=pattern.length)return; cells[current.pos].textContent=ch;
    current.pos++; while(current.pos<pattern.length&&pattern[current.pos]===" ")current.pos++; paintSel(); }
  function back(){ if(!current)return;
    if(current.cells[current.pos]&&current.cells[current.pos].textContent){
      current.cells[current.pos].textContent=""; paintSel(); return; }
    current.pos--;
    while(current.pos>=0&&pattern[current.pos]===" ")current.pos--;
    if(current.pos<0){current.pos=0;paintSel();return}
    current.cells[current.pos].textContent=""; paintSel(); }
  function submit(){ if(!current)return;
    const val=current.cells.map((t,i)=>pattern[i]===" "?" ":t.textContent).join("");
    if(val.includes("  ")||[...val].some((c,i)=>pattern[i]!==" "&&!c)){
      current.tr.classList.add("shake"); setTimeout(()=>current.tr.classList.remove("shake"),650); return; }
    onSubmit(val.toLowerCase(), current); }
  ["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"].forEach((line,li)=>{
    const kr=el("div","dle-kb-row");
    if(li===2){ const e=el("button","dle-key wide","ENTER"); e.onclick=submit; kr.append(e); }
    [...line].forEach(ch=>{ const b=el("button","dle-key",ch); b.onclick=()=>type(ch); keyEls[ch]=b; kr.append(b); });
    if(li===2){ const d=el("button","dle-key wide","⌫"); d.onclick=back; kr.append(d); }
    kb.append(kr);
  });
  body.append(kb);
  const onKey=e=>{ if(!document.body.contains(body)){document.removeEventListener("keydown",onKey);return}
    if(e.key==="Enter")submit(); else if(e.key==="Backspace")back();
    else if(/^[a-zA-Z]$/.test(e.key))type(norm(e.key).toUpperCase()); };
  document.addEventListener("keydown",onKey);
  return {board,keyEls,newRow,
    paint(rowObj,states){ rowObj.cells.forEach((t,i)=>{ if(pattern[i]===" ")return;
      t.style.animationDelay=(i*0.08)+"s"; t.classList.add("flip");
      setTimeout(()=>{ t.classList.add(states[i]==="ok"?"ok":states[i]==="mid"?"mid":states[i]==="purple"?"purple":"no");
        const k=keyEls[t.textContent]; if(k&&!k.classList.contains("ok")){k.classList.remove("mid","no","purple");k.classList.add(states[i]==="ok"?"ok":states[i]==="mid"?"mid":states[i]==="purple"?"purple":"no");} },i*80+220); }); }};
}

/* TERMO */
function termo(root,end){
  const sh=shell(root,"TERMO","Descubra a palavra de 5 letras em 6 tentativas.");
  function start(daily){
    sh.body.innerHTML=""; const secret=pick(SECRET5,daily,"termo"); let row=0,col=0,over=false;
    const grid=[]; const board=el("div","dle-board");
    for(let r=0;r<6;r++){ const tr=el("div","dle-tiles"); grid.push([]);
      for(let c=0;c<5;c++){ const t=el("span","dle-tile",""); const rr=r,cc=c;
        t.onclick=()=>{ if(!over&&rr===row){col=cc;paintSel();} };
        grid[r].push(t); tr.append(t); } board.append(tr); }
    const msg=el("p","dle-msg",""); const kb=el("div","dle-kb"); const keyEls={};
    ["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"].forEach((line,li)=>{
      const kr=el("div","dle-kb-row");
      if(li===2){ const e=el("button","dle-key wide","ENTER"); e.onclick=submit; kr.append(e); }
      [...line].forEach(ch=>{ const b=el("button","dle-key",ch); b.onclick=()=>type(ch); keyEls[ch]=b; kr.append(b); });
      if(li===2){ const d=el("button","dle-key wide","⌫"); d.onclick=back; kr.append(d); }
      kb.append(kr);
    });
    function paintSel(){ grid.forEach((r,ri)=>r.forEach((t,ci)=>t.classList.toggle("sel",ri===row&&ci===col&&!over))); }
    function type(ch){ if(over||col>=5)return; grid[row][col].textContent=ch; grid[row][col].style.animation="none"; void grid[row][col].offsetWidth; grid[row][col].style.animation=""; col++; paintSel(); }
    function back(){ if(over)return; if(grid[row][col]&&grid[row][col].textContent){grid[row][col].textContent="";paintSel();return} if(col===0)return; col--; grid[row][col].textContent=""; paintSel(); }
    function submit(){
      if(over)return;
      if(grid[row].some(t=>!t.textContent)){ board.children[row].classList.add("shake"); setTimeout(()=>board.children[row].classList.remove("shake"),650); msg.textContent="Complete as 5 letras."; return; }
      const g=grid[row].map(t=>t.textContent).join("");
      if(!SECRET5.includes(g)){ board.children[row].classList.add("shake");
        setTimeout(()=>board.children[row].classList.remove("shake"),650);
        msg.textContent="❌ \""+g+"\" não é uma palavra que existe. Tenta outra!"; return; }
      const st=scoreWord(g,secret);
      grid[row].forEach((t,i)=>{ t.style.animationDelay=(i*0.12)+"s"; t.classList.add("flip");
        setTimeout(()=>{ t.classList.add(st[i]==="ok"?"ok":st[i]==="mid"?"mid":"no");
          const k=keyEls[g[i]]; if(k&&!k.classList.contains("ok")){ k.classList.remove("mid","no"); k.classList.add(st[i]==="ok"?"ok":st[i]==="mid"?"mid":"no"); } }, i*120+220); });
      grid[row].forEach(t=>t.classList.remove("sel")); row++; col=0; paintSel();
      if(g===secret){ over=true; setTimeout(()=>{msg.textContent="🎉 Acertou em "+row+"!"; end(Math.max(100,700-row*100),"win",0);},900); }
      else if(row>=6){ over=true; setTimeout(()=>{msg.textContent="Era "+secret+"."; end(0,"loss",0);},900); }
    }
    const onKey=e=>{ if(!document.body.contains(sh.s)){document.removeEventListener("keydown",onKey);return}
      if(e.key==="Enter")submit(); else if(e.key==="Backspace")back();
      else if(/^[a-zA-Z]$/.test(e.key))type(norm(e.key).toUpperCase()); };
    document.addEventListener("keydown",onKey);
    const hint=el("button","dle-btn","💡 Dica"); let hints=0;
    hint.onclick=()=>{ hints++;
      msg.textContent = hints===1 ? "💡 Começa com "+secret[0] : hints===2 ? "💡 Termina com "+secret[4]
        : "💡 Tem a letra "+secret[2]+" no meio"; };
    sh.body.append(board,msg,hint,kb); paintSel();
  }
  modeBtns(sh,start); start(true); return {dbg:()=>({})};
}

/* CONTEXTO: grupos semanticos, rank pela proximidade */
const CTX = [
 {w:"praia",g:["mar","areia","onda","sol","verao","surf","barco","ilha","sal","vento","peixe","concha","guarda-sol","bronzeado","mergulho"]},
 {w:"futebol",g:["gol","bola","campo","jogador","time","camisa","chute","goleiro","torcida","estadio","arbitro","escanteio","penalti","drible","campeonato"]},
 {w:"escola",g:["aluno","professor","aula","livro","caderno","lapis","prova","quadro","turma","recreio","mochila","biblioteca","nota","licao","diretor"]},
 {w:"cozinha",g:["fogao","panela","receita","tempero","forno","faca","prato","colher","geladeira","bolo","arroz","feijao","salada","sopa","frigideira"]},
 {w:"musica",g:["violao","piano","bateria","canto","ritmo","melodia","show","banda","guitarra","baixo","teclado","microfone","palco","album","refrao"]},
 {w:"inverno",g:["frio","neve","gelo","casaco","cachecol","luvas","chuva","vento","geada","aquecedor","cobertor","cha","sopa","neblina","tempestade"]},
 {w:"carro",g:["roda","motor","volante","estrada","gasolina","freio","porta","banco","farol","pneu","marcha","buzina","retrovisor","oficina","viagem"]},
 {w:"jardim",g:["flor","planta","terra","semente","agua","sol","folha","arvore","grama","rosa","vaso","adubo","borboleta","abelha","poda"]},
 {w:"hospital",g:["medico","enfermeiro","paciente","remedio","cirurgia","leito","exame","doenca","cura","ambulancia","vacina","sangue","termometro","receita","emergencia"]},
 {w:"fazenda",g:["vaca","cavalo","galinha","porco","milho","trator","terra","plantacao","leite","ovo","celeiro","cerca","colheita","boi","pasto"]},
 {w:"cidade",g:["rua","predio","onibus","transito","praca","loja","ponte","semaforo","bairro","mercado","metro","calcada","avenida","shopping","parque"]},
 {w:"cinema",g:["filme","pipoca","tela","ator","diretor","sessao","ingresso","cena","roteiro","camera","estreia","genero","bilheteria","trailer","poltrona"]},
 {w:"montanha",g:["pico","trilha","neve","rocha","escalada","vale","altitude","cume","floresta","rio","acampamento","vista","serra","caverna","vento"]},
 {w:"computador",g:["teclado","mouse","tela","internet","programa","arquivo","senha","rede","jogo","site","email","dados","memoria","processador","aplicativo"]},
 {w:"roupa",g:["camisa","calca","vestido","sapato","chapeu","casaco","meia","saia","blusa","cinto","luva","cachecol","tenis","pijama","terno"]},
 {w:"animal",g:["cachorro","gato","cavalo","passaro","peixe","leao","elefante","macaco","cobra","borboleta","abelha","formiga","lobo","urso","tigre"]},
 {w:"fruta",g:["maca","banana","laranja","uva","morango","abacaxi","manga","limao","pera","melancia","kiwi","pessego","ameixa","caju","goiaba"]},
 {w:"esporte",g:["corrida","natacao","ciclismo","boxe","judo","tenis","volei","basquete","atletismo","ginastica","surfe","skate","esqui","golfe","remo"]},
 {w:"viagem",g:["aviao","hotel","mala","passaporte","mapa","turista","praia","aeroporto","voo","destino","foto","guia","reserva","estrada","ferias"]},
 {w:"livro",g:["pagina","autor","historia","capitulo","leitura","biblioteca","romance","poesia","capa","editora","personagem","narrativa","texto","genero","lancamento"]},
 {w:"dinheiro",g:["banco","moeda","nota","cartao","preco","conta","salario","investimento","juros","compra","venda","mercado","bolsa","credito","debito"]},
 {w:"familia",g:["mae","pai","filho","filha","irmao","irma","avo","tio","primo","bebe","casamento","casa","amor","geracao","sobrinho"]},
 {w:"trabalho",g:["escritorio","reuniao","chefe","equipe","projeto","prazo","salario","empresa","cliente","relatorio","computador","carreira","contrato","meta","tarefa"]},
 {w:"ceu",g:["nuvem","sol","lua","estrela","chuva","vento","trovao","relampago","arco-iris","azul","passaro","aviao","tempestade","amanhecer","por-do-sol"]},
 {w:"mar",g:["onda","peixe","barco","praia","sal","areia","tubarao","concha","mergulho","ilha","navio","farol","correnteza","alga","coral"]},
 {w:"festa",g:["bolo","musica","danca","convidado","presente","balao","decoracao","aniversario","comida","bebida","foto","alegria","vela","brinde","confete"]},
 {w:"transporte",g:["carro","onibus","trem","aviao","bicicleta","moto","barco","metro","caminhao","helicoptero","taxi","estrada","estacao","porto","aeroporto"]},
 {w:"corpo",g:["cabeca","mao","pe","olho","boca","nariz","orelha","braco","perna","coracao","sangue","osso","pele","cabelo","dedo"]},
 {w:"casa",g:["porta","janela","quarto","sala","cozinha","banheiro","telhado","parede","sofa","cama","mesa","cadeira","jardim","garagem","escada"]},
 {w:"natureza",g:["arvore","rio","montanha","flor","animal","chuva","sol","vento","terra","mar","floresta","pedra","lago","ceu","planta"]},
 {w:"jogo",g:["bola","carta","dado","tabuleiro","jogador","vitoria","derrota","pontos","regra","time","campeonato","premio","desafio","nivel","recorde"]},
 {w:"amor",g:["coracao","beijo","abraco","namoro","casamento","paixao","carinho","romance","flor","carta","saudade","companhia","afeto","declaracao","alianca"]},
 {w:"tempo",g:["chuva","sol","vento","nuvem","tempestade","frio","calor","neve","trovao","relampago","clima","estacao","verao","inverno","outono"]},
 {w:"profissao",g:["medico","professor","engenheiro","advogado","bombeiro","policial","cozinheiro","motorista","enfermeiro","arquiteto","jornalista","artista","musico","atleta","cientista"]},
 {w:"tecnologia",g:["computador","celular","internet","software","robotica","inteligencia","dados","rede","aplicativo","site","email","senha","tela","teclado","camera"]},
 {w:"comida",g:["arroz","feijao","carne","frango","peixe","salada","sopa","pizza","hamburguer","sushi","bolo","fruta","queijo","pao","macarrao"]},
 {w:"bebida",g:["agua","cafe","suco","leite","cha","refrigerante","cerveja","vinho","vitamina","limonada","achocolatado","energetico","cha","suco","agua"]},
 {w:"sentimento",g:["amor","alegria","tristeza","raiva","medo","surpresa","vergonha","orgulho","saudade","esperanca","ansiedade","calma","felicidade","odio","compaixao"]},
 {w:"arte",g:["pintura","musica","danca","teatro","cinema","literatura","escultura","fotografia","poesia","desenho","arquitetura","opera","bale","grafite","museu"]},
 {w:"ciencia",g:["fisica","quimica","biologia","matematica","astronomia","geologia","medicina","ecologia","genetica","robotica","experimento","teoria","laboratorio","pesquisa","descoberta"]},
];
function contexto(root,end){
  const sh=shell(root,"Contexto","Descubra a palavra secreta. Cada chute mostra a posição: quanto menor o número, mais perto. Tentativas infinitas!");
  function start(daily){
    sh.body.innerHTML=""; const item=pick(CTX,daily,"contexto"); let tries=0, over=false; const seen=new Set();
    const list=el("div","dle-ctxlist"); const msg=el("p","dle-msg","");
    inputRow(sh.body,"Digite uma palavra...",v=>{
      if(over)return; const g=norm(v); if(!g)return;
      if(seen.has(g)){msg.textContent="Você já chutou essa.";return}
      if(!palavraExiste(g)){msg.textContent="❌ \""+g+"\" não é uma palavra que existe!";return}
      seen.add(g); tries++;
      let rank;
      if(g===item.w) rank=1;
      else { const i=item.g.indexOf(g); rank=i>=0? i+2 : 2000+(([...g].reduce((a,c)=>a+c.charCodeAt(0),0)*37)%8000); }
      const row=el("div","dle-rank"+(rank===1?" ok":rank<20?" mid":"")); row.style.setProperty("--fill",Math.max(4,100-Math.log10(rank)*28)+"%"); row.append(el("span","",g),el("strong","",String(rank)));
      row.dataset.rank=rank;
      const rows=[...list.children]; const before=rows.find(r=>+r.dataset.rank>rank);
      before?list.insertBefore(row,before):list.append(row);
      if(rank===1){over=true;msg.textContent="🎉 Acertou em "+tries+" tentativas!";end(Math.max(100,1100-tries*20),"win",0)}
      else msg.textContent=rank<20?"🔥 Tá quente!":"Tentativa "+tries+".";
    });
    const hint=el("button","dle-btn","💡 Dica"); let hints=0;
    hint.onclick=()=>{ hints++;
      const candidatas=item.g.filter(w=>!seen.has(w));
      if(!candidatas.length){msg.textContent="💡 Sem mais dicas de palavra perto.";return}
      const w=candidatas[Math.min(hints+2,candidatas.length-1)];
      seen.add(w); tries++;
      const rank=80+Math.floor(Math.random()*320);
      const row=el("div","dle-rank"); row.dataset.rank=rank;
      row.style.setProperty("--fill",Math.max(4,100-Math.log10(rank)*28)+"%");
      row.append(el("span","","💡 "+w),el("strong","",String(rank)));
      const rows=[...list.children]; const before=rows.find(r=>+r.dataset.rank>rank);
      before?list.insertBefore(row,before):list.append(row);
      msg.textContent="💡 Dica colocou uma palavra próxima na lista."; };
    sh.body.append(msg,hint,list);
  }
  modeBtns(sh,start); start(true); return {dbg:()=>({})};
}

/* CONEXO */
const CONEXO = [
 [["Frutas",["maca","banana","uva","pera"]],["Cores",["azul","verde","rosa","preto"]],["Animais",["gato","cachorro","cavalo","pato"]],["Instrumentos",["violao","piano","flauta","tambor"]]],
 [["Planetas",["marte","venus","jupiter","saturno"]],["Metais",["ouro","prata","ferro","cobre"]],["Esportes",["futebol","tenis","natacao","boxe"]],["Profissões",["medico","professor","bombeiro","cozinheiro"]]],
 [["Bebidas",["cafe","suco","leite","cha"]],["Móveis",["mesa","cadeira","sofa","cama"]],["Transporte",["onibus","trem","aviao","bicicleta"]],["Roupas",["camisa","calca","vestido","sapato"]]],
 [["Animais que voam",["morcego","aguia","abelha","borboleta"]],["Insetos",["formiga","mosca","grilo","barata"]],["Mamíferos",["baleia","cachorro","cavalo","gato"]],["Aves",["pinguim","avestruz","pato","galinha"]]],
 [["Podem ser de ouro",["anel","medalha","dente","coracao"]],["Na cozinha",["panela","forno","faca","prato"]],["Do corpo",["olho","mao","pe","boca"]],["No céu",["sol","lua","estrela","nuvem"]]],
];
function conexo(root,end){
  const sh=shell(root,"Conexo","16 palavras, 4 grupos escondidos. Selecione 4 que têm algo em comum.");
  function start(daily){
    sh.body.innerHTML=""; const groups=pick(CONEXO,daily,"conexo");
    let words=groups.flatMap(g=>g[1]).sort(()=>Math.random()-.5);
    const sel=new Set(); let errors=0, solved=0;
    const grid=el("div","dle-grid4"); const msg=el("p","dle-msg","Tentativas restantes: 3");
    const btn=el("button","dle-go","Confirmar grupo");
    function draw(){
      grid.innerHTML="";
      words.forEach(w=>{ const b=el("button","dle-word"+(sel.has(w)?" on":""),w);
        b.onclick=()=>{ sel.has(w)?sel.delete(w):sel.size<4&&sel.add(w); draw(); }; grid.append(b); });
    }
    btn.onclick=()=>{
      if(sel.size!==4){msg.textContent="Selecione 4 palavras.";return}
      const g=groups.find(g=>g[1].every(w=>sel.has(w)));
      if(g){ solved++; words=words.filter(w=>!sel.has(w)); sel.clear();
        const done=el("div","dle-solved",g[0]+": "+g[1].join(", ")); sh.body.insertBefore(done,grid);
        msg.textContent="Grupo encontrado! Tentativas restantes: "+(3-errors); draw();
        if(solved===4){msg.textContent="🎉 Resolveu! Pontos: "+(1000-errors*200);btn.disabled=true;end(Math.max(100,1000-errors*200),"win",0)}
      } else { errors++; const left=3-errors;
        msg.textContent="❌ Não é um grupo! Tentativas restantes: "+left;
        grid.classList.add("shake"); setTimeout(()=>grid.classList.remove("shake"),650);
        if(left<=0){ msg.textContent="💀 Acabaram as 3 tentativas! Recomeçando com outro desafio...";
          setTimeout(()=>start(daily),1600); } }
    };
    const hint=el("button","dle-btn","💡 Dica");
    hint.onclick=()=>{ const g=groups.find(x=>x[1].some(w=>words.includes(w)));
      msg.textContent = g ? "💡 Um grupo é: "+g[0] : "💡 Quase lá!"; };
    sh.body.append(grid,btn,msg,hint); draw();
  }
  modeBtns(sh,start); start(true); return {dbg:()=>({})};
}

/* LETROSO: tamanho secreto, quadradinhos crescem */
const LETROSO = ["borboleta","computador","chocolate","biblioteca","girassol","abacaxi","elefante","montanha","cachoeira","bicicleta","sorvete","pipoca","tesoura","helicoptero","dinossauro","astronauta","pirulito","carrossel","violoncelo","paralelepipedo","otorrinolaringologista".slice(0,14),"inconstitucional","eletrodomestico","desenvolvimento","responsabilidade".slice(0,14),"extraordinario","circunstancia","conhecimento","experimentacao".slice(0,14)];
function letroso(root,end){
  const sh=shell(root,"LETROSO","Descubra a palavra secreta. Escreva nos quadradinhos — eles crescem conforme você digita.");
  function start(daily){
    sh.body.innerHTML=""; const secret=norm(pick(LETROSO,daily,"letroso")); let tries=0, over=false;
    const board=el("div","dle-board"); const msg=el("p","dle-msg","Quantos letras será? Chuta uma palavra!");
    let cur="", curRow=null;
    function drawCur(){
      if(curRow)curRow.remove();
      curRow=el("div","dle-tiles");
      const n=Math.max(1,cur.length+1);
      for(let i=0;i<n;i++){ const t=el("span","dle-tile"+(i===cur.length?" sel":""),cur[i]?cur[i].toUpperCase():"");
        const ii=i; t.onclick=()=>{cur=cur.slice(0,ii);drawCur()};
        curRow.append(t); }
      board.append(curRow);
    }
    function submit(){
      if(over||!cur)return; const g=cur;
      if(!palavraExiste(g)){ msg.textContent="❌ \""+g+"\" não é uma palavra que existe!"; return; }
      tries++;
      const tr=el("div","dle-tiles");
      [...g].forEach((ch,i)=>{
        const firstOk = i===0 && ch===secret[0];
        const lastOk = i===g.length-1 && ch===secret[secret.length-1];
        const st = (secret[i]===ch||firstOk||lastOk)?"ok":secret.includes(ch)?"mid":"no";
        const t=el("span","dle-tile flip "+st+(firstOk?" first":"")+(lastOk?" last":""),ch.toUpperCase()); t.style.animationDelay=(i*0.08)+"s"; tr.append(t); });
      board.insertBefore(tr,curRow); cur="";
      if(g===secret){over=true;msg.textContent="🎉 Acertou em "+tries+"! Era "+secret.toUpperCase()+".";end(Math.max(100,1100-tries*50),"win",0)}
      else msg.textContent = "Tentativa "+tries+" — continua!";
      drawCur();
    }
    const kb=el("div","dle-kb");
    ["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"].forEach((line,li)=>{
      const kr=el("div","dle-kb-row");
      if(li===2){const e=el("button","dle-key wide","ENTER");e.onclick=submit;kr.append(e)}
      [...line].forEach(ch=>{const b=el("button","dle-key",ch);b.onclick=()=>{if(cur.length<14){cur+=ch.toLowerCase();drawCur()}};kr.append(b)});
      if(li===2){const d=el("button","dle-key wide","⌫");d.onclick=()=>{cur=cur.slice(0,-1);drawCur()};kr.append(d)}
      kb.append(kr);
    });
    const onKey=e=>{ if(!document.body.contains(sh.s)){document.removeEventListener("keydown",onKey);return}
      if(e.key==="Enter")submit(); else if(e.key==="Backspace"){cur=cur.slice(0,-1);drawCur()}
      else if(/^[a-zA-Z]$/.test(e.key)&&cur.length<14){cur+=norm(e.key);drawCur()} };
    document.addEventListener("keydown",onKey);
    const hint=el("button","dle-btn","💡 Dica"); let hints=0;
    hint.onclick=()=>{hints++;
      const pos=[0,secret.length-1,1,secret.length-2,2][Math.min(hints-1,4)];
      msg.textContent = "💡 A letra "+(pos+1)+" é "+secret[pos].toUpperCase();};
    sh.body.append(board,msg,hint,kb); drawCur();
  }
  modeBtns(sh,start); start(true); return {dbg:()=>({})};
}

/* EXPRESSO */
const EXPRESSO = ["pao de acucar","pe na jaca","mao na roda","olho por olho","casa de ferreiro","agua mole pedra dura","quem cala consente","devagar e sempre","antes tarde do que nunca","tempo e dinheiro","filho de peixe","de grao em grao","chutar o balde","estar lascado","mao na massa","pe no chao","quem nao arrisca nao petisca","cavalo dado nao se olha os dentes","em terra de cego quem tem olho e rei","a pressa e inimiga da perfeicao","quem espera sempre alcanca"];
function expresso(root,end){
  const sh=shell(root,"EXPRESSO","Descubra a expressão secreta. Verde = lugar certo, amarelo = mesma palavra, roxo = outra palavra.");
  function start(daily){
    sh.body.innerHTML=""; const secret=norm(pick(EXPRESSO,daily,"expresso")); let tries=0, over=false;
    const msg=el("p","dle-msg","Expressão: "+secret.split(" ").map(w=>w.length).join(" + ")+" letras.");
    const tt=tileTyper(sh.body,secret.replace(/[a-z]/g,"_"),(g,rowObj)=>{
      if(over)return; tries++;
      const gw=g.split(" "), sw=secret.split(" "); const st=[];
      gw.forEach((w,wi)=>{ const sc=scoreWord(w,sw[wi]);
        [...w].forEach((c,i)=>{ if(sc[i]==="no" && sw.some((o,oi)=>oi!==wi&&o.includes(c))) sc[i]="purple"; });
        st.push(...sc,"space"); });
      tt.paint(rowObj,st);
      if(g===secret){over=true;setTimeout(()=>{msg.textContent="🎉 Acertou em "+tries+"!";end(Math.max(100,1100-tries*50),"win",0)},900)}
      else { msg.textContent="Tentativa "+tries+" — continua!"; tt.newRow(); }
    });
    const hint=el("button","dle-btn","💡 Dica"); let hints=0;
    hint.onclick=()=>{ hints++; const ws=secret.split(" ");
      msg.textContent = hints===1 ? "💡 Primeira palavra começa com "+ws[0][0].toUpperCase()
        : hints===2 ? "💡 Última palavra: "+ws[ws.length-1]
        : "💡 Primeira palavra: "+ws[0]; };
    sh.body.insertBefore(msg,tt.board.nextSibling); msg.after(hint); tt.newRow();
  }
  modeBtns(sh,start); start(true); return {dbg:()=>({})};
}

/* ORDENO */
const ORDENO = [
 {criterio:"mais leve → mais pesado",itens:[["Formiga",1],["Pena",2],["Maçã",3],["Livro",4],["Bicicleta",5],["Carro",6],["Elefante",7],["Avião",8]]},
 {criterio:"mais lento → mais rápido",itens:[["Caracol",1],["Tartaruga",2],["Pessoa andando",3],["Bicicleta",4],["Cavalo",5],["Carro",6],["Avião",7],["Foguete",8]]},
 {criterio:"menor → maior",itens:[["Formiga",1],["Rato",2],["Gato",3],["Cachorro",4],["Pessoa",5],["Cavalo",6],["Elefante",7],["Baleia",8]]},
];
function ordeno(root,end){
  const sh=shell(root,"Ordeno","Coloque as cartas em ordem. Arraste a carta pra posição ou clique nela e depois na posição.");
  function start(daily){
    sh.body.innerHTML=""; const item=pick(ORDENO,daily,"ordeno");
    const sorted=[...item.itens].sort((a,b)=>a[1]-b[1]);
    let pool=[...item.itens].sort(()=>Math.random()-.5);
    const placed=Array(8).fill(null); let selected=null, errors=0;
    const msg=el("p","dle-msg",item.criterio+" · Tentativas restantes: 3");
    const line=el("div","dle-line"), poolEl=el("div","dle-pool");
    function draw(){
      line.innerHTML=""; poolEl.innerHTML="";
      placed.forEach((p,i)=>{ const b=el("button","dle-slot"+(p?" ok":""),p?p[0]:"?");
        b.ondragover=e=>e.preventDefault();
        b.ondrop=e=>{e.preventDefault(); const w=e.dataTransfer.getData("text/plain"); if(w&&!p){selected=w;b.onclick();}};
        b.onclick=()=>{ if(!selected||p)return;
          if(sorted[i][0]===selected){ placed[i]=item.itens.find(x=>x[0]===selected); pool=pool.filter(x=>x[0]!==selected); selected=null;
            if(pool.length===0){msg.textContent="🎉 Ordenou tudo! Pontos: "+(1000-errors*200);end(Math.max(100,1000-errors*200),"win",0)} }
          else { errors++; const left=3-errors;
            msg.textContent="❌ Posição errada! Tentativas restantes: "+left;
            line.classList.add("shake"); setTimeout(()=>line.classList.remove("shake"),650);
            if(left<=0){ msg.textContent="💀 Acabaram as 3 tentativas! Recomeçando com outro desafio...";
              setTimeout(()=>start(daily),1600); } }
          draw(); };
        line.append(b); });
      pool.forEach(([name])=>{ const b=el("button","dle-word"+(selected===name?" on":""),name);
        b.draggable=true; b.ondragstart=e=>e.dataTransfer.setData("text/plain",name);
        b.onclick=()=>{selected=selected===name?null:name;draw()}; poolEl.append(b); });
    }
    const hint=el("button","dle-btn","💡 Dica");
    hint.onclick=()=>{ const i=placed.findIndex(x=>!x);
      msg.textContent = i>=0 ? "💡 Na posição "+(i+1)+" vai: "+sorted[i][0] : "💡 Completo!"; };
    sh.body.append(msg,line,poolEl,hint); draw();
  }
  modeBtns(sh,start); start(true); return {dbg:()=>({})};
}

const NEW=[
 {id:"termo",name:"Termo",desc:"Descubra a palavra de 5 letras em 6 tentativas.",icon:"🟩",color:"#22c55e",tint:"#22c55e20",cat:"Lógica",fn:termo},
 {id:"contexto",name:"Contexto",desc:"Palavra secreta por proximidade de sentido.",icon:"🧠",color:"#38bdf8",tint:"#38bdf820",cat:"Lógica",fn:contexto},
 {id:"conexo",name:"Conexo",desc:"16 palavras, 4 grupos escondidos.",icon:"🔗",color:"#f59e0b",tint:"#f59e0b20",cat:"Lógica",fn:conexo},
 {id:"letroso",name:"Letroso",desc:"Descubra a palavra de até 10 letras.",icon:"🔤",color:"#a3e635",tint:"#a3e63520",cat:"Lógica",fn:letroso},
 {id:"expresso",name:"Expresso",desc:"Descubra a expressão secreta.",icon:"☕",color:"#f472b6",tint:"#f472b620",cat:"Lógica",fn:expresso},
 {id:"ordeno",name:"Ordeno",desc:"Coloque as cartas na ordem certa.",icon:"↕️",color:"#818cf8",tint:"#818cf820",cat:"Lógica",fn:ordeno},
];
NEW.forEach(g=>{ if(!A.catalog.some(q=>q.id===g.id)) A.catalog.push(g); });
const Lprev=A.launch;
A.launch=(id,root,end)=>{ const g=NEW.find(x=>x.id===id); return g?(A.stop&&A.stop(),window.__dle11=g.fn(root,end)):Lprev(id,root,end); };
})();
