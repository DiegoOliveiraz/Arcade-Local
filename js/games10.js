/* AnimeDLE — descubra o personagem (estilo DLE) + integração ao portal */
(() => {
"use strict";
const A = window.ArcadeGames;
// [nome, obra, gênero, cabelo, tipo, ano de estreia, arco de estreia]
const CHARS = [
// Naruto Clássico / Shippuden
["Naruto Uzumaki","Naruto Shippuden","M","Loiro","Humano",2002,"Prólogo — País das Ondas"],["Sasuke Uchiha","Naruto Shippuden","M","Preto","Humano",2002,"Prólogo — País das Ondas"],
["Sakura Haruno","Naruto Shippuden","F","Rosa","Humano",2002,"Prólogo — País das Ondas"],["Kakashi Hatake","Naruto Clássico","M","Cinza","Humano",2002,"Prólogo — País das Ondas"],
["Itachi Uchiha","Naruto Shippuden","M","Preto","Humano",2003,"Busca por Tsunade"],["Madara Uchiha","Naruto Shippuden","M","Preto","Humano",2013,"Grande Guerra Ninja"],
["Obito Uchiha","Naruto Shippuden","M","Preto","Humano",2009,"Kakashi Gaiden"],["Jiraiya","Naruto Clássico","M","Branco","Humano",2002,"Exame Chunin"],
["Tsunade","Naruto Clássico","F","Loiro","Humano",2003,"Busca por Tsunade"],["Orochimaru","Naruto Clássico","M","Preto","Humano",2002,"Exame Chunin"],
["Gaara","Naruto Clássico","M","Vermelho","Humano",2002,"Exame Chunin"],["Rock Lee","Naruto Clássico","M","Preto","Humano",2002,"Exame Chunin"],
["Neji Hyuga","Naruto Clássico","M","Castanho","Humano",2002,"Exame Chunin"],["Hinata Hyuga","Naruto Shippuden","F","Azul","Humano",2002,"Exame Chunin"],
["Shikamaru Nara","Naruto Shippuden","M","Preto","Humano",2002,"Exame Chunin"],["Pain","Naruto Shippuden","M","Laranja","Humano",2007,"Perseguição a Itachi"],
["Konan","Naruto Shippuden","F","Azul","Humano",2007,"Perseguição a Itachi"],["Deidara","Naruto Shippuden","M","Loiro","Humano",2007,"Resgate do Kazekage"],
["Sasori","Naruto Shippuden","M","Vermelho","Humano",2007,"Resgate do Kazekage"],["Kisame Hoshigaki","Naruto Shippuden","M","Azul","Humano",2003,"Busca por Tsunade"],
["Minato Namikaze","Naruto Shippuden","M","Loiro","Humano",2009,"Kakashi Gaiden"],["Hashirama Senju","Naruto Shippuden","M","Preto","Humano",2003,"Invasão de Konoha"],
["Kurama","Naruto Shippuden","M","Laranja","Bijuu",2002,"Prólogo — País das Ondas"],["Haku","Naruto Clássico","M","Preto","Humano",2002,"País das Ondas"],
["Zabuza Momochi","Naruto Clássico","M","Preto","Humano",2002,"País das Ondas"],["Killer Bee","Naruto Shippuden","M","Loiro","Humano",2008,"Invasão de Pain"],
// One Piece
["Monkey D. Luffy","One Piece","M","Preto","Humano",1999,"East Blue"],["Roronoa Zoro","One Piece","M","Verde","Humano",1999,"East Blue"],
["Nami","One Piece","F","Laranja","Humano",1999,"East Blue"],["Sanji","One Piece","M","Loiro","Humano",1999,"East Blue — Baratie"],
["Usopp","One Piece","M","Preto","Humano",1999,"East Blue"],["Tony Tony Chopper","One Piece","M","Castanho","Animal",2001,"Arco de Drum"],
["Nico Robin","One Piece","F","Preto","Humano",2001,"Arco de Alabasta"],["Franky","One Piece","M","Azul","Ciborgue",2005,"Water 7"],
["Brook","One Piece","M","Careca","Esqueleto",2007,"Thriller Bark"],["Jinbe","One Piece","M","Preto","Homem-peixe",2009,"Impel Down"],
["Portgas D. Ace","One Piece","M","Preto","Humano",2001,"Arco de Alabasta"],["Sabo","One Piece","M","Loiro","Humano",2011,"Pós-Guerra — flashback"],
["Trafalgar Law","One Piece","M","Preto","Humano",2008,"Arquipélago Sabaody"],["Shanks","One Piece","M","Vermelho","Humano",1999,"East Blue"],
["Barba Branca","One Piece","M","Branco","Humano",2003,"Arco de Jaya"],["Kaido","One Piece","M","Preto","Humano",2016,"Arco de Zou"],
["Big Mom","One Piece","F","Rosa","Humano",2012,"Ilha dos Homens-Peixe"],["Barba Negra","One Piece","M","Preto","Humano",2003,"Arco de Jaya"],
["Dracule Mihawk","One Piece","M","Preto","Humano",1999,"East Blue — Baratie"],["Boa Hancock","One Piece","F","Preto","Humano",2009,"Amazon Lily"],
["Monkey D. Garp","One Piece","M","Cinza","Humano",2001,"Pós-Alabasta"],["Buggy","One Piece","M","Azul","Humano",1999,"East Blue"],
// Dragon Ball Clássico / Z / GT / Super (sem Daima)
["Goku","Dragon Ball","M","Preto","Saiyajin",1986,"Busca pelas Esferas do Dragão"],["Vegeta","Dragon Ball Z","M","Preto","Saiyajin",1989,"Saga dos Saiyajins"],
["Gohan","Dragon Ball Z","M","Preto","Saiyajin",1989,"Saga dos Saiyajins"],["Piccolo","Dragon Ball Z","M","Careca","Namekuseijin",1988,"23º Torneio de Artes Marciais"],
["Bulma","Dragon Ball","F","Azul","Humano",1986,"Busca pelas Esferas do Dragão"],["Mestre Kame","Dragon Ball","M","Careca","Humano",1986,"Busca pelas Esferas do Dragão"],
["Kuririn","Dragon Ball","M","Careca","Humano",1986,"21º Torneio de Artes Marciais"],["Yamcha","Dragon Ball","M","Preto","Humano",1986,"Busca pelas Esferas do Dragão"],
["Tenshinhan","Dragon Ball","M","Careca","Humano",1987,"22º Torneio de Artes Marciais"],["Freeza","Dragon Ball Z","M","Careca","Alienígena",1990,"Saga de Freeza — Namekusei"],
["Cell","Dragon Ball Z","M","Careca","Androide",1992,"Saga dos Androides/Cell"],["Majin Boo","Dragon Ball Z","M","Careca","Majin",1994,"Saga de Majin Boo"],
["Trunks","Dragon Ball Z","M","Roxo","Saiyajin",1991,"Saga dos Androides"],["Goten","Dragon Ball Z","M","Preto","Saiyajin",1993,"Saga de Majin Boo"],
["Androide 18","Dragon Ball Z","F","Loiro","Androide",1992,"Saga dos Androides"],["Androide 17","Dragon Ball Z","M","Preto","Androide",1992,"Saga dos Androides"],
["Broly","Dragon Ball Super","M","Preto","Saiyajin",1993,"Filme — O Lendário Super Saiyajin"],["Beerus","Dragon Ball Super","M","Roxo","Deus",2013,"Filme — A Batalha dos Deuses"],
["Whis","Dragon Ball Super","M","Branco","Anjo",2013,"Filme — A Batalha dos Deuses"],["Goku Black","Dragon Ball Super","M","Preto","Saiyajin",2016,"Arco de Goku Black"],
["Jiren","Dragon Ball Super","M","Careca","Alienígena",2017,"Torneio do Poder"],["Pan","Dragon Ball GT","F","Preto","Saiyajin",1996,"Dragon Ball GT — Esferas Negras"],
["Goku GT","Dragon Ball GT","M","Preto","Saiyajin",1996,"Dragon Ball GT — Esferas Negras"],["Baby","Dragon Ball GT","M","Branco","Alienígena",1996,"Saga de Baby (GT)"],
["Shenlong","Dragon Ball","M","Verde","Dragão",1986,"Busca pelas Esferas do Dragão"],["Mr. Satan","Dragon Ball Z","M","Preto","Humano",1992,"Saga de Cell — Cell Games"],
// Demon Slayer
["Tanjiro Kamado","Demon Slayer","M","Vermelho","Humano",2019,"Seleção Final"],["Nezuko Kamado","Demon Slayer","F","Preto","Oni",2019,"Seleção Final"],
["Zenitsu Agatsuma","Demon Slayer","M","Loiro","Humano",2019,"Mansão Tsuzumi"],["Inosuke Hashibira","Demon Slayer","M","Azul","Humano",2019,"Mansão Tsuzumi"],
["Giyu Tomioka","Demon Slayer","M","Preto","Humano",2019,"Seleção Final"],["Kyojuro Rengoku","Demon Slayer","M","Loiro","Humano",2019,"Reunião dos Hashira"],
["Shinobu Kocho","Demon Slayer","F","Roxo","Humano",2019,"Montanha Natagumo"],["Muzan Kibutsuji","Demon Slayer","M","Preto","Oni",2019,"Asakusa"],
["Akaza","Demon Slayer","M","Rosa","Oni",2020,"Filme — Trem Infinito"],["Tengen Uzui","Demon Slayer","M","Branco","Humano",2021,"Distrito do Entretenimento"],
["Mitsuri Kanroji","Demon Slayer","F","Rosa","Humano",2019,"Reunião dos Hashira"],["Muichiro Tokito","Demon Slayer","M","Preto","Humano",2019,"Reunião dos Hashira"],
// Berserk / Vinland Saga / Chainsaw Man
["Guts","Berserk","M","Preto","Humano",1997,"Era de Ouro"],["Griffith","Berserk","M","Branco","Humano",1997,"Era de Ouro"],
["Casca","Berserk","F","Preto","Humano",1997,"Era de Ouro"],["Puck","Berserk","M","Azul","Elfo",2016,"Arco da Condenação"],
["Thorfinn","Vinland Saga","M","Loiro","Humano",2019,"Prólogo — Guerra"],["Askeladd","Vinland Saga","M","Loiro","Humano",2019,"Prólogo — Guerra"],
["Canute","Vinland Saga","M","Loiro","Humano",2019,"Invasão da Inglaterra"],["Thors","Vinland Saga","M","Loiro","Humano",2019,"Prólogo — Guerra"],
["Denji","Chainsaw Man","M","Loiro","Humano",2022,"Arco de Introdução"],["Pochita","Chainsaw Man","M","Laranja","Demônio",2022,"Arco de Introdução"],
["Makima","Chainsaw Man","F","Vermelho","Demônio",2022,"Arco de Introdução"],["Power","Chainsaw Man","F","Rosa","Demônio",2022,"Arco do Morcego"],
["Aki Hayakawa","Chainsaw Man","M","Preto","Humano",2022,"Arco de Introdução"],
// Jujutsu / Attack on Titan / Death Note / outros animes
["Yuji Itadori","Jujutsu Kaisen","M","Rosa","Humano",2020,"Arco do Útero Amaldiçoado"],["Megumi Fushiguro","Jujutsu Kaisen","M","Preto","Humano",2020,"Arco do Útero Amaldiçoado"],
["Nobara Kugisaki","Jujutsu Kaisen","F","Laranja","Humano",2020,"Arco do Útero Amaldiçoado"],["Satoru Gojo","Jujutsu Kaisen","M","Branco","Humano",2020,"Arco do Útero Amaldiçoado"],
["Ryomen Sukuna","Jujutsu Kaisen","M","Rosa","Maldição",2020,"Arco do Útero Amaldiçoado"],["Eren Yeager","Attack on Titan","M","Castanho","Humano",2013,"Queda de Shiganshina"],
["Mikasa Ackerman","Attack on Titan","F","Preto","Humano",2013,"Queda de Shiganshina"],["Levi Ackerman","Attack on Titan","M","Preto","Humano",2013,"Queda de Shiganshina"],
["Armin Arlert","Attack on Titan","M","Loiro","Humano",2013,"Queda de Shiganshina"],["Light Yagami","Death Note","M","Castanho","Humano",2006,"Arco de L"],
["L","Death Note","M","Preto","Humano",2006,"Arco de L"],["Ryuk","Death Note","M","Preto","Shinigami",2006,"Arco de L"],
["Edward Elric","Fullmetal Alchemist","M","Loiro","Humano",2003,"Arco de Liore"],["Alphonse Elric","Fullmetal Alchemist","M","Careca","Armadura",2003,"Arco de Liore"],
["Gon Freecss","Hunter x Hunter","M","Verde","Humano",1999,"Exame Hunter"],["Killua Zoldyck","Hunter x Hunter","M","Branco","Humano",1999,"Exame Hunter"],
["Hisoka","Hunter x Hunter","M","Rosa","Humano",1999,"Exame Hunter"],["Izuku Midoriya","My Hero Academia","M","Verde","Humano",2016,"Exame de Admissão da U.A."],
["Katsuki Bakugo","My Hero Academia","M","Loiro","Humano",2016,"Exame de Admissão da U.A."],["All Might","My Hero Academia","M","Loiro","Humano",2016,"Exame de Admissão da U.A."],
["Ichigo Kurosaki","Bleach","M","Laranja","Humano",2004,"Arco do Shinigami Substituto"],["Rukia Kuchiki","Bleach","F","Preto","Shinigami",2004,"Arco do Shinigami Substituto"],
["Saitama","One Punch Man","M","Careca","Humano",2015,"Arco da Associação de Heróis"],["Genos","One Punch Man","M","Loiro","Ciborgue",2015,"Arco da Associação de Heróis"],
["Shinji Ikari","Evangelion","M","Castanho","Humano",1995,"Ataque do Anjo"],["Rei Ayanami","Evangelion","F","Azul","Humano",1995,"Ataque do Anjo"],
["Asuka Langley","Evangelion","F","Laranja","Humano",1995,"Ataque do Anjo"],["Spike Spiegel","Cowboy Bebop","M","Verde","Humano",1998,"Asteroid Blues"],
["Pikachu","Pokémon","M","Amarelo","Pokémon",1997,"Liga Índigo"],["Ash Ketchum","Pokémon","M","Preto","Humano",1997,"Liga Índigo"],
["Charizard","Pokémon","M","Laranja","Pokémon",1998,"Liga Índigo"],["Yugi Muto","Yu-Gi-Oh!","M","Roxo","Humano",2000,"Reino dos Duelistas"],
["Seiya de Pégaso","Cavaleiros do Zodíaco","M","Castanho","Humano",1986,"Guerra Galáctica"],["Shiryu de Dragão","Cavaleiros do Zodíaco","M","Preto","Humano",1986,"Guerra Galáctica"],
["Sailor Moon","Sailor Moon","F","Loiro","Humano",1992,"Reino Sombrio"],["Inuyasha","Inuyasha","M","Branco","Meio-youkai",2000,"Arco da Joia de Quatro Almas"],
["Asta","Black Clover","M","Cinza","Humano",2017,"Exame dos Cavaleiros Mágicos"],["Natsu Dragneel","Fairy Tail","M","Rosa","Humano",2009,"Arco de Macao"],
["Jotaro Kujo","JoJo's Bizarre Adventure","M","Preto","Humano",2014,"Stardust Crusaders"],["Dio Brando","JoJo's Bizarre Adventure","M","Loiro","Vampiro",2012,"Phantom Blood"],
["Gintoki Sakata","Gintama","M","Branco","Humano",2006,"Arco de Introdução"],["Anya Forger","Spy x Family","F","Rosa","Humano",2022,"Operação Strix"],
["Frieren","Frieren","F","Branco","Elfo",2023,"Jornada após o Rei Demônio"],["Sung Jinwoo","Solo Leveling","M","Preto","Humano",2024,"Arco da Masmorra Dupla"],
["Mob","Mob Psycho 100","M","Preto","Humano",2016,"Arco da Introdução"],["Lelouch Lamperouge","Code Geass","M","Preto","Humano",2006,"Arco de Shinjuku"],
// Desenhos / Cartoon
["Bob Esponja","Bob Esponja","M","Amarelo","Esponja",1999,"Fenda do Biquíni"],["Patrick Estrela","Bob Esponja","M","Rosa","Estrela-do-mar",1999,"Fenda do Biquíni"],
["Lula Molusco","Bob Esponja","M","Verde","Polvo",1999,"Fenda do Biquíni"],["Finn","Hora de Aventura","M","Loiro","Humano",2010,"Terra de Ooo"],
["Jake","Hora de Aventura","M","Amarelo","Cachorro",2010,"Terra de Ooo"],["Marceline","Hora de Aventura","F","Preto","Vampiro",2010,"Terra de Ooo"],
["Mordecai","Apenas um Show","M","Azul","Pássaro",2010,"Parque"],["Rigby","Apenas um Show","M","Castanho","Guaxinim",2010,"Parque"],
["Steven Universo","Steven Universo","M","Preto","Humano",2013,"Crystal Gems"],["Garnet","Steven Universo","F","Preto","Gem",2013,"Crystal Gems"],
["Dipper Pines","Gravity Falls","M","Castanho","Humano",2012,"Gravity Falls"],["Mabel Pines","Gravity Falls","F","Castanho","Humano",2012,"Gravity Falls"],
["Rick Sanchez","Rick and Morty","M","Azul","Humano",2013,"Piloto"],["Morty Smith","Rick and Morty","M","Castanho","Humano",2013,"Piloto"],
["Homer Simpson","Os Simpsons","M","Careca","Humano",1987,"Curtas dos Simpsons"],["Bart Simpson","Os Simpsons","M","Amarelo","Humano",1987,"Curtas dos Simpsons"],
["Ben Tennyson","Ben 10","M","Castanho","Humano",2005,"E Então Eram 10"],["Florzinha","As Meninas Superpoderosas","F","Laranja","Humano",1998,"Townsville"],
["Lindinha","As Meninas Superpoderosas","F","Loiro","Humano",1998,"Townsville"],["Docinho","As Meninas Superpoderosas","F","Preto","Humano",1998,"Townsville"],
["Scooby-Doo","Scooby-Doo","M","Castanho","Cachorro",1969,"Mistério S.A."],["Salsicha","Scooby-Doo","M","Castanho","Humano",1969,"Mistério S.A."],
["Tom","Tom e Jerry","M","Cinza","Gato",1940,"Curta clássico"],["Jerry","Tom e Jerry","M","Castanho","Rato",1940,"Curta clássico"],
["Pernalonga","Looney Tunes","M","Cinza","Coelho",1940,"Curta clássico"],["Patolino","Looney Tunes","M","Preto","Pato",1937,"Curta clássico"],
["Pica-Pau","Pica-Pau","M","Vermelho","Pássaro",1940,"Curta clássico"],["Dexter","O Laboratório de Dexter","M","Laranja","Humano",1996,"Laboratório"],
["Coragem","Coragem, o Cão Covarde","M","Rosa","Cachorro",1999,"Lugar Nenhum"],["Mônica","Turma da Mônica","F","Preto","Humano",1963,"Tirinhas clássicas"],
["Cebolinha","Turma da Mônica","M","Preto","Humano",1960,"Tirinhas clássicas"],["Cascão","Turma da Mônica","M","Preto","Humano",1961,"Tirinhas clássicas"],
["Magali","Turma da Mônica","F","Preto","Humano",1964,"Tirinhas clássicas"],["Mickey Mouse","Disney","M","Preto","Rato",1928,"Steamboat Willie"],
["Pato Donald","Disney","M","Branco","Pato",1934,"A Galinha Sábia"],["Pateta","Disney","M","Preto","Cachorro",1932,"Mickey's Revue"],
["Gumball","O Incrível Mundo de Gumball","M","Azul","Gato",2011,"Elmore"],["Darwin","O Incrível Mundo de Gumball","M","Laranja","Peixe",2011,"Elmore"],
["Timmy Turner","Os Padrinhos Mágicos","M","Castanho","Humano",2001,"Padrinhos Mágicos"],["Danny Phantom","Danny Phantom","M","Branco","Fantasma",2004,"Amity Park"],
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
const MAX = Infinity; // tentativas infinitas (pedido do Diego)

function animedle(root, end) {
  root.innerHTML = "";
  const shell = document.createElement("div"); shell.className = "game-shell dle";
  shell.innerHTML = `
    <h3 class="dle-title">🎌 AnimeDLE</h3>
    <p class="dle-sub">Descubra o personagem de anime ou desenho. Tentativas infinitas!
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
    <div class="dle-hints">
      <button type="button" class="dle-hint-frase" disabled>💬 Dica de frase em 5 tentativas</button>
      <button type="button" class="dle-hint-arco" disabled>📖 Dica de arco em 9 tentativas</button>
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
    input.focus(); paintHints();
  };
  shell.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => start(b.dataset.mode));
  const hintFrase = shell.querySelector(".dle-hint-frase"), hintArco = shell.querySelector(".dle-hint-arco");
  const paintHints = () => {
    hintFrase.disabled = tries < 5; hintArco.disabled = tries < 9;
    hintFrase.textContent = tries < 5 ? `💬 Dica de frase em ${5 - tries} tentativa(s)` : "💬 Dica de frase";
    hintArco.textContent = tries < 9 ? `📖 Dica de arco em ${9 - tries} tentativa(s)` : "📖 Dica de arco de estreia";
  };
  hintFrase.onclick = () => { if (target) msg.textContent = "💬 " +
    (FRASES[target[0]] || TECNICAS[target[0]] || EMOJIS[target[0]] || "Sem frase famosa — pense na obra " + target[1] + "."); };
  hintArco.onclick = () => { if (target) msg.textContent =
    `📖 Estreou no arco: ${target[6] || "início da obra"} (${target[5]}).`; };
  const cell = (txt, cls) => `<td class="${cls}">${txt}</td>`;
  const guess = name => {
    if (over || !target) return;
    const g = CHARS.find(c => norm(c[0]) === norm(name.trim()));
    if (!g) { msg.textContent = "Personagem não encontrado — escolha um da lista."; return; }
    if (used.has(g[0])) { msg.textContent = "Você já chutou " + g[0] + "."; return; }
    used.add(g[0]); tries++; paintHints();
    const t = target;
    const obraCls = g[1] === t[1] ? "ok" : franquia(g[1]) === franquia(t[1]) ? "mid"
      : CARTOON.has(g[1]) === CARTOON.has(t[1]) ? "mid" : "no";
    const anoTxt = g[5] + (g[5] === t[5] ? "" : g[5] < t[5] ? " ⬆" : " ⬇");
    if (!table.querySelector("table"))
      table.innerHTML = "<table><thead><tr><th>Personagem</th><th>Obra</th><th>Gênero</th><th>Cabelo</th><th>Tipo</th><th>Ano</th><th>Arco de estreia</th></tr></thead><tbody></tbody></table>";
    table.querySelector("tbody").insertAdjacentHTML("afterbegin", "<tr>" +
      cell(g[0], g[0] === t[0] ? "ok" : "no") + cell(g[1], obraCls) +
      cell(g[2] === "M" ? "Masculino" : "Feminino", g[2] === t[2] ? "ok" : "no") +
      cell(g[3], g[3] === t[3] ? "ok" : "no") +
      cell(g[4], g[4] === t[4] ? "ok" : "no") +
      cell(anoTxt, g[5] === t[5] ? "ok" : "no") +
      cell(g[6] || "—", g[6] === t[6] ? "ok" : "no") + "</tr>");
    input.value = ""; list.innerHTML = "";
    if (g[0] === t[0]) {
      over = true;
      msg.textContent = `🎉 Acertou! Era ${t[0]} (${t[1]}) em ${tries} tentativa${tries > 1 ? "s" : ""}.`;
      end(Math.max(100, 1100 - tries * 100), "win", 0);
    } else if (tries >= MAX) {
      over = true;
      msg.textContent = `😢 Acabaram as tentativas. Era ${t[0]} (${t[1]}).`;
      end(0, "loss", 0);
    } else msg.textContent = `Tentativa ${tries} — continua tentando!`;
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
