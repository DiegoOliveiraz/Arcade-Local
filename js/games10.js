/* AnimeDLE — descubra o personagem (estilo DLE) + integração ao portal */
(() => {
"use strict";
const A = window.ArcadeGames;
// [nome, obra, gênero, cabelo, tipo, ano de estreia, arco de estreia]
const CHARS = [
// Naruto Clássico / Shippuden
["Naruto Uzumaki","Naruto Clássico","M","Loiro","Humano",2002,"Prólogo — País das Ondas","Time 7 / Konoha","Rasengan"],["Sasuke Uchiha","Naruto Clássico","M","Preto","Humano",2002,"Prólogo — País das Ondas","Time 7 / Clã Uchiha","Chidori"],
["Sakura Haruno","Naruto Clássico","F","Rosa","Humano",2002,"Prólogo — País das Ondas","Time 7 / Konoha","Força monstruosa"],["Kakashi Hatake","Naruto Clássico","M","Cinza","Humano",2002,"Prólogo — País das Ondas","Time 7 / Konoha","Sharingan / Chidori"],
["Itachi Uchiha","Naruto Clássico","M","Preto","Humano",2003,"Busca por Tsunade","Akatsuki","Tsukuyomi"],["Madara Uchiha","Naruto Shippuden","M","Preto","Humano",2013,"Grande Guerra Ninja","Clã Uchiha","Susanoo"],
["Obito Uchiha","Naruto Shippuden","M","Preto","Humano",2009,"Kakashi Gaiden","Akatsuki","Kamui"],["Jiraiya","Naruto Clássico","M","Branco","Humano",2002,"Exame Chunin","Sannin Lendários","Modo Sábio"],
["Tsunade","Naruto Clássico","F","Loiro","Humano",2003,"Busca por Tsunade","Sannin Lendários","Força / Cura"],["Orochimaru","Naruto Clássico","M","Preto","Humano",2002,"Exame Chunin","Sannin Lendários","Cobras / Edo Tensei"],
["Gaara","Naruto Clássico","M","Vermelho","Humano",2002,"Exame Chunin","Areia / Kazekage","Controle de areia"],["Rock Lee","Naruto Clássico","M","Preto","Humano",2002,"Exame Chunin","Time Guy / Konoha","Taijutsu / Oito Portões"],
["Neji Hyuga","Naruto Clássico","M","Castanho","Humano",2002,"Exame Chunin","Clã Hyuga / Konoha","Byakugan / Juken"],["Hinata Hyuga","Naruto Clássico","F","Azul","Humano",2002,"Exame Chunin","Clã Hyuga / Konoha","Byakugan"],
["Shikamaru Nara","Naruto Clássico","M","Preto","Humano",2002,"Exame Chunin","Time 10 / Konoha","Manipulação de sombras"],["Pain","Naruto Shippuden","M","Laranja","Humano",2007,"Perseguição a Itachi","Akatsuki","Rinnegan"],
["Konan","Naruto Shippuden","F","Azul","Humano",2007,"Perseguição a Itachi","Akatsuki","Papel"],["Deidara","Naruto Shippuden","M","Loiro","Humano",2007,"Resgate do Kazekage","Akatsuki","Argila explosiva"],
["Sasori","Naruto Shippuden","M","Vermelho","Humano",2007,"Resgate do Kazekage","Akatsuki","Marionetes"],["Kisame Hoshigaki","Naruto Clássico","M","Azul","Humano",2003,"Busca por Tsunade","Akatsuki","Samehada / Água"],
["Minato Namikaze","Naruto Clássico","M","Loiro","Humano",2009,"Kakashi Gaiden","Konoha / Hokage","Hiraishin"],["Hashirama Senju","Naruto Clássico","M","Preto","Humano",2003,"Invasão de Konoha","Konoha / Hokage","Mokuton"],
["Kurama","Naruto Clássico","M","Laranja","Bijuu",2002,"Prólogo — País das Ondas","Bijuu","Chakra da Raposa"],["Haku","Naruto Clássico","M","Preto","Humano",2002,"País das Ondas","Zabuza","Hyoton (gelo)"],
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
["Janemba", "Dragon Ball Z", "M", "Careca", "Demônio", 1995, "Filme: O Renascimento da Fusão", "—", "Manipulação da realidade"],
["Cooler", "Dragon Ball Z", "M", "Careca", "Alienígena", 1991, "Filme: O Retorno de Cooler", "Exército de Cooler", "Supernova"],
["Turles", "Dragon Ball Z", "M", "Preto", "Saiyajin", 1990, "Filme: A Árvore do Poder", "Piratas Espaciais", "Fruto da Árvore do Poder"],
["Slug", "Dragon Ball Z", "M", "Careca", "Namekuseijin", 1991, "Filme: O Super Saiyajin Goku", "Exército de Slug", "Gigantificação"],
["Bojack", "Dragon Ball Z", "M", "Laranja", "Alienígena", 1993, "Filme: Batalha nos Dois Mundos", "Piratas Galácticos", "Galactic Buster"],
["Tapion", "Dragon Ball Z", "M", "Vermelho", "Alienígena", 1995, "Filme: O Ataque do Dragão", "Planeta Konats", "Ocarina Mágica"],
["Hirudegarn", "Dragon Ball Z", "M", "Careca", "Demônio", 1995, "Filme: O Ataque do Dragão", "—", "Intangibilidade"],
["Androide 13", "Dragon Ball Z", "M", "Cinza", "Androide", 1992, "Filme: O Retorno dos Androides", "Exército Red Ribbon", "S.S. Deadly Bomber"],
["Garlic Jr.", "Dragon Ball Z", "M", "Careca", "Demônio", 1989, "Filme: Devolva-me Gohan", "—", "Zona da Morte"],
["Bardock", "Dragon Ball Z", "M", "Preto", "Saiyajin", 1990, "Especial: Bardock, o Pai de Goku", "Exército de Freeza", "Riot Javelin"],
["Raditz", "Dragon Ball Z", "M", "Preto", "Saiyajin", 1989, "Saga dos Saiyajins", "Exército de Freeza", "Double Sunday"],
["Nappa", "Dragon Ball Z", "M", "Careca", "Saiyajin", 1989, "Saga dos Saiyajins", "Exército de Freeza", "Bomber DX"],
["Capitão Ginyu", "Dragon Ball Z", "M", "Careca", "Alienígena", 1989, "Saga de Freeza — Namekusei", "Forças Especiais Ginyu", "Troca de Corpo"],
["Zarbon", "Dragon Ball Z", "M", "Verde", "Alienígena", 1989, "Saga de Freeza — Namekusei", "Exército de Freeza", "Transformação Monstruosa"],
["Dodoria", "Dragon Ball Z", "M", "Careca", "Alienígena", 1989, "Saga de Freeza — Namekusei", "Exército de Freeza", "Maximum Buster"],
["Dabura", "Dragon Ball Z", "M", "Careca", "Demônio", 1994, "Saga de Majin Boo", "Reino Demoníaco", "Cuspe Petrificante"],
["Babidi", "Dragon Ball Z", "M", "Careca", "Alienígena", 1994, "Saga de Majin Boo", "—", "Magia de Controle"],
["Vegetto", "Dragon Ball Z", "M", "Preto", "Saiyajin", 1995, "Saga de Majin Boo", "Guerreiros Z", "Espada de Ki"],
["Gogeta", "Dragon Ball Z", "M", "Preto", "Saiyajin", 1995, "Filme: O Renascimento da Fusão", "Guerreiros Z", "Soul Punisher"],
["Gotenks", "Dragon Ball Z", "M", "Preto", "Saiyajin", 1994, "Saga de Majin Boo", "Guerreiros Z", "Fantasmas Kamikaze"],
["Videl", "Dragon Ball Z", "F", "Preto", "Humano", 1993, "Saga de Majin Boo", "Cidade de Satan", "Voo (Bukujutsu)"],
["Chi-Chi", "Dragon Ball", "F", "Preto", "Humano", 1986, "Busca pelas Esferas do Dragão", "Família Son", "Artes Marciais"],
["Androide 16", "Dragon Ball Z", "M", "Laranja", "Androide", 1992, "Saga dos Androides", "Exército Red Ribbon", "Hell's Flash"],
["Rei Piccolo", "Dragon Ball", "M", "Careca", "Namekuseijin", 1988, "Saga do Rei Piccolo", "Clã Demoníaco", "Onda Explosiva Demoníaca"],
["Tao Pai Pai", "Dragon Ball", "M", "Preto", "Humano", 1987, "Saga do Exército Red Ribbon", "Assassino de Aluguel", "Dodonpa"],
["Pilaf", "Dragon Ball", "M", "Careca", "Alienígena", 1986, "Busca pelas Esferas do Dragão", "Gangue Pilaf", "Robôs e Truques"],
["Oolong", "Dragon Ball", "M", "Careca", "Animal", 1986, "Busca pelas Esferas do Dragão", "Família Son", "Transformação"],
["Hit", "Dragon Ball Super", "M", "Careca", "Alienígena", 2016, "Torneio do Universo 6", "Universo 6", "Salto Temporal"],
["Zamasu", "Dragon Ball Super", "M", "Branco", "Deus", 2016, "Saga de Goku Black", "Universo 10", "Lâmina de Ki"],
["Kale", "Dragon Ball Super", "F", "Preto", "Saiyajin", 2017, "Torneio do Poder", "Universo 6", "Super Saiyajin Berserk"],
["Caulifla", "Dragon Ball Super", "F", "Preto", "Saiyajin", 2017, "Torneio do Poder", "Universo 6", "Super Saiyajin 2"],
["Toppo", "Dragon Ball Super", "M", "Branco", "Alienígena", 2017, "Torneio do Poder", "Tropas do Orgulho", "Hakai"],
["Kefla", "Dragon Ball Super", "F", "Preto", "Saiyajin", 2017, "Torneio do Poder", "Universo 6", "Super Saiyajin 2"],
["Paragus", "Dragon Ball Super", "M", "Cinza", "Saiyajin", 2018, "Filme: Dragon Ball Super — Broly", "Exército de Freeza", "Controle do Broly"],
["Meliodas", "Nanatsu no Taizai", "M", "Loiro", "Demônio", 2014, "Introdução dos Pecados", "Sete Pecados Capitais", "Full Counter"],
["Elizabeth Liones", "Nanatsu no Taizai", "F", "Branco", "Deusa", 2014, "Introdução dos Pecados", "Reino de Liones", "Ark"],
["Ban", "Nanatsu no Taizai", "M", "Azul", "Humano", 2014, "Prisão de Baste", "Sete Pecados Capitais", "Snatch"],
["Diane", "Nanatsu no Taizai", "F", "Castanho", "Gigante", 2014, "Floresta dos Sonhos Brancos", "Sete Pecados Capitais", "Creation"],
["King", "Nanatsu no Taizai", "M", "Castanho", "Fada", 2014, "Capital dos Mortos", "Sete Pecados Capitais", "Chastiefol"],
["Gowther", "Nanatsu no Taizai", "M", "Rosa", "Boneco", 2014, "Arco de Vaizel", "Sete Pecados Capitais", "Invasion"],
["Merlin", "Nanatsu no Taizai", "F", "Preto", "Maga", 2014, "Arco de Camelot", "Sete Pecados Capitais", "Infinity"],
["Escanor", "Nanatsu no Taizai", "M", "Laranja", "Humano", 2018, "Dez Mandamentos", "Sete Pecados Capitais", "Sunshine"],
["Hawk", "Nanatsu no Taizai", "M", "Rosa", "Animal", 2014, "Introdução dos Pecados", "Chapéu de Javali", "Transpork"],
["Zeldris", "Nanatsu no Taizai", "M", "Preto", "Demônio", 2018, "Dez Mandamentos", "Dez Mandamentos", "Ominous Nebula"],
["Estarossa", "Nanatsu no Taizai", "M", "Branco", "Demônio", 2018, "Dez Mandamentos", "Dez Mandamentos", "Full Counter"],
["Derieri", "Nanatsu no Taizai", "F", "Loiro", "Demônio", 2018, "Dez Mandamentos", "Dez Mandamentos", "Combo Star"],
["Monspeet", "Nanatsu no Taizai", "M", "Castanho", "Demônio", 2018, "Dez Mandamentos", "Dez Mandamentos", "Hellfire Bird"],
["Arthur Pendragon", "Nanatsu no Taizai", "M", "Laranja", "Humano", 2014, "Arco de Camelot", "Reino de Camelot", "Excalibur"],
];

// Modo estilo Onepiecedle: Fruta do Diabo (só One Piece)
const FRUITS = {
  "Monkey D. Luffy": ["#fcd9b8", "#111827", "<ellipse cx=\"43\" cy=\"27\" rx=\"32\" ry=\"8\" fill=\"#fde68a\"/><path d=\"M27 27 Q29 11 43 11 Q57 11 59 27Z\" fill=\"#fcd34d\"/><rect x=\"27\" y=\"22\" width=\"32\" height=\"5\" fill=\"#dc2626\"/><path d=\"M47 52 l7 7 M54 52 l-7 7\" stroke=\"#92400e\" stroke-width=\"2\"/><path d=\"M33 60 Q43 68 53 60\" stroke=\"#7c2d12\" stroke-width=\"3\" fill=\"#fff\"/>"],
  "Tony Tony Chopper": ["#d6a05a", "#92400e", "<path d=\"M24 22 Q12 14 14 4 M62 22 Q74 14 72 4\" stroke=\"#92400e\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M24 30 Q26 10 43 10 Q60 10 62 30Z\" fill=\"#ec4899\"/><rect x=\"18\" y=\"28\" width=\"50\" height=\"8\" rx=\"4\" fill=\"#ec4899\"/><path d=\"M43 14 v12 M37 20 h12\" stroke=\"#fff\" stroke-width=\"4\"/><circle cx=\"43\" cy=\"53\" r=\"4.5\" fill=\"#2563eb\"/>"],
  "Nico Robin": ["Hana Hana no Mi", "Paramecia"],
  "Brook": ["#f8fafc", null, "<circle cx=\"28\" cy=\"22\" r=\"13\" fill=\"#111827\"/><circle cx=\"43\" cy=\"15\" r=\"14\" fill=\"#111827\"/><circle cx=\"58\" cy=\"22\" r=\"13\" fill=\"#111827\"/><circle cx=\"34\" cy=\"45\" r=\"6.5\" fill=\"#111827\"/><circle cx=\"52\" cy=\"45\" r=\"6.5\" fill=\"#111827\"/><path d=\"M43 50 l-4 8 h8Z\" fill=\"#111827\"/><rect x=\"32\" y=\"60\" width=\"22\" height=\"9\" rx=\"3\" fill=\"#fff\" stroke=\"#9ca3af\"/><path d=\"M37 60 v9 M43 60 v9 M49 60 v9\" stroke=\"#9ca3af\" stroke-width=\"1.5\"/><path d=\"M26 34 l7 6\" stroke=\"#9ca3af\" stroke-width=\"2\"/>"],
  "Portgas D. Ace": ["#fcd9b8", "#111827", "<ellipse cx=\"43\" cy=\"27\" rx=\"30\" ry=\"7\" fill=\"#f97316\"/><path d=\"M28 27 Q30 11 43 11 Q56 11 58 27Z\" fill=\"#f97316\"/><circle cx=\"36\" cy=\"18\" r=\"4\" fill=\"#fff\"/><circle cx=\"50\" cy=\"18\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"27\" cy=\"53\" r=\"1.7\" fill=\"#92400e\"/><circle cx=\"32\" cy=\"56\" r=\"1.7\" fill=\"#92400e\"/><circle cx=\"59\" cy=\"53\" r=\"1.7\" fill=\"#92400e\"/><circle cx=\"54\" cy=\"56\" r=\"1.7\" fill=\"#92400e\"/><circle cx=\"34\" cy=\"72\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"43\" cy=\"75\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"52\" cy=\"72\" r=\"3.5\" fill=\"#dc2626\"/>"],
  "Sabo": ["Mera Mera no Mi", "Logia"],
  "Trafalgar Law": ["#e8c39a", "#111827", "<path d=\"M18 34 Q20 12 43 12 Q66 12 68 34 Q43 26 18 34Z\" fill=\"#f8fafc\"/><circle cx=\"32\" cy=\"20\" r=\"3.5\" fill=\"#111827\"/><circle cx=\"48\" cy=\"16\" r=\"3.5\" fill=\"#111827\"/><circle cx=\"58\" cy=\"24\" r=\"3\" fill=\"#111827\"/><path d=\"M36 62 Q43 68 50 62 L50 70 Q43 75 36 70Z\" fill=\"#111827\"/><circle cx=\"20\" cy=\"52\" r=\"2.5\" fill=\"none\" stroke=\"#facc15\" stroke-width=\"2\"/><circle cx=\"66\" cy=\"52\" r=\"2.5\" fill=\"none\" stroke=\"#facc15\" stroke-width=\"2\"/><path d=\"M29 52 q6 3 12 0 M45 52 q6 3 12 0\" stroke=\"#92400e\" stroke-width=\"1.8\" fill=\"none\"/>"],
  "Kaido": ["#e8c39a", "#111827", "<path d=\"M27 28 Q12 20 15 4 Q27 10 32 22Z\" fill=\"#fde68a\"/><path d=\"M59 28 Q74 20 71 4 Q59 10 54 22Z\" fill=\"#fde68a\"/><path d=\"M18 82 V38 Q18 14 43 14 Q68 14 68 38 V82 H57 V42 Q57 26 43 26 Q29 26 29 42 V82Z\" fill=\"#111827\"/><path d=\"M24 56 Q34 50 43 56 Q52 50 62 56 Q52 63 43 60 Q34 63 24 56Z\" fill=\"#111827\"/><path d=\"M32 64 Q43 84 54 64 L54 78 Q43 86 32 78Z\" fill=\"#111827\"/>"],
  "Big Mom": ["#fde8d8", "#f472b6", "<path d=\"M16 82 V40 Q16 12 43 12 Q70 12 70 40 V82 H58 V42 Q58 25 43 25 Q28 25 28 42 V82Z\" fill=\"#f472b6\"/><path d=\"M24 24 Q43 4 62 24 L62 16 Q43 2 24 16Z\" fill=\"#ec4899\"/><circle cx=\"43\" cy=\"14\" r=\"6\" fill=\"#fff\"/><circle cx=\"41\" cy=\"13\" r=\"1.6\" fill=\"#111827\"/><circle cx=\"45\" cy=\"13\" r=\"1.6\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"60\" rx=\"11\" ry=\"6\" fill=\"#dc2626\"/><path d=\"M28 40 l-5-3 M58 40 l5-3\" stroke=\"#111827\" stroke-width=\"2.5\"/>"],
  "Barba Negra": ["#c98a5a", "#111827", "<path d=\"M20 32 Q43 14 66 32 L66 24 Q43 10 20 24Z\" fill=\"#16a34a\"/><path d=\"M22 54 Q24 84 43 86 Q62 84 64 54 Q54 64 43 63 Q32 64 22 54Z\" fill=\"#111827\"/><rect x=\"34\" y=\"57\" width=\"18\" height=\"7\" rx=\"3\" fill=\"#fff\"/><rect x=\"42\" y=\"57\" width=\"5\" height=\"7\" fill=\"#111827\"/>"],
  "Boa Hancock": ["#fde8d8", "#111827", "<path d=\"M15 84 V38 Q15 10 43 10 Q71 10 71 38 V84 H58 V40 Q58 24 43 24 Q28 24 28 40 V84Z\" fill=\"#111827\"/><path d=\"M27 40 l-6-4 M59 40 l6-4\" stroke=\"#111827\" stroke-width=\"2.5\"/><ellipse cx=\"43\" cy=\"60\" rx=\"6\" ry=\"3\" fill=\"#dc2626\"/><path d=\"M19 52 q-4 10 3 14 M67 52 q4 10-3 14\" stroke=\"#facc15\" stroke-width=\"3\" fill=\"none\"/>"],
  "Buggy": ["#fde8d8", "#2563eb", "<path d=\"M20 36 Q10 52 18 66 M66 36 Q76 52 68 66\" stroke=\"#2563eb\" stroke-width=\"9\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M24 26 Q43 6 62 26 L62 20 Q43 4 24 20Z\" fill=\"#f97316\"/><circle cx=\"43\" cy=\"53\" r=\"8\" fill=\"#dc2626\"/><circle cx=\"40\" cy=\"50\" r=\"2.5\" fill=\"#fca5a5\"/><path d=\"M28 64 Q43 74 58 64\" stroke=\"#dc2626\" stroke-width=\"3.5\" fill=\"none\"/><path d=\"M35 36 l-3-5 M51 36 l3-5\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>"],
  "Barba Branca": ["#fcd9b8", "#f8fafc", "<path d=\"M20 30 Q43 14 66 30 L66 22 Q43 10 20 22Z\" fill=\"#111827\"/><path d=\"M12 52 Q28 40 43 50 Q58 40 74 52 Q58 60 43 57 Q28 60 12 52Z\" fill=\"#f8fafc\"/><path d=\"M30 62 Q43 70 56 62\" stroke=\"#92400e\" stroke-width=\"2\" fill=\"none\"/>"],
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
  "Yuji Itadori": "\\\"Eu quero que as pessoas tenham uma morte apropriada.\\\"",
  "Sakura Haruno": "Tudo que eu fiz até agora foi olhar para as costas de vocês dois... agora é a vez de vocês olharem para as minhas.",
  "Obito Uchiha": "Neste mundo, onde quer que exista luz, também existirão sombras.",
  "Tsunade": "Eu não vou morrer aqui. Sou a neta do Primeiro Hokage e a Quinta Hokage desta aldeia.",
  "Orochimaru": "É divertido ver as coisas se movendo... um moinho que não gira não vale a pena ser olhado.",
  "Neji Hyuga": "Um passarinho preso na gaiola só aprende a abrir a porta usando a própria força.",
  "Hinata Hyuga": "Eu nunca volto atrás na minha palavra... porque esse também é o meu jeito ninja.",
  "Shikamaru Nara": "Às vezes eu queria ser só uma nuvem, flutuando sem rumo e sem preocupação.",
  "Konan": "Ele era a ponte para a paz... e eu serei um dos pilares que sustentam essa ponte.",
  "Deidara": "Minha arte é a beleza de um único instante, que desaparece e nunca se repete.",
  "Sasori": "Arte é algo que dura para sempre, deixando sua beleza para as gerações futuras.",
  "Kisame Hoshigaki": "Um tubarão que para de nadar afunda e morre.",
  "Kurama": "Eu não sou um animal de estimação para ser domado por humanos.",
  "Haku": "Quando uma pessoa tem algo precioso que quer proteger, é aí que ela se torna verdadeiramente forte.",
  "Zabuza Momochi": "Garoto... suas palavras cortam mais fundo do que qualquer lâmina.",
  "Killer Bee": "Yo! Oito caudas, o boi-polvo, quem comanda esse palco sou eu, yeah!",
  "Bulma": "Seu idiota! Você destruiu minha casa de novo! Eu sou um gênio, não uma babá de Saiyajin!",
  "Mestre Kame": "A tartaruga do mar vive mil anos... e eu ainda tenho muito o que ensinar. Kame... Hame...",
  "Kuririn": "Eu posso não ser o mais forte, mas não vou fugir enquanto meus amigos lutam!",
  "Yamcha": "Rouga Fufu Ken! O lobo faminto nunca desiste da presa!",
  "Tenshinhan": "Shin Kikoho! Mesmo que custe minha vida, vou segurar você aqui!",
  "Majin Boo": "Boo vai te transformar em chocolate! Você quer ser chocolate ou biscoito?",
  "Trunks": "Eu vim do futuro para avisar: daqui a três anos, dois androides vão destruir tudo.",
  "Goten": "Pai? Você é meu pai mesmo? O Gohan sempre falava de você!",
  "Androide 18": "Que chato... vocês humanos são tão frágeis. Vou acabar com isso rápido.",
  "Androide 17": "Os humanos e suas armas... eu protejo esta ilha e os animais dela agora.",
  "Broly": "Kakarotto... KAKAROTTO! Meu poder está transbordando!",
  "Beerus": "Antes da destruição, criação. Mas primeiro... onde está o pudim?",
  "Whis": "Oh my! Que delícia! A comida da Terra é realmente incomparável.",
  "Goku Black": "Os mortais são o erro dos deuses. Eu executarei o Plano Zero Mortais.",
  "Jiren": "Força é justiça. Força é o absoluto. Quem não tem força não tem voz.",
  "Pan": "Vovô! Eu também vou lutar! Não me trate como criança!",
  "Goku GT": "Mesmo pequeno assim, meu coração continua o mesmo. Vamos, Shenlong!",
  "Baby": "Saiyajins... vocês destruíram meu povo. Agora sentireis a vingança dos Tsufurujins!",
  "Shenlong": "Diga seu desejo. Qualquer desejo, eu realizarei... dentro dos meus poderes.",
  "Mr. Satan": "Eu, o grande Mr. Satan, salvei o mundo mais uma vez! Aplaudam o campeão!",
  "Janemba": "(grunhidos e risadas infantis enquanto distorce a realidade ao redor)",
  "Cooler": "Meu irmão era um tolo mimado. Eu sou o verdadeiro terror do universo.",
  "Turles": "Coma a fruta da Árvore do Poder e torne-se invencível, como eu!",
  "Slug": "Eu sou o Super Namekuseijin! O universo inteiro se curvará a mim!",
  "Bojack": "A galáxia inteira temia meu nome... e voltará a temer!",
  "Tapion": "Não se aproxime de mim, garoto. Dentro de mim vive um monstro.",
  "Hirudegarn": "(rugido colossal enquanto seu corpo se desfaz em fumaça e reaparece atrás do inimigo)",
  "Androide 13": "O Dr. Gero programou em mim um único objetivo: matar Son Goku.",
  "Garlic Jr.": "Sou imortal! Nem mesmo os deuses podem me matar agora!",
  "Bardock": "Kakarotto... meu filho... vingue nosso povo. Eu vi o futuro... você enfrentará Freeza.",
  "Raditz": "Kakarotto, seu fraco! Você esqueceu sua missão de conquistar este planeta?",
  "Nappa": "Vegeta, posso acabar com eles? Quanto vale o poder de luta dele? É mais de oito mil!",
  "Capitão Ginyu": "Forças Especiais Ginyu, apresentar-se! Agora, a pose da vitória!",
  "Zarbon": "Minha beleza é incomparável... mas minha forma verdadeira é ainda mais terrível.",
  "Dodoria": "Freeza-sama, deixe esses insetos comigo. Vou esmagá-los um a um.",
  "Dabura": "Eu sou o rei do mundo dos demônios. Minha saliva transforma tudo em pedra.",
  "Babidi": "Papai... papai! Majin Boo, obedeça-me! Destrua todos eles!",
  "Vegetto": "Eu sou a fusão de Vegeta e Kakarotto. Pode me chamar de Vegetto.",
  "Gogeta": "Eu não sou Goku nem Vegeta. Eu sou aquele que vai te derrotar.",
  "Gotenks": "O grande Gotenks chegou! Fantasmas Kamikaze, ataquem!",
  "Videl": "Eu sei que você é o Grande Saiyaman, Gohan. Agora me ensine a voar.",
  "Chi-Chi": "Gohan! Nada de lutar, você tem que estudar para ser um grande cientista!",
  "Androide 16": "Goku... eu fui criado para te matar, mas aprendi a amar os pássaros e a natureza.",
  "Rei Piccolo": "O mundo inteiro viverá sob meu reinado de terror eterno!",
  "Tao Pai Pai": "Eu sou o assassino mais caro do mundo. Minha língua já matou um homem.",
  "Pilaf": "As Esferas do Dragão serão minhas e eu governarei o mundo! Shu, Mai, mexam-se!",
  "Oolong": "Eu só queria uma calcinha... é pedir demais para um porquinho?",
  "Hit": "Eu sou um assassino profissional. Meu trabalho termina em um único golpe.",
  "Zamasu": "Os deuses erraram ao criar os mortais. Eu corrigirei esse erro.",
  "Kale": "Onee-san... eu não quero lutar... mas se machucarem você, eu perco o controle!",
  "Caulifla": "Isso é ser Super Saiyajin? Que incrível! Me ensine a ir além!",
  "Toppo": "Justiça! Eu sou o líder das Tropas do Orgulho e não recuarei!",
  "Kefla": "Nós somos a fusão mais forte do Universo 6! Nem o Goku aguenta!",
  "Paragus": "Broly, meu filho... vingaremos o que o Rei Vegeta fez conosco.",
  "Barba Negra": "Os sonhos das pessoas nunca acabam! Zehahahaha!",
  "Big Mom": "Todo mundo tem que sentar à minha mesa... ou pagar o preço!",
  "Boa Hancock": "Não importa o que eu faça, o mundo sempre me perdoa... porque sou linda!",
  "Brook": "Posso ver sua calcinha? ... Yohohoho! Mesmo sem olhos, enxergo a beleza da vida!",
  "Buggy": "Vocês vão ver! O grande Buggy ainda vai brilhar mais que qualquer Yonkou!",
  "Dracule Mihawk": "Você é forte... mas ainda está longe de enxergar o topo do mundo.",
  "Franky": "Não é só construir um navio... é construir o navio dos sonhos que atravessa qualquer mar!",
  "Jinbe": "Não se prenda ao que perdeu. Conte o que ainda lhe resta!",
  "Kaido": "Se for pra morrer, que seja uma morte que o mundo inteiro lembre!",
  "Monkey D. Garp": "Heróis? Não preciso disso. Só quero proteger quem eu amo do meu jeito!",
  "Sabo": "Se eu soubesse que viveria assim, teria fugido daquela casa muito antes!",
  "Trafalgar Law": "Os fracos não escolhem como morrem. Mas eu escolho por quem eu vivo.",
  "Akaza": "\"Os fracos me enojam. Só os fortes merecem continuar vivendo.\"",
  "Aki Hayakawa": "\"Não se aproxime demais de ninguém. Todo mundo que eu conheço acaba morrendo.\"",
  "Alphonse Elric": "\"Mesmo sem um corpo de verdade, eu ainda consigo sentir o que é importante.\"",
  "Anya Forger": "\"Waku waku!\"",
  "Armin Arlert": "\"Quem não consegue abandonar nada não consegue mudar nada.\"",
  "Ash Ketchum": "\"Eu vou ser um Mestre Pokémon!\"",
  "Asta": "\"Mesmo sem magia, eu vou me tornar o Rei Mago!\"",
  "Asuka Langley": "\"Você é um idiota? Eu sou a melhor piloto que existe!\"",
  "Canute": "\"O amor de Deus é a fonte de todo o sofrimento.\"",
  "Casca": "\"Eu queria estar ao lado dele, não apenas ser protegida por ele.\"",
  "Charizard": "\"Raaargh!\" — ele só obedece a quem provar ser digno do seu respeito.",
  "Dio Brando": "\"Você achou que era eu, mas era eu, Dio!\"",
  "Frieren": "\"O que eu deveria ter feito era tentar conhecer melhor as pessoas.\"",
  "Genos": "\"Mestre, por favor, me ensine a ficar forte como você!\"",
  "Gintoki Sakata": "\"A alma de um samurai não pode ser quebrada por algo tão pequeno.\"",
  "Giyu Tomioka": "\"Não dê aos outros o direito de decidir se você vive ou morre.\"",
  "Gon Freecss": "\"Eu quero encontrar meu pai e perguntar por que ele escolheu ser um Caçador em vez de ficar comigo.\"",
  "Hisoka": "\"Amor e ódio são duas faces da mesma moeda.\"",
  "Inosuke Hashibira": "\"Não importa se é forte ou fraco, se é homem ou mulher: lutar é o que importa!\"",
  "Inuyasha": "\"Eu vou me tornar um youkai completo e ninguém vai me parar!\"",
  "Jotaro Kujo": "\"Yare yare daze...\"",
  "Katsuki Bakugo": "\"Se você continuar olhando para baixo, nunca vai me alcançar!\"",
  "Killua Zoldyck": "\"Eu estou tão cansado de matar pessoas... quero apenas ser amigo dele.\"",
  "Lelouch Lamperouge": "\"Se o rei não se mover, seus súditos não o seguirão.\"",
  "Megumi Fushiguro": "\"Eu não sou um herói. Sou um feiticeiro, então salvo pessoas de forma desigual.\"",
  "Mikasa Ackerman": "\"Este mundo é cruel, mas também é muito bonito.\"",
  "Mitsuri Kanroji": "\"Eu entrei para os caçadores para encontrar alguém mais forte que eu e me casar.\"",
  "Mob": "\"Eu não quero usar meus poderes para machucar ninguém.\"",
  "Muichiro Tokito": "\"Se você recuperar suas memórias, vai conseguir fazer muito mais do que imagina.\"",
  "Natsu Dragneel": "\"Estou todo aceso!\"",
  "Nezuko Kamado": "\"Mmm!\" — mesmo sem conseguir falar, ela entra na frente do perigo para proteger o irmão.",
  "Nobara Kugisaki": "\"Eu amo a versão de mim que é bonita e forte.\"",
  "Pikachu": "\"Pika pika!\" — o choque do trovão dele já salvou o treinador mais vezes do que dá para contar.",
  "Pochita": "\"Woof!\" — o demônio motosserra só queria um abraço e uma vida simples ao lado do amigo.",
  "Power": "\"Eu sou a Poderosa Power! Ajoelhem-se diante de mim, humanos!\"",
  "Puck": "\"Eu sou um elfo, e elfos são seres livres que vagam pelo mundo!\"",
  "Rei Ayanami": "\"Se eu morrer, outra pessoa pode me substituir.\"",
  "Rukia Kuchiki": "\"Se você teme a morte, não deveria empunhar uma espada.\"",
  "Ryuk": "\"Humanos são tão... interessantes!\"",
  "Sailor Moon": "\"Pelo poder do Prisma Lunar, vou te punir em nome da Lua!\"",
  "Seiya de Pégaso": "\"Queime, meu cosmo! Meteoro de Pégaso!\"",
  "Shinji Ikari": "\"Eu não devo fugir. Eu não devo fugir. Eu não devo fugir!\"",
  "Shinobu Kocho": "\"É porque ninguém pode se dar bem com demônios que eu criei este veneno.\"",
  "Shiryu de Dragão": "\"Cólera do Dragão! Mesmo que custe a minha vida, protegerei meus amigos.\"",
  "Spike Spiegel": "\"Aquilo que um dia foi, já não é mais.\"",
  "Sung Jinwoo": "\"Erga-se.\"",
  "Tengen Uzui": "\"Eu sou um deus! Você é lixo! Primeiro, grave isso na sua cabecinha.\"",
  "Thors": "\"Um verdadeiro guerreiro não precisa de espada.\"",
  "Yugi Muto": "\"É hora do duelo!\"",
  "Zenitsu Agatsuma": "\"Se você só consegue fazer uma coisa, leve essa única coisa à perfeição.\"",
  "Patrick Estrela": "\"A maionese é um instrumento?\"",
  "Lula Molusco": "\"Eu odeio todo mundo... e principalmente vocês dois.\"",
  "Finn": "\"Hora de aventura! Matemática!\"",
  "Jake": "\"Sugar uma barriga é o primeiro passo para ser meio que bom em alguma coisa.\"",
  "Marceline": "\"Eu sou a Rainha dos Vampiros... mas só quero tocar meu baixo.\"",
  "Mordecai": "\"Cara, a gente tem que arrumar isso antes que o Benson descubra.\"",
  "Rigby": "\"Para de falar! Eu não sou um guaxinim qualquer, tá?\"",
  "Steven Universo": "\"Se cada pork chop fosse perfeita, não existiria cachorro-quente.\"",
  "Garnet": "\"Eu sou uma conversa. Eu sou uma experiência. Eu sou amor.\"",
  "Dipper Pines": "\"Confie em ninguém. É o que o diário diz.\"",
  "Mabel Pines": "\"Eu sou a Mabel! Brilho, suéter e um porco chamado Waddles!\"",
  "Morty Smith": "\"Ah, Rick, eu não sei se isso é uma boa ideia...\"",
  "Bart Simpson": "\"Eu não fui, ninguém me viu, não podem provar nada!\"",
  "Ben Tennyson": "\"Hora de virar herói!\"",
  "Florzinha": "\"Açúcar, tempero e tudo que há de bom... e o Elemento X!\"",
  "Lindinha": "\"Eu posso ser fofa, mas não mexe com as minhas irmãs!\"",
  "Docinho": "\"Quer briga? Então vem, que eu resolvo no soco!\"",
  "Scooby-Doo": "\"Scooby-Dooby-Doo! Cadê meus biscoitos Scooby?\"",
  "Salsicha": "\"Zoinks! Scoob, corre que lá vem o monstro!\"",
  "Tom": "\"*mia furioso perseguindo um ratinho pela casa inteira*\"",
  "Jerry": "\"*guincha rindo enquanto escapa de mais uma armadilha*\"",
  "Patolino": "\"Você é detestável! Isso é guerra!\"",
  "Pica-Pau": "\"Hahaha-haha! Hahaha-haha!\"",
  "Dexter": "\"Dee Dee! Sai do meu laboratório!\"",
  "Coragem": "\"As coisas que eu faço por amor...\"",
  "Mônica": "\"Ninguém me chama de baixinha, gorducha e dentuça!\"",
  "Cebolinha": "\"Eu tenho um plano infalível pala delotal a Mônica!\"",
  "Cascão": "\"Água não! Eu não tomo banho de jeito nenhum!\"",
  "Magali": "\"Alguém falou em comida? Eu aceito, obrigada!\"",
  "Mickey Mouse": "\"Oi, pessoal! Que bom ver vocês!\"",
  "Pato Donald": "\"Ah, que raiva! *resmunga ininteligível*\"",
  "Pateta": "\"Hyuck! Gawrsh, acho que fiz besteira de novo...\"",
  "Gumball": "\"Darwin, eu tenho um plano. Um plano terrível, mas é um plano.\"",
  "Darwin": "\"Eu era um peixinho de estimação e ganhei pernas de tanto amor!\"",
  "Timmy Turner": "\"Cosmo, Wanda, eu desejo...!\"",
  "Danny Phantom": "\"Estou fantasma! Hora de ficar invisível.\"",
  "Meliodas": "Eu vou proteger a Elizabeth, mesmo que para isso eu precise voltar a ser um demônio.",
  "Elizabeth Liones": "Eu não vou mais fugir. Vou lutar ao lado de todos vocês.",
  "Ban": "Elaine, eu juro que um dia eu vou te roubar de volta da morte.",
  "Diane": "Eu não vou deixar ninguém machucar o Capitão!",
  "King": "Mesmo que a Diane não se lembre de mim, eu vou continuar protegendo ela.",
  "Gowther": "Eu quero entender o que é ter um coração.",
  "Merlin": "Para mim, o conhecimento é a magia mais fascinante de todas.",
  "Escanor": "Eu sou aquele que está no topo de todas as raças.",
  "Hawk": "Eu sou o capitão da Ordem dos Cavaleiros de Sobras!",
  "Zeldris": "Eu vou libertar a Gelda, custe o que custar.",
  "Estarossa": "Eu só queria ser forte como o Meliodas.",
  "Derieri": "Não subestime o poder de um dos Dez Mandamentos.",
  "Monspeet": "Derieri, eu sempre estive ao seu lado.",
  "Arthur Pendragon": "Eu vou me tornar um rei digno de Camelot.",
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


// Avatar desenhado de cada personagem (SVG com traços marcantes)
const HAIR_HEX = { Preto:"#1f2937", Loiro:"#facc15", Rosa:"#f9a8d4", Cinza:"#9ca3af", Branco:"#f8fafc",
  Vermelho:"#dc2626", Castanho:"#92400e", Azul:"#2563eb", Laranja:"#f97316", Verde:"#16a34a",
  Roxo:"#7c3aed", Amarelo:"#fde047", Careca:null };
// traços por personagem: [pele, cabelo, extra svg]
const LOOK = {
  "Freeza": ["#f8fafc", null, "<ellipse cx=\"43\" cy=\"28\" rx=\"18\" ry=\"14\" fill=\"#7c3aed\"/><path d=\"M25 34 Q43 44 61 34 L61 40 Q43 50 25 40Z\" fill=\"#e9d5ff\"/><circle cx=\"35\" cy=\"47\" r=\"3.2\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"47\" r=\"3.2\" fill=\"#dc2626\"/><path d=\"M38 60 Q43 57 48 60\" stroke=\"#7c3aed\" stroke-width=\"2\" fill=\"none\"/>"],
  "Goku": ["#fcd9b8", "#111827", '<rect x="24" y="66" width="38" height="20" fill="#f97316"/>'],
  "Vegeta": ["#fcd9b8", "#111827", "<path d=\"M26 38 L34 10 L43 26 L52 10 L60 38 Q52 28 43 34 Q34 28 26 38Z\" fill=\"#111827\"/><path d=\"M28 42 L40 45 M58 42 L46 45\" stroke=\"#111827\" stroke-width=\"3\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"22\" fill=\"#1d4ed8\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"8\" fill=\"#f8fafc\"/>"],
  "Piccolo": ["#4ade80", null, "<path d=\"M21 36 L4 24 L21 50Z\" fill=\"#4ade80\"/><path d=\"M65 36 L82 24 L65 50Z\" fill=\"#4ade80\"/><ellipse cx=\"43\" cy=\"22\" rx=\"17\" ry=\"9\" fill=\"#f8fafc\"/><path d=\"M28 42 Q35 39 40 42 M46 42 Q51 39 58 42\" stroke=\"#14532d\" stroke-width=\"3\" fill=\"none\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#7c3aed\"/>"],
  "Cell": ["#65a30d", null, "<path d=\"M27 32 L20 4 L40 22Z\" fill=\"#365314\"/><path d=\"M59 32 L66 4 L46 22Z\" fill=\"#365314\"/><ellipse cx=\"43\" cy=\"30\" rx=\"13\" ry=\"8\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"3.2\" fill=\"#f472b6\"/><circle cx=\"51\" cy=\"46\" r=\"3.2\" fill=\"#f472b6\"/><path d=\"M36 60 Q43 64 50 60\" stroke=\"#111827\" stroke-width=\"2.5\" fill=\"none\"/>"],
  "Majin Boo": ["#f9a8d4", null, "<path d=\"M43 24 Q50 4 62 8 Q54 14 50 26Z\" fill=\"#f9a8d4\"/><circle cx=\"30\" cy=\"34\" r=\"2.2\" fill=\"#be185d\"/><circle cx=\"43\" cy=\"30\" r=\"2.2\" fill=\"#be185d\"/><circle cx=\"56\" cy=\"34\" r=\"2.2\" fill=\"#be185d\"/><path d=\"M30 44 Q35 41 40 44 M46 44 Q51 41 56 44\" stroke=\"#111827\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"22\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"7\" fill=\"#111827\"/><circle cx=\"43\" cy=\"67\" r=\"3\" fill=\"#facc15\"/>"],
  "Jiren": ["#e7e5e4", null, "<ellipse cx=\"43\" cy=\"42\" rx=\"20\" ry=\"24\" fill=\"#e7e5e4\"/><circle cx=\"35\" cy=\"46\" r=\"3.5\" fill=\"#111827\"/><circle cx=\"51\" cy=\"46\" r=\"3.5\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#dc2626\"/>"],
  "Beerus": ["#a78bfa", null, "<path d=\"M27 32 L18 2 L40 22Z\" fill=\"#a78bfa\"/><path d=\"M59 32 L68 2 L46 22Z\" fill=\"#a78bfa\"/><path d=\"M29 28 L24 10 L37 22Z\" fill=\"#f9a8d4\"/><path d=\"M57 28 L62 10 L49 22Z\" fill=\"#f9a8d4\"/><circle cx=\"35\" cy=\"46\" r=\"3.2\" fill=\"#facc15\"/><circle cx=\"51\" cy=\"46\" r=\"3.2\" fill=\"#facc15\"/><ellipse cx=\"43\" cy=\"56\" rx=\"5\" ry=\"3.5\" fill=\"#7c3aed\"/><rect x=\"26\" y=\"66\" width=\"34\" height=\"20\" fill=\"#1e3a8a\"/><circle cx=\"43\" cy=\"72\" r=\"4\" fill=\"#facc15\"/>"],
  "Broly": ["#fcd9b8", "#111827", "<path d=\"M22 40 L26 12 L36 28 L43 8 L50 28 L60 12 L64 40 Q43 24 22 40Z\" fill=\"#111827\"/><path d=\"M28 44 Q35 41 40 44 M46 44 Q51 41 58 44\" stroke=\"#111827\" stroke-width=\"3\" fill=\"none\"/><ellipse cx=\"43\" cy=\"72\" rx=\"20\" ry=\"13\" fill=\"#365314\"/><rect x=\"30\" y=\"62\" width=\"26\" height=\"8\" rx=\"4\" fill=\"#9ca3af\"/>"],
  "Monkey D. Luffy": ["#fcd9b8", "#111827", '<ellipse cx="43" cy="26" rx="30" ry="8" fill="#fde68a"/><rect x="28" y="14" width="30" height="12" rx="5" fill="#fcd34d"/><rect x="28" y="22" width="30" height="4" fill="#dc2626"/><path d="M30 52 l6 6 M36 52 l-6 6" stroke="#92400e" stroke-width="2"/>'],
  "Roronoa Zoro": ["#e8c39a", "#16a34a", "<path d=\"M51 38 L51 54\" stroke=\"#92400e\" stroke-width=\"2.5\"/><path d=\"M46 46 h10\" stroke=\"#e8c39a\" stroke-width=\"4\"/><circle cx=\"66\" cy=\"52\" r=\"2.5\" fill=\"none\" stroke=\"#facc15\" stroke-width=\"2\"/><circle cx=\"66\" cy=\"58\" r=\"2.5\" fill=\"none\" stroke=\"#facc15\" stroke-width=\"2\"/><circle cx=\"66\" cy=\"64\" r=\"2.5\" fill=\"none\" stroke=\"#facc15\" stroke-width=\"2\"/>"],
  "Sanji": ["#fde8d8", "#facc15", "<path d=\"M19 30 Q43 12 67 30 L67 56 Q56 34 40 32 Q26 30 19 44Z\" fill=\"#facc15\"/><path d=\"M48 40 q6-4 8 2 q1 5-5 4\" stroke=\"#92400e\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"38\" y=\"62\" width=\"14\" height=\"4\" rx=\"2\" fill=\"#f8fafc\" transform=\"rotate(12 45 64)\"/>"],
  "Tony Tony Chopper": ["#fcd9b8", "#92400e", '<rect x="26" y="10" width="34" height="18" rx="8" fill="#ec4899"/><circle cx="43" cy="52" r="4" fill="#2563eb"/>'],
  "Brook": ["#f8fafc", "#111827", '<circle cx="34" cy="45" r="6" fill="#111827"/><circle cx="52" cy="45" r="6" fill="#111827"/>'],
  "Shanks": ["#fcd9b8", "#dc2626", "<path d=\"M18 62 V36 Q18 12 43 12 Q68 12 68 36 V62 H57 V40 Q57 25 43 25 Q29 25 29 40 V62Z\" fill=\"#dc2626\"/><path d=\"M46 38 l9 13 M52 37 l9 13 M58 36 l8 12\" stroke=\"#92400e\" stroke-width=\"2.2\"/><path d=\"M30 62 Q43 70 56 62 L56 67 Q43 74 30 67Z\" fill=\"#dc2626\" opacity=\".55\"/>"],
  "Naruto Uzumaki": ["#fcd9b8", "#facc15", "<rect x=\"21\" y=\"29\" width=\"44\" height=\"10\" fill=\"#2563eb\"/><rect x=\"33\" y=\"30\" width=\"20\" height=\"8\" fill=\"#d1d5db\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#2563eb\"/><path d=\"M23 52 h11 M23 57 h11 M52 52 h11 M52 57 h11\" stroke=\"#92400e\" stroke-width=\"1.8\"/>"],
  "Sasuke Uchiha": ["#f8e3c8", "#111827", "<path d=\"M19 66 L23 32 L32 46 L30 66Z M67 66 L63 32 L54 46 L56 66Z\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"4\" fill=\"#a78bfa\"/>"],
  "Kakashi Hatake": ["#fcd9b8", "#d1d5db", "<path d=\"M20 30 L68 44 L66 58 L22 44Z\" fill=\"#1e3a8a\"/><rect x=\"44\" y=\"38\" width=\"20\" height=\"10\" rx=\"2\" fill=\"#d1d5db\" transform=\"rotate(16 54 43)\"/><path d=\"M20 55 Q43 49 66 55 L63 73 Q43 79 23 73Z\" fill=\"#374151\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#111827\"/>"],
  "Itachi Uchiha": ["#f8e3c8", "#111827", "<path d=\"M17 82 L21 36 L30 50 L28 82Z M69 82 L65 36 L56 50 L58 82Z\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"4\" fill=\"#dc2626\"/><path d=\"M31 53 l-4 10 M55 53 l4 10\" stroke=\"#92400e\" stroke-width=\"2.5\"/><rect x=\"22\" y=\"68\" width=\"42\" height=\"18\" fill=\"#111827\"/><circle cx=\"43\" cy=\"77\" r=\"5\" fill=\"#dc2626\"/>"],
  "Gaara": ["#f8e3c8", "#dc2626", "<circle cx=\"35\" cy=\"46\" r=\"7\" fill=\"none\" stroke=\"#374151\" stroke-width=\"3\"/><circle cx=\"51\" cy=\"46\" r=\"7\" fill=\"none\" stroke=\"#374151\" stroke-width=\"3\"/><circle cx=\"35\" cy=\"46\" r=\"2.5\" fill=\"#16a34a\"/><circle cx=\"51\" cy=\"46\" r=\"2.5\" fill=\"#16a34a\"/><text x=\"26\" y=\"34\" font-size=\"14\" font-weight=\"bold\" fill=\"#dc2626\" font-family=\"sans-serif\">愛</text><path d=\"M24 70 L62 84\" stroke=\"#92400e\" stroke-width=\"6\"/>"],
  "Rock Lee": ["#fcd9b8", "#111827", "<ellipse cx=\"43\" cy=\"27\" rx=\"23\" ry=\"13\" fill=\"#111827\"/><rect x=\"27\" y=\"39\" width=\"14\" height=\"5\" rx=\"2\" fill=\"#111827\"/><rect x=\"45\" y=\"39\" width=\"14\" height=\"5\" rx=\"2\" fill=\"#111827\"/><circle cx=\"35\" cy=\"48\" r=\"3.5\" fill=\"#111827\"/><circle cx=\"51\" cy=\"48\" r=\"3.5\" fill=\"#111827\"/><rect x=\"22\" y=\"66\" width=\"42\" height=\"20\" fill=\"#16a34a\"/>"],
  "Pain": ["#f8e3c8", "#f97316", "<rect x=\"21\" y=\"28\" width=\"44\" height=\"9\" fill=\"#111827\"/><rect x=\"33\" y=\"29\" width=\"20\" height=\"7\" fill=\"#9ca3af\"/><path d=\"M35 32 h16\" stroke=\"#374151\" stroke-width=\"2\"/><circle cx=\"35\" cy=\"46\" r=\"5\" fill=\"#a78bfa\"/><circle cx=\"51\" cy=\"46\" r=\"5\" fill=\"#a78bfa\"/><circle cx=\"35\" cy=\"46\" r=\"2\" fill=\"#4c1d95\"/><circle cx=\"51\" cy=\"46\" r=\"2\" fill=\"#4c1d95\"/><circle cx=\"26\" cy=\"50\" r=\"2\" fill=\"#111827\"/><circle cx=\"60\" cy=\"50\" r=\"2\" fill=\"#111827\"/><circle cx=\"43\" cy=\"54\" r=\"2\" fill=\"#111827\"/><circle cx=\"36\" cy=\"62\" r=\"2\" fill=\"#111827\"/><circle cx=\"50\" cy=\"62\" r=\"2\" fill=\"#111827\"/>"],
  "Tanjiro Kamado": ["#fcd9b8", "#7f1d1d", "<path d=\"M27 31 q5-6 11-4 q-2 6-7 8 q-4-1-4-4Z\" fill=\"#b45309\"/><rect x=\"17\" y=\"43\" width=\"9\" height=\"17\" rx=\"2\" fill=\"#fff7ed\" stroke=\"#7f1d1d\"/><circle cx=\"21.5\" cy=\"49\" r=\"3\" fill=\"#dc2626\"/><rect x=\"60\" y=\"43\" width=\"9\" height=\"17\" rx=\"2\" fill=\"#fff7ed\" stroke=\"#7f1d1d\"/><circle cx=\"64.5\" cy=\"49\" r=\"3\" fill=\"#dc2626\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#14532d\"/><path d=\"M33 70v16M43 70v16M53 70v16M24 78h38\" stroke=\"#111827\" stroke-width=\"3\"/>"],
  "Nezuko Kamado": ["#fde8d8", "#111827", "<path d=\"M18 62 q-3 14 3 22 l7-3 q-5-9-4-19Z M68 62 q3 14-3 22 l-7-3 q5-9 4-19Z\" fill=\"#f97316\"/><circle cx=\"35\" cy=\"46\" r=\"4\" fill=\"#ec4899\"/><circle cx=\"51\" cy=\"46\" r=\"4\" fill=\"#ec4899\"/><rect x=\"29\" y=\"52\" width=\"28\" height=\"11\" rx=\"5\" fill=\"#65a30d\"/><path d=\"M35 52v11M43 52v11M51 52v11\" stroke=\"#365314\" stroke-width=\"2\"/><path d=\"M20 54 q-7 2-8 8 M66 54 q7 2 8 8\" stroke=\"#dc2626\" stroke-width=\"3\" fill=\"none\"/><path d=\"M57 20 l12-7-2 13Z\" fill=\"#ec4899\"/>"],
  "Zenitsu Agatsuma": ["#fcd9b8", "#facc15", '<path d="M22 40 Q43 18 64 40 L64 34 Q43 22 22 34Z" fill="#facc15"/>'],
  "Inosuke Hashibira": ["#fcd9b8", null, "<path d=\"M25 29 L14 8 L38 20Z M61 29 L72 8 L48 20Z\" fill=\"#6b7280\"/><ellipse cx=\"43\" cy=\"45\" rx=\"26\" ry=\"27\" fill=\"#9ca3af\"/><path d=\"M20 35 q23-17 46 0 l-5-13 q-18-9-36 0Z\" fill=\"#4b5563\"/><circle cx=\"34\" cy=\"43\" r=\"4.5\" fill=\"#2563eb\"/><circle cx=\"52\" cy=\"43\" r=\"4.5\" fill=\"#2563eb\"/><ellipse cx=\"43\" cy=\"58\" rx=\"11\" ry=\"7\" fill=\"#f9a8d4\"/><circle cx=\"39\" cy=\"58\" r=\"2\" fill=\"#831843\"/><circle cx=\"47\" cy=\"58\" r=\"2\" fill=\"#831843\"/><path d=\"M27 62 q-4 8 2 12 M59 62 q4 8-2 12\" stroke=\"#f8fafc\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/>"],
  "Guts": ["#e8c39a", "#111827", "<path d=\"M20 39 L24 14 L33 29 L39 9 L46 27 L54 10 L59 29 L67 17 L65 41 Q54 27 43 28 Q29 28 20 39Z\" fill=\"#111827\"/><ellipse cx=\"35\" cy=\"46\" rx=\"5\" ry=\"5.5\" fill=\"#e8c39a\"/><path d=\"M35 35 L35 57\" stroke=\"#7c2d12\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M31 46 q4 2.5 8 0\" stroke=\"#111827\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M38 51 l8 3\" stroke=\"#92400e\" stroke-width=\"1.8\"/><path d=\"M28 39 l11 3 M58 39 l-10 3\" stroke=\"#111827\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M22 72 h42 l-5 14 H27Z\" fill=\"#1f2937\"/><path d=\"M29 72 l14 8 14-8\" stroke=\"#6b7280\" stroke-width=\"3\" fill=\"none\"/>"],
  "Griffith": ["#fde8d8", "#f8fafc", "<path d=\"M17 84 V37 Q17 10 43 10 Q69 10 69 37 V84 H56 V40 Q56 24 43 24 Q30 24 30 40 V84Z\" fill=\"#f8fafc\"/><circle cx=\"35\" cy=\"46\" r=\"3.6\" fill=\"#2563eb\"/><circle cx=\"51\" cy=\"46\" r=\"3.6\" fill=\"#2563eb\"/><path d=\"M24 72 h38 v14 H24Z\" fill=\"#e5e7eb\"/><path d=\"M43 66 l5 8-5 8-5-8Z\" fill=\"#dc2626\"/>"],
  "Denji": ["#fcd9b8", "#facc15", "<path d=\"M20 40 L25 16 L34 29 L42 11 L49 29 L58 15 L66 40 Q54 27 43 28 Q29 28 20 40Z\" fill=\"#facc15\"/><path d=\"M33 57 l4 5 4-5 4 5 4-5 4 5\" stroke=\"#fff\" stroke-width=\"3\" fill=\"none\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#f8fafc\"/><circle cx=\"43\" cy=\"76\" r=\"4\" fill=\"none\" stroke=\"#374151\" stroke-width=\"2.5\"/><path d=\"M43 80v6\" stroke=\"#374151\" stroke-width=\"2.5\"/>"],
  "Pochita": ["#fb923c", null, '<rect x="40" y="8" width="6" height="18" fill="#9ca3af"/><circle cx="35" cy="46" r="3" fill="#111827"/><circle cx="51" cy="46" r="3" fill="#111827"/>'],
  "Satoru Gojo": ["#fde8d8", "#f8fafc", "<path d=\"M20 39 L24 10 L33 27 L40 5 L47 26 L55 7 L61 28 L68 15 L66 40 Q54 28 43 29 Q29 29 20 39Z\" fill=\"#f8fafc\"/><rect x=\"19\" y=\"39\" width=\"48\" height=\"14\" rx=\"7\" fill=\"#111827\"/><path d=\"M24 71 h38 v15 H24Z\" fill=\"#111827\"/>"],
  "Yuji Itadori": ["#fcd9b8", "#f9a8d4", '<path d="M28 54 l6 5 M58 54 l-6 5" stroke="#92400e" stroke-width="2"/>'],
  "Eren Yeager": ["#fcd9b8", "#92400e", "<path d=\"M21 40 Q24 15 43 14 Q62 15 65 40 Q55 27 43 28 Q30 28 21 40Z\" fill=\"#92400e\"/><path d=\"M27 39 l12 4 M59 39 l-12 4\" stroke=\"#451a03\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"35\" cy=\"47\" r=\"3.8\" fill=\"#16a34a\"/><circle cx=\"51\" cy=\"47\" r=\"3.8\" fill=\"#16a34a\"/><path d=\"M35 61 h16\" stroke=\"#7c2d12\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M43 68v7\" stroke=\"#92400e\" stroke-width=\"2\"/><rect x=\"40\" y=\"75\" width=\"6\" height=\"8\" fill=\"#f59e0b\"/>"],
  "Levi Ackerman": ["#f8e3c8", "#111827", "<path d=\"M20 42 Q20 14 43 13 Q66 14 66 42 L60 30 Q43 23 26 30Z\" fill=\"#111827\"/><path d=\"M20 42 v18 h7 V34Z M66 42 v18 h-7 V34Z\" fill=\"#374151\"/><path d=\"M27 41 l12 2 M59 41 l-12 2\" stroke=\"#111827\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M35 61 h16\" stroke=\"#7c2d12\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M34 68 h18 l-4 14 h-10Z\" fill=\"#f8fafc\"/>"],
  "Saitama": ["#fcd9b8", null, "<ellipse cx=\"34\" cy=\"29\" rx=\"10\" ry=\"5\" fill=\"#fff\" opacity=\".65\" transform=\"rotate(-18 34 29)\"/><ellipse cx=\"35\" cy=\"46\" rx=\"5\" ry=\"5\" fill=\"#fcd9b8\"/><ellipse cx=\"51\" cy=\"46\" rx=\"5\" ry=\"5\" fill=\"#fcd9b8\"/><circle cx=\"35\" cy=\"46\" r=\"1.8\" fill=\"#111827\"/><circle cx=\"51\" cy=\"46\" r=\"1.8\" fill=\"#111827\"/><path d=\"M37 60 h12\" stroke=\"#7c2d12\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><path d=\"M20 68 h46 l-4 18 H24Z\" fill=\"#facc15\"/><path d=\"M37 68 h12 v18 H37Z\" fill=\"#f8fafc\"/><circle cx=\"20\" cy=\"78\" r=\"7\" fill=\"#dc2626\"/><circle cx=\"66\" cy=\"78\" r=\"7\" fill=\"#dc2626\"/>"],
  "Pikachu": ["#fde047", null, "<path d=\"M27 29 L12 3 L37 19Z M59 29 L74 3 L49 19Z\" fill=\"#fde047\"/><path d=\"M19 15 L12 3 L25 10Z M67 15 L74 3 L61 10Z\" fill=\"#111827\"/><circle cx=\"35\" cy=\"45\" r=\"4\" fill=\"#111827\"/><circle cx=\"51\" cy=\"45\" r=\"4\" fill=\"#111827\"/><circle cx=\"36.5\" cy=\"43.5\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"52.5\" cy=\"43.5\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"25\" cy=\"55\" r=\"7\" fill=\"#dc2626\"/><circle cx=\"61\" cy=\"55\" r=\"7\" fill=\"#dc2626\"/><path d=\"M40 54 q3 3 6 0\" stroke=\"#7c2d12\" stroke-width=\"2\" fill=\"none\"/><path d=\"M66 72 l12-14-4 12 10-5-14 20 3-12Z\" fill=\"#facc15\" stroke=\"#92400e\"/>"],
  "Bob Esponja": ["#fde047", null, "<rect x=\"16\" y=\"14\" width=\"54\" height=\"56\" rx=\"7\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"26\" r=\"3\" fill=\"#facc15\"/><circle cx=\"62\" cy=\"24\" r=\"2.5\" fill=\"#facc15\"/><circle cx=\"22\" cy=\"50\" r=\"2.5\" fill=\"#facc15\"/><circle cx=\"64\" cy=\"52\" r=\"3\" fill=\"#facc15\"/><circle cx=\"35\" cy=\"40\" r=\"8\" fill=\"#fff\"/><circle cx=\"51\" cy=\"40\" r=\"8\" fill=\"#fff\"/><circle cx=\"35\" cy=\"40\" r=\"4\" fill=\"#38bdf8\"/><circle cx=\"51\" cy=\"40\" r=\"4\" fill=\"#38bdf8\"/><circle cx=\"35\" cy=\"40\" r=\"1.8\" fill=\"#111827\"/><circle cx=\"51\" cy=\"40\" r=\"1.8\" fill=\"#111827\"/><path d=\"M28 54 Q43 64 58 54\" stroke=\"#92400e\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"37\" y=\"58\" width=\"5\" height=\"8\" fill=\"#fff\" stroke=\"#d1d5db\"/><rect x=\"44\" y=\"58\" width=\"5\" height=\"8\" fill=\"#fff\" stroke=\"#d1d5db\"/><rect x=\"16\" y=\"66\" width=\"54\" height=\"5\" fill=\"#fff\"/><path d=\"M43 66 l-4 6 h8Z\" fill=\"#dc2626\"/>"],
  "Homer Simpson": ["#fde047", null, "<path d=\"M36 22 Q40 12 46 18 M44 20 Q50 12 54 18\" stroke=\"#111827\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"35\" cy=\"42\" r=\"8\" fill=\"#fff\"/><circle cx=\"51\" cy=\"42\" r=\"8\" fill=\"#fff\"/><circle cx=\"36\" cy=\"42\" r=\"2\" fill=\"#111827\"/><circle cx=\"50\" cy=\"42\" r=\"2\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"60\" rx=\"15\" ry=\"9\" fill=\"#fde68a\"/><path d=\"M32 60 Q43 66 54 60\" stroke=\"#92400e\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"24\" y=\"70\" width=\"38\" height=\"16\" fill=\"#f8fafc\"/>"],
  "Mickey Mouse": ["#fcd9b8", null, "<circle cx=\"22\" cy=\"17\" r=\"14\" fill=\"#111827\"/><circle cx=\"64\" cy=\"17\" r=\"14\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"44\" rx=\"24\" ry=\"25\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"50\" rx=\"17\" ry=\"16\" fill=\"#fcd9b8\"/><ellipse cx=\"37\" cy=\"40\" rx=\"4\" ry=\"7\" fill=\"#fff\"/><ellipse cx=\"49\" cy=\"40\" rx=\"4\" ry=\"7\" fill=\"#fff\"/><circle cx=\"37\" cy=\"42\" r=\"2\" fill=\"#111827\"/><circle cx=\"49\" cy=\"42\" r=\"2\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"52\" rx=\"6\" ry=\"4\" fill=\"#111827\"/><path d=\"M33 60 Q43 67 53 60\" stroke=\"#111827\" stroke-width=\"2.5\" fill=\"none\"/>"],
  "Pato Donald": ["#f8fafc", null, "<ellipse cx=\"43\" cy=\"44\" rx=\"23\" ry=\"25\" fill=\"#f8fafc\"/><rect x=\"28\" y=\"10\" width=\"30\" height=\"15\" rx=\"5\" fill=\"#2563eb\"/><rect x=\"24\" y=\"23\" width=\"38\" height=\"5\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"35\" cy=\"40\" r=\"5\" fill=\"#fff\" stroke=\"#d1d5db\"/><circle cx=\"51\" cy=\"40\" r=\"5\" fill=\"#fff\" stroke=\"#d1d5db\"/><circle cx=\"35\" cy=\"40\" r=\"2\" fill=\"#111827\"/><circle cx=\"51\" cy=\"40\" r=\"2\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"55\" rx=\"18\" ry=\"10\" fill=\"#f97316\"/><path d=\"M27 55 h32\" stroke=\"#c2410c\" stroke-width=\"2.5\"/><path d=\"M28 70 h30 l-4 16 H32Z\" fill=\"#2563eb\"/><path d=\"M43 70 l-8-5 v10Z M43 70 l8-5 v10Z\" fill=\"#dc2626\"/>"],
  "Scooby-Doo": ["#b45309", null, "<path d=\"M26 32 L18 8 L40 22Z\" fill=\"#92400e\"/><path d=\"M60 32 L68 8 L46 22Z\" fill=\"#92400e\"/><circle cx=\"28\" cy=\"34\" r=\"5\" fill=\"#78350f\"/><circle cx=\"35\" cy=\"44\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"51\" cy=\"44\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"35\" cy=\"44\" r=\"2\" fill=\"#111827\"/><circle cx=\"51\" cy=\"44\" r=\"2\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"56\" rx=\"14\" ry=\"10\" fill=\"#d6a05a\"/><ellipse cx=\"43\" cy=\"52\" rx=\"6\" ry=\"4\" fill=\"#111827\"/><path d=\"M24 68 Q43 76 62 68 L62 74 Q43 82 24 74Z\" fill=\"#0ea5e9\"/><circle cx=\"43\" cy=\"76\" r=\"6\" fill=\"#facc15\"/><text x=\"43\" y=\"79\" font-size=\"7\" font-weight=\"bold\" fill=\"#92400e\" text-anchor=\"middle\" font-family=\"sans-serif\">SD</text>"],
  "Mônica": ["#fcd9b8", "#111827", "<path d=\"M30 26 Q28 14 20 16 M43 24 Q43 10 36 10 M56 26 Q58 14 66 16\" stroke=\"#111827\" stroke-width=\"3.5\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"35\" cy=\"45\" r=\"3\" fill=\"#111827\"/><circle cx=\"51\" cy=\"45\" r=\"3\" fill=\"#111827\"/><circle cx=\"27\" cy=\"54\" r=\"4\" fill=\"#f9a8d4\"/><circle cx=\"59\" cy=\"54\" r=\"4\" fill=\"#f9a8d4\"/><rect x=\"38\" y=\"57\" width=\"5\" height=\"8\" fill=\"#fff\" stroke=\"#d1d5db\"/><rect x=\"43\" y=\"57\" width=\"5\" height=\"8\" fill=\"#fff\" stroke=\"#d1d5db\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#dc2626\"/><ellipse cx=\"70\" cy=\"66\" rx=\"5\" ry=\"12\" fill=\"#38bdf8\" transform=\"rotate(20 70 66)\"/><circle cx=\"66\" cy=\"78\" r=\"7\" fill=\"#38bdf8\"/>"],
  "Ben Tennyson": ["#fcd9b8", "#92400e", "<path d=\"M22 38 Q26 16 43 16 Q60 16 64 38 Q56 24 43 25 Q30 24 22 38Z\" fill=\"#92400e\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#16a34a\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#16a34a\"/><rect x=\"22\" y=\"64\" width=\"42\" height=\"22\" fill=\"#16a34a\"/><rect x=\"38\" y=\"64\" width=\"10\" height=\"22\" fill=\"#111827\"/><circle cx=\"68\" cy=\"72\" r=\"10\" fill=\"#111827\"/><circle cx=\"68\" cy=\"72\" r=\"6\" fill=\"#22c55e\"/><path d=\"M64 68 h8 M64 76 h8\" stroke=\"#111827\" stroke-width=\"2.5\"/>"],
  "Sakura Haruno": ["#fde8d8", "#f9a8d4", "<rect x=\"21\" y=\"27\" width=\"44\" height=\"9\" fill=\"#dc2626\"/><rect x=\"34\" y=\"28\" width=\"18\" height=\"7\" fill=\"#d1d5db\"/><path d=\"M43 40 l3 4 l-3 4 l-3-4Z\" fill=\"#7c3aed\"/><circle cx=\"35\" cy=\"48\" r=\"3\" fill=\"#16a34a\"/><circle cx=\"51\" cy=\"48\" r=\"3\" fill=\"#16a34a\"/>"],
  "Hinata Hyuga": ["#fde8d8", "#1e3a8a", "<circle cx=\"35\" cy=\"46\" r=\"4.5\" fill=\"#e0e7ff\"/><circle cx=\"51\" cy=\"46\" r=\"4.5\" fill=\"#e0e7ff\"/><circle cx=\"27\" cy=\"55\" r=\"4\" fill=\"#f9a8d4\" opacity=\".7\"/><circle cx=\"59\" cy=\"55\" r=\"4\" fill=\"#f9a8d4\" opacity=\".7\"/>"],
  "Neji Hyuga": ["#fde8d8", "#4a3220", "<path d=\"M17 84 L21 36 L30 50 L28 84Z M69 84 L65 36 L56 50 L58 84Z\" fill=\"#4a3220\"/><rect x=\"21\" y=\"28\" width=\"44\" height=\"9\" fill=\"#111827\"/><rect x=\"34\" y=\"29\" width=\"18\" height=\"7\" fill=\"#d1d5db\"/><circle cx=\"35\" cy=\"46\" r=\"4.5\" fill=\"#e0e7ff\"/><circle cx=\"51\" cy=\"46\" r=\"4.5\" fill=\"#e0e7ff\"/>"],
  "Jiraiya": ["#fcd9b8", "#f8fafc", "<path d=\"M15 84 L19 34 L29 48 L27 84Z M71 84 L67 34 L57 48 L59 84Z\" fill=\"#f8fafc\"/><rect x=\"23\" y=\"22\" width=\"40\" height=\"14\" rx=\"3\" fill=\"#9ca3af\"/><text x=\"37\" y=\"34\" font-size=\"12\" font-weight=\"bold\" fill=\"#111827\" font-family=\"sans-serif\">油</text><path d=\"M30 50 v14 M56 50 v14\" stroke=\"#dc2626\" stroke-width=\"3.5\"/>"],
  "Tsunade": ["#fde8d8", "#facc15", "<path d=\"M43 31 l3.5 4.5 l-3.5 4.5 l-3.5-4.5Z\" fill=\"#7c3aed\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#92400e\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#92400e\"/>"],
  "Orochimaru": ["#f1f5f9", "#111827", "<path d=\"M16 84 L20 34 L30 48 L28 84Z M70 84 L66 34 L56 48 L58 84Z\" fill=\"#111827\"/><path d=\"M28 40 q7-5 14 0 M44 40 q7-5 14 0\" stroke=\"#7c3aed\" stroke-width=\"3.5\" fill=\"none\"/><circle cx=\"35\" cy=\"46\" r=\"3.5\" fill=\"#eab308\"/><circle cx=\"51\" cy=\"46\" r=\"3.5\" fill=\"#eab308\"/><path d=\"M35 43 v6 M51 43 v6\" stroke=\"#111827\" stroke-width=\"1.8\"/><path d=\"M40 60 q3 10 8 12\" stroke=\"#ec4899\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/>"],
  "Kurama": ["#fb923c", null, "<path d=\"M24 30 L13 4 L38 20Z\" fill=\"#fb923c\"/><path d=\"M62 30 L73 4 L48 20Z\" fill=\"#fb923c\"/><path d=\"M25 24 L19 12 L32 20Z M61 24 L67 12 L54 20Z\" fill=\"#7c2d12\"/><circle cx=\"35\" cy=\"46\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"4\" fill=\"#dc2626\"/><path d=\"M35 43 v6 M51 43 v6\" stroke=\"#111827\" stroke-width=\"1.8\"/><path d=\"M30 60 l4 7 l4-7 l4 7 l4-7 l4 7\" stroke=\"#fff\" stroke-width=\"2.5\" fill=\"none\"/>"],
  "Usopp": ["#c98a5a", "#111827", '<ellipse cx="43" cy="54" rx="5" ry="9" fill="#c98a5a"/><rect x="24" y="26" width="38" height="8" fill="#65a30d"/>'],
  "Nami": ["#fde8d8", "#f97316", '<circle cx="60" cy="30" r="5" fill="#f8fafc"/>'],
  "Nico Robin": ["#fde8d8", "#111827", '<circle cx="35" cy="46" r="3" fill="#2563eb"/><circle cx="51" cy="46" r="3" fill="#2563eb"/>'],
  "Franky": ["#fcd9b8", "#38bdf8", "<path d=\"M26 34 Q24 8 48 8 Q64 8 60 26 Q50 16 34 24 Q28 28 26 34Z\" fill=\"#38bdf8\"/><rect x=\"20\" y=\"40\" width=\"46\" height=\"11\" rx=\"5\" fill=\"#111827\"/><rect x=\"39\" y=\"50\" width=\"8\" height=\"10\" fill=\"#9ca3af\"/><path d=\"M30 64 Q43 72 56 64 L56 70 Q43 77 30 70Z\" fill=\"#9ca3af\"/><path d=\"M14 66 l3 7 l7 1 l-5 5 l1 7 l-6-4 l-6 4 l1-7 l-5-5 l7-1Z\" fill=\"#38bdf8\"/><path d=\"M72 66 l3 7 l7 1 l-5 5 l1 7 l-6-4 l-6 4 l1-7 l-5-5 l7-1Z\" fill=\"#38bdf8\"/>"],
  "Jinbe": ["#38bdf8", "#111827", "<circle cx=\"43\" cy=\"13\" r=\"8\" fill=\"#111827\"/><path d=\"M24 34 Q43 20 62 34 L62 28 Q43 16 24 28Z\" fill=\"#111827\"/><circle cx=\"27\" cy=\"52\" r=\"3\" fill=\"#bae6fd\"/><circle cx=\"59\" cy=\"52\" r=\"3\" fill=\"#bae6fd\"/><path d=\"M28 58 Q43 70 58 58 L58 68 Q43 78 28 68Z\" fill=\"#111827\"/><path d=\"M33 60 l3-7 l3 7 M47 60 l3-7 l3 7\" fill=\"#fff\"/><path d=\"M28 40 l8 6\" stroke=\"#0369a1\" stroke-width=\"2.5\"/>"],
  "Kaido": ["#e8c39a", "#111827", '<path d="M26 28 Q14 18 18 6 Q28 14 32 24Z" fill="#fde68a"/><path d="M60 28 Q72 18 68 6 Q58 14 54 24Z" fill="#fde68a"/>'],
  "Big Mom": ["#fde8d8", "#f9a8d4", '<rect x="26" y="10" width="34" height="14" rx="6" fill="#ec4899"/>'],
  "Buggy": ["#fde8d8", "#2563eb", '<circle cx="43" cy="52" r="7" fill="#dc2626"/>'],
  "Bulma": ["#fde8d8", "#38bdf8", "<circle cx=\"61\" cy=\"32\" r=\"5\" fill=\"#facc15\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#ec4899\"/>"],
  "Kuririn": ["#fcd9b8", null, "<circle cx=\"35\" cy=\"32\" r=\"2\" fill=\"#92400e\"/><circle cx=\"43\" cy=\"30\" r=\"2\" fill=\"#92400e\"/><circle cx=\"51\" cy=\"32\" r=\"2\" fill=\"#92400e\"/><circle cx=\"35\" cy=\"38\" r=\"2\" fill=\"#92400e\"/><circle cx=\"43\" cy=\"37\" r=\"2\" fill=\"#92400e\"/><circle cx=\"51\" cy=\"38\" r=\"2\" fill=\"#92400e\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#f97316\"/>"],
  "Mestre Kame": ["#fcd9b8", null, "<rect x=\"20\" y=\"39\" width=\"46\" height=\"11\" rx=\"5\" fill=\"#dc2626\"/><path d=\"M30 56 Q43 76 56 56 L56 72 Q43 82 30 72Z\" fill=\"#f8fafc\"/>"],
  "Trunks": ["#fde8d8", "#a78bfa", "<path d=\"M20 44 Q20 16 43 16 Q66 16 66 44 L58 44 Q58 26 43 26 Q28 26 28 44Z\" fill=\"#a78bfa\"/><rect x=\"56\" y=\"30\" width=\"6\" height=\"34\" fill=\"#9ca3af\" transform=\"rotate(16 59 47)\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#2563eb\"/>"],
  "Androide 18": ["#fde8d8", "#facc15", "<path d=\"M18 70 V38 Q18 12 43 12 Q68 12 68 38 V70 H57 V40 Q57 25 43 25 Q29 25 29 40 V70Z\" fill=\"#facc15\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#38bdf8\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#38bdf8\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#111827\"/>"],
  "Whis": ["#a5f3fc", "#f8fafc", "<ellipse cx=\"43\" cy=\"16\" rx=\"9\" ry=\"15\" fill=\"#f8fafc\"/><circle cx=\"43\" cy=\"8\" r=\"5\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"22\" fill=\"#7f1d1d\"/><circle cx=\"43\" cy=\"70\" r=\"4\" fill=\"#38bdf8\"/>"],
  "Goku Black": ["#fcd9b8", "#111827", "<path d=\"M22 40 L28 14 L36 30 L43 10 L50 30 L58 14 L64 40 Q43 24 22 40Z\" fill=\"#111827\"/><circle cx=\"62\" cy=\"46\" r=\"4\" fill=\"#16a34a\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"22\" fill=\"#111827\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"6\" fill=\"#dc2626\"/>"],
  "Shinobu Kocho": ["#fde8d8", "#7c3aed", '<circle cx="62" cy="28" r="7" fill="#a78bfa"/>'],
  "Akaza": ["#f1f5f9", "#f9a8d4", '<path d="M24 40 h38 M24 52 h38" stroke="#2563eb" stroke-width="3"/>'],
  "Mitsuri Kanroji": ["#fde8d8", "#f9a8d4", '<path d="M20 60 Q14 78 24 84 M66 60 Q72 78 62 84" stroke="#65a30d" stroke-width="6" fill="none"/>'],
  "Casca": ["#8a5a3b", "#111827", "<path d=\"M19 43 Q20 15 43 14 Q66 15 67 43 L59 31 Q43 23 27 31Z\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"3.4\" fill=\"#451a03\"/><circle cx=\"51\" cy=\"46\" r=\"3.4\" fill=\"#451a03\"/><path d=\"M24 71 h38 v15 H24Z\" fill=\"#6b7280\"/><path d=\"M30 71 l13 9 13-9\" stroke=\"#d1d5db\" stroke-width=\"3\" fill=\"none\"/><rect x=\"63\" y=\"45\" width=\"5\" height=\"30\" fill=\"#d1d5db\" transform=\"rotate(18 65 60)\"/>"],
  "Power": ["#fde8d8", "#f9a8d4", "<path d=\"M28 29 Q19 10 31 5 Q37 16 35 29Z M58 29 Q67 10 55 5 Q49 16 51 29Z\" fill=\"#dc2626\"/><circle cx=\"35\" cy=\"46\" r=\"4.5\" fill=\"#facc15\"/><circle cx=\"51\" cy=\"46\" r=\"4.5\" fill=\"#facc15\"/><path d=\"M32 43l6 6M38 43l-6 6M48 43l6 6M54 43l-6 6\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><path d=\"M33 57 l4 6 4-6 4 6 4-6 4 6\" stroke=\"#fff\" stroke-width=\"3\" fill=\"none\"/>"],
  "Makima": ["#fde8d8", "#dc2626", "<circle cx=\"35\" cy=\"46\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"51\" cy=\"46\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"35\" cy=\"46\" r=\"2.6\" fill=\"none\" stroke=\"#7c2d12\" stroke-width=\"1.4\"/><circle cx=\"51\" cy=\"46\" r=\"2.6\" fill=\"none\" stroke=\"#7c2d12\" stroke-width=\"1.4\"/><path d=\"M61 48 q8 16 2 34 l-8-3 q4-15 0-28Z\" fill=\"#dc2626\"/><path d=\"M24 71 h38 v15 H24Z\" fill=\"#f8fafc\"/><path d=\"M40 71 h6 l-3 13Z\" fill=\"#111827\"/>"],
  "Megumi Fushiguro": ["#fde8d8", "#111827", '<path d="M24 66 h38 v20 h-38Z" fill="#111827"/>'],
  "Nobara Kugisaki": ["#fde8d8", "#f97316", '<rect x="56" y="52" width="5" height="18" fill="#92400e" transform="rotate(20 58 60)"/>'],
  "Ryomen Sukuna": ["#fcd9b8", "#f9a8d4", "<circle cx=\"35\" cy=\"46\" r=\"3.8\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"3.8\" fill=\"#dc2626\"/><path d=\"M29 37 q6-3 12 0 M45 37 q6-3 12 0\" stroke=\"#111827\" stroke-width=\"2.4\" fill=\"none\"/><path d=\"M43 29v9M25 51 q7 5 14 2 M61 51 q-7 5-14 2M31 63 h24\" stroke=\"#111827\" stroke-width=\"2.4\" fill=\"none\"/><path d=\"M27 54 q4 2 8 0 M51 54 q4 2 8 0\" stroke=\"#7f1d1d\" stroke-width=\"2\" fill=\"none\"/>"],
  "Mikasa Ackerman": ["#fde8d8", "#111827", "<path d=\"M19 62 V36 Q19 12 43 12 Q67 12 67 36 V62 H57 V39 Q57 25 43 25 Q29 25 29 39 V62Z\" fill=\"#111827\"/><path d=\"M54 53 l5 5\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M20 59 Q43 72 66 59 L66 74 Q43 85 20 74Z\" fill=\"#b91c1c\"/><path d=\"M27 65 q16 8 32 0\" stroke=\"#7f1d1d\" stroke-width=\"3\" fill=\"none\"/>"],
  "Armin Arlert": ["#fde8d8", "#facc15", '<circle cx="35" cy="46" r="3.5" fill="#2563eb"/><circle cx="51" cy="46" r="3.5" fill="#2563eb"/>'],
  "Light Yagami": ["#fde8d8", "#92400e", "<path d=\"M20 40 Q22 13 46 13 Q66 14 66 39 Q54 25 38 27 Q26 29 20 40Z\" fill=\"#92400e\"/><circle cx=\"35\" cy=\"46\" r=\"3.6\" fill=\"#991b1b\"/><circle cx=\"51\" cy=\"46\" r=\"3.6\" fill=\"#991b1b\"/><rect x=\"57\" y=\"52\" width=\"19\" height=\"28\" rx=\"2\" fill=\"#111827\" transform=\"rotate(8 66 66)\"/><path d=\"M24 71 h34 v15 H24Z\" fill=\"#e5e7eb\"/><path d=\"M39 71 h7 l-3.5 13Z\" fill=\"#7f1d1d\"/>"],
  "Ryuk": ["#d6d3d1", "#111827", "<path d=\"M20 38 L24 10 L33 27 L40 6 L47 26 L55 8 L61 28 L68 16 L65 40 Q53 27 43 28 Q29 28 20 38Z\" fill=\"#111827\"/><circle cx=\"34\" cy=\"45\" r=\"6.5\" fill=\"#facc15\"/><circle cx=\"52\" cy=\"45\" r=\"6.5\" fill=\"#facc15\"/><circle cx=\"34\" cy=\"45\" r=\"2.5\" fill=\"#dc2626\"/><circle cx=\"52\" cy=\"45\" r=\"2.5\" fill=\"#dc2626\"/><path d=\"M29 58 Q43 69 57 58 L54 66 Q43 72 32 66Z\" fill=\"#f8fafc\"/><path d=\"M35 61v5M43 63v5M51 61v5\" stroke=\"#111827\" stroke-width=\"1.6\"/><circle cx=\"68\" cy=\"68\" r=\"8\" fill=\"#dc2626\"/><path d=\"M68 60 q2-6 8-6\" stroke=\"#365314\" stroke-width=\"2.5\" fill=\"none\"/>"],
  "Edward Elric": ["#fde8d8", "#facc15", "<path d=\"M43 23 Q44 7 55 7\" stroke=\"#facc15\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M61 42 q9 18 3 38 l-9-3 q4-17 0-32Z\" fill=\"#facc15\"/><circle cx=\"35\" cy=\"46\" r=\"3.6\" fill=\"#d97706\"/><circle cx=\"51\" cy=\"46\" r=\"3.6\" fill=\"#d97706\"/><path d=\"M22 70 h42 v16 H22Z\" fill=\"#b91c1c\"/><rect x=\"58\" y=\"68\" width=\"12\" height=\"18\" rx=\"4\" fill=\"#9ca3af\"/>"],
  "Alphonse Elric": ["#9ca3af", null, "<path d=\"M43 22 L43 5\" stroke=\"#6b7280\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M19 70 V38 Q19 18 43 18 Q67 18 67 38 V70 H57 V42 Q57 29 43 29 Q29 29 29 42 V70Z\" fill=\"#9ca3af\"/><path d=\"M25 38 h36\" stroke=\"#4b5563\" stroke-width=\"4\"/><circle cx=\"35\" cy=\"47\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"47\" r=\"4\" fill=\"#dc2626\"/><path d=\"M33 61 h20\" stroke=\"#4b5563\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M24 72 h38 v14 H24Z\" fill=\"#6b7280\"/>"],
  "Gon Freecss": ["#fcd9b8", "#16a34a", "<path d=\"M25 37 L31 5 L39 27 L45 2 L51 27 L58 7 L62 37 Q52 26 43 27 Q32 27 25 37Z\" fill=\"#14532d\"/><circle cx=\"35\" cy=\"46\" r=\"3.8\" fill=\"#92400e\"/><circle cx=\"51\" cy=\"46\" r=\"3.8\" fill=\"#92400e\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#16a34a\"/><path d=\"M38 70 h10 l-5 9Z\" fill=\"#f8fafc\"/>"],
  "Killua Zoldyck": ["#fde8d8", "#f8fafc", "<path d=\"M20 40 L25 14 L34 29 L42 10 L49 29 L58 14 L66 40 Q54 27 43 28 Q29 28 20 40Z\" fill=\"#f8fafc\"/><circle cx=\"35\" cy=\"46\" r=\"3.8\" fill=\"#2563eb\"/><circle cx=\"51\" cy=\"46\" r=\"3.8\" fill=\"#2563eb\"/><path d=\"M24 71 h38 v15 H24Z\" fill=\"#312e81\"/><rect x=\"55\" y=\"76\" width=\"24\" height=\"6\" rx=\"3\" fill=\"#facc15\" transform=\"rotate(-12 67 79)\"/>"],
  "Hisoka": ["#fde8d8", "#f472b6", "<path d=\"M22 38 Q27 11 48 12 Q65 14 64 38 Q53 24 38 26 Q27 28 22 38Z\" fill=\"#f472b6\"/><text x=\"23\" y=\"56\" font-size=\"15\" fill=\"#7c3aed\" font-family=\"sans-serif\">★</text><text x=\"53\" y=\"56\" font-size=\"14\" fill=\"#f59e0b\" font-family=\"sans-serif\">◆</text><path d=\"M34 60 Q43 66 52 60\" stroke=\"#7c2d12\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"60\" y=\"58\" width=\"15\" height=\"22\" rx=\"2\" fill=\"#f8fafc\" stroke=\"#111827\" transform=\"rotate(14 67 69)\"/>"],
  "Izuku Midoriya": ["#fde8d8", "#16a34a", "<path d=\"M19 42 Q18 15 43 14 Q68 15 67 42 Q58 27 43 28 Q28 27 19 42Z\" fill=\"#15803d\"/><circle cx=\"35\" cy=\"46\" r=\"4\" fill=\"#16a34a\"/><circle cx=\"51\" cy=\"46\" r=\"4\" fill=\"#16a34a\"/><circle cx=\"27\" cy=\"54\" r=\"1.7\" fill=\"#92400e\"/><circle cx=\"32\" cy=\"56\" r=\"1.7\" fill=\"#92400e\"/><circle cx=\"54\" cy=\"56\" r=\"1.7\" fill=\"#92400e\"/><circle cx=\"59\" cy=\"54\" r=\"1.7\" fill=\"#92400e\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#14532d\"/><path d=\"M38 70 h10 l-5 10Z\" fill=\"#dc2626\"/>"],
  "Katsuki Bakugo": ["#fde8d8", "#facc15", "<path d=\"M19 41 L24 13 L34 28 L42 9 L50 28 L59 13 L67 41 Q55 27 43 28 Q29 28 19 41Z\" fill=\"#facc15\"/><path d=\"M22 39 h42 l-5 15 H27Z\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"3.6\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"3.6\" fill=\"#dc2626\"/><path d=\"M32 60 l4-4 4 4 4-4 4 4 4-4\" stroke=\"#fff\" stroke-width=\"3\" fill=\"none\"/><rect x=\"58\" y=\"66\" width=\"17\" height=\"18\" rx=\"5\" fill=\"#365314\"/>"],
  "All Might": ["#fcd9b8", "#facc15", "<path d=\"M34 29 L28 4 M52 29 L58 4\" stroke=\"#facc15\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M22 40 Q25 17 43 17 Q61 17 64 40 Q54 28 43 29 Q31 28 22 40Z\" fill=\"#facc15\"/><path d=\"M27 40 h32 l-3 12 H30Z\" fill=\"#451a03\" opacity=\".55\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#38bdf8\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#38bdf8\"/><path d=\"M31 58 Q43 67 55 58 L52 65 Q43 70 34 65Z\" fill=\"#fff\"/><path d=\"M22 71 h42 v15 H22Z\" fill=\"#1d4ed8\"/><path d=\"M36 71 h14 l-7 10Z\" fill=\"#dc2626\"/>"],
  "Ichigo Kurosaki": ["#fcd9b8", "#f97316", "<path d=\"M20 40 L25 13 L34 28 L42 9 L50 28 L59 13 L66 40 Q54 27 43 28 Q29 28 20 40Z\" fill=\"#f97316\"/><path d=\"M27 40 l12 3 M59 40 l-12 3\" stroke=\"#7c2d12\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#111827\"/><rect x=\"62\" y=\"25\" width=\"8\" height=\"52\" fill=\"#374151\" transform=\"rotate(16 66 51)\"/>"],
  "Genos": ["#fde8d8", "#facc15", "<path d=\"M21 39 Q24 14 43 14 Q62 14 65 39 Q54 27 43 28 Q31 27 21 39Z\" fill=\"#facc15\"/><circle cx=\"35\" cy=\"46\" r=\"5\" fill=\"#111827\"/><circle cx=\"51\" cy=\"46\" r=\"5\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"2.2\" fill=\"#facc15\"/><circle cx=\"51\" cy=\"46\" r=\"2.2\" fill=\"#facc15\"/><path d=\"M27 55 l8 5 M59 55 l-8 5\" stroke=\"#6b7280\" stroke-width=\"2\"/><circle cx=\"19\" cy=\"50\" r=\"3\" fill=\"#d1d5db\"/><circle cx=\"67\" cy=\"50\" r=\"3\" fill=\"#d1d5db\"/><path d=\"M29 69 h28 v17 H29Z\" fill=\"#374151\"/>"],
  "Ash Ketchum": ["#fcd9b8", "#111827", "<path d=\"M21 35 Q24 13 43 13 Q62 13 65 35 L65 29 Q43 17 21 29Z\" fill=\"#dc2626\"/><rect x=\"17\" y=\"32\" width=\"52\" height=\"7\" rx=\"3.5\" fill=\"#f8fafc\"/><path d=\"M38 18 h10 l-5 8Z\" fill=\"#16a34a\"/><path d=\"M25 54 l6 3 M61 54 l-6 3\" stroke=\"#92400e\" stroke-width=\"2\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#2563eb\"/><path d=\"M37 70 h12 l-6 10Z\" fill=\"#f8fafc\"/>"],
  "Charizard": ["#fb923c", null, "<path d=\"M18 47 L1 28 L14 66Z M68 47 L85 28 L72 66Z\" fill=\"#38bdf8\"/><path d=\"M27 29 Q20 12 31 8 Q35 19 34 29Z M59 29 Q66 12 55 8 Q51 19 52 29Z\" fill=\"#fb923c\"/><circle cx=\"35\" cy=\"45\" r=\"3.8\" fill=\"#2563eb\"/><circle cx=\"51\" cy=\"45\" r=\"3.8\" fill=\"#2563eb\"/><ellipse cx=\"43\" cy=\"58\" rx=\"15\" ry=\"9\" fill=\"#fed7aa\"/><circle cx=\"38\" cy=\"55\" r=\"1.8\" fill=\"#7c2d12\"/><circle cx=\"48\" cy=\"55\" r=\"1.8\" fill=\"#7c2d12\"/><path d=\"M34 62 l4 6 4-6 4 6 4-6\" stroke=\"#fff\" stroke-width=\"3\" fill=\"none\"/><path d=\"M69 76 q12-4 10-16 q8 8 2 17 q-5 7-12-1Z\" fill=\"#f97316\"/>"],
  "Seiya de Pégaso": ["#fcd9b8", "#92400e", "<path d=\"M20 40 Q23 14 43 13 Q63 14 66 40 Q54 27 43 28 Q31 27 20 40Z\" fill=\"#92400e\"/><path d=\"M22 34 Q43 18 64 34 L59 24 Q43 16 27 24Z\" fill=\"#d1d5db\"/><path d=\"M22 31 L8 20 L15 38Z M64 31 L78 20 L71 38Z\" fill=\"#e5e7eb\"/><circle cx=\"43\" cy=\"27\" r=\"4\" fill=\"#dc2626\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#dc2626\"/><path d=\"M31 70 h24 l-4 16 H35Z\" fill=\"#d1d5db\"/>"],
  "Sailor Moon": ["#fde8d8", "#facc15", "<circle cx=\"19\" cy=\"22\" r=\"10\" fill=\"#facc15\"/><circle cx=\"67\" cy=\"22\" r=\"10\" fill=\"#facc15\"/><path d=\"M15 30 q-6 28 2 52 l8-3 q-6-25-3-46Z M71 30 q6 28-2 52 l-8-3 q6-25 3-46Z\" fill=\"#facc15\"/><path d=\"M27 31 Q43 20 59 31 L55 24 Q43 18 31 24Z\" fill=\"#f59e0b\"/><circle cx=\"43\" cy=\"27\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"35\" cy=\"46\" r=\"3.8\" fill=\"#2563eb\"/><circle cx=\"51\" cy=\"46\" r=\"3.8\" fill=\"#2563eb\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#1d4ed8\"/><path d=\"M35 72 l8 6 8-6-2 12 H37Z\" fill=\"#dc2626\"/>"],
  "Inuyasha": ["#fde8d8", "#f8fafc", "<path d=\"M25 29 L18 5 L39 21Z M61 29 L68 5 L47 21Z\" fill=\"#f8fafc\"/><path d=\"M26 24 L22 12 L34 21Z M60 24 L64 12 L52 21Z\" fill=\"#f9a8d4\"/><path d=\"M17 82 V37 Q17 12 43 12 Q69 12 69 37 V82 H57 V40 Q57 25 43 25 Q29 25 29 40 V82Z\" fill=\"#f8fafc\"/><circle cx=\"35\" cy=\"46\" r=\"3.8\" fill=\"#d97706\"/><circle cx=\"51\" cy=\"46\" r=\"3.8\" fill=\"#d97706\"/><path d=\"M38 58 l3 6 3-6\" fill=\"#fff\"/><path d=\"M24 71 h38 v15 H24Z\" fill=\"#b91c1c\"/>"],
  "Anya Forger": ["#fde8d8", "#f9a8d4", "<path d=\"M24 31 L14 13 L36 23Z M62 31 L72 13 L50 23Z\" fill=\"#111827\"/><path d=\"M23 26 L18 17 L31 23Z M63 26 L68 17 L55 23Z\" fill=\"#f59e0b\"/><circle cx=\"35\" cy=\"46\" r=\"4.2\" fill=\"#16a34a\"/><circle cx=\"51\" cy=\"46\" r=\"4.2\" fill=\"#16a34a\"/><ellipse cx=\"43\" cy=\"59\" rx=\"5\" ry=\"4\" fill=\"#9f1239\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#111827\"/><path d=\"M35 72 l8 6 8-6-2 11 H37Z\" fill=\"#dc2626\"/>"],
  "Frieren": ["#fde8d8", "#f8fafc", "<path d=\"M21 42 L3 34 L21 53Z M65 42 L83 34 L65 53Z\" fill=\"#fde8d8\"/><path d=\"M19 39 L9 35 L19 47Z M67 39 L77 35 L67 47Z\" fill=\"#f9a8d4\"/><path d=\"M18 84 V37 Q18 11 43 11 Q68 11 68 37 V84 H56 V40 Q56 24 43 24 Q30 24 30 40 V84Z\" fill=\"#f8fafc\"/><circle cx=\"35\" cy=\"46\" r=\"3.6\" fill=\"#16a34a\"/><circle cx=\"51\" cy=\"46\" r=\"3.6\" fill=\"#16a34a\"/><circle cx=\"20\" cy=\"54\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"66\" cy=\"54\" r=\"3\" fill=\"#dc2626\"/>"],
  "Patrick Estrela": ["#f9a8d4", null, "<path d=\"M43 8 L52 34 L78 36 L58 52 L66 78 L43 63 L20 78 L28 52 L8 36 L34 34Z\" fill=\"#f9a8d4\"/><circle cx=\"36\" cy=\"44\" r=\"4\" fill=\"#fff\"/><circle cx=\"50\" cy=\"44\" r=\"4\" fill=\"#fff\"/><circle cx=\"36\" cy=\"45\" r=\"1.8\" fill=\"#111827\"/><circle cx=\"50\" cy=\"45\" r=\"1.8\" fill=\"#111827\"/><path d=\"M36 56 Q43 60 50 56\" stroke=\"#9d174d\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M28 66 h30 l4 12 h-38Z\" fill=\"#65a30d\"/><circle cx=\"36\" cy=\"72\" r=\"3\" fill=\"#a78bfa\"/><circle cx=\"52\" cy=\"74\" r=\"3\" fill=\"#a78bfa\"/>"],
  "Finn": ["#fde8d8", null, "<path d=\"M22 30 L20 10 Q28 12 30 24 M64 30 L66 10 Q58 12 56 24\" fill=\"#f8fafc\" stroke=\"#d1d5db\" stroke-width=\"2\"/><ellipse cx=\"43\" cy=\"44\" rx=\"25\" ry=\"27\" fill=\"#f8fafc\"/><ellipse cx=\"43\" cy=\"48\" rx=\"16\" ry=\"15\" fill=\"#fde8d8\"/><circle cx=\"37\" cy=\"46\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"49\" cy=\"46\" r=\"2.2\" fill=\"#111827\"/><path d=\"M38 56 Q43 59 48 56\" stroke=\"#111827\" stroke-width=\"2\" fill=\"none\"/><rect x=\"24\" y=\"68\" width=\"38\" height=\"18\" fill=\"#2563eb\"/><path d=\"M24 68 l38 18\" stroke=\"#65a30d\" stroke-width=\"6\"/>"],
  "Jake": ["#fbbf24", null, "<ellipse cx=\"43\" cy=\"46\" rx=\"25\" ry=\"24\" fill=\"#fbbf24\"/><ellipse cx=\"26\" cy=\"30\" rx=\"6\" ry=\"10\" fill=\"#f59e0b\"/><ellipse cx=\"60\" cy=\"30\" rx=\"6\" ry=\"10\" fill=\"#f59e0b\"/><circle cx=\"35\" cy=\"42\" r=\"6\" fill=\"#fff\"/><circle cx=\"51\" cy=\"42\" r=\"6\" fill=\"#fff\"/><circle cx=\"35\" cy=\"43\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"51\" cy=\"43\" r=\"2.2\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"52\" rx=\"5\" ry=\"3.5\" fill=\"#111827\"/><path d=\"M28 58 Q35 68 43 60 Q51 68 58 58\" stroke=\"#92400e\" stroke-width=\"2.5\" fill=\"none\"/>"],
  "Marceline": ["#d6d3d1", "#111827", "<path d=\"M16 84 V34 Q16 10 43 10 Q70 10 70 34 V84 H58 V40 Q58 24 43 24 Q28 24 28 40 V84Z\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#dc2626\"/><path d=\"M34 58 Q43 63 52 58 L49 66 L46 59 L40 59 L37 66Z\" fill=\"#fff\" stroke=\"#9ca3af\"/><rect x=\"28\" y=\"70\" width=\"30\" height=\"16\" fill=\"#374151\"/>"],
  "Rick Sanchez": ["#d6e8d8", "#a5f3fc", "<path d=\"M22 38 L26 8 L36 26 L43 4 L50 26 L60 8 L64 38 Q58 22 43 22 Q28 22 22 38Z\" fill=\"#a5f3fc\"/><path d=\"M28 40 Q43 35 58 40\" stroke=\"#67e8f9\" stroke-width=\"4\" fill=\"none\"/><circle cx=\"35\" cy=\"47\" r=\"3\" fill=\"#111827\"/><circle cx=\"51\" cy=\"47\" r=\"3\" fill=\"#111827\"/><path d=\"M34 59 Q43 63 52 59\" stroke=\"#111827\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M47 61 q2 7-2 9\" stroke=\"#a5f3fc\" stroke-width=\"3\" fill=\"none\"/><rect x=\"22\" y=\"66\" width=\"42\" height=\"20\" fill=\"#f8fafc\"/><rect x=\"38\" y=\"66\" width=\"10\" height=\"20\" fill=\"#38bdf8\"/>"],
  "Bart Simpson": ["#fde047", null, "<path d=\"M20 44 L24 18 L31 32 L37 14 L43 30 L49 14 L55 32 L62 18 L66 44 Q66 24 43 24 Q20 24 20 44Z\" fill=\"#fde047\"/><circle cx=\"35\" cy=\"45\" r=\"7\" fill=\"#fff\"/><circle cx=\"51\" cy=\"45\" r=\"7\" fill=\"#fff\"/><circle cx=\"35\" cy=\"45\" r=\"2\" fill=\"#111827\"/><circle cx=\"51\" cy=\"45\" r=\"2\" fill=\"#111827\"/><path d=\"M34 60 Q43 65 52 58\" stroke=\"#92400e\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"24\" y=\"68\" width=\"38\" height=\"18\" fill=\"#f97316\"/>"],
  "Florzinha": ["#fde8d8", "#f97316", "<path d=\"M14 84 V36 Q14 12 43 12 Q72 12 72 36 V84 H58 V42 Q58 26 43 26 Q28 26 28 42 V84Z\" fill=\"#f97316\"/><path d=\"M43 16 L26 4 Q20 16 30 22 M43 16 L60 4 Q66 16 56 22\" fill=\"#dc2626\"/><circle cx=\"43\" cy=\"17\" r=\"5\" fill=\"#b91c1c\"/><circle cx=\"35\" cy=\"46\" r=\"6\" fill=\"#fff\"/><circle cx=\"51\" cy=\"46\" r=\"6\" fill=\"#fff\"/><circle cx=\"35\" cy=\"46\" r=\"3.5\" fill=\"#ec4899\"/><circle cx=\"51\" cy=\"46\" r=\"3.5\" fill=\"#ec4899\"/><rect x=\"26\" y=\"66\" width=\"34\" height=\"20\" fill=\"#ec4899\"/><rect x=\"26\" y=\"72\" width=\"34\" height=\"5\" fill=\"#111827\"/>"],
  "Docinho": ["#fde8d8", "#111827", "<path d=\"M18 62 V34 Q18 12 43 12 Q68 12 68 34 V62 L58 52 V40 Q58 26 43 26 Q28 26 28 40 V52Z\" fill=\"#111827\"/><path d=\"M27 40 L40 45 M59 40 L46 45\" stroke=\"#111827\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"35\" cy=\"48\" r=\"5.5\" fill=\"#fff\"/><circle cx=\"51\" cy=\"48\" r=\"5.5\" fill=\"#fff\"/><circle cx=\"35\" cy=\"48\" r=\"3.2\" fill=\"#22c55e\"/><circle cx=\"51\" cy=\"48\" r=\"3.2\" fill=\"#22c55e\"/><rect x=\"26\" y=\"66\" width=\"34\" height=\"20\" fill=\"#22c55e\"/><rect x=\"26\" y=\"72\" width=\"34\" height=\"5\" fill=\"#111827\"/>"],
  "Pernalonga": ["#9ca3af", null, "<ellipse cx=\"31\" cy=\"15\" rx=\"7\" ry=\"15\" fill=\"#9ca3af\"/><ellipse cx=\"55\" cy=\"15\" rx=\"7\" ry=\"15\" fill=\"#9ca3af\"/><ellipse cx=\"31\" cy=\"16\" rx=\"3.5\" ry=\"10\" fill=\"#f9a8d4\"/><ellipse cx=\"55\" cy=\"16\" rx=\"3.5\" ry=\"10\" fill=\"#f9a8d4\"/><circle cx=\"36\" cy=\"44\" r=\"5\" fill=\"#fff\"/><circle cx=\"50\" cy=\"44\" r=\"5\" fill=\"#fff\"/><circle cx=\"36\" cy=\"44\" r=\"2\" fill=\"#111827\"/><circle cx=\"50\" cy=\"44\" r=\"2\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"57\" rx=\"14\" ry=\"10\" fill=\"#f8fafc\"/><ellipse cx=\"43\" cy=\"52\" rx=\"4.5\" ry=\"3\" fill=\"#ec4899\"/><rect x=\"38\" y=\"59\" width=\"10\" height=\"9\" fill=\"#fff\" stroke=\"#d1d5db\"/><path d=\"M62 62 l14 8 l-16 4Z\" fill=\"#f97316\"/><path d=\"M62 62 q6-8 12-6\" stroke=\"#22c55e\" stroke-width=\"3\" fill=\"none\"/>"],
  "Patolino": ["#1f2937", null, "<ellipse cx=\"43\" cy=\"42\" rx=\"23\" ry=\"24\" fill=\"#1f2937\"/><rect x=\"30\" y=\"8\" width=\"26\" height=\"15\" rx=\"4\" fill=\"#2563eb\"/><rect x=\"26\" y=\"21\" width=\"34\" height=\"5\" rx=\"2\" fill=\"#1d4ed8\"/><circle cx=\"35\" cy=\"40\" r=\"5\" fill=\"#fff\"/><circle cx=\"51\" cy=\"40\" r=\"5\" fill=\"#fff\"/><circle cx=\"35\" cy=\"40\" r=\"2\" fill=\"#111827\"/><circle cx=\"51\" cy=\"40\" r=\"2\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"55\" rx=\"18\" ry=\"10\" fill=\"#f97316\"/><path d=\"M27 55 h32\" stroke=\"#c2410c\" stroke-width=\"2.5\"/><path d=\"M30 70 h26 l-4 14 H34Z\" fill=\"#2563eb\"/><path d=\"M43 70 l-7-5 v10Z M43 70 l7-5 v10Z\" fill=\"#dc2626\"/>"],
  "Pica-Pau": ["#38bdf8", "#dc2626", "<path d=\"M32 28 Q22 4 44 6 Q34 14 38 26 Q46 12 56 16 Q44 20 46 30Z\" fill=\"#dc2626\"/><ellipse cx=\"43\" cy=\"44\" rx=\"22\" ry=\"24\" fill=\"#38bdf8\"/><circle cx=\"36\" cy=\"42\" r=\"5\" fill=\"#fff\"/><circle cx=\"50\" cy=\"42\" r=\"5\" fill=\"#fff\"/><circle cx=\"37\" cy=\"42\" r=\"2\" fill=\"#111827\"/><circle cx=\"51\" cy=\"42\" r=\"2\" fill=\"#111827\"/><path d=\"M46 50 L76 57 L46 64 Q42 57 46 50Z\" fill=\"#facc15\"/><path d=\"M28 62 Q43 72 58 62 L58 74 Q43 82 28 74Z\" fill=\"#f8fafc\"/>"],
  "Dexter": ["#fde8d8", "#f97316", "<path d=\"M22 34 Q26 14 48 15 Q62 16 64 30 Q50 22 36 26 Q26 28 22 34Z\" fill=\"#f97316\"/><circle cx=\"34\" cy=\"46\" r=\"10\" fill=\"#e0f2fe\" fill-opacity=\".55\" stroke=\"#111827\" stroke-width=\"3\"/><circle cx=\"53\" cy=\"46\" r=\"10\" fill=\"#e0f2fe\" fill-opacity=\".55\" stroke=\"#111827\" stroke-width=\"3\"/><path d=\"M44 44 h-1 M24 42 L18 38 M63 42 l5-4\" stroke=\"#111827\" stroke-width=\"3\"/><circle cx=\"34\" cy=\"46\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"53\" cy=\"46\" r=\"2.2\" fill=\"#111827\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"22\" fill=\"#f8fafc\"/><path d=\"M38 64 l5 8 l5-8\" fill=\"none\" stroke=\"#9ca3af\" stroke-width=\"2\"/><rect x=\"16\" y=\"72\" width=\"10\" height=\"12\" rx=\"4\" fill=\"#a855f7\"/><rect x=\"60\" y=\"72\" width=\"10\" height=\"12\" rx=\"4\" fill=\"#a855f7\"/>"],
  "Coragem": ["#f9a8d4", null, "<path d=\"M26 32 L14 6 L40 22Z\" fill=\"#f9a8d4\"/><path d=\"M60 32 L72 6 L46 22Z\" fill=\"#f9a8d4\"/><path d=\"M27 27 L21 14 L34 22Z\" fill=\"#f472b6\"/><path d=\"M59 27 L65 14 L52 22Z\" fill=\"#f472b6\"/><circle cx=\"35\" cy=\"43\" r=\"6\" fill=\"#fff\"/><circle cx=\"51\" cy=\"43\" r=\"6\" fill=\"#fff\"/><circle cx=\"35\" cy=\"44\" r=\"2.4\" fill=\"#111827\"/><circle cx=\"51\" cy=\"44\" r=\"2.4\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"56\" rx=\"13\" ry=\"10\" fill=\"#fbcfe8\"/><ellipse cx=\"43\" cy=\"52\" rx=\"5\" ry=\"3.5\" fill=\"#111827\"/><path d=\"M35 62 Q43 58 51 62\" stroke=\"#111827\" stroke-width=\"2\" fill=\"none\"/><circle cx=\"26\" cy=\"58\" r=\"3\" fill=\"#111827\"/>"],
  "Cebolinha": ["#fde8d8", "#111827", "<path d=\"M32 25 Q28 10 20 12 M38 23 Q36 7 28 7 M43 22 Q43 5 36 5 M48 23 Q50 7 58 7 M54 25 Q58 10 66 12\" stroke=\"#111827\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"35\" cy=\"45\" r=\"3\" fill=\"#111827\"/><circle cx=\"51\" cy=\"45\" r=\"3\" fill=\"#111827\"/><path d=\"M35 58 Q43 63 51 57\" stroke=\"#111827\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#22c55e\"/>"],
  "Cascão": ["#fcd9b8", "#111827", "<path d=\"M24 38 Q28 16 43 16 Q58 16 62 38 Q54 25 43 26 Q32 25 24 38Z\" fill=\"#111827\"/><circle cx=\"28\" cy=\"52\" r=\"3.5\" fill=\"#a16207\" opacity=\".65\"/><circle cx=\"58\" cy=\"48\" r=\"2.8\" fill=\"#a16207\" opacity=\".65\"/><circle cx=\"50\" cy=\"62\" r=\"2.5\" fill=\"#a16207\" opacity=\".6\"/><circle cx=\"35\" cy=\"45\" r=\"3\" fill=\"#111827\"/><circle cx=\"51\" cy=\"45\" r=\"3\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#facc15\"/><circle cx=\"34\" cy=\"76\" r=\"3\" fill=\"#a16207\" opacity=\".6\"/>"],
  "Magali": ["#fde8d8", "#111827", "<path d=\"M16 80 V38 Q16 12 43 12 Q70 12 70 38 V80 H57 V42 Q57 26 43 26 Q29 26 29 42 V80Z\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#111827\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#facc15\"/><path d=\"M58 66 a13 13 0 0 0 20 12 Z\" fill=\"#16a34a\"/><path d=\"M61 68 a10 10 0 0 0 15 9 Z\" fill=\"#f87171\"/><circle cx=\"68\" cy=\"73\" r=\"1.4\" fill=\"#111827\"/><circle cx=\"73\" cy=\"76\" r=\"1.4\" fill=\"#111827\"/>"],
  "Gumball": ["#38bdf8", null, "<path d=\"M26 30 L18 8 L40 22Z\" fill=\"#38bdf8\"/><path d=\"M60 30 L68 8 L46 22Z\" fill=\"#38bdf8\"/><path d=\"M27 26 L23 15 L34 22Z\" fill=\"#f9a8d4\"/><path d=\"M59 26 L63 15 L52 22Z\" fill=\"#f9a8d4\"/><ellipse cx=\"43\" cy=\"46\" rx=\"24\" ry=\"23\" fill=\"#38bdf8\"/><circle cx=\"35\" cy=\"44\" r=\"5.5\" fill=\"#fff\"/><circle cx=\"51\" cy=\"44\" r=\"5.5\" fill=\"#fff\"/><circle cx=\"35\" cy=\"44\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"51\" cy=\"44\" r=\"2.2\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"53\" rx=\"3.5\" ry=\"2.5\" fill=\"#ec4899\"/><path d=\"M14 52 h13 M72 52 H59\" stroke=\"#0369a1\" stroke-width=\"1.8\"/><rect x=\"25\" y=\"66\" width=\"36\" height=\"20\" fill=\"#a16207\"/>"],
  "Madara Uchiha": ["#f8e3c8", "#111827", "<path d=\"M16 84 L20 34 L30 48 L28 84Z M70 84 L66 34 L56 48 L58 84Z\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"4\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"4\" fill=\"#a78bfa\"/><rect x=\"22\" y=\"66\" width=\"42\" height=\"20\" fill=\"#7f1d1d\"/>"],
  "Obito Uchiha": ["#f8e3c8", "#111827", "<ellipse cx=\"43\" cy=\"45\" rx=\"24\" ry=\"26\" fill=\"#f97316\"/><path d=\"M35 44 m-16 0 a16 16 0 1 1 16 16 a11 11 0 1 0 -11 -11 a6 6 0 1 1 6 6\" stroke=\"#c2410c\" stroke-width=\"3\" fill=\"none\"/><circle cx=\"35\" cy=\"44\" r=\"5\" fill=\"#111827\"/><circle cx=\"35\" cy=\"44\" r=\"2\" fill=\"#dc2626\"/>"],
  "Shikamaru Nara": ["#fcd9b8", "#111827", "<circle cx=\"43\" cy=\"12\" r=\"8\" fill=\"#111827\"/><circle cx=\"20\" cy=\"52\" r=\"2.5\" fill=\"#9ca3af\"/><circle cx=\"66\" cy=\"52\" r=\"2.5\" fill=\"#9ca3af\"/><path d=\"M36 60 h14\" stroke=\"#111827\" stroke-width=\"2.5\"/>"],
  "Konan": ["#fde8d8", "#2563eb", "<circle cx=\"63\" cy=\"24\" r=\"6\" fill=\"#f8fafc\"/><circle cx=\"57\" cy=\"20\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"69\" cy=\"20\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"43\" cy=\"63\" r=\"2\" fill=\"#111827\"/><rect x=\"22\" y=\"68\" width=\"42\" height=\"18\" fill=\"#111827\"/><circle cx=\"43\" cy=\"77\" r=\"5\" fill=\"#dc2626\"/>"],
  "Deidara": ["#fde8d8", "#facc15", "<circle cx=\"43\" cy=\"13\" r=\"7\" fill=\"#facc15\"/><path d=\"M19 62 L23 30 L33 44 L31 62Z\" fill=\"#facc15\"/><circle cx=\"35\" cy=\"46\" r=\"6\" fill=\"#374151\"/><circle cx=\"35\" cy=\"46\" r=\"2.5\" fill=\"#38bdf8\"/><rect x=\"22\" y=\"68\" width=\"42\" height=\"18\" fill=\"#111827\"/><circle cx=\"43\" cy=\"77\" r=\"5\" fill=\"#dc2626\"/>"],
  "Sasori": ["#fde8d8", "#dc2626", "<circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#92400e\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#92400e\"/><rect x=\"22\" y=\"68\" width=\"42\" height=\"18\" fill=\"#111827\"/><circle cx=\"43\" cy=\"77\" r=\"5\" fill=\"#dc2626\"/>"],
  "Kisame Hoshigaki": ["#38bdf8", "#1e40af", "<path d=\"M22 50 q6 3 0 7 M22 58 q6 3 0 7 M64 50 q-6 3 0 7 M64 58 q-6 3 0 7\" stroke=\"#1e40af\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M30 60 l4-7 l4 7 l4-7 l4 7 l4-7 l4 7\" stroke=\"#fff\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"35\" cy=\"44\" r=\"2.5\" fill=\"#111827\"/><circle cx=\"51\" cy=\"44\" r=\"2.5\" fill=\"#111827\"/>"],
  "Minato Namikaze": ["#fde8d8", "#facc15", "<rect x=\"21\" y=\"28\" width=\"44\" height=\"9\" fill=\"#2563eb\"/><rect x=\"34\" y=\"29\" width=\"18\" height=\"7\" fill=\"#d1d5db\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#2563eb\"/><rect x=\"22\" y=\"66\" width=\"42\" height=\"20\" fill=\"#f8fafc\"/><path d=\"M22 82 Q43 74 64 82 L64 86 L22 86Z\" fill=\"#dc2626\"/>"],
  "Hashirama Senju": ["#e8c39a", "#111827", "<path d=\"M17 82 L21 36 L30 50 L28 82Z M69 82 L65 36 L56 50 L58 82Z\" fill=\"#111827\"/><rect x=\"21\" y=\"28\" width=\"44\" height=\"9\" fill=\"#2563eb\"/><rect x=\"34\" y=\"29\" width=\"18\" height=\"7\" fill=\"#d1d5db\"/><rect x=\"22\" y=\"66\" width=\"42\" height=\"20\" fill=\"#7f1d1d\"/>"],
  "Haku": ["#fde8d8", "#111827", "<circle cx=\"43\" cy=\"14\" r=\"7\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"45\" rx=\"23\" ry=\"25\" fill=\"#f8fafc\"/><path d=\"M27 43 h12 M47 43 h12\" stroke=\"#111827\" stroke-width=\"3\"/><path d=\"M43 50 m-7 0 a7 7 0 1 1 7 7 a4 4 0 1 0 -4 -4\" stroke=\"#dc2626\" stroke-width=\"2.5\" fill=\"none\"/><path d=\"M31 63 Q43 69 55 63\" stroke=\"#dc2626\" stroke-width=\"3\" fill=\"none\"/>"],
  "Zabuza Momochi": ["#c98a5a", "#111827", "<rect x=\"20\" y=\"26\" width=\"46\" height=\"9\" fill=\"#1e3a8a\" transform=\"rotate(-6 43 30)\"/><path d=\"M21 52 h44 v14 h-44Z M21 58 h44\" fill=\"#e5e7eb\" stroke=\"#9ca3af\" stroke-width=\"1.5\"/><circle cx=\"35\" cy=\"45\" r=\"3\" fill=\"#111827\"/><circle cx=\"51\" cy=\"45\" r=\"3\" fill=\"#111827\"/>"],
  "Killer Bee": ["#8a5a3b", "#facc15", "<rect x=\"20\" y=\"39\" width=\"46\" height=\"12\" rx=\"6\" fill=\"#111827\"/><path d=\"M28 56 Q43 70 58 56 L56 66 Q43 74 30 66Z\" fill=\"#facc15\"/><circle cx=\"20\" cy=\"54\" r=\"2.5\" fill=\"#facc15\"/><circle cx=\"66\" cy=\"54\" r=\"2.5\" fill=\"#facc15\"/>"],
  "Portgas D. Ace": ["#fcd9b8", "#111827", '<ellipse cx="43" cy="26" rx="28" ry="7" fill="#f97316"/><rect x="28" y="13" width="30" height="13" rx="5" fill="#f97316"/><circle cx="28" cy="54" r="1.8" fill="#92400e"/><circle cx="58" cy="54" r="1.8" fill="#92400e"/>'],
  "Sabo": ["#fde8d8", "#facc15", '<rect x="26" y="8" width="34" height="20" rx="4" fill="#111827"/><rect x="20" y="26" width="46" height="6" rx="3" fill="#111827"/>'],
  "Trafalgar Law": ["#e8c39a", "#111827", '<ellipse cx="43" cy="24" rx="26" ry="12" fill="#f8fafc"/><circle cx="43" cy="20" r="4" fill="#111827"/>'],
  "Barba Branca": ["#fcd9b8", "#f8fafc", '<path d="M18 54 Q43 44 68 54 Q43 62 18 54Z" fill="#f8fafc"/>'],
  "Barba Negra": ["#c98a5a", "#111827", '<path d="M26 56 Q43 84 60 56 L60 72 Q43 86 26 72Z" fill="#111827"/>'],
  "Dracule Mihawk": ["#fde8d8", "#111827", "<path d=\"M56 14 Q72 2 78 12 Q66 16 60 24Z\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"24\" width=\"50\" height=\"7\" rx=\"3\" fill=\"#111827\"/><path d=\"M28 24 Q30 8 43 8 Q56 8 58 24Z\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"4.5\" fill=\"#facc15\"/><circle cx=\"51\" cy=\"46\" r=\"4.5\" fill=\"#facc15\"/><circle cx=\"35\" cy=\"46\" r=\"2\" fill=\"#111827\"/><circle cx=\"51\" cy=\"46\" r=\"2\" fill=\"#111827\"/><path d=\"M32 58 Q43 64 54 58 L54 64 Q43 70 32 64Z\" fill=\"#111827\"/><path d=\"M43 70 v12 M37 76 h12\" stroke=\"#facc15\" stroke-width=\"3.5\"/>"],
  "Boa Hancock": ["#fde8d8", "#111827", '<circle cx="60" cy="30" r="6" fill="#facc15"/>'],
  "Monkey D. Garp": ["#fcd9b8", "#9ca3af", '<path d="M28 56 Q43 68 58 56 L58 66 Q43 76 28 66Z" fill="#9ca3af"/>'],
  "Gohan": ["#fcd9b8", "#111827", '<rect x="24" y="66" width="38" height="20" fill="#7c3aed"/>'],
  "Yamcha": ["#fcd9b8", "#111827", "<path d=\"M27 50 l11 9 M38 50 L27 59\" stroke=\"#92400e\" stroke-width=\"2.2\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#f97316\"/>"],
  "Tenshinhan": ["#fcd9b8", null, "<circle cx=\"43\" cy=\"33\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"43\" cy=\"33\" r=\"2.2\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#14532d\"/>"],
  "Goten": ["#fcd9b8", "#111827", "<path d=\"M24 40 L30 16 L38 30 L45 14 L52 30 L60 18 L62 40 Q43 26 24 40Z\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#f97316\"/>"],
  "Androide 17": ["#fde8d8", "#111827", "<path d=\"M20 62 V38 Q20 14 43 14 Q66 14 66 38 V62 H56 V40 Q56 26 43 26 Q30 26 30 40 V62Z\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#111827\"/><circle cx=\"43\" cy=\"74\" r=\"5\" fill=\"#dc2626\"/>"],
  "Pan": ["#fde8d8", "#111827", "<rect x=\"23\" y=\"22\" width=\"40\" height=\"11\" rx=\"5\" fill=\"#f97316\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#dc2626\"/>"],
  "Goku GT": ["#fcd9b8", "#111827", "<path d=\"M22 40 L28 14 L36 30 L43 10 L50 30 L58 14 L64 40 Q43 24 22 40Z\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#2563eb\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"6\" fill=\"#facc15\"/>"],
  "Baby": ["#d6d3d1", "#f8fafc", "<path d=\"M26 36 Q43 24 60 36 L60 30 Q43 20 26 30Z\" fill=\"#f8fafc\"/><circle cx=\"35\" cy=\"46\" r=\"3.2\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"3.2\" fill=\"#dc2626\"/><path d=\"M30 40 h10 M46 40 h10\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>"],
  "Shenlong": ["#22c55e", "#16a34a", "<path d=\"M25 30 Q10 18 15 4 Q28 12 31 26Z\" fill=\"#fde68a\"/><path d=\"M61 30 Q76 18 71 4 Q58 12 55 26Z\" fill=\"#fde68a\"/><path d=\"M20 52 Q8 56 6 66 M66 52 Q78 56 80 66\" stroke=\"#f8fafc\" stroke-width=\"3\" fill=\"none\"/><circle cx=\"35\" cy=\"46\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"3.5\" fill=\"#dc2626\"/>"],
  "Mr. Satan": ["#fcd9b8", "#111827", "<ellipse cx=\"43\" cy=\"27\" rx=\"23\" ry=\"14\" fill=\"#111827\"/><path d=\"M29 55 Q43 64 57 55 L57 63 Q43 72 29 63Z\" fill=\"#111827\"/><rect x=\"24\" y=\"68\" width=\"38\" height=\"18\" fill=\"#7f1d1d\"/>"],
  "Giyu Tomioka": ["#fde8d8", "#111827", '<rect x="24" y="66" width="19" height="20" fill="#7f1d1d"/><rect x="43" y="66" width="19" height="20" fill="#14532d"/>'],
  "Kyojuro Rengoku": ["#fde8d8", "#facc15", '<path d="M22 38 L28 14 L36 30 L43 10 L50 30 L58 14 L64 38 Q43 24 22 38Z" fill="#facc15"/><path d="M22 38 Q43 26 64 38 L64 32 Q43 22 22 32Z" fill="#dc2626"/>'],
  "Muzan Kibutsuji": ["#f1f5f9", "#111827", '<rect x="24" y="12" width="38" height="16" rx="4" fill="#f8fafc"/><rect x="18" y="26" width="50" height="6" rx="3" fill="#f8fafc"/><circle cx="35" cy="46" r="3.5" fill="#dc2626"/><circle cx="51" cy="46" r="3.5" fill="#dc2626"/>'],
  "Tengen Uzui": ["#fde8d8", "#f8fafc", '<rect x="22" y="26" width="42" height="10" fill="#9ca3af"/><circle cx="30" cy="31" r="3" fill="#38bdf8"/><circle cx="43" cy="31" r="3" fill="#ec4899"/><circle cx="56" cy="31" r="3" fill="#38bdf8"/>'],
  "Muichiro Tokito": ["#fde8d8", "#111827", '<path d="M18 82 V36 Q18 12 43 12 Q68 12 68 36 V82 H54 V40 Q54 25 43 25 Q32 25 32 40 V82Z" fill="#111827"/><path d="M18 70 h14 v12 H18Z M54 70 h14 v12 H54Z" fill="#38bdf8"/>'],
  "Puck": ["#fde8d8", "#38bdf8", "<ellipse cx=\"14\" cy=\"39\" rx=\"14\" ry=\"6\" fill=\"#bae6fd\" opacity=\".85\" transform=\"rotate(-32 14 39)\"/><ellipse cx=\"72\" cy=\"39\" rx=\"14\" ry=\"6\" fill=\"#bae6fd\" opacity=\".85\" transform=\"rotate(32 72 39)\"/><path d=\"M21 40 L7 34 L21 51Z M65 40 L79 34 L65 51Z\" fill=\"#fde8d8\"/><path d=\"M24 34 Q43 17 62 34 L57 24 Q43 18 29 24Z\" fill=\"#38bdf8\"/><circle cx=\"35\" cy=\"46\" r=\"3.6\" fill=\"#0369a1\"/><circle cx=\"51\" cy=\"46\" r=\"3.6\" fill=\"#0369a1\"/>"],
  "Thorfinn": ["#fde8d8", "#eab308", "<path d=\"M21 40 L27 15 L36 29 L44 12 L51 29 L60 16 L65 40 Q54 27 43 28 Q30 28 21 40Z\" fill=\"#eab308\"/><path d=\"M28 40 l11 3 M58 40 l-11 3\" stroke=\"#713f12\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M36 60 h14\" stroke=\"#7c2d12\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M24 71 h38 v15 H24Z\" fill=\"#365314\"/><rect x=\"62\" y=\"43\" width=\"5\" height=\"27\" fill=\"#d1d5db\" transform=\"rotate(20 64 56)\"/>"],
  "Askeladd": ["#fde8d8", "#facc15", "<path d=\"M21 38 Q25 13 50 15 Q66 17 65 38 Q55 25 39 27 Q27 29 21 38Z\" fill=\"#facc15\"/><path d=\"M29 55 Q43 64 57 55 L55 68 Q43 76 31 68Z\" fill=\"#eab308\"/><path d=\"M24 72 h38 v14 H24Z\" fill=\"#1e40af\"/>"],
  "Canute": ["#fde8d8", "#facc15", "<path d=\"M18 84 V37 Q18 11 43 11 Q68 11 68 37 V84 H56 V40 Q56 24 43 24 Q30 24 30 40 V84Z\" fill=\"#facc15\"/><circle cx=\"35\" cy=\"46\" r=\"3.4\" fill=\"#2563eb\"/><circle cx=\"51\" cy=\"46\" r=\"3.4\" fill=\"#2563eb\"/><path d=\"M43 68v12M38 73h10\" stroke=\"#f59e0b\" stroke-width=\"3\"/>"],
  "Thors": ["#e8c39a", "#eab308", "<path d=\"M18 66 V36 Q18 11 43 11 Q68 11 68 36 V66 H57 V39 Q57 24 43 24 Q29 24 29 39 V66Z\" fill=\"#eab308\"/><path d=\"M24 52 Q43 88 62 52 L60 76 Q43 88 26 76Z\" fill=\"#eab308\"/><path d=\"M36 59 Q43 63 50 59\" stroke=\"#7c2d12\" stroke-width=\"2.5\" fill=\"none\"/>"],
  "Aki Hayakawa": ["#fde8d8", "#111827", '<circle cx="43" cy="14" r="7" fill="#111827"/>'],
  "L": ["#f1f5f9", "#111827", '<circle cx="34" cy="45" r="6" fill="none" stroke="#9ca3af" stroke-width="2"/><circle cx="52" cy="45" r="6" fill="none" stroke="#9ca3af" stroke-width="2"/>'],
  "Rukia Kuchiki": ["#fde8d8", "#111827", "<path d=\"M18 64 V36 Q18 11 43 11 Q68 11 68 36 V64 H57 V39 Q57 24 43 24 Q29 24 29 39 V64Z\" fill=\"#111827\"/><path d=\"M40 24 q3 13 6 0 l-3 18Z\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"3.6\" fill=\"#7c3aed\"/><circle cx=\"51\" cy=\"46\" r=\"3.6\" fill=\"#7c3aed\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#111827\"/><path d=\"M36 70 l7 9 7-9\" stroke=\"#f8fafc\" stroke-width=\"3\" fill=\"none\"/>"],
  "Shinji Ikari": ["#fde8d8", "#92400e", "<path d=\"M21 41 Q23 15 43 14 Q63 15 65 41 Q54 27 43 28 Q31 27 21 41Z\" fill=\"#92400e\"/><circle cx=\"35\" cy=\"46\" r=\"3.6\" fill=\"#2563eb\"/><circle cx=\"51\" cy=\"46\" r=\"3.6\" fill=\"#2563eb\"/><path d=\"M36 61 Q43 58 50 61\" stroke=\"#7c2d12\" stroke-width=\"2.4\" fill=\"none\"/><rect x=\"17\" y=\"40\" width=\"7\" height=\"13\" rx=\"3\" fill=\"#dc2626\"/><rect x=\"62\" y=\"40\" width=\"7\" height=\"13\" rx=\"3\" fill=\"#dc2626\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#2563eb\"/><path d=\"M37 70 h12 l-6 10Z\" fill=\"#f8fafc\"/>"],
  "Rei Ayanami": ["#f1f5f9", "#93c5fd", "<path d=\"M18 60 V35 Q18 11 43 11 Q68 11 68 35 V60 H57 V38 Q57 24 43 24 Q29 24 29 38 V60Z\" fill=\"#93c5fd\"/><circle cx=\"35\" cy=\"46\" r=\"3.8\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"3.8\" fill=\"#dc2626\"/><path d=\"M38 60 h10\" stroke=\"#9f1239\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#f8fafc\"/><path d=\"M36 70 h14 l-7 10Z\" fill=\"#93c5fd\"/>"],
  "Asuka Langley": ["#fde8d8", "#f97316", "<path d=\"M17 84 V36 Q17 10 43 10 Q69 10 69 36 V84 H56 V40 Q56 24 43 24 Q30 24 30 40 V84Z\" fill=\"#f97316\"/><rect x=\"21\" y=\"17\" width=\"12\" height=\"10\" rx=\"3\" fill=\"#dc2626\"/><rect x=\"53\" y=\"17\" width=\"12\" height=\"10\" rx=\"3\" fill=\"#dc2626\"/><circle cx=\"35\" cy=\"46\" r=\"3.8\" fill=\"#2563eb\"/><circle cx=\"51\" cy=\"46\" r=\"3.8\" fill=\"#2563eb\"/><path d=\"M24 71 h38 v15 H24Z\" fill=\"#dc2626\"/>"],
  "Spike Spiegel": ["#fcd9b8", "#14532d", "<path d=\"M18 42 Q12 18 34 12 Q43 4 54 12 Q74 17 68 42 Q60 27 43 28 Q26 27 18 42Z\" fill=\"#14532d\"/><circle cx=\"35\" cy=\"46\" r=\"3.6\" fill=\"#92400e\"/><circle cx=\"51\" cy=\"46\" r=\"3.6\" fill=\"#7c2d12\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#1e3a8a\"/><path d=\"M37 70 h12 l-6 12Z\" fill=\"#facc15\"/>"],
  "Yugi Muto": ["#fde8d8", "#7c3aed", "<path d=\"M20 42 L25 7 L34 27 L43 2 L52 27 L61 7 L66 42 Q54 27 43 28 Q31 27 20 42Z\" fill=\"#111827\"/><path d=\"M20 42 Q43 26 66 42 L63 31 Q43 21 23 31Z\" fill=\"#7c3aed\"/><path d=\"M34 29 L43 11 L52 29 Q43 23 34 29Z\" fill=\"#facc15\"/><circle cx=\"35\" cy=\"46\" r=\"3.8\" fill=\"#7c3aed\"/><circle cx=\"51\" cy=\"46\" r=\"3.8\" fill=\"#7c3aed\"/><path d=\"M43 66 l9 13 H34Z\" fill=\"#f59e0b\" stroke=\"#92400e\"/><circle cx=\"43\" cy=\"74\" r=\"3\" fill=\"#92400e\"/>"],
  "Shiryu de Dragão": ["#fde8d8", "#111827", "<path d=\"M17 84 V36 Q17 10 43 10 Q69 10 69 36 V84 H56 V40 Q56 24 43 24 Q30 24 30 40 V84Z\" fill=\"#111827\"/><path d=\"M30 46 q5 3 10 0 M46 46 q5 3 10 0\" stroke=\"#111827\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M24 71 h38 v15 H24Z\" fill=\"#14532d\"/><circle cx=\"64\" cy=\"73\" r=\"11\" fill=\"#16a34a\" stroke=\"#d1d5db\" stroke-width=\"3\"/>"],
  "Asta": ["#fcd9b8", "#9ca3af", "<path d=\"M20 41 L25 14 L34 29 L42 11 L50 29 L59 14 L66 41 Q54 28 43 29 Q31 28 20 41Z\" fill=\"#9ca3af\"/><rect x=\"20\" y=\"29\" width=\"46\" height=\"10\" rx=\"3\" fill=\"#111827\"/><circle cx=\"43\" cy=\"34\" r=\"4.5\" fill=\"#f59e0b\"/><path d=\"M40 34 h6M43 31v6\" stroke=\"#111827\" stroke-width=\"1.6\"/><circle cx=\"35\" cy=\"47\" r=\"3.6\" fill=\"#16a34a\"/><circle cx=\"51\" cy=\"47\" r=\"3.6\" fill=\"#16a34a\"/><rect x=\"58\" y=\"58\" width=\"18\" height=\"24\" rx=\"2\" fill=\"#111827\" transform=\"rotate(10 67 70)\"/>"],
  "Natsu Dragneel": ["#fcd9b8", "#f9a8d4", "<path d=\"M20 40 L25 13 L34 28 L42 9 L50 28 L59 13 L66 40 Q54 27 43 28 Q31 27 20 40Z\" fill=\"#f472b6\"/><path d=\"M31 58 Q43 66 55 58 L51 65 Q43 69 35 65Z\" fill=\"#fff\"/><path d=\"M36 60 l3 6 3-6\" fill=\"#fff\"/><path d=\"M21 63 Q43 75 65 63 L65 76 Q43 86 21 76Z\" fill=\"#f8fafc\"/><path d=\"M29 67v10M43 70v11M57 67v10\" stroke=\"#9ca3af\" stroke-width=\"2\"/>"],
  "Jotaro Kujo": ["#fcd9b8", "#111827", "<path d=\"M23 34 V20 Q23 10 43 10 Q63 10 63 20 V34 Q52 27 43 28 Q33 27 23 34Z\" fill=\"#111827\"/><rect x=\"16\" y=\"31\" width=\"54\" height=\"7\" rx=\"3.5\" fill=\"#111827\"/><path d=\"M27 41 l12 3 M59 41 l-12 3\" stroke=\"#111827\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M35 61 h16\" stroke=\"#7c2d12\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#111827\"/><path d=\"M58 70 q12 4 10 16\" stroke=\"#f59e0b\" stroke-width=\"4\" fill=\"none\"/>"],
  "Dio Brando": ["#fde8d8", "#facc15", "<path d=\"M20 41 Q22 13 43 12 Q64 13 66 41 Q55 27 43 28 Q30 27 20 41Z\" fill=\"#facc15\"/><rect x=\"23\" y=\"27\" width=\"40\" height=\"8\" rx=\"3\" fill=\"#14532d\"/><path d=\"M43 29 l4 5-4 5-4-5Z\" fill=\"#f59e0b\"/><circle cx=\"35\" cy=\"47\" r=\"3.6\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"47\" r=\"3.6\" fill=\"#dc2626\"/><path d=\"M35 58 l3 7 3-7 M46 58 l3 7 3-7\" fill=\"#fff\"/><path d=\"M31 66 q12 6 24 0\" stroke=\"#b45309\" stroke-width=\"2.5\" fill=\"none\"/>"],
  "Gintoki Sakata": ["#fde8d8", "#e5e7eb", "<path d=\"M18 43 Q14 16 38 12 Q43 5 51 12 Q72 16 68 43 Q59 27 43 28 Q27 27 18 43Z\" fill=\"#e5e7eb\"/><ellipse cx=\"35\" cy=\"46\" rx=\"5\" ry=\"5\" fill=\"#fde8d8\"/><ellipse cx=\"51\" cy=\"46\" rx=\"5\" ry=\"5\" fill=\"#fde8d8\"/><path d=\"M30 45 q5 3 10 0 M46 45 q5 3 10 0\" stroke=\"#374151\" stroke-width=\"2.4\" fill=\"none\"/><circle cx=\"35\" cy=\"47\" r=\"1.8\" fill=\"#7f1d1d\"/><circle cx=\"51\" cy=\"47\" r=\"1.8\" fill=\"#7f1d1d\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#f8fafc\"/><path d=\"M31 70 l12 12 12-12\" stroke=\"#2563eb\" stroke-width=\"4\" fill=\"none\"/><rect x=\"63\" y=\"43\" width=\"6\" height=\"34\" rx=\"3\" fill=\"#b45309\" transform=\"rotate(18 66 60)\"/>"],
  "Sung Jinwoo": ["#fde8d8", "#111827", "<path d=\"M20 41 Q22 13 46 13 Q66 14 66 40 Q54 25 37 28 Q26 30 20 41Z\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"4.2\" fill=\"#7c3aed\"/><circle cx=\"51\" cy=\"46\" r=\"4.2\" fill=\"#7c3aed\"/><circle cx=\"35\" cy=\"46\" r=\"1.8\" fill=\"#e9d5ff\"/><circle cx=\"51\" cy=\"46\" r=\"1.8\" fill=\"#e9d5ff\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#111827\"/><path d=\"M18 84 q6-14 2-26 M68 84 q-6-14-2-26\" stroke=\"#7c3aed\" stroke-width=\"4\" fill=\"none\" opacity=\".75\"/>"],
  "Mob": ["#fde8d8", "#111827", "<path d=\"M19 45 V34 Q19 13 43 13 Q67 13 67 34 V45 L60 34 H26Z\" fill=\"#111827\"/><ellipse cx=\"35\" cy=\"46\" rx=\"5\" ry=\"5\" fill=\"#fde8d8\"/><ellipse cx=\"51\" cy=\"46\" rx=\"5\" ry=\"5\" fill=\"#fde8d8\"/><circle cx=\"35\" cy=\"46\" r=\"1.8\" fill=\"#111827\"/><circle cx=\"51\" cy=\"46\" r=\"1.8\" fill=\"#111827\"/><path d=\"M38 60 h10\" stroke=\"#7c2d12\" stroke-width=\"2.3\" stroke-linecap=\"round\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#111827\"/><circle cx=\"43\" cy=\"76\" r=\"2.5\" fill=\"#f59e0b\"/>"],
  "Lelouch Lamperouge": ["#fde8d8", "#111827", "<path d=\"M20 42 Q22 13 43 12 Q64 13 66 42 Q55 26 43 27 Q30 26 20 42Z\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"4\" fill=\"#7c3aed\"/><circle cx=\"51\" cy=\"46\" r=\"4.5\" fill=\"#dc2626\"/><path d=\"M51 42 q4 4 0 8 q-4-4 0-8Z\" fill=\"#f8fafc\"/><path d=\"M24 70 h38 v16 H24Z\" fill=\"#111827\"/><path d=\"M31 70 l12 10 12-10\" stroke=\"#f59e0b\" stroke-width=\"4\" fill=\"none\"/>"],
  "Lula Molusco": ["#86c5b2", null, "<ellipse cx=\"43\" cy=\"40\" rx=\"19\" ry=\"28\" fill=\"#86c5b2\"/><ellipse cx=\"43\" cy=\"56\" rx=\"6\" ry=\"13\" fill=\"#7fb8a4\"/><path d=\"M27 40 h13 M46 40 h13\" stroke=\"#4b7a68\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"34\" cy=\"45\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"52\" cy=\"45\" r=\"2.2\" fill=\"#111827\"/><path d=\"M36 68 Q43 65 50 68\" stroke=\"#4b7a68\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"28\" cy=\"30\" r=\"2\" fill=\"#6aa892\"/><circle cx=\"58\" cy=\"30\" r=\"2\" fill=\"#6aa892\"/>"],
  "Mordecai": ["#38bdf8", null, "<path d=\"M28 28 L22 12 L38 22 M58 28 L64 12 L48 22\" fill=\"#2563eb\"/><ellipse cx=\"43\" cy=\"44\" rx=\"23\" ry=\"25\" fill=\"#38bdf8\"/><ellipse cx=\"43\" cy=\"60\" rx=\"14\" ry=\"11\" fill=\"#f8fafc\"/><circle cx=\"35\" cy=\"42\" r=\"4\" fill=\"#fff\"/><circle cx=\"51\" cy=\"42\" r=\"4\" fill=\"#fff\"/><circle cx=\"35\" cy=\"42\" r=\"2\" fill=\"#111827\"/><circle cx=\"51\" cy=\"42\" r=\"2\" fill=\"#111827\"/><path d=\"M34 50 L60 56 L34 62 Q30 56 34 50Z\" fill=\"#111827\"/>"],
  "Rigby": ["#92400e", null, "<circle cx=\"23\" cy=\"24\" r=\"9\" fill=\"#92400e\"/><circle cx=\"63\" cy=\"24\" r=\"9\" fill=\"#92400e\"/><circle cx=\"23\" cy=\"24\" r=\"4.5\" fill=\"#d6a05a\"/><circle cx=\"63\" cy=\"24\" r=\"4.5\" fill=\"#d6a05a\"/><ellipse cx=\"35\" cy=\"44\" rx=\"9\" ry=\"8\" fill=\"#d6a05a\"/><ellipse cx=\"51\" cy=\"44\" rx=\"9\" ry=\"8\" fill=\"#d6a05a\"/><circle cx=\"35\" cy=\"44\" r=\"2.4\" fill=\"#111827\"/><circle cx=\"51\" cy=\"44\" r=\"2.4\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"57\" rx=\"13\" ry=\"9\" fill=\"#e7c08a\"/><ellipse cx=\"43\" cy=\"53\" rx=\"4\" ry=\"3\" fill=\"#111827\"/><path d=\"M36 60 Q43 64 50 60\" stroke=\"#111827\" stroke-width=\"2\" fill=\"none\"/>"],
  "Steven Universo": ["#fcd9b8", "#111827", "<circle cx=\"26\" cy=\"30\" r=\"10\" fill=\"#111827\"/><circle cx=\"43\" cy=\"22\" r=\"12\" fill=\"#111827\"/><circle cx=\"60\" cy=\"30\" r=\"10\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#111827\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#111827\"/><rect x=\"22\" y=\"64\" width=\"42\" height=\"22\" fill=\"#ec4899\"/><path d=\"M43 67 l3.5 6.5 L54 74 l-5.5 4.5 L50 86 L43 82 L36 86 L37.5 78.5 L32 74 l7.5-.5Z\" fill=\"#fde047\"/>"],
  "Garnet": ["#8a3b5e", "#111827", "<rect x=\"18\" y=\"10\" width=\"50\" height=\"30\" rx=\"12\" fill=\"#111827\"/><path d=\"M18 42 h50 l-4 12 H22Z\" fill=\"#1f2937\"/><path d=\"M24 44 h16 l-2 7 H26Z\" fill=\"#374151\"/><path d=\"M36 60 Q43 64 50 60\" stroke=\"#111827\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"24\" y=\"68\" width=\"38\" height=\"18\" fill=\"#7c2d4e\"/><circle cx=\"20\" cy=\"76\" r=\"5\" fill=\"#dc2626\"/><circle cx=\"66\" cy=\"76\" r=\"5\" fill=\"#2563eb\"/>"],
  "Dipper Pines": ["#fde8d8", "#92400e", "<path d=\"M20 36 Q22 16 43 16 Q64 16 66 36Z\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"34\" width=\"50\" height=\"7\" rx=\"3\" fill=\"#2563eb\"/><path d=\"M43 19 l5 9 h-3 l4 7 H37 l4-7 h-3Z\" fill=\"#2563eb\"/><path d=\"M28 46 Q35 42 40 46 M46 46 Q51 42 58 46\" stroke=\"#92400e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#1e3a5f\"/><rect x=\"38\" y=\"66\" width=\"10\" height=\"20\" fill=\"#f97316\"/>"],
  "Mabel Pines": ["#fde8d8", "#92400e", "<path d=\"M16 84 V38 Q16 12 43 12 Q70 12 70 38 V84 H57 V42 Q57 26 43 26 Q29 26 29 42 V84Z\" fill=\"#92400e\"/><rect x=\"24\" y=\"24\" width=\"38\" height=\"7\" rx=\"3\" fill=\"#ec4899\"/><rect x=\"35\" y=\"56\" width=\"16\" height=\"6\" rx=\"2\" fill=\"#e0f2fe\" stroke=\"#9ca3af\"/><path d=\"M39 56 v6 M43 56 v6 M47 56 v6\" stroke=\"#9ca3af\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#ec4899\"/><path d=\"M34 76 l10-6 M44 70 l2 5 M44 70 l-5 1\" stroke=\"#fde047\" stroke-width=\"3\" fill=\"none\"/>"],
  "Morty Smith": ["#fde8d8", "#92400e", "<path d=\"M22 40 Q24 18 43 18 Q62 18 64 40 Q58 26 43 26 Q28 26 22 40Z\" fill=\"#92400e\"/><path d=\"M28 42 Q35 38 40 42 M46 42 Q51 38 58 42\" stroke=\"#92400e\" stroke-width=\"2.5\" fill=\"none\"/><circle cx=\"35\" cy=\"47\" r=\"3\" fill=\"#111827\"/><circle cx=\"51\" cy=\"47\" r=\"3\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"59\" rx=\"5\" ry=\"3.5\" fill=\"none\" stroke=\"#111827\" stroke-width=\"2\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#facc15\"/>"],
  "Lindinha": ["#fde8d8", "#facc15", "<circle cx=\"16\" cy=\"34\" r=\"11\" fill=\"#facc15\"/><circle cx=\"70\" cy=\"34\" r=\"11\" fill=\"#facc15\"/><circle cx=\"16\" cy=\"48\" r=\"8\" fill=\"#facc15\"/><circle cx=\"70\" cy=\"48\" r=\"8\" fill=\"#facc15\"/><path d=\"M24 36 Q43 18 62 36 Q52 26 43 27 Q34 26 24 36Z\" fill=\"#facc15\"/><circle cx=\"35\" cy=\"46\" r=\"6\" fill=\"#fff\"/><circle cx=\"51\" cy=\"46\" r=\"6\" fill=\"#fff\"/><circle cx=\"35\" cy=\"46\" r=\"3.5\" fill=\"#38bdf8\"/><circle cx=\"51\" cy=\"46\" r=\"3.5\" fill=\"#38bdf8\"/><rect x=\"26\" y=\"66\" width=\"34\" height=\"20\" fill=\"#38bdf8\"/><rect x=\"26\" y=\"72\" width=\"34\" height=\"5\" fill=\"#111827\"/>"],
  "Salsicha": ["#fcd9b8", "#92400e", "<path d=\"M22 42 Q20 14 43 14 Q66 14 64 42 Q60 26 50 28 Q54 20 43 22 Q30 20 26 30 Q22 34 22 42Z\" fill=\"#92400e\"/><circle cx=\"35\" cy=\"46\" r=\"2.6\" fill=\"#111827\"/><circle cx=\"51\" cy=\"46\" r=\"2.6\" fill=\"#111827\"/><path d=\"M34 57 Q43 62 52 57 L50 68 Q43 72 36 68Z\" fill=\"#92400e\"/><rect x=\"24\" y=\"68\" width=\"38\" height=\"18\" fill=\"#65a30d\"/>"],
  "Tom": ["#9ca3af", null, "<path d=\"M26 32 L16 6 L40 22Z\" fill=\"#6b7280\"/><path d=\"M60 32 L70 6 L46 22Z\" fill=\"#6b7280\"/><path d=\"M27 28 L22 14 L35 23Z\" fill=\"#f9a8d4\"/><path d=\"M59 28 L64 14 L51 23Z\" fill=\"#f9a8d4\"/><circle cx=\"35\" cy=\"43\" r=\"5\" fill=\"#fde047\"/><circle cx=\"51\" cy=\"43\" r=\"5\" fill=\"#fde047\"/><circle cx=\"35\" cy=\"43\" r=\"2\" fill=\"#111827\"/><circle cx=\"51\" cy=\"43\" r=\"2\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"57\" rx=\"15\" ry=\"10\" fill=\"#f8fafc\"/><ellipse cx=\"43\" cy=\"52\" rx=\"5\" ry=\"3.5\" fill=\"#ec4899\"/><path d=\"M14 54 h14 M16 62 l12-3 M72 54 H58 M70 62 L58 59\" stroke=\"#374151\" stroke-width=\"1.8\"/>"],
  "Jerry": ["#b45309", null, "<circle cx=\"20\" cy=\"22\" r=\"12\" fill=\"#b45309\"/><circle cx=\"66\" cy=\"22\" r=\"12\" fill=\"#b45309\"/><circle cx=\"20\" cy=\"22\" r=\"6.5\" fill=\"#f9a8d4\"/><circle cx=\"66\" cy=\"22\" r=\"6.5\" fill=\"#f9a8d4\"/><circle cx=\"35\" cy=\"44\" r=\"5\" fill=\"#fff\"/><circle cx=\"51\" cy=\"44\" r=\"5\" fill=\"#fff\"/><circle cx=\"35\" cy=\"44\" r=\"2.2\" fill=\"#111827\"/><circle cx=\"51\" cy=\"44\" r=\"2.2\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"57\" rx=\"13\" ry=\"9\" fill=\"#e7c08a\"/><ellipse cx=\"43\" cy=\"52\" rx=\"4\" ry=\"3\" fill=\"#111827\"/><rect x=\"40\" y=\"60\" width=\"6\" height=\"7\" fill=\"#fff\" stroke=\"#d1d5db\"/><path d=\"M12 54 h14 M74 54 H60\" stroke=\"#374151\" stroke-width=\"1.6\"/>"],
  "Pateta": ["#fcd9b8", "#111827", "<ellipse cx=\"19\" cy=\"46\" rx=\"7\" ry=\"22\" fill=\"#111827\"/><ellipse cx=\"67\" cy=\"46\" rx=\"7\" ry=\"22\" fill=\"#111827\"/><rect x=\"29\" y=\"6\" width=\"28\" height=\"20\" rx=\"7\" fill=\"#16a34a\"/><rect x=\"25\" y=\"24\" width=\"36\" height=\"5\" rx=\"2\" fill=\"#15803d\"/><ellipse cx=\"43\" cy=\"48\" rx=\"19\" ry=\"22\" fill=\"#fcd9b8\"/><circle cx=\"36\" cy=\"42\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"50\" cy=\"42\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"36\" cy=\"42\" r=\"2\" fill=\"#111827\"/><circle cx=\"50\" cy=\"42\" r=\"2\" fill=\"#111827\"/><ellipse cx=\"43\" cy=\"54\" rx=\"7\" ry=\"5\" fill=\"#111827\"/><rect x=\"38\" y=\"60\" width=\"5\" height=\"8\" fill=\"#fff\" stroke=\"#d1d5db\"/><rect x=\"43\" y=\"60\" width=\"5\" height=\"8\" fill=\"#fff\" stroke=\"#d1d5db\"/>"],
  "Darwin": ["#fb923c", null, "<path d=\"M62 44 L84 30 L84 60Z\" fill=\"#fb923c\"/><ellipse cx=\"41\" cy=\"45\" rx=\"23\" ry=\"26\" fill=\"#fb923c\"/><circle cx=\"33\" cy=\"42\" r=\"6\" fill=\"#fff\"/><circle cx=\"49\" cy=\"42\" r=\"6\" fill=\"#fff\"/><circle cx=\"33\" cy=\"42\" r=\"2.4\" fill=\"#111827\"/><circle cx=\"49\" cy=\"42\" r=\"2.4\" fill=\"#111827\"/><path d=\"M28 35 l-4-4 M54 35 l4-4\" stroke=\"#111827\" stroke-width=\"2\"/><ellipse cx=\"41\" cy=\"56\" rx=\"8\" ry=\"5\" fill=\"#f97316\"/><path d=\"M34 70 v10 M50 70 v10\" stroke=\"#fb923c\" stroke-width=\"6\"/><ellipse cx=\"32\" cy=\"83\" rx=\"8\" ry=\"3.5\" fill=\"#65a30d\"/><ellipse cx=\"52\" cy=\"83\" rx=\"8\" ry=\"3.5\" fill=\"#65a30d\"/>"],
  "Timmy Turner": ["#fde8d8", "#92400e", "<path d=\"M20 36 Q22 14 43 14 Q64 14 66 36Z\" fill=\"#ec4899\"/><rect x=\"16\" y=\"34\" width=\"54\" height=\"7\" rx=\"3\" fill=\"#db2777\"/><circle cx=\"35\" cy=\"47\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"51\" cy=\"47\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"35\" cy=\"47\" r=\"2\" fill=\"#111827\"/><circle cx=\"51\" cy=\"47\" r=\"2\" fill=\"#111827\"/><rect x=\"38\" y=\"57\" width=\"5\" height=\"8\" fill=\"#fff\" stroke=\"#d1d5db\"/><rect x=\"43\" y=\"57\" width=\"5\" height=\"8\" fill=\"#fff\" stroke=\"#d1d5db\"/><rect x=\"24\" y=\"67\" width=\"38\" height=\"19\" fill=\"#ec4899\"/>"],
  "Danny Phantom": ["#d6f5d6", "#f8fafc", "<path d=\"M20 42 Q18 14 44 13 Q66 14 65 34 Q58 22 46 24 Q56 28 54 36 Q44 26 32 30 Q24 33 20 42Z\" fill=\"#f8fafc\"/><circle cx=\"35\" cy=\"47\" r=\"3.5\" fill=\"#22c55e\"/><circle cx=\"51\" cy=\"47\" r=\"3.5\" fill=\"#22c55e\"/><path d=\"M35 59 Q43 63 51 58\" stroke=\"#111827\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"22\" y=\"65\" width=\"42\" height=\"21\" fill=\"#111827\"/><text x=\"43\" y=\"81\" font-size=\"13\" font-weight=\"bold\" fill=\"#f8fafc\" text-anchor=\"middle\" font-family=\"sans-serif\">DP</text>"],
  "Janemba": ["#dc2626", null, "<path d=\"M27 30 Q12 16 18 2 Q30 10 34 24Z\" fill=\"#fde68a\"/><path d=\"M59 30 Q74 16 68 2 Q56 10 52 24Z\" fill=\"#fde68a\"/><path d=\"M24 44 Q43 34 62 44 L62 52 Q43 42 24 52Z\" fill=\"#7c2d12\"/><circle cx=\"35\" cy=\"47\" r=\"3.2\" fill=\"#facc15\"/><circle cx=\"51\" cy=\"47\" r=\"3.2\" fill=\"#facc15\"/><path d=\"M34 60 l4 5 l4-5 l4 5 l4-5\" stroke=\"#fff\" stroke-width=\"2.5\" fill=\"none\"/>"],
  "Cooler": ["#e0e7ff", null, "<ellipse cx=\"43\" cy=\"28\" rx=\"18\" ry=\"14\" fill=\"#312e81\"/><path d=\"M25 36 Q43 46 61 36 L61 44 Q43 54 25 44Z\" fill=\"#c7d2fe\"/><circle cx=\"35\" cy=\"47\" r=\"3.2\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"47\" r=\"3.2\" fill=\"#dc2626\"/>"],
  "Turles": ["#c98a5a", "#111827", "<path d=\"M22 40 L28 14 L36 30 L43 10 L50 30 L58 14 L64 40 Q43 24 22 40Z\" fill=\"#111827\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"22\" fill=\"#374151\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"7\" fill=\"#9ca3af\"/>"],
  "Slug": ["#65a30d", null, "<path d=\"M21 36 L4 24 L21 50Z\" fill=\"#65a30d\"/><path d=\"M65 36 L82 24 L65 50Z\" fill=\"#65a30d\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"22\" fill=\"#7c2d12\"/>"],
  "Bojack": ["#4ade80", "#f97316", "<path d=\"M18 72 V38 Q18 12 43 12 Q68 12 68 38 V72 H56 V40 Q56 25 43 25 Q30 25 30 40 V72Z\" fill=\"#f97316\"/><rect x=\"24\" y=\"68\" width=\"38\" height=\"18\" fill=\"#111827\"/>"],
  "Tapion": ["#fde8d8", "#dc2626", "<path d=\"M22 42 L28 12 L36 28 L43 8 L50 28 L58 12 L64 42 Q43 24 22 42Z\" fill=\"#dc2626\"/><path d=\"M21 40 L10 30 L21 52Z\" fill=\"#fde8d8\"/><path d=\"M65 40 L76 30 L65 52Z\" fill=\"#fde8d8\"/><rect x=\"52\" y=\"54\" width=\"20\" height=\"7\" rx=\"3\" fill=\"#92400e\" transform=\"rotate(-16 62 57)\"/>"],
  "Hirudegarn": ["#92400e", null, "<path d=\"M24 34 L14 12 L36 26Z\" fill=\"#78350f\"/><path d=\"M62 34 L72 12 L50 26Z\" fill=\"#78350f\"/><circle cx=\"35\" cy=\"46\" r=\"3.5\" fill=\"#facc15\"/><circle cx=\"51\" cy=\"46\" r=\"3.5\" fill=\"#facc15\"/><path d=\"M32 60 l5 6 l6-6 l6 6 l5-6\" stroke=\"#fff\" stroke-width=\"2.5\" fill=\"none\"/>"],
  "Androide 13": ["#fde8d8", "#f8fafc", "<rect x=\"21\" y=\"22\" width=\"44\" height=\"11\" rx=\"5\" fill=\"#dc2626\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#14532d\"/>"],
  "Garlic Jr.": ["#4ade80", null, "<path d=\"M24 34 L12 12 L37 27Z\" fill=\"#4ade80\"/><path d=\"M62 34 L74 12 L49 27Z\" fill=\"#4ade80\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#dc2626\"/>"],
  "Bardock": ["#fcd9b8", "#111827", "<path d=\"M22 40 L28 14 L36 30 L43 10 L50 30 L58 14 L64 40 Q43 24 22 40Z\" fill=\"#111827\"/><rect x=\"23\" y=\"30\" width=\"40\" height=\"8\" fill=\"#dc2626\"/><path d=\"M27 50 l11 9\" stroke=\"#92400e\" stroke-width=\"2.2\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#14532d\"/>"],
  "Raditz": ["#fcd9b8", "#111827", "<path d=\"M16 84 V36 Q16 10 43 10 Q70 10 70 36 V84 H56 V40 Q56 24 43 24 Q30 24 30 40 V84Z\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#7c2d12\"/>"],
  "Nappa": ["#fcd9b8", null, "<path d=\"M29 55 Q43 64 57 55 L57 62 Q43 71 29 62Z\" fill=\"#111827\"/><rect x=\"22\" y=\"64\" width=\"42\" height=\"22\" fill=\"#facc15\"/>"],
  "Capitão Ginyu": ["#7c3aed", null, "<path d=\"M28 30 Q18 12 29 6 Q34 17 34 29Z\" fill=\"#111827\"/><path d=\"M58 30 Q68 12 57 6 Q52 17 52 29Z\" fill=\"#111827\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"22\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"7\" fill=\"#7c3aed\"/>"],
  "Zarbon": ["#86efac", "#16a34a", "<path d=\"M18 74 V38 Q18 12 43 12 Q68 12 68 38 V74 H56 V40 Q56 25 43 25 Q30 25 30 40 V74Z\" fill=\"#16a34a\"/><circle cx=\"61\" cy=\"32\" r=\"4\" fill=\"#facc15\"/>"],
  "Dodoria": ["#f9a8d4", null, "<circle cx=\"27\" cy=\"32\" r=\"4\" fill=\"#ec4899\"/><circle cx=\"43\" cy=\"25\" r=\"4\" fill=\"#ec4899\"/><circle cx=\"59\" cy=\"32\" r=\"4\" fill=\"#ec4899\"/><circle cx=\"24\" cy=\"46\" r=\"3.5\" fill=\"#ec4899\"/><circle cx=\"62\" cy=\"46\" r=\"3.5\" fill=\"#ec4899\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#312e81\"/>"],
  "Dabura": ["#f87171", "#111827", "<path d=\"M28 30 Q18 12 29 6 Q34 17 34 29Z\" fill=\"#fde68a\"/><path d=\"M58 30 Q68 12 57 6 Q52 17 52 29Z\" fill=\"#fde68a\"/><path d=\"M31 56 Q43 66 55 56 L55 63 Q43 72 31 63Z\" fill=\"#111827\"/>"],
  "Babidi": ["#fde68a", null, "<path d=\"M24 38 Q43 26 62 38 L62 32 Q43 22 24 32Z\" fill=\"#92400e\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#111827\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#f97316\"/>"],
  "Vegetto": ["#fcd9b8", "#111827", "<path d=\"M24 40 L32 12 L43 28 L54 12 L62 40 Q43 26 24 40Z\" fill=\"#111827\"/><circle cx=\"19\" cy=\"48\" r=\"4.5\" fill=\"#facc15\"/><circle cx=\"67\" cy=\"48\" r=\"4.5\" fill=\"#facc15\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#2563eb\"/>"],
  "Gogeta": ["#fcd9b8", "#111827", "<path d=\"M24 40 L32 12 L43 28 L54 12 L62 40 Q43 26 24 40Z\" fill=\"#111827\"/><rect x=\"22\" y=\"64\" width=\"42\" height=\"22\" fill=\"#111827\"/><rect x=\"30\" y=\"64\" width=\"26\" height=\"9\" fill=\"#facc15\"/>"],
  "Gotenks": ["#fcd9b8", "#111827", "<path d=\"M22 40 L30 14 L43 30 L56 14 L64 40 Q43 24 22 40Z\" fill=\"#111827\"/><path d=\"M22 40 Q43 26 64 40 L64 32 Q43 20 22 32Z\" fill=\"#7c3aed\"/><rect x=\"22\" y=\"64\" width=\"42\" height=\"22\" fill=\"#111827\"/><rect x=\"30\" y=\"64\" width=\"26\" height=\"9\" fill=\"#facc15\"/>"],
  "Videl": ["#fde8d8", "#111827", "<path d=\"M18 66 V38 Q18 12 43 12 Q68 12 68 38 V66 H57 V40 Q57 25 43 25 Q29 25 29 40 V66Z\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#f8fafc\"/>"],
  "Chi-Chi": ["#fde8d8", "#111827", "<circle cx=\"43\" cy=\"16\" r=\"8\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#7c3aed\"/>"],
  "Androide 16": ["#fde8d8", "#f97316", "<path d=\"M20 44 Q20 14 43 14 Q66 14 66 44 L57 44 Q57 26 43 26 Q29 26 29 44Z\" fill=\"#f97316\"/><rect x=\"22\" y=\"64\" width=\"42\" height=\"22\" fill=\"#14532d\"/>"],
  "Rei Piccolo": ["#4ade80", null, "<path d=\"M21 36 L4 24 L21 50Z\" fill=\"#4ade80\"/><path d=\"M65 36 L82 24 L65 50Z\" fill=\"#4ade80\"/><path d=\"M28 42 Q35 39 40 42 M46 42 Q51 39 58 42\" stroke=\"#14532d\" stroke-width=\"3\" fill=\"none\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"22\" fill=\"#111827\"/><circle cx=\"43\" cy=\"72\" r=\"5\" fill=\"#dc2626\"/>"],
  "Tao Pai Pai": ["#fcd9b8", "#111827", "<circle cx=\"43\" cy=\"13\" r=\"7\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#ec4899\"/>"],
  "Pilaf": ["#93c5fd", null, "<path d=\"M24 34 L12 12 L37 27Z\" fill=\"#93c5fd\"/><path d=\"M62 34 L74 12 L49 27Z\" fill=\"#93c5fd\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#14532d\"/>"],
  "Oolong": ["#f9a8d4", null, "<ellipse cx=\"43\" cy=\"56\" rx=\"11\" ry=\"8\" fill=\"#f472b6\"/><circle cx=\"39\" cy=\"56\" r=\"2\" fill=\"#be185d\"/><circle cx=\"47\" cy=\"56\" r=\"2\" fill=\"#be185d\"/><path d=\"M24 34 L16 18 L34 28Z\" fill=\"#f9a8d4\"/><path d=\"M62 34 L70 18 L52 28Z\" fill=\"#f9a8d4\"/>"],
  "Hit": ["#a78bfa", null, "<ellipse cx=\"43\" cy=\"28\" rx=\"17\" ry=\"12\" fill=\"#6d28d9\"/><path d=\"M26 40 Q43 32 60 40 L60 46 Q43 38 26 46Z\" fill=\"#4c1d95\"/><circle cx=\"35\" cy=\"47\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"47\" r=\"3\" fill=\"#dc2626\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"22\" fill=\"#312e81\"/>"],
  "Zamasu": ["#86efac", "#f8fafc", "<path d=\"M21 36 L6 26 L21 50Z\" fill=\"#86efac\"/><path d=\"M65 36 L80 26 L65 50Z\" fill=\"#86efac\"/><path d=\"M28 36 L34 8 L43 28 L52 8 L58 36 Q43 24 28 36Z\" fill=\"#f8fafc\"/><circle cx=\"63\" cy=\"48\" r=\"4\" fill=\"#facc15\"/><rect x=\"24\" y=\"64\" width=\"38\" height=\"22\" fill=\"#14532d\"/>"],
  "Kale": ["#fde8d8", "#111827", "<path d=\"M18 72 V38 Q18 12 43 12 Q68 12 68 38 V72 H56 V40 Q56 25 43 25 Q30 25 30 40 V72Z\" fill=\"#111827\"/><rect x=\"24\" y=\"68\" width=\"38\" height=\"18\" fill=\"#dc2626\"/>"],
  "Caulifla": ["#fde8d8", "#111827", "<path d=\"M20 56 L26 16 L36 32 L43 12 L50 32 L60 16 L66 56 Q60 30 43 30 Q26 30 20 56Z\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#ec4899\"/>"],
  "Toppo": ["#c98a5a", "#f8fafc", "<path d=\"M27 52 Q43 86 59 52 L59 74 Q43 88 27 74Z\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#dc2626\"/>"],
  "Kefla": ["#fde8d8", "#111827", "<path d=\"M20 60 L26 16 L36 32 L43 12 L50 32 L60 16 L66 60 Q60 30 43 30 Q26 30 20 60Z\" fill=\"#111827\"/><circle cx=\"19\" cy=\"48\" r=\"4.5\" fill=\"#facc15\"/><circle cx=\"67\" cy=\"48\" r=\"4.5\" fill=\"#facc15\"/>"],
  "Paragus": ["#e8c39a", "#9ca3af", "<path d=\"M29 55 Q43 64 57 55 L57 62 Q43 71 29 62Z\" fill=\"#9ca3af\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#374151\"/>"],
  "Meliodas": ["#fde8d8", "#facc15", "<path d=\"M38 30 q5-7 10 0 q-5 3-10 0Z\" fill=\"#111827\"/><circle cx=\"35\" cy=\"46\" r=\"3.5\" fill=\"#111827\"/><circle cx=\"51\" cy=\"46\" r=\"3.5\" fill=\"#111827\"/>"],
  "Elizabeth Liones": ["#fde8d8", "#f8fafc", "<path d=\"M46 22 q20 4 20 30 l-14 0 q-2-18-12-24Z\" fill=\"#f8fafc\"/>"],
  "Ban": ["#fde8d8", "#93c5fd", "<path d=\"M56 38 l6 12\" stroke=\"#b45309\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#dc2626\"/>"],
  "Diane": ["#fde8d8", "#92400e", "<circle cx=\"16\" cy=\"34\" r=\"9\" fill=\"#92400e\"/><circle cx=\"70\" cy=\"34\" r=\"9\" fill=\"#92400e\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#7c3aed\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#7c3aed\"/>"],
  "King": ["#fde8d8", "#b45309", "<ellipse cx=\"68\" cy=\"58\" rx=\"14\" ry=\"10\" fill=\"#65a30d\" transform=\"rotate(-18 68 58)\"/><path d=\"M20 40 q-14-8-10-20 q12 2 16 14Z\" fill=\"#bae6fd\" opacity=\".85\"/>"],
  "Gowther": ["#fde8d8", "#f472b6", "<circle cx=\"34\" cy=\"46\" r=\"8\" fill=\"none\" stroke=\"#374151\" stroke-width=\"2.5\"/><circle cx=\"52\" cy=\"46\" r=\"8\" fill=\"none\" stroke=\"#374151\" stroke-width=\"2.5\"/><path d=\"M42 46 h2\" stroke=\"#374151\" stroke-width=\"2.5\"/>"],
  "Merlin": ["#fde8d8", "#111827", "<circle cx=\"57\" cy=\"55\" r=\"1.8\" fill=\"#111827\"/><path d=\"M37 59 q6 4 12 0\" stroke=\"#dc2626\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/>"],
  "Escanor": ["#fcd9b8", "#f97316", "<path d=\"M26 52 q17 24 34 0 l-2 18 q-15 10-30 0Z\" fill=\"#f97316\"/><path d=\"M32 56 q11-6 22 0\" stroke=\"#ea580c\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/>"],
  "Hawk": ["#f9a8d4", null, "<path d=\"M24 30 L16 12 L36 22Z\" fill=\"#f472b6\"/><path d=\"M62 30 L70 12 L50 22Z\" fill=\"#f472b6\"/><ellipse cx=\"43\" cy=\"56\" rx=\"13\" ry=\"9\" fill=\"#f472b6\"/><circle cx=\"38\" cy=\"56\" r=\"2.5\" fill=\"#9d174d\"/><circle cx=\"48\" cy=\"56\" r=\"2.5\" fill=\"#9d174d\"/>"],
  "Zeldris": ["#fde8d8", "#111827", "<path d=\"M38 30 q5-7 10 0 q-5 3-10 0Z\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#7f1d1d\"/>"],
  "Estarossa": ["#fde8d8", "#e5e7eb", "<path d=\"M38 30 q5-7 10 0 q-5 3-10 0Z\" fill=\"#111827\"/><path d=\"M34 60 q9 8 18 0 l-3 10 q-6 4-12 0Z\" fill=\"#e5e7eb\"/>"],
  "Derieri": ["#c98a5a", "#facc15", "<path d=\"M52 34 q8-4 10 4 q-6 4-11 1Z\" fill=\"#111827\"/>"],
  "Monspeet": ["#fde8d8", "#92400e", "<path d=\"M38 30 q5-7 10 0 q-5 3-10 0Z\" fill=\"#111827\"/><path d=\"M31 57 q12-7 24 0\" stroke=\"#92400e\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/>"],
  "Arthur Pendragon": ["#fde8d8", "#f97316", "<path d=\"M28 24 l4-10 7 7 4-11 4 11 7-7 4 10Z\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"1.5\"/>"],
};
const avatar = c => {
  const look = LOOK[c[0]];
  const hair = look ? look[1] : (HAIR_HEX[c[3]] || "#374151");
  const seed = [...c[0]].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const bg = ["#0ea5e9","#f97316","#22c55e","#eab308","#ec4899","#6366f1"][seed % 6];
  const skin = look ? look[0] : c[4] === "Namekuseijin" || c[4] === "Majin" ? "#86efac" : c[4] === "Esqueleto" ? "#f8fafc" : "#fcd9b8";
  const long = c[2] === "F";
  const hairShape = !hair ? "" : long
    ? `<path d="M18 78 V38 Q18 12 43 12 Q68 12 68 38 V78 H56 V42 Q56 26 43 26 Q30 26 30 42 V78 Z" fill="${hair}"/>`
    : `<path d="M22 40 L28 16 L36 30 L43 10 L50 30 L58 16 L64 40 Q64 24 43 24 Q22 24 22 40Z" fill="${hair}"/>`;
  const ears = !look && /Animal|Cachorro|Gato|Rato|Coelho|Pato|Pokémon|Dragão|Bijuu|Oni|Demônio/.test(c[4])
    ? `<circle cx="24" cy="20" r="8" fill="${hair || skin}"/><circle cx="62" cy="20" r="8" fill="${hair || skin}"/>` : "";
  const ini = c[0].split(" ").map(w => w[0]).slice(0, 2).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 86 86"><rect width="86" height="86" fill="${bg}"/>${ears}` +
    `<circle cx="43" cy="46" r="24" fill="${skin}"/>${hairShape}` +
    `<circle cx="35" cy="46" r="3" fill="#111827"/><circle cx="51" cy="46" r="3" fill="#111827"/>` +
    `<path d="M36 58 Q43 63 50 58" stroke="#111827" stroke-width="2.5" fill="none" stroke-linecap="round"/>` +
    (look ? look[2] : "") +
    `<rect x="24" y="70" width="38" height="14" rx="4" fill="rgba(0,0,0,.55)"/>` +
    `<text x="43" y="81" font-size="11" font-weight="bold" fill="#fff" text-anchor="middle" font-family="sans-serif">${ini}</text></svg>`;
  return `<img alt="" width="72" height="72" style="border-radius:8px;display:block;margin:auto" src="data:image/svg+xml;utf8,${encodeURIComponent(svg)}">`;
};
const CARTOON = new Set(["Bob Esponja","Hora de Aventura","Apenas um Show","Steven Universo","Gravity Falls","Rick and Morty","Os Simpsons","Ben 10","As Meninas Superpoderosas","Scooby-Doo","Tom e Jerry","Looney Tunes","Pica-Pau","O Laboratório de Dexter","Coragem, o Cão Covarde","Turma da Mônica","Disney","O Incrível Mundo de Gumball","Os Padrinhos Mágicos","Danny Phantom"]);
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const franquia = o => o.replace(/ (Clássico|Shippuden|Z|GT|Super)$/, "");
const ORDEM_OBRA = { "Dragon Ball": 0, "Dragon Ball Z": 1, "Dragon Ball GT": 2, "Dragon Ball Super": 3,
  "Naruto Clássico": 0, "Naruto Shippuden": 1 };
const MAX = Infinity; // tentativas infinitas (pedido do Diego)

function animedle(root, end) {
  root.innerHTML = "";
  const shell = document.createElement("div"); shell.className = "game-shell dle";
  shell.innerHTML = `
    <h3 class="dle-title">🎌 AnimeDLE</h3>
    <p class="dle-sub">Descubra o personagem de anime ou desenho. Tentativas infinitas!
    Verde = igual · Amarelo = mesma franquia, obra diferente · a seta do ano aponta pro ano certo.</p>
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
    const obraCls = g[1] === t[1] ? "ok" : franquia(g[1]) === franquia(t[1]) ? "mid" : "no";
    // mesma franquia, obra diferente: degradê verdinho + seta (antes/depois na cronologia)
    const obraDir = obraCls === "mid" && franquia(g[1]) === franquia(t[1]) && ORDEM_OBRA[g[1]] !== undefined
      ? (ORDEM_OBRA[t[1]] < ORDEM_OBRA[g[1]] ? " ⬇" : " ⬆") : "";
    const obraCell = obraDir
      ? `<td class="mid" style="background:linear-gradient(180deg,#e8c832 55%,#22a35a)">${g[1]}${obraDir}</td>`
      : cell(g[1], obraCls);
    const anoTxt = g[5] + (g[5] === t[5] ? "" : g[5] < t[5] ? " ⬆" : " ⬇");
    if (!table.querySelector("table"))
      table.innerHTML = "<table><thead><tr><th></th><th>Personagem</th><th>Obra</th><th>Gênero</th><th>Cabelo</th><th>Tipo</th><th>Ano</th><th>Arco de estreia</th><th>Afiliação</th><th>Poder</th></tr></thead><tbody></tbody></table>";
    table.querySelector("tbody").insertAdjacentHTML("afterbegin", "<tr>" +
      cell(avatar(g), g[0] === t[0] ? "ok" : "no") + cell(g[0], g[0] === t[0] ? "ok" : "no") + obraCell +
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
