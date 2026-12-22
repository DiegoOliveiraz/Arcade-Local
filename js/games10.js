/* AnimeDLE — descubra o personagem (estilo DLE) + integração ao portal */
(() => {
"use strict";
const A = window.ArcadeGames;
// [nome, obra, gênero, cabelo, tipo, ano de estreia, arco de estreia]
const CHARS = [
// Naruto Clássico / Shippuden
["Naruto Uzumaki","Naruto Shippuden","M","Loiro","Humano",2002,"Prólogo — País das Ondas","Time 7 / Konoha","Rasengan"],["Sasuke Uchiha","Naruto Shippuden","M","Preto","Humano",2002,"Prólogo — País das Ondas","Time 7 / Clã Uchiha","Chidori"],
["Sakura Haruno","Naruto Shippuden","F","Rosa","Humano",2002,"Prólogo — País das Ondas","Time 7 / Konoha","Força monstruosa"],["Kakashi Hatake","Naruto Clássico","M","Cinza","Humano",2002,"Prólogo — País das Ondas","Time 7 / Konoha","Sharingan / Chidori"],
["Itachi Uchiha","Naruto Shippuden","M","Preto","Humano",2003,"Busca por Tsunade","Akatsuki","Tsukuyomi"],["Madara Uchiha","Naruto Shippuden","M","Preto","Humano",2013,"Grande Guerra Ninja","Clã Uchiha","Susanoo"],
["Obito Uchiha","Naruto Shippuden","M","Preto","Humano",2009,"Kakashi Gaiden","Akatsuki","Kamui"],["Jiraiya","Naruto Clássico","M","Branco","Humano",2002,"Exame Chunin","Sannin Lendários","Modo Sábio"],
["Tsunade","Naruto Clássico","F","Loiro","Humano",2003,"Busca por Tsunade","Sannin Lendários","Força / Cura"],["Orochimaru","Naruto Clássico","M","Preto","Humano",2002,"Exame Chunin","Sannin Lendários","Cobras / Edo Tensei"],
["Gaara","Naruto Clássico","M","Vermelho","Humano",2002,"Exame Chunin","Areia / Kazekage","Controle de areia"],["Rock Lee","Naruto Clássico","M","Preto","Humano",2002,"Exame Chunin","Time Guy / Konoha","Taijutsu / Oito Portões"],
["Neji Hyuga","Naruto Clássico","M","Castanho","Humano",2002,"Exame Chunin","Clã Hyuga / Konoha","Byakugan / Juken"],["Hinata Hyuga","Naruto Shippuden","F","Azul","Humano",2002,"Exame Chunin","Clã Hyuga / Konoha","Byakugan"],
["Shikamaru Nara","Naruto Shippuden","M","Preto","Humano",2002,"Exame Chunin","Time 10 / Konoha","Manipulação de sombras"],["Pain","Naruto Shippuden","M","Laranja","Humano",2007,"Perseguição a Itachi","Akatsuki","Rinnegan"],
["Konan","Naruto Shippuden","F","Azul","Humano",2007,"Perseguição a Itachi","Akatsuki","Papel"],["Deidara","Naruto Shippuden","M","Loiro","Humano",2007,"Resgate do Kazekage","Akatsuki","Argila explosiva"],
["Sasori","Naruto Shippuden","M","Vermelho","Humano",2007,"Resgate do Kazekage","Akatsuki","Marionetes"],["Kisame Hoshigaki","Naruto Shippuden","M","Azul","Humano",2003,"Busca por Tsunade","Akatsuki","Samehada / Água"],
["Minato Namikaze","Naruto Shippuden","M","Loiro","Humano",2009,"Kakashi Gaiden","Konoha / Hokage","Hiraishin"],["Hashirama Senju","Naruto Shippuden","M","Preto","Humano",2003,"Invasão de Konoha","Konoha / Hokage","Mokuton"],
["Kurama","Naruto Shippuden","M","Laranja","Bijuu",2002,"Prólogo — País das Ondas","Bijuu","Chakra da Raposa"],["Haku","Naruto Clássico","M","Preto","Humano",2002,"País das Ondas","Zabuza","Hyoton (gelo)"],
["Zabuza Momochi","Naruto Clássico","M","Preto","Humano",2002,"País das Ondas","Sete Espadachins da Névoa","Kirigakure / Kubikiribocho"],["Killer Bee","Naruto Shippuden","M","Loiro","Humano",2008,"Invasão de Pain","Kumogakure","Gyuki / Espadas"],
// One Piece
["Monkey D. Luffy","One Piece","M","Preto","Humano",1999,"East Blue","Chapéu de Palha","Gomu Gomu / Gear 5"],["Roronoa Zoro","One Piece","M","Verde","Humano",1999,"East Blue","Chapéu de Palha","Santoryu"],
["Nami","One Piece","F","Laranja","Humano",1999,"East Blue","Chapéu de Palha","Clima-Tact"],["Sanji","One Piece","M","Loiro","Humano",1999,"East Blue — Baratie","Chapéu de Palha","Diable Jambe"],
["Usopp","One Piece","M","Preto","Humano",1999,"East Blue","Chapéu de Palha","Atirador / Kabuto"],["Tony Tony Chopper","One Piece","M","Castanho","Animal",2001,"Arco de Drum","Chapéu de Palha","Hito Hito no Mi"],
["Nico Robin","One Piece","F","Preto","Humano",2001,"Arco de Alabasta","Chapéu de Palha","Hana Hana no Mi"],["Franky","One Piece","M","Azul","Ciborgue",2005,"Water 7","Chapéu de Palha","Ciborgue / Radical Beam"],
["Brook","One Piece","M","Careca","Esqueleto",2007,"Thriller Bark","Chapéu de Palha","Yomi Yomi no Mi"],["Jinbe","One Piece","M","Preto","Homem-peixe",2009,"Impel Down","Chapéu de Palha","Karatê Homem-Peixe"],
["Portgas D. Ace","One Piece","M","Preto","Humano",2001,"Arco de Alabasta","Piratas do Barba Branca","Mera Mera no Mi"],["Sabo","One Piece","M","Loiro","Humano",2011,"Pós-Guerra — flashback","Exército Revolucionário","Mera Mera no Mi"],
["Trafalgar Law","One Piece","M","Preto","Humano",2008,"Arquipélago Sabaody","Piratas Heart","Ope Ope no Mi"],["Shanks","One Piece","M","Vermelho","Humano",1999,"East Blue","Piratas do Ruivo","Haki do Conquistador"],
["Barba Branca","One Piece","M","Branco","Humano",2003,"Arco de Jaya","Piratas do Barba Branca","Gura Gura no Mi"],["Kaido","One Piece","M","Preto","Humano",2016,"Arco de Zou","Piratas das Feras","Uo Uo no Mi Seiryu"],
["Big Mom","One Piece","F","Rosa","Humano",2012,"Ilha dos Homens-Peixe","Piratas da Big Mom","Soru Soru no Mi"],["Barba Negra","One Piece","M","Preto","Humano",2003,"Arco de Jaya","Piratas do Barba Negra","Yami Yami / Gura Gura"],
["Dracule Mihawk","One Piece","M","Preto","Humano",1999,"East Blue — Baratie","Shichibukai","Espada Yoru"],["Boa Hancock","One Piece","F","Preto","Humano",2009,"Amazon Lily","Piratas Kuja","Mero Mero no Mi"],
["Monkey D. Garp","One Piece","M","Cinza","Humano",2001,"Pós-Alabasta","Marinha","Punho / Haki"],["Buggy","One Piece","M","Azul","Humano",1999,"East Blue","Cross Guild","Bara Bara no Mi"],
// Dragon Ball Clássico / Z / GT / Super (sem Daima)
["Goku","Dragon Ball","M","Preto","Saiyajin",1986,"Busca pelas Esferas do Dragão","Guerreiros Z","Kamehameha"],["Vegeta","Dragon Ball Z","M","Preto","Saiyajin",1989,"Saga dos Saiyajins","Guerreiros Z","Galick Ho"],
["Gohan","Dragon Ball Z","M","Preto","Saiyajin",1989,"Saga dos Saiyajins","Guerreiros Z","Masenko"],["Piccolo","Dragon Ball Z","M","Careca","Namekuseijin",1988,"23º Torneio de Artes Marciais","Guerreiros Z","Makankosappo"],
["Bulma","Dragon Ball","F","Azul","Humano",1986,"Busca pelas Esferas do Dragão","Corporação Cápsula","Gênio inventora"],["Mestre Kame","Dragon Ball","M","Careca","Humano",1986,"Busca pelas Esferas do Dragão","Escola Tartaruga","Kamehameha"],
["Kuririn","Dragon Ball","M","Careca","Humano",1986,"21º Torneio de Artes Marciais","Guerreiros Z","Kienzan"],["Yamcha","Dragon Ball","M","Preto","Humano",1986,"Busca pelas Esferas do Dragão","Guerreiros Z","Roga Fufu Ken"],
["Tenshinhan","Dragon Ball","M","Careca","Humano",1987,"22º Torneio de Artes Marciais","Guerreiros Z","Kikoho"],["Freeza","Dragon Ball Z","M","Careca","Alienígena",1990,"Saga de Freeza — Namekusei","Força Freeza","Death Beam"],
["Cell","Dragon Ball Z","M","Careca","Androide",1992,"Saga dos Androides/Cell","Androides do Dr. Gero","Absorção"],["Majin Boo","Dragon Ball Z","M","Careca","Majin",1994,"Saga de Majin Boo","—","Transformar em doce"],
["Trunks","Dragon Ball Z","M","Roxo","Saiyajin",1991,"Saga dos Androides","Guerreiros Z","Espada / Burning Attack"],["Goten","Dragon Ball Z","M","Preto","Saiyajin",1993,"Saga de Majin Boo","Guerreiros Z","Kamehameha"],
["Androide 18","Dragon Ball Z","F","Loiro","Androide",1992,"Saga dos Androides","Guerreiros Z","Energia infinita"],["Androide 17","Dragon Ball Z","M","Preto","Androide",1992,"Saga dos Androides","Guerreiros Z","Barreira de energia"],
["Broly","Dragon Ball Super","M","Preto","Saiyajin",1993,"Filme — O Lendário Super Saiyajin","—","Poder lendário"],["Beerus","Dragon Ball Super","M","Roxo","Deus",2013,"Filme — A Batalha dos Deuses","Deuses da Destruição","Hakai"],
["Whis","Dragon Ball Super","M","Branco","Anjo",2013,"Filme — A Batalha dos Deuses","Anjos","Ultra Instinto"],["Goku Black","Dragon Ball Super","M","Preto","Saiyajin",2016,"Arco de Goku Black","—","Foice de ki"],
["Jiren","Dragon Ball Super","M","Careca","Alienígena",2017,"Torneio do Poder","Tropas do Orgulho","Poder bruto"],["Pan","Dragon Ball GT","F","Preto","Saiyajin",1996,"Dragon Ball GT — Esferas Negras","Guerreiros Z","Voo / Ki"],
["Goku GT","Dragon Ball GT","M","Preto","Saiyajin",1996,"Dragon Ball GT — Esferas Negras","Guerreiros Z","Kamehameha x10"],["Baby","Dragon Ball GT","M","Branco","Alienígena",1996,"Saga de Baby (GT)","Tsufurujins","Possessão"],
["Shenlong","Dragon Ball","M","Verde","Dragão",1986,"Busca pelas Esferas do Dragão","Esferas do Dragão","Realizar desejos"],["Mr. Satan","Dragon Ball Z","M","Preto","Humano",1992,"Saga de Cell — Cell Games","—","—"],
// Demon Slayer
["Tanjiro Kamado","Demon Slayer","M","Vermelho","Humano",2019,"Seleção Final","Caçadores de Onis","Respiração da Água"],["Nezuko Kamado","Demon Slayer","F","Preto","Oni",2019,"Seleção Final","—","Explosão de sangue"],
["Zenitsu Agatsuma","Demon Slayer","M","Loiro","Humano",2019,"Mansão Tsuzumi","Caçadores de Onis","Respiração do Trovão"],["Inosuke Hashibira","Demon Slayer","M","Azul","Humano",2019,"Mansão Tsuzumi","Caçadores de Onis","Respiração da Fera"],
["Giyu Tomioka","Demon Slayer","M","Preto","Humano",2019,"Seleção Final","Hashira","Respiração da Água"],["Kyojuro Rengoku","Demon Slayer","M","Loiro","Humano",2019,"Reunião dos Hashira","Hashira","Respiração das Chamas"],
["Shinobu Kocho","Demon Slayer","F","Roxo","Humano",2019,"Montanha Natagumo","Hashira","Veneno"],["Muzan Kibutsuji","Demon Slayer","M","Preto","Oni",2019,"Asakusa","Onis / Doze Kizuki","Sangue demoníaco"],
["Akaza","Demon Slayer","M","Rosa","Oni",2020,"Filme — Trem Infinito","Doze Kizuki","Arte demoníaca marcial"],["Tengen Uzui","Demon Slayer","M","Branco","Humano",2021,"Distrito do Entretenimento","Hashira","Respiração do Som"],
["Mitsuri Kanroji","Demon Slayer","F","Rosa","Humano",2019,"Reunião dos Hashira","Hashira","Respiração do Amor"],["Muichiro Tokito","Demon Slayer","M","Preto","Humano",2019,"Reunião dos Hashira","Hashira","Respiração da Névoa"],
// Berserk / Vinland Saga / Chainsaw Man
["Guts","Berserk","M","Preto","Humano",1997,"Era de Ouro","Bando do Falcão","Dragonslayer"],["Griffith","Berserk","M","Branco","Humano",1997,"Era de Ouro","Bando do Falcão","Mão de Deus"],
["Casca","Berserk","F","Preto","Humano",1997,"Era de Ouro","Bando do Falcão","Espada"],["Puck","Berserk","M","Azul","Elfo",2016,"Arco da Condenação","—","Pó de elfo curativo"],
["Thorfinn","Vinland Saga","M","Loiro","Humano",2019,"Prólogo — Guerra","—","Adagas"],["Askeladd","Vinland Saga","M","Loiro","Humano",2019,"Prólogo — Guerra","Bando do Askeladd","Espada / Estratégia"],
["Canute","Vinland Saga","M","Loiro","Humano",2019,"Invasão da Inglaterra","Dinamarca","—"],["Thors","Vinland Saga","M","Loiro","Humano",2019,"Prólogo — Guerra","Jomsvikings","Força bruta"],
["Denji","Chainsaw Man","M","Loiro","Humano",2022,"Arco de Introdução","Segurança Pública","Motosserra"],["Pochita","Chainsaw Man","M","Laranja","Demônio",2022,"Arco de Introdução","—","Motosserra"],
["Makima","Chainsaw Man","F","Vermelho","Demônio",2022,"Arco de Introdução","Segurança Pública","Controle"],["Power","Chainsaw Man","F","Rosa","Demônio",2022,"Arco do Morcego","Segurança Pública","Sangue"],
["Aki Hayakawa","Chainsaw Man","M","Preto","Humano",2022,"Arco de Introdução","Segurança Pública","Espada / Raposa"],
// Jujutsu / Attack on Titan / Death Note / outros animes
["Yuji Itadori","Jujutsu Kaisen","M","Rosa","Humano",2020,"Arco do Útero Amaldiçoado","Escola Jujutsu","Black Flash"],["Megumi Fushiguro","Jujutsu Kaisen","M","Preto","Humano",2020,"Arco do Útero Amaldiçoado","Escola Jujutsu","Dez Sombras"],
["Nobara Kugisaki","Jujutsu Kaisen","F","Laranja","Humano",2020,"Arco do Útero Amaldiçoado","Escola Jujutsu","Boneco de palha"],["Satoru Gojo","Jujutsu Kaisen","M","Branco","Humano",2020,"Arco do Útero Amaldiçoado","Escola Jujutsu","Infinito / Roxo"],
["Ryomen Sukuna","Jujutsu Kaisen","M","Rosa","Maldição",2020,"Arco do Útero Amaldiçoado","Maldições","Cortar / Desmantelar"],["Eren Yeager","Attack on Titan","M","Castanho","Humano",2013,"Queda de Shiganshina","Tropa de Exploração","Titã de Ataque"],
["Mikasa Ackerman","Attack on Titan","F","Preto","Humano",2013,"Queda de Shiganshina","Tropa de Exploração","Lâminas / DMT"],["Levi Ackerman","Attack on Titan","M","Preto","Humano",2013,"Queda de Shiganshina","Tropa de Exploração","Corte giratório"],
["Armin Arlert","Attack on Titan","M","Loiro","Humano",2013,"Queda de Shiganshina","Tropa de Exploração","Titã Colossal"],["Light Yagami","Death Note","M","Castanho","Humano",2006,"Arco de L","—","Death Note"],
["L","Death Note","M","Preto","Humano",2006,"Arco de L","—","Dedução"],["Ryuk","Death Note","M","Preto","Shinigami",2006,"Arco de L","Shinigami","Death Note"],
["Edward Elric","Fullmetal Alchemist","M","Loiro","Humano",2003,"Arco de Liore","Alquimistas Estatais","Alquimia"],["Alphonse Elric","Fullmetal Alchemist","M","Careca","Armadura",2003,"Arco de Liore","—","Alquimia"],
["Gon Freecss","Hunter x Hunter","M","Verde","Humano",1999,"Exame Hunter","Hunters","Jajanken"],["Killua Zoldyck","Hunter x Hunter","M","Branco","Humano",1999,"Exame Hunter","Família Zoldyck","Eletricidade"],
["Hisoka","Hunter x Hunter","M","Rosa","Humano",1999,"Exame Hunter","Trupe Fantasma","Bungee Gum"],["Izuku Midoriya","My Hero Academia","M","Verde","Humano",2016,"Exame de Admissão da U.A.","U.A. / Classe 1-A","One For All"],
["Katsuki Bakugo","My Hero Academia","M","Loiro","Humano",2016,"Exame de Admissão da U.A.","U.A. / Classe 1-A","Explosões"],["All Might","My Hero Academia","M","Loiro","Humano",2016,"Exame de Admissão da U.A.","Heróis profissionais","One For All"],
["Ichigo Kurosaki","Bleach","M","Laranja","Humano",2004,"Arco do Shinigami Substituto","Shinigami substituto","Getsuga Tensho"],["Rukia Kuchiki","Bleach","F","Preto","Shinigami",2004,"Arco do Shinigami Substituto","Sociedade das Almas","Sode no Shirayuki"],
["Saitama","One Punch Man","M","Careca","Humano",2015,"Arco da Associação de Heróis","Associação de Heróis","Soco sério"],["Genos","One Punch Man","M","Loiro","Ciborgue",2015,"Arco da Associação de Heróis","Associação de Heróis","Incineradores"],
["Shinji Ikari","Evangelion","M","Castanho","Humano",1995,"Ataque do Anjo","NERV","EVA-01"],["Rei Ayanami","Evangelion","F","Azul","Humano",1995,"Ataque do Anjo","NERV","EVA-00"],
["Asuka Langley","Evangelion","F","Laranja","Humano",1995,"Ataque do Anjo","NERV","EVA-02"],["Spike Spiegel","Cowboy Bebop","M","Verde","Humano",1998,"Asteroid Blues","Bebop","Jeet Kune Do / Pistola"],
["Pikachu","Pokémon","M","Amarelo","Pokémon",1997,"Liga Índigo","—","Choque do Trovão"],["Ash Ketchum","Pokémon","M","Preto","Humano",1997,"Liga Índigo","Treinadores Pokémon","—"],
["Charizard","Pokémon","M","Laranja","Pokémon",1998,"Liga Índigo","—","Lança-chamas"],["Yugi Muto","Yu-Gi-Oh!","M","Roxo","Humano",2000,"Reino dos Duelistas","—","Faraó / Duelos"],
["Seiya de Pégaso","Cavaleiros do Zodíaco","M","Castanho","Humano",1986,"Guerra Galáctica","Cavaleiros de Bronze","Meteoro de Pégaso"],["Shiryu de Dragão","Cavaleiros do Zodíaco","M","Preto","Humano",1986,"Guerra Galáctica","Cavaleiros de Bronze","Cólera do Dragão"],
["Sailor Moon","Sailor Moon","F","Loiro","Humano",1992,"Reino Sombrio","Sailor Senshi","Tiara lunar"],["Inuyasha","Inuyasha","M","Branco","Meio-youkai",2000,"Arco da Joia de Quatro Almas","—","Tessaiga"],
["Asta","Black Clover","M","Cinza","Humano",2017,"Exame dos Cavaleiros Mágicos","Touros Negros","Anti-magia"],["Natsu Dragneel","Fairy Tail","M","Rosa","Humano",2009,"Arco de Macao","Fairy Tail","Fogo do Dragão"],
["Jotaro Kujo","JoJo's Bizarre Adventure","M","Preto","Humano",2014,"Stardust Crusaders","—","Star Platinum"],["Dio Brando","JoJo's Bizarre Adventure","M","Loiro","Vampiro",2012,"Phantom Blood","—","The World"],
["Gintoki Sakata","Gintama","M","Branco","Humano",2006,"Arco de Introdução","Yorozuya","Espada de madeira"],["Anya Forger","Spy x Family","F","Rosa","Humano",2022,"Operação Strix","Família Forger","Leitura de mentes"],
["Frieren","Frieren","F","Branco","Elfo",2023,"Jornada após o Rei Demônio","Grupo do Herói","Magia"],["Sung Jinwoo","Solo Leveling","M","Preto","Humano",2024,"Arco da Masmorra Dupla","Caçadores","Monarca das Sombras"],
["Mob","Mob Psycho 100","M","Preto","Humano",2016,"Arco da Introdução","—","Poder psíquico"],["Lelouch Lamperouge","Code Geass","M","Preto","Humano",2006,"Arco de Shinjuku","Cavaleiros Negros","Geass"],
// Desenhos / Cartoon
["Bob Esponja","Bob Esponja","M","Amarelo","Esponja",1999,"Fenda do Biquíni","Siri Cascudo","Hambúrguer de siri"],["Patrick Estrela","Bob Esponja","M","Rosa","Estrela-do-mar",1999,"Fenda do Biquíni","—","—"],
["Lula Molusco","Bob Esponja","M","Verde","Polvo",1999,"Fenda do Biquíni","Siri Cascudo","Clarinete"],["Finn","Hora de Aventura","M","Loiro","Humano",2010,"Terra de Ooo","—","Espada"],
["Jake","Hora de Aventura","M","Amarelo","Cachorro",2010,"Terra de Ooo","—","Esticar o corpo"],["Marceline","Hora de Aventura","F","Preto","Vampiro",2010,"Terra de Ooo","—","Vampira / Baixo"],
["Mordecai","Apenas um Show","M","Azul","Pássaro",2010,"Parque","Parque","—"],["Rigby","Apenas um Show","M","Castanho","Guaxinim",2010,"Parque","Parque","—"],
["Steven Universo","Steven Universo","M","Preto","Humano",2013,"Crystal Gems","Crystal Gems","Escudo"],["Garnet","Steven Universo","F","Preto","Gem",2013,"Crystal Gems","Crystal Gems","Manoplas / Visão futura"],
["Dipper Pines","Gravity Falls","M","Castanho","Humano",2012,"Gravity Falls","—","Diário 3"],["Mabel Pines","Gravity Falls","F","Castanho","Humano",2012,"Gravity Falls","—","—"],
["Rick Sanchez","Rick and Morty","M","Azul","Humano",2013,"Piloto","—","Pistola de portais"],["Morty Smith","Rick and Morty","M","Castanho","Humano",2013,"Piloto","—","—"],
["Homer Simpson","Os Simpsons","M","Careca","Humano",1987,"Curtas dos Simpsons","Família Simpson","—"],["Bart Simpson","Os Simpsons","M","Amarelo","Humano",1987,"Curtas dos Simpsons","Família Simpson","Estilingue"],
["Ben Tennyson","Ben 10","M","Castanho","Humano",2005,"E Então Eram 10","—","Omnitrix"],["Florzinha","As Meninas Superpoderosas","F","Laranja","Humano",1998,"Townsville","Meninas Superpoderosas","Voo / Força"],
["Lindinha","As Meninas Superpoderosas","F","Loiro","Humano",1998,"Townsville","Meninas Superpoderosas","Voo / Força"],["Docinho","As Meninas Superpoderosas","F","Preto","Humano",1998,"Townsville","Meninas Superpoderosas","Voo / Força"],
["Scooby-Doo","Scooby-Doo","M","Castanho","Cachorro",1969,"Mistério S.A.","Mistério S/A","Faro"],["Salsicha","Scooby-Doo","M","Castanho","Humano",1969,"Mistério S.A.","Mistério S/A","—"],
["Tom","Tom e Jerry","M","Cinza","Gato",1940,"Curta clássico","—","Armadilhas"],["Jerry","Tom e Jerry","M","Castanho","Rato",1940,"Curta clássico","—","Esperteza"],
["Pernalonga","Looney Tunes","M","Cinza","Coelho",1940,"Curta clássico","Looney Tunes","Esperteza"],["Patolino","Looney Tunes","M","Preto","Pato",1937,"Curta clássico","Looney Tunes","—"],
["Pica-Pau","Pica-Pau","M","Vermelho","Pássaro",1940,"Curta clássico","—","Bicadas"],["Dexter","O Laboratório de Dexter","M","Laranja","Humano",1996,"Laboratório","—","Invenções"],
["Coragem","Coragem, o Cão Covarde","M","Rosa","Cachorro",1999,"Lugar Nenhum","—","Coragem"],["Mônica","Turma da Mônica","F","Preto","Humano",1963,"Tirinhas clássicas","Turma da Mônica","Sansão / Força"],
["Cebolinha","Turma da Mônica","M","Preto","Humano",1960,"Tirinhas clássicas","Turma da Mônica","Planos infalíveis"],["Cascão","Turma da Mônica","M","Preto","Humano",1961,"Tirinhas clássicas","Turma da Mônica","—"],
["Magali","Turma da Mônica","F","Preto","Humano",1964,"Tirinhas clássicas","Turma da Mônica","Apetite"],["Mickey Mouse","Disney","M","Preto","Rato",1928,"Steamboat Willie","Disney","—"],
["Pato Donald","Disney","M","Branco","Pato",1934,"A Galinha Sábia","Disney","—"],["Pateta","Disney","M","Preto","Cachorro",1932,"Mickey's Revue","Disney","—"],
["Gumball","O Incrível Mundo de Gumball","M","Azul","Gato",2011,"Elmore","—","—"],["Darwin","O Incrível Mundo de Gumball","M","Laranja","Peixe",2011,"Elmore","—","—"],
["Timmy Turner","Os Padrinhos Mágicos","M","Castanho","Humano",2001,"Padrinhos Mágicos","—","Padrinhos mágicos"],["Danny Phantom","Danny Phantom","M","Branco","Fantasma",2004,"Amity Park","—","Poderes fantasma"],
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
  "Naruto Uzumaki": "\\\"Eu não vou fugir, eu nunca volto atrás na minha palavra. Esse é o meu jeito ninja!\\\"",
  "Sasuke Uchiha": "\\\"Eu fechei meus olhos há muito tempo. Meu único objetivo está na escuridão.\\\"",
  "Kakashi Hatake": "\\\"No mundo ninja, quem quebra as regras é lixo. Mas quem abandona os amigos é pior que lixo.\\\"",
  "Itachi Uchiha": "\\\"As pessoas vivem presas ao que aceitam como verdade. Isso é o que chamam de realidade.\\\"",
  "Madara Uchiha": "\\\"Quando um homem aprende a amar, ele precisa suportar o risco do ódio.\\\"",
  "Monkey D. Luffy": "\\\"Se você não arriscar sua vida, não pode criar um futuro!\\\"",
  "Roronoa Zoro": "\\\"Se eu não conseguir proteger nem o sonho do meu capitão, qualquer ambição minha é só conversa.\\\"",
  "Sanji": "\\\"Um cozinheiro que desperdiça comida não merece ser chamado de cozinheiro.\\\"",
  "Goku": "\\\"Eu sou a esperança do universo. Eu sou a resposta a todos os seres vivos que clamam por paz.\\\"",
  "Vegeta": "\\\"Eu sou o príncipe de todos os Saiyajins!\\\"",
  "Freeza": "\\\"Vocês, macacos, nunca aprendem.\\\"",
  "Tanjiro Kamado": "\\\"Não importa quantas pessoas você tire de mim, eu nunca vou desistir!\\\"",
  "Kyojuro Rengoku": "\\\"Envelhecer e morrer é a beleza da criatura efêmera chamada humano.\\\"",
  "Satoru Gojo": "\\\"Não se preocupe, eu sou o mais forte.\\\"",
  "Eren Yeager": "\\\"Se você vencer, vive. Se perder, morre. Se não lutar, não pode vencer!\\\"",
  "Levi Ackerman": "\\\"A única coisa que temos permissão de fazer é acreditar que não nos arrependeremos da escolha que fizemos.\\\"",
  "Light Yagami": "\\\"Este mundo está podre, e quem está apodrecendo ele são as pessoas.\\\"",
  "L": "\\\"Eu sou a justiça!\\\"",
  "Edward Elric": "\\\"Uma lição sem dor não tem sentido. É preciso sacrificar algo para conseguir algo em troca.\\\"",
  "Saitama": "\\\"Eu sou apenas um herói por diversão.\\\"",
  "Denji": "\\\"Eu só quero comer comida boa e viver uma vida normal!\\\"",
  "Guts": "\\\"Se você encontrar Deus, diga a ele para me deixar em paz.\\\"",
  "Bob Esponja": "\\\"Estou pronto! Estou pronto!\\\"",
  "Homer Simpson": "\\\"D'oh!\\\"",
  "Rick Sanchez": "\\\"Wubba lubba dub dub!\\\"",
  "Pernalonga": "\\\"E aí, velhinho?\\\"",
  "All Might": "\\\"Está tudo bem agora. Por quê? Porque eu estou aqui!\\\"",
  "Askeladd": "\\\"Um homem que não consegue proteger nada não merece nada.\\\"",
  "Barba Branca": "\\\"O One Piece existe!\\\"",
  "Cell": "\\\"Eu sou o ser perfeito!\\\"",
  "Gaara": "\\\"Eu só luto por mim mesmo e amo apenas a mim mesmo.\\\"",
  "Gohan": "\\\"Eu não gosto de lutar... mas não vou deixar você machucar quem eu amo!\\\"",
  "Griffith": "\\\"Eu decidi que serei o rei deste país.\\\"",
  "Hashirama Senju": "\\\"As pessoas desta aldeia são diferentes da tua aldeia normal. Mesmo que isso signifique morrer, não há um único de nós que venderia um camarada.\\\"",
  "Ichigo Kurosaki": "\\\"Eu não luto porque acho que posso vencer. Luto porque preciso vencer.\\\"",
  "Izuku Midoriya": "\\\"Se eu não me mover agora, não serei o herói que quero ser!\\\"",
  "Jiraiya": "\\\"A medida de um shinobi não é como ele vive, mas como ele morre.\\\"",
  "Makima": "\\\"Todos os demônios nascem com um nome. Quanto mais temido o nome, mais poderoso o demônio.\\\"",
  "Minato Namikaze": "\\\"Enquanto eu respirar, ninguém tocará na minha família.\\\"",
  "Muzan Kibutsuji": "\\\"Eu sou um ser perfeito, o mais próximo da perfeição.\\\"",
  "Nami": "\\\"A vida é como um lápis que certamente vai acabar, mas deixará a beleza da escrita.\\\"",
  "Nico Robin": "\\\"Eu quero viver! Levem-me com vocês para o mar!\\\"",
  "Pain": "\\\"Aqueles que não conhecem a dor nunca entenderão a verdadeira paz.\\\"",
  "Piccolo": "\\\"Obrigado por me ensinar o que é ter um amigo, Gohan.\\\"",
  "Portgas D. Ace": "\\\"Obrigado por me amarem!\\\"",
  "Rock Lee": "\\\"Um ninja que não sabe usar ninjutsu ou genjutsu ainda pode ser um grande ninja!\\\"",
  "Ryomen Sukuna": "\\\"Você é forte. Não se esqueça disso.\\\"",
  "Shanks": "\\\"Você pode derramar bebida em mim, pode até cuspir. Mas nunca machuque um amigo meu.\\\"",
  "Thorfinn": "\\\"Eu não tenho inimigos.\\\"",
  "Tony Tony Chopper": "\\\"Eu quero ser um médico que pode curar qualquer doença!\\\"",
  "Usopp": "\\\"Um homem deve viver sem arrependimentos!\\\"",
  "Yuji Itadori": "\\\"Eu quero que as pessoas tenham uma morte apropriada.\\\""
};


const EMOJIS = {
  "Naruto Uzumaki": "🍥🦊🍜", "Sasuke Uchiha": "⚡👁️🐍", "Kakashi Hatake": "📖🐶⚡",
  "Itachi Uchiha": "🐦‍⬛👁️🔥", "Gaara": "🏜️🦝❤️", "Monkey D. Luffy": "👒🏴‍☠️🍖",
  "Roronoa Zoro": "⚔️⚔️⚔️🍶", "Sanji": "🦵🔥👨‍🍳", "Nami": "🍊⛈️🗺️",
  "Tony Tony Chopper": "\"Eu quero ser um médico que pode curar qualquer doença!\"", "Brook": "💀🎻☕", "Goku": "🐉☁️💥",
  "Vegeta": "👑💥😤", "Piccolo": "🟢👂🧘", "Freeza": "👽💜🌌", "Majin Boo": "🍬🩷😋",
  "Tanjiro Kamado": "🌊🎴👺", "Nezuko Kamado": "🎋👹💤", "Zenitsu Agatsuma": "⚡😱💤",
  "Inosuke Hashibira": "🐗⚔️⚔️", "Satoru Gojo": "🕶️♾️🤞", "Yuji Itadori": "👊🩸🐯",
  "Eren Yeager": "🧱👹🗝️", "Levi Ackerman": "🧹⚔️☕", "Denji": "🪚🐶🍞",
  "Guts": "🗡️🌑🐺", "Saitama": "👨‍🦲👊🥚", "Pikachu": "⚡🐭🔴",
  "Bob Esponja": "🧽🍔🌊", "Homer Simpson": "🍩🍺🛋️", "Rick Sanchez": "🧪🌀🍺",
  "Ben Tennyson": "⌚👽💚", "Scooby-Doo": "🐶🔍🍪", "Mônica": "🐰🔴💪",
};


// Avatar desenhado de cada personagem (SVG gerado: cabelo, cor, tipo)
const HAIR_HEX = { Preto:"#1f2937", Loiro:"#facc15", Rosa:"#f9a8d4", Cinza:"#9ca3af", Branco:"#f8fafc",
  Vermelho:"#dc2626", Castanho:"#92400e", Azul:"#2563eb", Laranja:"#f97316", Verde:"#16a34a",
  Roxo:"#7c3aed", Amarelo:"#fde047", Careca:null };
const avatar = c => {
  const hair = HAIR_HEX[c[3]] || "#374151";
  const seed = [...c[0]].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const bg = ["#0ea5e9","#f97316","#22c55e","#eab308","#ec4899","#6366f1"][seed % 6];
  const skin = c[4] === "Namekuseijin" || c[4] === "Majin" ? "#86efac" : c[4] === "Esqueleto" ? "#f8fafc" : "#fcd9b8";
  const long = c[2] === "F";
  const hairShape = !hair ? "" : long
    ? `<path d="M18 78 V38 Q18 12 43 12 Q68 12 68 38 V78 H56 V42 Q56 26 43 26 Q30 26 30 42 V78 Z" fill="${hair}"/>`
    : `<path d="M22 40 L28 16 L36 30 L43 10 L50 30 L58 16 L64 40 Q64 24 43 24 Q22 24 22 40Z" fill="${hair}"/>`;
  const ears = /Animal|Cachorro|Gato|Rato|Coelho|Pato|Pokémon|Dragão|Bijuu|Oni|Demônio/.test(c[4])
    ? `<circle cx="24" cy="20" r="8" fill="${hair || skin}"/><circle cx="62" cy="20" r="8" fill="${hair || skin}"/>` : "";
  const ini = c[0].split(" ").map(w => w[0]).slice(0, 2).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 86 86"><rect width="86" height="86" fill="${bg}"/>${ears}` +
    `<circle cx="43" cy="46" r="24" fill="${skin}"/>${hairShape}` +
    `<circle cx="35" cy="46" r="3" fill="#111827"/><circle cx="51" cy="46" r="3" fill="#111827"/>` +
    `<path d="M36 58 Q43 63 50 58" stroke="#111827" stroke-width="2.5" fill="none" stroke-linecap="round"/>` +
    `<rect x="24" y="70" width="38" height="14" rx="4" fill="rgba(0,0,0,.55)"/>` +
    `<text x="43" y="81" font-size="11" font-weight="bold" fill="#fff" text-anchor="middle" font-family="sans-serif">${ini}</text></svg>`;
  return `<img alt="" width="72" height="72" style="border-radius:8px;display:block;margin:auto" src="data:image/svg+xml;utf8,${encodeURIComponent(svg)}">`;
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
    <p class="dle-clue"></p>
    <p class="dle-msg"></p>
    <div class="dle-table"></div>`;
  root.append(shell);
  const input = shell.querySelector("input"), list = shell.querySelector(".dle-list"),
        msg = shell.querySelector(".dle-msg"), clue = shell.querySelector(".dle-clue"), table = shell.querySelector(".dle-table");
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
    clue.textContent = m === "fruta" ? `🍎 A fruta é: ${FRUITS[target[0]][0]} (${FRUITS[target[0]][1]}). Quem comeu?`
      : m === "tecnica" ? `⚡ A técnica é: ${TECNICAS[target[0]]}. De quem é?`
      : m === "frase" ? `💬 Quem disse: ${FRASES[target[0]]}`
      : m === "emoji" ? `😀 Quem é: ${EMOJIS[target[0]]}` : "";
    msg.textContent = m === "dia" ? "Personagem do dia: boa sorte!" : "Boa sorte!";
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
      table.innerHTML = "<table><thead><tr><th></th><th>Personagem</th><th>Obra</th><th>Gênero</th><th>Cabelo</th><th>Tipo</th><th>Ano</th><th>Arco de estreia</th><th>Afiliação</th><th>Poder</th></tr></thead><tbody></tbody></table>";
    table.querySelector("tbody").insertAdjacentHTML("afterbegin", "<tr>" +
      cell(avatar(g), g[0] === t[0] ? "ok" : "no") + cell(g[0], g[0] === t[0] ? "ok" : "no") + cell(g[1], obraCls) +
      cell(g[2] === "M" ? "Masculino" : "Feminino", g[2] === t[2] ? "ok" : "no") +
      cell(g[3], g[3] === t[3] ? "ok" : "no") +
      cell(g[4], g[4] === t[4] ? "ok" : "no") +
      cell(anoTxt, g[5] === t[5] ? "ok" : "no") +
      cell(g[6] || "—", g[6] === t[6] ? "ok" : "no") +
      cell(g[7] || "—", g[7] === t[7] ? "ok" : "no") +
      cell(g[8] || "—", g[8] === t[8] ? "ok" : "no") + "</tr>");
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
