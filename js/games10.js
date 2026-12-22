/* AnimeDLE — descubra o personagem (estilo DLE) + integração ao portal */
(() => {
"use strict";
const A = window.ArcadeGames;
// [nome, obra, gênero, cabelo, tipo, ano da obra]
const CHARS = [
// Naruto Clássico / Shippuden
["Naruto Uzumaki","Naruto Shippuden","M","Loiro","Humano",2007],["Sasuke Uchiha","Naruto Shippuden","M","Preto","Humano",2007],
["Sakura Haruno","Naruto Shippuden","F","Rosa","Humano",2007],["Kakashi Hatake","Naruto Clássico","M","Cinza","Humano",2002],
["Itachi Uchiha","Naruto Shippuden","M","Preto","Humano",2007],["Madara Uchiha","Naruto Shippuden","M","Preto","Humano",2007],
["Obito Uchiha","Naruto Shippuden","M","Preto","Humano",2007],["Jiraiya","Naruto Clássico","M","Branco","Humano",2002],
["Tsunade","Naruto Clássico","F","Loiro","Humano",2002],["Orochimaru","Naruto Clássico","M","Preto","Humano",2002],
["Gaara","Naruto Clássico","M","Vermelho","Humano",2002],["Rock Lee","Naruto Clássico","M","Preto","Humano",2002],
["Neji Hyuga","Naruto Clássico","M","Castanho","Humano",2002],["Hinata Hyuga","Naruto Shippuden","F","Azul","Humano",2007],
["Shikamaru Nara","Naruto Shippuden","M","Preto","Humano",2007],["Pain","Naruto Shippuden","M","Laranja","Humano",2007],
["Konan","Naruto Shippuden","F","Azul","Humano",2007],["Deidara","Naruto Shippuden","M","Loiro","Humano",2007],
["Sasori","Naruto Shippuden","M","Vermelho","Humano",2007],["Kisame Hoshigaki","Naruto Shippuden","M","Azul","Humano",2007],
["Minato Namikaze","Naruto Shippuden","M","Loiro","Humano",2007],["Hashirama Senju","Naruto Shippuden","M","Preto","Humano",2007],
["Kurama","Naruto Shippuden","M","Laranja","Bijuu",2007],["Haku","Naruto Clássico","M","Preto","Humano",2002],
["Zabuza Momochi","Naruto Clássico","M","Preto","Humano",2002],["Killer Bee","Naruto Shippuden","M","Loiro","Humano",2007],
// One Piece
["Monkey D. Luffy","One Piece","M","Preto","Humano",1999],["Roronoa Zoro","One Piece","M","Verde","Humano",1999],
["Nami","One Piece","F","Laranja","Humano",1999],["Sanji","One Piece","M","Loiro","Humano",1999],
["Usopp","One Piece","M","Preto","Humano",1999],["Tony Tony Chopper","One Piece","M","Castanho","Animal",1999],
["Nico Robin","One Piece","F","Preto","Humano",1999],["Franky","One Piece","M","Azul","Ciborgue",1999],
["Brook","One Piece","M","Preto","Esqueleto",1999],["Jinbe","One Piece","M","Preto","Homem-peixe",1999],
["Portgas D. Ace","One Piece","M","Preto","Humano",1999],["Sabo","One Piece","M","Loiro","Humano",1999],
["Trafalgar Law","One Piece","M","Preto","Humano",1999],["Shanks","One Piece","M","Vermelho","Humano",1999],
["Barba Branca","One Piece","M","Branco","Humano",1999],["Kaido","One Piece","M","Preto","Humano",1999],
["Big Mom","One Piece","F","Rosa","Humano",1999],["Barba Negra","One Piece","M","Preto","Humano",1999],
["Dracule Mihawk","One Piece","M","Preto","Humano",1999],["Boa Hancock","One Piece","F","Preto","Humano",1999],
["Monkey D. Garp","One Piece","M","Cinza","Humano",1999],["Buggy","One Piece","M","Azul","Humano",1999],
// Dragon Ball Clássico / Z / GT / Super (sem Daima)
["Goku","Dragon Ball Z","M","Preto","Saiyajin",1989],["Vegeta","Dragon Ball Z","M","Preto","Saiyajin",1989],
["Gohan","Dragon Ball Z","M","Preto","Saiyajin",1989],["Piccolo","Dragon Ball Z","M","Verde","Namekuseijin",1989],
["Bulma","Dragon Ball Clássico","F","Azul","Humano",1986],["Mestre Kame","Dragon Ball Clássico","M","Branco","Humano",1986],
["Kuririn","Dragon Ball Clássico","M","Preto","Humano",1986],["Yamcha","Dragon Ball Clássico","M","Preto","Humano",1986],
["Tenshinhan","Dragon Ball Clássico","M","Careca","Humano",1986],["Freeza","Dragon Ball Z","M","Branco","Alienígena",1989],
["Cell","Dragon Ball Z","M","Verde","Androide",1989],["Majin Boo","Dragon Ball Z","M","Rosa","Majin",1989],
["Trunks","Dragon Ball Z","M","Roxo","Saiyajin",1989],["Goten","Dragon Ball Z","M","Preto","Saiyajin",1989],
["Androide 18","Dragon Ball Z","F","Loiro","Androide",1989],["Androide 17","Dragon Ball Z","M","Preto","Androide",1989],
["Broly","Dragon Ball Super","M","Preto","Saiyajin",2015],["Beerus","Dragon Ball Super","M","Roxo","Deus",2015],
["Whis","Dragon Ball Super","M","Branco","Anjo",2015],["Goku Black","Dragon Ball Super","M","Preto","Saiyajin",2015],
["Jiren","Dragon Ball Super","M","Cinza","Alienígena",2015],["Pan","Dragon Ball GT","F","Preto","Saiyajin",1996],
["Goku GT","Dragon Ball GT","M","Preto","Saiyajin",1996],["Baby","Dragon Ball GT","M","Branco","Alienígena",1996],
["Shenlong","Dragon Ball Clássico","M","Verde","Dragão",1986],["Mr. Satan","Dragon Ball Z","M","Preto","Humano",1989],
// Demon Slayer
["Tanjiro Kamado","Demon Slayer","M","Vermelho","Humano",2019],["Nezuko Kamado","Demon Slayer","F","Preto","Oni",2019],
["Zenitsu Agatsuma","Demon Slayer","M","Loiro","Humano",2019],["Inosuke Hashibira","Demon Slayer","M","Azul","Humano",2019],
["Giyu Tomioka","Demon Slayer","M","Preto","Humano",2019],["Kyojuro Rengoku","Demon Slayer","M","Loiro","Humano",2019],
["Shinobu Kocho","Demon Slayer","F","Roxo","Humano",2019],["Muzan Kibutsuji","Demon Slayer","M","Preto","Oni",2019],
["Akaza","Demon Slayer","M","Rosa","Oni",2019],["Tengen Uzui","Demon Slayer","M","Branco","Humano",2019],
["Mitsuri Kanroji","Demon Slayer","F","Rosa","Humano",2019],["Muichiro Tokito","Demon Slayer","M","Preto","Humano",2019],
// Berserk / Vinland Saga / Chainsaw Man
["Guts","Berserk","M","Preto","Humano",1997],["Griffith","Berserk","M","Branco","Humano",1997],
["Casca","Berserk","F","Preto","Humano",1997],["Puck","Berserk","M","Azul","Elfo",1997],
["Thorfinn","Vinland Saga","M","Loiro","Humano",2019],["Askeladd","Vinland Saga","M","Loiro","Humano",2019],
["Canute","Vinland Saga","M","Loiro","Humano",2019],["Thors","Vinland Saga","M","Loiro","Humano",2019],
["Denji","Chainsaw Man","M","Loiro","Humano",2022],["Pochita","Chainsaw Man","M","Laranja","Demônio",2022],
["Makima","Chainsaw Man","F","Vermelho","Demônio",2022],["Power","Chainsaw Man","F","Rosa","Demônio",2022],
["Aki Hayakawa","Chainsaw Man","M","Preto","Humano",2022],
// Jujutsu / Attack on Titan / Death Note / outros animes
["Yuji Itadori","Jujutsu Kaisen","M","Rosa","Humano",2020],["Megumi Fushiguro","Jujutsu Kaisen","M","Preto","Humano",2020],
["Nobara Kugisaki","Jujutsu Kaisen","F","Laranja","Humano",2020],["Satoru Gojo","Jujutsu Kaisen","M","Branco","Humano",2020],
["Ryomen Sukuna","Jujutsu Kaisen","M","Rosa","Maldição",2020],["Eren Yeager","Attack on Titan","M","Castanho","Humano",2013],
["Mikasa Ackerman","Attack on Titan","F","Preto","Humano",2013],["Levi Ackerman","Attack on Titan","M","Preto","Humano",2013],
["Armin Arlert","Attack on Titan","M","Loiro","Humano",2013],["Light Yagami","Death Note","M","Castanho","Humano",2006],
["L","Death Note","M","Preto","Humano",2006],["Ryuk","Death Note","M","Preto","Shinigami",2006],
["Edward Elric","Fullmetal Alchemist","M","Loiro","Humano",2009],["Alphonse Elric","Fullmetal Alchemist","M","Cinza","Armadura",2009],
["Gon Freecss","Hunter x Hunter","M","Verde","Humano",2011],["Killua Zoldyck","Hunter x Hunter","M","Branco","Humano",2011],
["Hisoka","Hunter x Hunter","M","Rosa","Humano",2011],["Izuku Midoriya","My Hero Academia","M","Verde","Humano",2016],
["Katsuki Bakugo","My Hero Academia","M","Loiro","Humano",2016],["All Might","My Hero Academia","M","Loiro","Humano",2016],
["Ichigo Kurosaki","Bleach","M","Laranja","Humano",2004],["Rukia Kuchiki","Bleach","F","Preto","Shinigami",2004],
["Saitama","One Punch Man","M","Careca","Humano",2015],["Genos","One Punch Man","M","Loiro","Ciborgue",2015],
["Shinji Ikari","Evangelion","M","Castanho","Humano",1995],["Rei Ayanami","Evangelion","F","Azul","Humano",1995],
["Asuka Langley","Evangelion","F","Laranja","Humano",1995],["Spike Spiegel","Cowboy Bebop","M","Verde","Humano",1998],
["Pikachu","Pokémon","M","Amarelo","Pokémon",1997],["Ash Ketchum","Pokémon","M","Preto","Humano",1997],
["Charizard","Pokémon","M","Laranja","Pokémon",1997],["Yugi Muto","Yu-Gi-Oh!","M","Roxo","Humano",2000],
["Seiya de Pégaso","Cavaleiros do Zodíaco","M","Castanho","Humano",1986],["Shiryu de Dragão","Cavaleiros do Zodíaco","M","Preto","Humano",1986],
["Sailor Moon","Sailor Moon","F","Loiro","Humano",1992],["Inuyasha","Inuyasha","M","Branco","Meio-youkai",2000],
["Asta","Black Clover","M","Cinza","Humano",2017],["Natsu Dragneel","Fairy Tail","M","Rosa","Humano",2009],
["Jotaro Kujo","JoJo's Bizarre Adventure","M","Preto","Humano",2012],["Dio Brando","JoJo's Bizarre Adventure","M","Loiro","Vampiro",2012],
["Gintoki Sakata","Gintama","M","Branco","Humano",2006],["Anya Forger","Spy x Family","F","Rosa","Humano",2022],
["Frieren","Frieren","F","Branco","Elfo",2023],["Sung Jinwoo","Solo Leveling","M","Preto","Humano",2024],
["Mob","Mob Psycho 100","M","Preto","Humano",2016],["Lelouch Lamperouge","Code Geass","M","Preto","Humano",2006],
// Desenhos / Cartoon
["Bob Esponja","Bob Esponja","M","Amarelo","Esponja",1999],["Patrick Estrela","Bob Esponja","M","Rosa","Estrela-do-mar",1999],
["Lula Molusco","Bob Esponja","M","Verde","Polvo",1999],["Finn","Hora de Aventura","M","Loiro","Humano",2010],
["Jake","Hora de Aventura","M","Amarelo","Cachorro",2010],["Marceline","Hora de Aventura","F","Preto","Vampiro",2010],
["Mordecai","Apenas um Show","M","Azul","Pássaro",2010],["Rigby","Apenas um Show","M","Castanho","Guaxinim",2010],
["Steven Universo","Steven Universo","M","Preto","Humano",2013],["Garnet","Steven Universo","F","Preto","Gem",2013],
["Dipper Pines","Gravity Falls","M","Castanho","Humano",2012],["Mabel Pines","Gravity Falls","F","Castanho","Humano",2012],
["Rick Sanchez","Rick and Morty","M","Azul","Humano",2013],["Morty Smith","Rick and Morty","M","Castanho","Humano",2013],
["Homer Simpson","Os Simpsons","M","Careca","Humano",1989],["Bart Simpson","Os Simpsons","M","Amarelo","Humano",1989],
["Ben Tennyson","Ben 10","M","Castanho","Humano",2005],["Florzinha","As Meninas Superpoderosas","F","Laranja","Humano",1998],
["Lindinha","As Meninas Superpoderosas","F","Loiro","Humano",1998],["Docinho","As Meninas Superpoderosas","F","Preto","Humano",1998],
["Scooby-Doo","Scooby-Doo","M","Castanho","Cachorro",1969],["Salsicha","Scooby-Doo","M","Castanho","Humano",1969],
["Tom","Tom e Jerry","M","Cinza","Gato",1940],["Jerry","Tom e Jerry","M","Castanho","Rato",1940],
["Pernalonga","Looney Tunes","M","Cinza","Coelho",1940],["Patolino","Looney Tunes","M","Preto","Pato",1937],
["Pica-Pau","Pica-Pau","M","Vermelho","Pássaro",1940],["Dexter","O Laboratório de Dexter","M","Laranja","Humano",1996],
["Coragem","Coragem, o Cão Covarde","M","Rosa","Cachorro",1999],["Mônica","Turma da Mônica","F","Preto","Humano",1963],
["Cebolinha","Turma da Mônica","M","Preto","Humano",1960],["Cascão","Turma da Mônica","M","Preto","Humano",1961],
["Magali","Turma da Mônica","F","Preto","Humano",1963],["Mickey Mouse","Disney","M","Preto","Rato",1928],
["Pato Donald","Disney","M","Branco","Pato",1934],["Pateta","Disney","M","Preto","Cachorro",1932],
["Gumball","O Incrível Mundo de Gumball","M","Azul","Gato",2011],["Darwin","O Incrível Mundo de Gumball","M","Laranja","Peixe",2011],
["Timmy Turner","Os Padrinhos Mágicos","M","Castanho","Humano",2001],["Danny Phantom","Danny Phantom","M","Branco","Fantasma",2004],
];

// Modo estilo Onepiecedle: Fruta do Diabo (só One Piece)
const FRUITS = {
  "Monkey D. Luffy": ["Gomu Gomu no Mi (Hito Hito no Mi, Modelo: Nika)", "Zoan Mítica"],
  "Tony Tony Chopper": ["Hito Hito no Mi", "Zoan"],
  "Nico Robin": ["Hana Hana no Mi", "Paramecia"],
  "Brook": ["Yomi Yomi no Mi", "Paramecia"],
  "Portgas D. Ace": ["Mera Mera no Mi", "Logia"],
  "Sabo": ["Mera Mera no Mi", "Logia"],
  "Trafalgar Law": ["Ope Ope no Mi", "Paramecia"],
  "Kaido": ["Uo Uo no Mi, Modelo: Seiryu", "Zoan Mítica"],
  "Big Mom": ["Soru Soru no Mi", "Paramecia"],
  "Barba Negra": ["Yami Yami no Mi + Gura Gura no Mi", "Logia + Paramecia"],
  "Boa Hancock": ["Mero Mero no Mi", "Paramecia"],
  "Buggy": ["Bara Bara no Mi", "Paramecia"],
  "Barba Branca": ["Gura Gura no Mi", "Paramecia"],
};


const TECNICAS = {
  "Naruto Uzumaki": "Rasengan / Kage Bunshin no Jutsu", "Sasuke Uchiha": "Chidori / Amaterasu",
  "Sakura Haruno": "Soco com chakra concentrado", "Kakashi Hatake": "Chidori (Raikiri) / Kamui",
  "Itachi Uchiha": "Tsukuyomi / Amaterasu", "Madara Uchiha": "Susanoo perfeito / Limbo",
  "Gaara": "Controle de areia (Sabaku Kyu)", "Rock Lee": "Taijutsu / Oito Portões",
  "Pain": "Shinra Tensei / Chibaku Tensei", "Minato Namikaze": "Hiraishin (Deus Voador do Trovão)",
  "Goku": "Kamehameha / Genki Dama", "Vegeta": "Galick Ho / Final Flash",
  "Gohan": "Masenko / Kamehameha pai-filho", "Piccolo": "Makankosappo (Canhão de Feixe Especial)",
  "Freeza": "Death Beam / Supernova", "Cell": "Kamehameha perfeito / absorção",
  "Monkey D. Luffy": "Gomu Gomu no Pistol / Gear 5", "Roronoa Zoro": "Santoryu / Oni Giri",
  "Sanji": "Diable Jambe / Ifrit Jambe", "Nami": "Clima-Tact / Zeus",
  "Tanjiro Kamado": "Respiração da Água / Hinokami Kagura", "Zenitsu Agatsuma": "Respiração do Trovão: Primeira Forma",
  "Inosuke Hashibira": "Respiração da Fera", "Kyojuro Rengoku": "Respiração das Chamas",
  "Satoru Gojo": "Infinito / Roxo Oco", "Yuji Itadori": "Divergent Fist / Black Flash",
  "Eren Yeager": "Titã de Ataque / Endurecimento", "Levi Ackerman": "Corte giratório com lâminas duplas",
  "Denji": "Motosserras nos braços e na cabeça", "Guts": "Espada gigante Dragonslayer",
  "Izuku Midoriya": "One For All / Detroit Smash", "Katsuki Bakugo": "Explosões com nitroglicerina",
  "Ichigo Kurosaki": "Getsuga Tensho", "Saitama": "Soco sério",
};
const FRASES = {
  "Naruto Uzumaki": "\"Tô certo! (Dattebayo!)\"", "Sasuke Uchiha": "\"Eu vou restaurar meu clã e matar um certo alguém.\"",
  "Kakashi Hatake": "\"Aqueles que quebram as regras são lixo, mas os que abandonam os amigos são piores que lixo.\"",
  "Itachi Uchiha": "\"Você não tem ódio suficiente.\"", "Madara Uchiha": "\"Você quer dançar também?\"",
  "Monkey D. Luffy": "\"Eu vou ser o Rei dos Piratas!\"", "Roronoa Zoro": "\"Nada aconteceu.\"",
  "Sanji": "\"Eu nunca vou chutar uma mulher, nem que isso me custe a vida.\"",
  "Goku": "\"Eu sou o Saiyajin criado na Terra!\"", "Vegeta": "\"É mais de 8000! ...digo, seu inseto!\"",
  "Freeza": "\"Hohoho... você ousa me desafiar?\"", "Tanjiro Kamado": "\"Não importa quantas pessoas você tire de mim, eu não vou desistir.\"",
  "Kyojuro Rengoku": "\"Incendeie seu coração!\"", "Satoru Gojo": "\"Não se preocupe, eu sou o mais forte.\"",
  "Eren Yeager": "\"Lute! Se vencer, vive. Se perder, morre.\"", "Levi Ackerman": "\"Desista do seu sonho e morra.\"",
  "Light Yagami": "\"Eu serei o deus do novo mundo!\"", "L": "\"Eu sou L.\"",
  "Edward Elric": "\"Uma lição sem dor não tem significado.\"", "Saitama": "\"OK.\"",
  "Denji": "\"Eu só quero uma vida normal... e tocar em peitos.\"", "Guts": "\"Se você encontrar Deus, diga a ele pra me deixar em paz.\"",
  "Bob Esponja": "\"Estou pronto! Estou pronto!\"", "Homer Simpson": "\"D'oh!\"",
  "Rick Sanchez": "\"Wubba lubba dub dub!\"", "Pernalonga": "\"E aí, velhinho?\"",
};


const EMOJIS = {
  "Naruto Uzumaki": "🍥🦊🍜", "Sasuke Uchiha": "⚡👁️🐍", "Kakashi Hatake": "📖🐶⚡",
  "Itachi Uchiha": "🐦‍⬛👁️🔥", "Gaara": "🏜️🦝❤️", "Monkey D. Luffy": "👒🏴‍☠️🍖",
  "Roronoa Zoro": "⚔️⚔️⚔️🍶", "Sanji": "🦵🔥👨‍🍳", "Nami": "🍊⛈️🗺️",
  "Tony Tony Chopper": "🦌🍭🩺", "Brook": "💀🎻☕", "Goku": "🐉☁️💥",
  "Vegeta": "👑💥😤", "Piccolo": "🟢👂🧘", "Freeza": "👽💜🌌", "Majin Boo": "🍬🩷😋",
  "Tanjiro Kamado": "🌊🎴👺", "Nezuko Kamado": "🎋👹💤", "Zenitsu Agatsuma": "⚡😱💤",
  "Inosuke Hashibira": "🐗⚔️⚔️", "Satoru Gojo": "🕶️♾️🤞", "Yuji Itadori": "👊🩸🐯",
  "Eren Yeager": "🧱👹🗝️", "Levi Ackerman": "🧹⚔️☕", "Denji": "🪚🐶🍞",
  "Guts": "🗡️🌑🐺", "Saitama": "👨‍🦲👊🥚", "Pikachu": "⚡🐭🔴",
  "Bob Esponja": "🧽🍔🌊", "Homer Simpson": "🍩🍺🛋️", "Rick Sanchez": "🧪🌀🍺",
  "Ben Tennyson": "⌚👽💚", "Scooby-Doo": "🐶🔍🍪", "Mônica": "🐰🔴💪",
};

const CARTOON = new Set(["Bob Esponja","Hora de Aventura","Apenas um Show","Steven Universo","Gravity Falls","Rick and Morty","Os Simpsons","Ben 10","As Meninas Superpoderosas","Scooby-Doo","Tom e Jerry","Looney Tunes","Pica-Pau","O Laboratório de Dexter","Coragem, o Cão Covarde","Turma da Mônica","Disney","O Incrível Mundo de Gumball","Os Padrinhos Mágicos","Danny Phantom"]);
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const franquia = o => o.replace(/ (Clássico|Shippuden|Z|GT|Super)$/, "");
const MAX = 10;

function animedle(root, end) {
  root.innerHTML = "";
  const shell = document.createElement("div"); shell.className = "game-shell dle";
  shell.innerHTML = `
    <h3 class="dle-title">🎌 AnimeDLE</h3>
    <p class="dle-sub">Descubra o personagem de anime ou desenho em até ${MAX} tentativas.
    Verde = igual · Amarelo = mesma franquia/tipo de obra · a seta do ano aponta pro ano certo.</p>
    <div class="dle-modes">
      <button type="button" data-mode="dia">📅 Personagem do dia</button>
      <button type="button" data-mode="aleatorio">🎲 Aleatório</button>
      <button type="button" data-mode="fruta">🍎 Fruta do Diabo</button>
      <button type="button" data-mode="tecnica">⚡ Técnica</button>
      <button type="button" data-mode="frase">💬 Frase</button>
      <button type="button" data-mode="emoji">😀 Emoji</button>
    </div>
    <div class="dle-search">
      <input type="text" placeholder="Digite o nome do personagem..." autocomplete="off">
      <button type="button" class="dle-go">Chutar</button>
      <div class="dle-list"></div>
    </div>
    <p class="dle-msg"></p>
    <div class="dle-table"></div>`;
  root.append(shell);
  const input = shell.querySelector("input"), list = shell.querySelector(".dle-list"),
        msg = shell.querySelector(".dle-msg"), table = shell.querySelector(".dle-table");
  let target = null, tries = 0, over = false, mode = "dia";
  const used = new Set();
  const daySeed = () => { const d = new Date(); return d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate(); };
  const start = m => {
    mode = m; tries = 0; over = false; used.clear(); table.innerHTML = ""; input.value = ""; list.innerHTML = "";
    const pool = m === "fruta" ? CHARS.filter(c => FRUITS[c[0]])
      : m === "tecnica" ? CHARS.filter(c => TECNICAS[c[0]])
      : m === "frase" ? CHARS.filter(c => FRASES[c[0]])
      : m === "emoji" ? CHARS.filter(c => EMOJIS[c[0]]) : CHARS;
    target = m === "dia" ? CHARS[daySeed() % CHARS.length] : pool[Math.random() * pool.length | 0];
    shell.querySelectorAll("[data-mode]").forEach(b => b.classList.toggle("on", b.dataset.mode === m));
    msg.textContent = m === "dia" ? "Personagem do dia: boa sorte!"
      : m === "fruta" ? `🍎 A fruta é: ${FRUITS[target[0]][0]} (${FRUITS[target[0]][1]}). Quem comeu?`
      : m === "tecnica" ? `⚡ A técnica é: ${TECNICAS[target[0]]}. De quem é?`
      : m === "frase" ? `💬 Quem disse: ${FRASES[target[0]]}`
      : m === "emoji" ? `😀 Quem é: ${EMOJIS[target[0]]}`
      : "Personagem aleatório: boa sorte!";
    input.focus();
  };
  shell.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => start(b.dataset.mode));
  const cell = (txt, cls) => `<td class="${cls}">${txt}</td>`;
  const guess = name => {
    if (over || !target) return;
    const g = CHARS.find(c => norm(c[0]) === norm(name.trim()));
    if (!g) { msg.textContent = "Personagem não encontrado — escolha um da lista."; return; }
    if (used.has(g[0])) { msg.textContent = "Você já chutou " + g[0] + "."; return; }
    used.add(g[0]); tries++;
    const t = target;
    const obraCls = g[1] === t[1] ? "ok" : franquia(g[1]) === franquia(t[1]) ? "mid"
      : CARTOON.has(g[1]) === CARTOON.has(t[1]) ? "mid" : "no";
    const anoTxt = g[5] + (g[5] === t[5] ? "" : g[5] < t[5] ? " ⬆" : " ⬇");
    if (!table.querySelector("table"))
      table.innerHTML = "<table><thead><tr><th>Personagem</th><th>Obra</th><th>Gênero</th><th>Cabelo</th><th>Tipo</th><th>Ano</th></tr></thead><tbody></tbody></table>";
    table.querySelector("tbody").insertAdjacentHTML("afterbegin", "<tr>" +
      cell(g[0], g[0] === t[0] ? "ok" : "no") + cell(g[1], obraCls) +
      cell(g[2] === "M" ? "Masculino" : "Feminino", g[2] === t[2] ? "ok" : "no") +
      cell(g[3], g[3] === t[3] ? "ok" : "no") +
      cell(g[4], g[4] === t[4] ? "ok" : "no") +
      cell(anoTxt, g[5] === t[5] ? "ok" : "no") + "</tr>");
    input.value = ""; list.innerHTML = "";
    if (g[0] === t[0]) {
      over = true;
      msg.textContent = `🎉 Acertou! Era ${t[0]} (${t[1]}) em ${tries} tentativa${tries > 1 ? "s" : ""}.`;
      end(Math.max(100, 1100 - tries * 100), "win", 0);
    } else if (tries >= MAX) {
      over = true;
      msg.textContent = `😢 Acabaram as tentativas. Era ${t[0]} (${t[1]}).`;
      end(0, "loss", 0);
    } else msg.textContent = `Tentativa ${tries}/${MAX} — faltam ${MAX - tries}.`;
  };
  shell.querySelector(".dle-go").onclick = () => guess(input.value);
  input.addEventListener("keydown", e => { if (e.key === "Enter") guess(input.value); });
  input.addEventListener("input", () => {
    const q = norm(input.value.trim());
    if (q.length < 1) { list.innerHTML = ""; return; }
    const hits = CHARS.filter(c => norm(c[0]).includes(q) && !used.has(c[0]))
      .sort((a, b) => (norm(b[0]).startsWith(q) - norm(a[0]).startsWith(q)) || a[0].localeCompare(b[0]))
      .slice(0, 8); // primeiro quem começa com a letra, depois quem tem no nome
    list.innerHTML = hits.map(c => `<button type="button">${c[0]} <small>${c[1]}</small></button>`).join("");
    list.querySelectorAll("button").forEach((b, i) => b.onclick = () => guess(hits[i][0]));
  });
  start("dia");
  return { dbg: () => ({ target: target && target[0], tries, total: CHARS.length }) };
}

const NEW = [{ id: "animedle", name: "AnimeDLE", desc: "Descubra o personagem de anime/desenho pelos atributos (estilo DLE).", icon: "🎌", color: "#f472b6", tint: "#f472b620", cat: "Lógica" }];
NEW.forEach(g => { if (!A.catalog.some(q => q.id === g.id)) A.catalog.push(g); });
const Lprev = A.launch;
A.launch = (id, root, end) => id === "animedle" ? (A.stop && A.stop(), window.__animedle = animedle(root, end)) : Lprev(id, root, end);
})();
