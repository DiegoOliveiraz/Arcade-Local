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


// Avatar desenhado de cada personagem (SVG com traços marcantes)
const HAIR_HEX = { Preto:"#1f2937", Loiro:"#facc15", Rosa:"#f9a8d4", Cinza:"#9ca3af", Branco:"#f8fafc",
  Vermelho:"#dc2626", Castanho:"#92400e", Azul:"#2563eb", Laranja:"#f97316", Verde:"#16a34a",
  Roxo:"#7c3aed", Amarelo:"#fde047", Careca:null };
// traços por personagem: [pele, cabelo, extra svg]
const LOOK = {
  "Freeza": ["#f8fafc", null, '<ellipse cx="43" cy="30" rx="17" ry="13" fill="#7c3aed"/><circle cx="35" cy="46" r="3" fill="#dc2626"/><circle cx="51" cy="46" r="3" fill="#dc2626"/>'],
  "Goku": ["#fcd9b8", "#111827", '<rect x="24" y="66" width="38" height="20" fill="#f97316"/>'],
  "Vegeta": ["#fcd9b8", "#111827", '<path d="M28 34 L43 8 L58 34 Q43 24 28 34Z" fill="#111827"/><rect x="24" y="66" width="38" height="20" fill="#1d4ed8"/>'],
  "Piccolo": ["#4ade80", null, '<path d="M20 34 L8 26 L20 46Z" fill="#4ade80"/><path d="M66 34 L78 26 L66 46Z" fill="#4ade80"/><ellipse cx="43" cy="24" rx="16" ry="8" fill="#f8fafc"/>'],
  "Cell": ["#65a30d", null, '<path d="M28 30 L24 8 L40 24Z" fill="#365314"/><path d="M58 30 L62 8 L46 24Z" fill="#365314"/>'],
  "Majin Boo": ["#f9a8d4", null, '<path d="M43 22 Q48 6 58 10" stroke="#f9a8d4" stroke-width="7" fill="none" stroke-linecap="round"/>'],
  "Jiren": ["#d6d3d1", null, '<circle cx="35" cy="46" r="3.5" fill="#111827"/><circle cx="51" cy="46" r="3.5" fill="#111827"/>'],
  "Beerus": ["#a78bfa", null, '<path d="M26 30 L20 4 L38 22Z" fill="#a78bfa"/><path d="M60 30 L66 4 L48 22Z" fill="#a78bfa"/>'],
  "Broly": ["#fcd9b8", "#111827", '<rect x="22" y="64" width="42" height="22" fill="#365314"/>'],
  "Monkey D. Luffy": ["#fcd9b8", "#111827", '<ellipse cx="43" cy="26" rx="30" ry="8" fill="#fde68a"/><rect x="28" y="14" width="30" height="12" rx="5" fill="#fcd34d"/><rect x="28" y="22" width="30" height="4" fill="#dc2626"/><path d="M30 52 l6 6 M36 52 l-6 6" stroke="#92400e" stroke-width="2"/>'],
  "Roronoa Zoro": ["#fcd9b8", "#16a34a", '<path d="M31 40 L31 52" stroke="#92400e" stroke-width="2.5"/>'],
  "Sanji": ["#fcd9b8", "#facc15", '<path d="M20 34 Q43 16 66 34 L66 48 Q50 30 20 44Z" fill="#facc15"/>'],
  "Tony Tony Chopper": ["#fcd9b8", "#92400e", '<rect x="26" y="10" width="34" height="18" rx="8" fill="#ec4899"/><circle cx="43" cy="52" r="4" fill="#2563eb"/>'],
  "Brook": ["#f8fafc", "#111827", '<circle cx="34" cy="45" r="6" fill="#111827"/><circle cx="52" cy="45" r="6" fill="#111827"/>'],
  "Shanks": ["#fcd9b8", "#dc2626", '<path d="M28 40 l8 10 M34 38 l8 10 M40 36 l8 10" stroke="#92400e" stroke-width="2"/>'],
  "Naruto Uzumaki": ["#fcd9b8", "#facc15", '<rect x="22" y="30" width="42" height="9" fill="#2563eb"/><rect x="34" y="31" width="18" height="7" fill="#d1d5db"/><path d="M24 52 h10 M24 57 h10 M52 52 h10 M52 57 h10" stroke="#92400e" stroke-width="1.8"/>'],
  "Sasuke Uchiha": ["#f8e3c8", "#111827", '<circle cx="35" cy="46" r="3.5" fill="#dc2626"/><circle cx="51" cy="46" r="3.5" fill="#7c3aed"/>'],
  "Kakashi Hatake": ["#fcd9b8", "#d1d5db", '<rect x="24" y="30" width="38" height="9" fill="#111827" transform="rotate(-8 43 34)"/><path d="M24 54 h38 v16 h-38Z" fill="#374151"/>'],
  "Itachi Uchiha": ["#f8e3c8", "#111827", '<circle cx="35" cy="46" r="3.5" fill="#dc2626"/><circle cx="51" cy="46" r="3.5" fill="#dc2626"/><path d="M30 54 l-3 8 M56 54 l3 8" stroke="#92400e" stroke-width="2"/>'],
  "Gaara": ["#f8e3c8", "#dc2626", '<text x="28" y="36" font-size="13" font-weight="bold" fill="#dc2626" font-family="sans-serif">愛</text>'],
  "Rock Lee": ["#fcd9b8", "#111827", '<ellipse cx="43" cy="28" rx="22" ry="12" fill="#111827"/><rect x="24" y="66" width="38" height="20" fill="#16a34a"/>'],
  "Pain": ["#f8e3c8", "#f97316", '<circle cx="30" cy="44" r="2" fill="#111827"/><circle cx="56" cy="44" r="2" fill="#111827"/><circle cx="43" cy="60" r="2" fill="#111827"/>'],
  "Tanjiro Kamado": ["#fcd9b8", "#7f1d1d", '<rect x="24" y="24" width="10" height="16" rx="3" fill="#f8fafc"/><rect x="52" y="24" width="10" height="16" rx="3" fill="#f8fafc"/>'],
  "Nezuko Kamado": ["#fde8d8", "#111827", '<rect x="32" y="52" width="22" height="9" rx="4" fill="#65a30d"/>'],
  "Zenitsu Agatsuma": ["#fcd9b8", "#facc15", '<path d="M22 40 Q43 18 64 40 L64 34 Q43 22 22 34Z" fill="#facc15"/>'],
  "Inosuke Hashibira": ["#fcd9b8", null, '<ellipse cx="43" cy="44" rx="25" ry="26" fill="#9ca3af"/><circle cx="34" cy="42" r="4" fill="#2563eb"/><circle cx="52" cy="42" r="4" fill="#2563eb"/><ellipse cx="43" cy="56" rx="9" ry="6" fill="#f9a8d4"/>'],
  "Guts": ["#e8c39a", "#111827", '<path d="M31 40 L31 52" stroke="#92400e" stroke-width="2.5"/><rect x="24" y="66" width="38" height="20" fill="#111827"/>'],
  "Griffith": ["#fde8d8", "#f8fafc", '<path d="M18 78 V36 Q18 12 43 12 Q68 12 68 36 V78 H56 V40 Q56 25 43 25 Q30 25 30 40 V78Z" fill="#f8fafc"/>'],
  "Denji": ["#fcd9b8", "#facc15", '<rect x="40" y="6" width="6" height="20" fill="#9ca3af"/>'],
  "Pochita": ["#fb923c", null, '<rect x="40" y="8" width="6" height="18" fill="#9ca3af"/><circle cx="35" cy="46" r="3" fill="#111827"/><circle cx="51" cy="46" r="3" fill="#111827"/>'],
  "Satoru Gojo": ["#fde8d8", "#f8fafc", '<rect x="22" y="40" width="42" height="11" rx="5" fill="#111827"/>'],
  "Yuji Itadori": ["#fcd9b8", "#f9a8d4", '<path d="M28 54 l6 5 M58 54 l-6 5" stroke="#92400e" stroke-width="2"/>'],
  "Eren Yeager": ["#fcd9b8", "#92400e", '<circle cx="35" cy="46" r="3.5" fill="#16a34a"/><circle cx="51" cy="46" r="3.5" fill="#16a34a"/>'],
  "Levi Ackerman": ["#f8e3c8", "#111827", '<path d="M24 52 h38 v14 h-38Z" fill="#f8fafc" opacity=".85"/>'],
  "Saitama": ["#fcd9b8", null, '<rect x="24" y="66" width="38" height="20" fill="#facc15"/><rect x="38" y="66" width="10" height="20" fill="#f8fafc"/>'],
  "Pikachu": ["#fde047", null, '<path d="M26 28 L14 4 L36 20Z" fill="#fde047"/><path d="M60 28 L72 4 L50 20Z" fill="#fde047"/><circle cx="26" cy="54" r="6" fill="#dc2626"/><circle cx="60" cy="54" r="6" fill="#dc2626"/>'],
  "Bob Esponja": ["#fde047", null, '<rect x="18" y="18" width="50" height="52" rx="6" fill="#fde047"/><circle cx="35" cy="42" r="7" fill="#fff"/><circle cx="51" cy="42" r="7" fill="#fff"/><rect x="36" y="58" width="6" height="8" fill="#fff"/><rect x="44" y="58" width="6" height="8" fill="#fff"/>'],
  "Homer Simpson": ["#fde047", null, '<circle cx="35" cy="44" r="7" fill="#fff"/><circle cx="51" cy="44" r="7" fill="#fff"/><ellipse cx="43" cy="60" rx="13" ry="7" fill="#fde68a"/>'],
  "Mickey Mouse": ["#fcd9b8", null, '<circle cx="24" cy="18" r="13" fill="#111827"/><circle cx="62" cy="18" r="13" fill="#111827"/>'],
  "Pato Donald": ["#f8fafc", null, '<ellipse cx="43" cy="56" rx="16" ry="8" fill="#f97316"/><rect x="28" y="14" width="30" height="12" rx="5" fill="#2563eb"/>'],
  "Scooby-Doo": ["#b45309", null, '<path d="M24 30 L18 10 L38 22Z" fill="#92400e"/><path d="M62 30 L68 10 L48 22Z" fill="#92400e"/><ellipse cx="43" cy="56" rx="12" ry="8" fill="#d6a05a"/>'],
  "Mônica": ["#fcd9b8", "#111827", '<rect x="24" y="66" width="38" height="20" fill="#dc2626"/>'],
  "Ben Tennyson": ["#fcd9b8", "#92400e", '<rect x="24" y="66" width="38" height="20" fill="#16a34a"/><circle cx="43" cy="76" r="6" fill="#111827"/>'],
  "Sakura Haruno": ["#fde8d8", "#f9a8d4", '<rect x="22" y="28" width="42" height="8" fill="#dc2626"/>'],
  "Hinata Hyuga": ["#fde8d8", "#1e3a8a", '<circle cx="35" cy="46" r="4" fill="#e0e7ff"/><circle cx="51" cy="46" r="4" fill="#e0e7ff"/>'],
  "Neji Hyuga": ["#fde8d8", "#92400e", '<circle cx="35" cy="46" r="4" fill="#e0e7ff"/><circle cx="51" cy="46" r="4" fill="#e0e7ff"/><rect x="22" y="28" width="42" height="8" fill="#111827"/>'],
  "Jiraiya": ["#fcd9b8", "#f8fafc", '<rect x="24" y="24" width="38" height="12" fill="#dc2626"/><path d="M30 52 v10 M56 52 v10" stroke="#dc2626" stroke-width="3"/>'],
  "Tsunade": ["#fde8d8", "#facc15", '<circle cx="43" cy="34" r="3.5" fill="#7c3aed"/>'],
  "Orochimaru": ["#f1f5f9", "#111827", '<circle cx="35" cy="46" r="3" fill="#eab308"/><circle cx="51" cy="46" r="3" fill="#eab308"/>'],
  "Kurama": ["#fb923c", null, '<path d="M24 30 L16 6 L38 22Z" fill="#fb923c"/><path d="M62 30 L70 6 L48 22Z" fill="#fb923c"/><circle cx="35" cy="46" r="3.5" fill="#dc2626"/><circle cx="51" cy="46" r="3.5" fill="#dc2626"/>'],
  "Usopp": ["#c98a5a", "#111827", '<ellipse cx="43" cy="54" rx="5" ry="9" fill="#c98a5a"/><rect x="24" y="26" width="38" height="8" fill="#65a30d"/>'],
  "Nami": ["#fde8d8", "#f97316", '<circle cx="60" cy="30" r="5" fill="#f8fafc"/>'],
  "Nico Robin": ["#fde8d8", "#111827", '<circle cx="35" cy="46" r="3" fill="#2563eb"/><circle cx="51" cy="46" r="3" fill="#2563eb"/>'],
  "Franky": ["#fcd9b8", "#2563eb", '<rect x="20" y="38" width="46" height="10" rx="5" fill="#111827"/><circle cx="43" cy="56" r="4" fill="#9ca3af"/>'],
  "Jinbe": ["#38bdf8", "#111827", '<path d="M30 58 Q43 66 56 58" stroke="#111827" stroke-width="3" fill="none"/>'],
  "Kaido": ["#e8c39a", "#111827", '<path d="M26 28 Q14 18 18 6 Q28 14 32 24Z" fill="#fde68a"/><path d="M60 28 Q72 18 68 6 Q58 14 54 24Z" fill="#fde68a"/>'],
  "Big Mom": ["#fde8d8", "#f9a8d4", '<rect x="26" y="10" width="34" height="14" rx="6" fill="#ec4899"/>'],
  "Buggy": ["#fde8d8", "#2563eb", '<circle cx="43" cy="52" r="7" fill="#dc2626"/>'],
  "Bulma": ["#fde8d8", "#38bdf8", '<circle cx="60" cy="34" r="5" fill="#facc15"/>'],
  "Kuririn": ["#fcd9b8", null, '<circle cx="36" cy="32" r="2" fill="#92400e"/><circle cx="43" cy="30" r="2" fill="#92400e"/><circle cx="50" cy="32" r="2" fill="#92400e"/><rect x="24" y="66" width="38" height="20" fill="#f97316"/>'],
  "Mestre Kame": ["#fcd9b8", null, '<rect x="22" y="40" width="42" height="10" rx="5" fill="#dc2626"/><path d="M32 58 Q43 72 54 58 L54 70 Q43 78 32 70Z" fill="#f8fafc"/>'],
  "Trunks": ["#fde8d8", "#a78bfa", '<rect x="24" y="66" width="38" height="20" fill="#2563eb"/>'],
  "Androide 18": ["#fde8d8", "#facc15", '<circle cx="35" cy="46" r="3" fill="#38bdf8"/><circle cx="51" cy="46" r="3" fill="#38bdf8"/>'],
  "Whis": ["#a5f3fc", "#f8fafc", '<ellipse cx="43" cy="18" rx="10" ry="14" fill="#f8fafc"/>'],
  "Goku Black": ["#fcd9b8", "#111827", '<rect x="24" y="66" width="38" height="20" fill="#111827"/><circle cx="60" cy="44" r="4" fill="#16a34a"/>'],
  "Shinobu Kocho": ["#fde8d8", "#7c3aed", '<circle cx="62" cy="28" r="7" fill="#a78bfa"/>'],
  "Akaza": ["#f1f5f9", "#f9a8d4", '<path d="M24 40 h38 M24 52 h38" stroke="#2563eb" stroke-width="3"/>'],
  "Mitsuri Kanroji": ["#fde8d8", "#f9a8d4", '<path d="M20 60 Q14 78 24 84 M66 60 Q72 78 62 84" stroke="#65a30d" stroke-width="6" fill="none"/>'],
  "Casca": ["#8a5a3b", "#111827", ''],
  "Power": ["#fde8d8", "#f9a8d4", '<path d="M28 28 Q22 12 32 8 Q36 18 34 28Z" fill="#dc2626"/><path d="M58 28 Q64 12 54 8 Q50 18 52 28Z" fill="#dc2626"/>'],
  "Makima": ["#fde8d8", "#dc2626", '<circle cx="35" cy="46" r="3.5" fill="#f59e0b"/><circle cx="51" cy="46" r="3.5" fill="#f59e0b"/>'],
  "Megumi Fushiguro": ["#fde8d8", "#111827", '<path d="M24 66 h38 v20 h-38Z" fill="#111827"/>'],
  "Nobara Kugisaki": ["#fde8d8", "#f97316", '<rect x="56" y="52" width="5" height="18" fill="#92400e" transform="rotate(20 58 60)"/>'],
  "Ryomen Sukuna": ["#fcd9b8", "#f9a8d4", '<path d="M26 36 h34 M30 58 h26" stroke="#111827" stroke-width="2.5"/>'],
  "Mikasa Ackerman": ["#fde8d8", "#111827", '<path d="M22 58 Q43 70 64 58 L64 72 Q43 82 22 72Z" fill="#dc2626"/>'],
  "Armin Arlert": ["#fde8d8", "#facc15", '<circle cx="35" cy="46" r="3.5" fill="#2563eb"/><circle cx="51" cy="46" r="3.5" fill="#2563eb"/>'],
  "Light Yagami": ["#fde8d8", "#92400e", '<rect x="56" y="56" width="16" height="22" fill="#111827"/>'],
  "Ryuk": ["#d6d3d1", "#111827", '<circle cx="34" cy="44" r="6" fill="#facc15"/><circle cx="52" cy="44" r="6" fill="#facc15"/><path d="M30 60 Q43 68 56 60" stroke="#111827" stroke-width="3" fill="none"/>'],
  "Edward Elric": ["#fde8d8", "#facc15", '<path d="M43 22 Q46 8 54 10" stroke="#facc15" stroke-width="5" fill="none"/>'],
  "Alphonse Elric": ["#9ca3af", null, '<path d="M43 22 L43 6" stroke="#9ca3af" stroke-width="5"/><circle cx="35" cy="46" r="3.5" fill="#dc2626"/><circle cx="51" cy="46" r="3.5" fill="#dc2626"/>'],
  "Gon Freecss": ["#fcd9b8", "#16a34a", '<path d="M30 34 L36 6 L43 30 L50 6 L56 34 Q43 24 30 34Z" fill="#16a34a"/>'],
  "Killua Zoldyck": ["#fde8d8", "#f8fafc", '<circle cx="35" cy="46" r="3.5" fill="#2563eb"/><circle cx="51" cy="46" r="3.5" fill="#2563eb"/>'],
  "Hisoka": ["#fde8d8", "#f472b6", '<text x="24" y="54" font-size="13" fill="#7c3aed" font-family="sans-serif">★</text><text x="54" y="54" font-size="13" fill="#f59e0b" font-family="sans-serif">◆</text>'],
  "Izuku Midoriya": ["#fde8d8", "#16a34a", '<circle cx="28" cy="54" r="1.8" fill="#92400e"/><circle cx="58" cy="54" r="1.8" fill="#92400e"/>'],
  "Katsuki Bakugo": ["#fde8d8", "#facc15", '<path d="M30 52 Q43 46 56 52" stroke="#111827" stroke-width="3" fill="none"/>'],
  "All Might": ["#fcd9b8", "#facc15", '<path d="M34 28 L30 6 M52 28 L56 6" stroke="#facc15" stroke-width="6" stroke-linecap="round"/>'],
  "Ichigo Kurosaki": ["#fcd9b8", "#f97316", '<rect x="58" y="30" width="7" height="44" fill="#111827" transform="rotate(18 61 52)"/>'],
  "Genos": ["#fde8d8", "#facc15", '<circle cx="35" cy="46" r="4" fill="#111827"/><circle cx="51" cy="46" r="4" fill="#facc15"/>'],
  "Ash Ketchum": ["#fcd9b8", "#111827", '<path d="M22 34 Q43 16 64 34 L64 28 Q43 14 22 28Z" fill="#dc2626"/><rect x="20" y="32" width="46" height="6" rx="3" fill="#f8fafc"/>'],
  "Charizard": ["#fb923c", null, '<path d="M18 44 L2 30 L16 62Z" fill="#38bdf8"/><path d="M68 44 L84 30 L70 62Z" fill="#38bdf8"/>'],
  "Seiya de Pégaso": ["#fcd9b8", "#92400e", '<path d="M22 34 Q43 14 64 34 L58 22 Q43 14 28 22Z" fill="#d1d5db"/>'],
  "Sailor Moon": ["#fde8d8", "#facc15", '<circle cx="20" cy="24" r="8" fill="#facc15"/><circle cx="66" cy="24" r="8" fill="#facc15"/><circle cx="43" cy="30" r="4" fill="#dc2626"/>'],
  "Inuyasha": ["#fde8d8", "#f8fafc", '<path d="M26 28 L20 8 L38 22Z" fill="#f8fafc"/><path d="M60 28 L66 8 L48 22Z" fill="#f8fafc"/>'],
  "Anya Forger": ["#fde8d8", "#f9a8d4", '<path d="M24 30 L16 16 L34 24Z" fill="#111827"/><path d="M62 30 L70 16 L52 24Z" fill="#111827"/>'],
  "Frieren": ["#fde8d8", "#f8fafc", '<path d="M20 40 L6 34 L20 50Z" fill="#fde8d8"/><path d="M66 40 L80 34 L66 50Z" fill="#fde8d8"/>'],
  "Patrick Estrela": ["#f9a8d4", null, '<path d="M43 18 L50 44 L74 44 L55 58 L62 82 L43 68 L24 82 L31 58 L12 44 L36 44Z" fill="#f9a8d4"/>'],
  "Finn": ["#fde8d8", null, '<ellipse cx="43" cy="42" rx="26" ry="28" fill="#f8fafc"/><circle cx="24" cy="20" r="7" fill="#f8fafc"/><circle cx="62" cy="20" r="7" fill="#f8fafc"/><ellipse cx="43" cy="46" rx="17" ry="15" fill="#fde8d8"/>'],
  "Jake": ["#fbbf24", null, '<ellipse cx="43" cy="46" rx="24" ry="22" fill="#fbbf24"/><circle cx="34" cy="40" r="5" fill="#fff"/><circle cx="52" cy="40" r="5" fill="#fff"/>'],
  "Marceline": ["#d6d3d1", "#111827", '<path d="M36 58 l3 7 l3-7 M46 58 l3 7 l3-7" fill="#fff"/>'],
  "Rick Sanchez": ["#d6e8d8", "#38bdf8", '<path d="M24 36 L30 10 L38 28 L43 8 L48 28 L56 10 L62 36 Q43 24 24 36Z" fill="#38bdf8"/>'],
  "Bart Simpson": ["#fde047", null, '<path d="M24 34 L28 18 L34 30 L40 16 L46 30 L52 16 L58 30 L62 18 L64 34 Q43 24 24 34Z" fill="#fde047"/>'],
  "Florzinha": ["#fde8d8", "#f97316", '<rect x="34" y="12" width="18" height="10" rx="5" fill="#dc2626"/>'],
  "Docinho": ["#fde8d8", "#111827", '<path d="M24 36 Q43 18 62 36 L62 30 Q43 20 24 30Z" fill="#111827"/>'],
  "Pernalonga": ["#9ca3af", null, '<ellipse cx="32" cy="16" rx="7" ry="16" fill="#9ca3af"/><ellipse cx="54" cy="16" rx="7" ry="16" fill="#9ca3af"/><rect x="38" y="58" width="10" height="10" fill="#fff"/>'],
  "Patolino": ["#1f2937", null, '<ellipse cx="43" cy="54" rx="17" ry="9" fill="#f97316"/><rect x="34" y="8" width="18" height="16" fill="#2563eb"/>'],
  "Pica-Pau": ["#38bdf8", "#dc2626", '<path d="M30 30 Q24 8 44 12 Q34 18 38 30Z" fill="#dc2626"/><path d="M52 50 L74 56 L52 62Z" fill="#facc15"/>'],
  "Dexter": ["#fde8d8", "#f97316", '<circle cx="34" cy="46" r="8" fill="none" stroke="#111827" stroke-width="2.5"/><circle cx="52" cy="46" r="8" fill="none" stroke="#111827" stroke-width="2.5"/>'],
  "Coragem": ["#f9a8d4", null, '<path d="M24 32 L16 10 L38 24Z" fill="#f9a8d4"/><path d="M62 32 L70 10 L48 24Z" fill="#f9a8d4"/><circle cx="43" cy="54" r="5" fill="#111827"/>'],
  "Cebolinha": ["#fde8d8", "#111827", '<path d="M38 24 Q36 10 28 12 M43 23 Q43 8 36 8 M48 24 Q52 10 58 12" stroke="#111827" stroke-width="3" fill="none"/>'],
  "Cascão": ["#fcd9b8", "#111827", '<rect x="24" y="66" width="38" height="20" fill="#facc15"/>'],
  "Magali": ["#fde8d8", "#111827", '<rect x="24" y="66" width="38" height="20" fill="#facc15"/><circle cx="62" cy="60" r="8" fill="#16a34a"/>'],
  "Gumball": ["#38bdf8", null, '<path d="M24 32 L18 12 L38 24Z" fill="#38bdf8"/><path d="M62 32 L68 12 L48 24Z" fill="#38bdf8"/>'],
  "Madara Uchiha": ["#f8e3c8", "#111827", '<circle cx="35" cy="46" r="3.5" fill="#dc2626"/><circle cx="51" cy="46" r="3.5" fill="#7c3aed"/><rect x="24" y="66" width="38" height="20" fill="#7f1d1d"/>'],
  "Obito Uchiha": ["#f8e3c8", "#111827", '<ellipse cx="43" cy="44" rx="24" ry="26" fill="#f97316"/><circle cx="51" cy="44" r="4" fill="#111827"/><path d="M28 30 Q43 44 58 58 M58 30 Q43 44 28 58" stroke="#c2410c" stroke-width="3" fill="none"/>'],
  "Shikamaru Nara": ["#fcd9b8", "#111827", '<circle cx="43" cy="14" r="8" fill="#111827"/>'],
  "Konan": ["#fde8d8", "#2563eb", '<circle cx="62" cy="26" r="7" fill="#f8fafc"/>'],
  "Deidara": ["#fde8d8", "#facc15", '<path d="M20 36 Q43 18 66 36 L66 52 Q52 30 20 46Z" fill="#facc15"/>'],
  "Sasori": ["#fde8d8", "#dc2626", '<rect x="24" y="66" width="38" height="20" fill="#111827"/><circle cx="43" cy="76" r="5" fill="#dc2626"/>'],
  "Kisame Hoshigaki": ["#38bdf8", "#1e40af", '<path d="M30 58 l5-6 l5 6 l5-6 l5 6" stroke="#fff" stroke-width="2.5" fill="none"/>'],
  "Minato Namikaze": ["#fde8d8", "#facc15", '<rect x="22" y="28" width="42" height="8" fill="#2563eb"/><rect x="24" y="66" width="38" height="20" fill="#f8fafc"/>'],
  "Hashirama Senju": ["#e8c39a", "#111827", '<rect x="22" y="28" width="42" height="8" fill="#2563eb"/><rect x="24" y="66" width="38" height="20" fill="#7f1d1d"/>'],
  "Haku": ["#fde8d8", "#111827", '<ellipse cx="43" cy="44" rx="23" ry="25" fill="#f8fafc"/><path d="M30 58 Q43 66 56 58" stroke="#dc2626" stroke-width="3" fill="none"/>'],
  "Zabuza Momochi": ["#c98a5a", "#111827", '<path d="M22 50 h42 v18 h-42Z" fill="#e5e7eb"/><rect x="58" y="18" width="8" height="50" fill="#9ca3af" transform="rotate(24 62 43)"/>'],
  "Killer Bee": ["#8a5a3b", "#facc15", '<rect x="22" y="40" width="42" height="10" rx="5" fill="#111827"/>'],
  "Portgas D. Ace": ["#fcd9b8", "#111827", '<ellipse cx="43" cy="26" rx="28" ry="7" fill="#f97316"/><rect x="28" y="13" width="30" height="13" rx="5" fill="#f97316"/><circle cx="28" cy="54" r="1.8" fill="#92400e"/><circle cx="58" cy="54" r="1.8" fill="#92400e"/>'],
  "Sabo": ["#fde8d8", "#facc15", '<rect x="26" y="8" width="34" height="20" rx="4" fill="#111827"/><rect x="20" y="26" width="46" height="6" rx="3" fill="#111827"/>'],
  "Trafalgar Law": ["#e8c39a", "#111827", '<ellipse cx="43" cy="24" rx="26" ry="12" fill="#f8fafc"/><circle cx="43" cy="20" r="4" fill="#111827"/>'],
  "Barba Branca": ["#fcd9b8", "#f8fafc", '<path d="M18 54 Q43 44 68 54 Q43 62 18 54Z" fill="#f8fafc"/>'],
  "Barba Negra": ["#c98a5a", "#111827", '<path d="M26 56 Q43 84 60 56 L60 72 Q43 86 26 72Z" fill="#111827"/>'],
  "Dracule Mihawk": ["#fde8d8", "#111827", '<rect x="20" y="24" width="46" height="7" rx="3" fill="#111827"/><rect x="30" y="8" width="26" height="17" fill="#111827"/><circle cx="35" cy="46" r="3.5" fill="#eab308"/><circle cx="51" cy="46" r="3.5" fill="#eab308"/>'],
  "Boa Hancock": ["#fde8d8", "#111827", '<circle cx="60" cy="30" r="6" fill="#facc15"/>'],
  "Monkey D. Garp": ["#fcd9b8", "#9ca3af", '<path d="M28 56 Q43 68 58 56 L58 66 Q43 76 28 66Z" fill="#9ca3af"/>'],
  "Gohan": ["#fcd9b8", "#111827", '<rect x="24" y="66" width="38" height="20" fill="#7c3aed"/>'],
  "Yamcha": ["#fcd9b8", "#111827", '<path d="M28 50 l10 8 M38 50 l-10 8" stroke="#92400e" stroke-width="2"/>'],
  "Tenshinhan": ["#fcd9b8", null, '<circle cx="43" cy="34" r="4" fill="#fff"/><circle cx="43" cy="34" r="2" fill="#111827"/>'],
  "Goten": ["#fcd9b8", "#111827", '<rect x="24" y="66" width="38" height="20" fill="#f97316"/>'],
  "Androide 17": ["#fde8d8", "#111827", '<rect x="24" y="66" width="38" height="20" fill="#111827"/>'],
  "Pan": ["#fde8d8", "#111827", '<rect x="24" y="22" width="38" height="10" rx="5" fill="#f97316"/>'],
  "Goku GT": ["#fcd9b8", "#111827", '<rect x="24" y="66" width="38" height="20" fill="#2563eb"/>'],
  "Baby": ["#d6d3d1", "#f8fafc", '<circle cx="35" cy="46" r="3.5" fill="#dc2626"/><circle cx="51" cy="46" r="3.5" fill="#dc2626"/>'],
  "Shenlong": ["#22c55e", "#16a34a", '<path d="M24 28 Q10 16 16 4 Q28 12 30 24Z" fill="#fde68a"/><path d="M62 28 Q76 16 70 4 Q58 12 56 24Z" fill="#fde68a"/><circle cx="35" cy="46" r="3.5" fill="#dc2626"/><circle cx="51" cy="46" r="3.5" fill="#dc2626"/>'],
  "Mr. Satan": ["#fcd9b8", "#111827", '<ellipse cx="43" cy="28" rx="22" ry="13" fill="#111827"/><path d="M30 56 Q43 64 56 56 L56 64 Q43 72 30 64Z" fill="#111827"/>'],
  "Giyu Tomioka": ["#fde8d8", "#111827", '<rect x="24" y="66" width="19" height="20" fill="#7f1d1d"/><rect x="43" y="66" width="19" height="20" fill="#14532d"/>'],
  "Kyojuro Rengoku": ["#fde8d8", "#facc15", '<path d="M22 38 L28 14 L36 30 L43 10 L50 30 L58 14 L64 38 Q43 24 22 38Z" fill="#facc15"/><path d="M22 38 Q43 26 64 38 L64 32 Q43 22 22 32Z" fill="#dc2626"/>'],
  "Muzan Kibutsuji": ["#f1f5f9", "#111827", '<rect x="24" y="12" width="38" height="16" rx="4" fill="#f8fafc"/><rect x="18" y="26" width="50" height="6" rx="3" fill="#f8fafc"/><circle cx="35" cy="46" r="3.5" fill="#dc2626"/><circle cx="51" cy="46" r="3.5" fill="#dc2626"/>'],
  "Tengen Uzui": ["#fde8d8", "#f8fafc", '<rect x="22" y="26" width="42" height="10" fill="#9ca3af"/><circle cx="30" cy="31" r="3" fill="#38bdf8"/><circle cx="43" cy="31" r="3" fill="#ec4899"/><circle cx="56" cy="31" r="3" fill="#38bdf8"/>'],
  "Muichiro Tokito": ["#fde8d8", "#111827", '<path d="M18 82 V36 Q18 12 43 12 Q68 12 68 36 V82 H54 V40 Q54 25 43 25 Q32 25 32 40 V82Z" fill="#111827"/><path d="M18 70 h14 v12 H18Z M54 70 h14 v12 H54Z" fill="#38bdf8"/>'],
  "Puck": ["#fde8d8", "#38bdf8", '<ellipse cx="16" cy="40" rx="12" ry="6" fill="#bae6fd" transform="rotate(-30 16 40)"/><ellipse cx="70" cy="40" rx="12" ry="6" fill="#bae6fd" transform="rotate(30 70 40)"/>'],
  "Thorfinn": ["#fde8d8", "#facc15", '<rect x="56" y="44" width="6" height="26" fill="#9ca3af" transform="rotate(20 59 57)"/>'],
  "Askeladd": ["#fde8d8", "#facc15", '<path d="M30 56 Q43 66 56 56 L56 64 Q43 72 30 64Z" fill="#facc15"/>'],
  "Canute": ["#fde8d8", "#facc15", '<path d="M24 26 l6-10 l7 8 l6-10 l6 10 l7-8 l6 10Z" fill="#facc15"/>'],
  "Thors": ["#e8c39a", "#facc15", '<path d="M24 52 Q43 86 62 52 L62 74 Q43 88 24 74Z" fill="#facc15"/>'],
  "Aki Hayakawa": ["#fde8d8", "#111827", '<circle cx="43" cy="14" r="7" fill="#111827"/>'],
  "L": ["#f1f5f9", "#111827", '<circle cx="34" cy="45" r="6" fill="none" stroke="#9ca3af" stroke-width="2"/><circle cx="52" cy="45" r="6" fill="none" stroke="#9ca3af" stroke-width="2"/>'],
  "Rukia Kuchiki": ["#fde8d8", "#111827", '<path d="M40 26 Q43 40 46 26" stroke="#111827" stroke-width="4" fill="none"/>'],
  "Shinji Ikari": ["#fde8d8", "#92400e", '<rect x="24" y="66" width="38" height="20" fill="#f8fafc"/>'],
  "Rei Ayanami": ["#f1f5f9", "#93c5fd", '<circle cx="35" cy="46" r="3.5" fill="#dc2626"/><circle cx="51" cy="46" r="3.5" fill="#dc2626"/>'],
  "Asuka Langley": ["#fde8d8", "#f97316", '<rect x="24" y="20" width="10" height="8" fill="#dc2626"/><rect x="52" y="20" width="10" height="8" fill="#dc2626"/>'],
  "Spike Spiegel": ["#fcd9b8", "#14532d", '<rect x="24" y="66" width="38" height="20" fill="#2563eb"/>'],
  "Yugi Muto": ["#fde8d8", "#7c3aed", '<path d="M22 38 L28 8 L36 28 L43 4 L50 28 L58 8 L64 38 Q43 22 22 38Z" fill="#111827"/><path d="M22 38 Q43 24 64 38 L64 30 Q43 20 22 30Z" fill="#dc2626"/><path d="M36 30 L43 14 L50 30 Q43 24 36 30Z" fill="#facc15"/>'],
  "Shiryu de Dragão": ["#fde8d8", "#111827", '<path d="M18 82 V36 Q18 12 43 12 Q68 12 68 36 V82 H56 V40 Q56 25 43 25 Q30 25 30 40 V82Z" fill="#111827"/>'],
  "Asta": ["#fcd9b8", "#9ca3af", '<rect x="22" y="28" width="42" height="9" fill="#111827"/><circle cx="43" cy="32" r="4" fill="#dc2626"/>'],
  "Natsu Dragneel": ["#fcd9b8", "#f9a8d4", '<path d="M22 62 Q43 74 64 62 L64 74 Q43 84 22 74Z" fill="#f8fafc"/>'],
  "Jotaro Kujo": ["#fcd9b8", "#111827", '<rect x="24" y="16" width="38" height="16" rx="6" fill="#111827"/><rect x="18" y="30" width="50" height="6" rx="3" fill="#111827"/>'],
  "Dio Brando": ["#fde8d8", "#facc15", '<path d="M28 58 l4 8 l4-8 M50 58 l4 8 l4-8" fill="#fff"/>'],
  "Gintoki Sakata": ["#fde8d8", "#f8fafc", '<circle cx="34" cy="45" r="4" fill="none" stroke="#9ca3af" stroke-width="2"/><circle cx="52" cy="45" r="4" fill="none" stroke="#9ca3af" stroke-width="2"/>'],
  "Sung Jinwoo": ["#fde8d8", "#111827", '<circle cx="35" cy="46" r="3.5" fill="#7c3aed"/><circle cx="51" cy="46" r="3.5" fill="#7c3aed"/>'],
  "Mob": ["#fde8d8", "#111827", '<ellipse cx="43" cy="30" rx="23" ry="13" fill="#111827"/>'],
  "Lelouch Lamperouge": ["#fde8d8", "#111827", '<circle cx="51" cy="46" r="3.5" fill="#dc2626"/>'],
  "Lula Molusco": ["#86c5b2", null, '<ellipse cx="43" cy="42" rx="20" ry="26" fill="#86c5b2"/><ellipse cx="43" cy="58" rx="7" ry="12" fill="#86c5b2"/>'],
  "Mordecai": ["#38bdf8", null, '<path d="M36 50 L62 56 L36 62Z" fill="#111827"/>'],
  "Rigby": ["#92400e", null, '<circle cx="24" cy="24" r="8" fill="#92400e"/><circle cx="62" cy="24" r="8" fill="#92400e"/><ellipse cx="43" cy="56" rx="13" ry="9" fill="#d6a05a"/>'],
  "Steven Universo": ["#fcd9b8", "#111827", '<rect x="24" y="66" width="38" height="20" fill="#ec4899"/><path d="M43 70 l3 5 l-3 5 l-3-5Z" fill="#fde047"/>'],
  "Garnet": ["#7c2d4e", "#111827", '<rect x="20" y="38" width="46" height="13" rx="6" fill="#111827"/><ellipse cx="43" cy="26" rx="24" ry="15" fill="#111827"/>'],
  "Dipper Pines": ["#fde8d8", "#92400e", '<path d="M22 34 Q43 16 64 34 L64 28 Q43 14 22 28Z" fill="#f8fafc"/><rect x="20" y="32" width="46" height="6" rx="3" fill="#2563eb"/>'],
  "Mabel Pines": ["#fde8d8", "#92400e", '<rect x="24" y="66" width="38" height="20" fill="#ec4899"/><path d="M43 70 l3 5 l-3 5 l-3-5Z" fill="#fde047"/>'],
  "Morty Smith": ["#fde8d8", "#92400e", '<rect x="24" y="66" width="38" height="20" fill="#facc15"/>'],
  "Lindinha": ["#fde8d8", "#facc15", '<circle cx="20" cy="30" r="8" fill="#facc15"/><circle cx="66" cy="30" r="8" fill="#facc15"/>'],
  "Salsicha": ["#fcd9b8", "#92400e", '<path d="M32 56 Q43 64 54 56 L54 62 Q43 70 32 62Z" fill="#92400e"/>'],
  "Tom": ["#9ca3af", null, '<path d="M24 32 L18 10 L38 24Z" fill="#6b7280"/><path d="M62 32 L68 10 L48 24Z" fill="#6b7280"/><ellipse cx="43" cy="56" rx="14" ry="9" fill="#f8fafc"/>'],
  "Jerry": ["#b45309", null, '<circle cx="22" cy="24" r="11" fill="#b45309"/><circle cx="64" cy="24" r="11" fill="#b45309"/><circle cx="22" cy="24" r="6" fill="#f9a8d4"/><circle cx="64" cy="24" r="6" fill="#f9a8d4"/>'],
  "Pateta": ["#fcd9b8", "#111827", '<ellipse cx="20" cy="44" rx="7" ry="20" fill="#111827"/><ellipse cx="66" cy="44" rx="7" ry="20" fill="#111827"/><rect x="30" y="10" width="26" height="16" rx="6" fill="#16a34a"/>'],
  "Darwin": ["#fb923c", null, '<ellipse cx="43" cy="46" rx="22" ry="24" fill="#fb923c"/><path d="M64 46 L82 34 L82 58Z" fill="#fb923c"/>'],
  "Timmy Turner": ["#fde8d8", "#92400e", '<path d="M22 34 Q43 16 64 34 L64 28 Q43 14 22 28Z" fill="#ec4899"/><rect x="20" y="32" width="46" height="6" rx="3" fill="#ec4899"/>'],
  "Danny Phantom": ["#d6f5d6", "#f8fafc", '<circle cx="35" cy="46" r="3.5" fill="#22c55e"/><circle cx="51" cy="46" r="3.5" fill="#22c55e"/><rect x="24" y="66" width="38" height="20" fill="#111827"/>'],
  "Janemba": ["#dc2626", null, "<path d=\"M26 28 Q14 14 20 4 Q30 12 33 24Z\" fill=\"#fde68a\"/><path d=\"M60 28 Q72 14 66 4 Q56 12 53 24Z\" fill=\"#fde68a\"/><circle cx=\"35\" cy=\"46\" r=\"3.5\" fill=\"#facc15\"/><circle cx=\"51\" cy=\"46\" r=\"3.5\" fill=\"#facc15\"/>"],
  "Cooler": ["#a78bfa", null, "<ellipse cx=\"43\" cy=\"30\" rx=\"17\" ry=\"13\" fill=\"#7c3aed\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#dc2626\"/>"],
  "Turles": ["#c98a5a", "#111827", "<rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#374151\"/>"],
  "Slug": ["#4ade80", null, "<path d=\"M20 34 L8 26 L20 46Z\" fill=\"#4ade80\"/><path d=\"M66 34 L78 26 L66 46Z\" fill=\"#4ade80\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#111827\"/>"],
  "Bojack": ["#5eead4", "#f97316", "<path d=\"M18 78 V36 Q18 12 43 12 Q68 12 68 36 V78 H56 V40 Q56 25 43 25 Q30 25 30 40 V78Z\" fill=\"#f97316\"/>"],
  "Tapion": ["#fde8d8", "#dc2626", "<path d=\"M28 34 L34 8 L43 28 L52 8 L58 34 Q43 22 28 34Z\" fill=\"#dc2626\"/><rect x=\"56\" y=\"44\" width=\"6\" height=\"30\" fill=\"#9ca3af\" transform=\"rotate(18 59 59)\"/>"],
  "Hirudegarn": ["#92400e", null, "<path d=\"M26 28 Q14 14 20 4 Q30 12 33 24Z\" fill=\"#d6d3d1\"/><path d=\"M60 28 Q72 14 66 4 Q56 12 53 24Z\" fill=\"#d6d3d1\"/><circle cx=\"35\" cy=\"46\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"3.5\" fill=\"#dc2626\"/>"],
  "Androide 13": ["#fde8d8", "#9ca3af", "<rect x=\"20\" y=\"24\" width=\"46\" height=\"9\" rx=\"4\" fill=\"#2563eb\"/>"],
  "Garlic Jr.": ["#5eead4", null, "<path d=\"M24 32 L18 14 L36 24Z\" fill=\"#5eead4\"/><path d=\"M62 32 L68 14 L50 24Z\" fill=\"#5eead4\"/>"],
  "Bardock": ["#fcd9b8", "#111827", "<rect x=\"22\" y=\"30\" width=\"42\" height=\"8\" fill=\"#dc2626\"/><path d=\"M28 50 l10 8\" stroke=\"#92400e\" stroke-width=\"2\"/>"],
  "Raditz": ["#fcd9b8", "#111827", "<path d=\"M18 84 V36 Q18 10 43 10 Q68 10 68 36 V84 H54 V40 Q54 24 43 24 Q32 24 32 40 V84Z\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#92400e\"/>"],
  "Nappa": ["#fcd9b8", null, "<path d=\"M30 56 Q43 64 56 56 L56 64 Q43 72 30 64Z\" fill=\"#111827\"/>"],
  "Capitão Ginyu": ["#a78bfa", null, "<path d=\"M26 28 Q18 12 28 6 Q34 16 33 26Z\" fill=\"#111827\"/><path d=\"M60 28 Q68 12 58 6 Q52 16 53 26Z\" fill=\"#111827\"/>"],
  "Zarbon": ["#5eead4", "#16a34a", "<path d=\"M18 78 V36 Q18 12 43 12 Q68 12 68 36 V78 H56 V40 Q56 25 43 25 Q30 25 30 40 V78Z\" fill=\"#16a34a\"/>"],
  "Dodoria": ["#f9a8d4", null, "<circle cx=\"28\" cy=\"26\" r=\"4\" fill=\"#f9a8d4\"/><circle cx=\"43\" cy=\"20\" r=\"4\" fill=\"#f9a8d4\"/><circle cx=\"58\" cy=\"26\" r=\"4\" fill=\"#f9a8d4\"/>"],
  "Dabura": ["#dc2626", null, "<path d=\"M26 28 Q16 14 24 6 Q32 16 33 26Z\" fill=\"#111827\"/><path d=\"M60 28 Q70 14 62 6 Q54 16 53 26Z\" fill=\"#111827\"/><path d=\"M32 56 Q43 66 54 56 L54 64 Q43 72 32 64Z\" fill=\"#111827\"/>"],
  "Babidi": ["#fde047", null, "<path d=\"M24 36 L14 30 L24 46Z\" fill=\"#fde047\"/><path d=\"M62 36 L72 30 L62 46Z\" fill=\"#fde047\"/>"],
  "Vegetto": ["#fcd9b8", "#111827", "<circle cx=\"20\" cy=\"46\" r=\"4\" fill=\"#facc15\"/><circle cx=\"66\" cy=\"46\" r=\"4\" fill=\"#facc15\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#2563eb\"/>"],
  "Gogeta": ["#fcd9b8", "#111827", "<rect x=\"22\" y=\"64\" width=\"42\" height=\"22\" fill=\"#111827\"/><rect x=\"22\" y=\"64\" width=\"42\" height=\"7\" fill=\"#facc15\"/>"],
  "Gotenks": ["#fcd9b8", "#111827", "<path d=\"M22 40 L28 14 L36 30 L43 8 L50 30 L58 14 L64 40 Q43 24 22 40Z\" fill=\"#7c3aed\"/><rect x=\"22\" y=\"64\" width=\"42\" height=\"22\" fill=\"#111827\"/>"],
  "Videl": ["#fde8d8", "#111827", "<circle cx=\"20\" cy=\"34\" r=\"7\" fill=\"#111827\"/><circle cx=\"66\" cy=\"34\" r=\"7\" fill=\"#111827\"/>"],
  "Chi-Chi": ["#fde8d8", "#111827", "<circle cx=\"43\" cy=\"16\" r=\"9\" fill=\"#111827\"/>"],
  "Androide 16": ["#fde8d8", "#f97316", "<path d=\"M18 70 V34 Q18 12 43 12 Q68 12 68 34 V70 H56 V38 Q56 24 43 24 Q30 24 30 38 V70Z\" fill=\"#f97316\"/>"],
  "Rei Piccolo": ["#4ade80", null, "<path d=\"M20 34 L8 26 L20 46Z\" fill=\"#4ade80\"/><path d=\"M66 34 L78 26 L66 46Z\" fill=\"#4ade80\"/>"],
  "Tao Pai Pai": ["#fcd9b8", "#111827", "<path d=\"M32 56 Q43 64 54 56 L54 62 Q43 70 32 62Z\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#ec4899\"/>"],
  "Pilaf": ["#38bdf8", null, "<path d=\"M24 34 L16 16 L36 26Z\" fill=\"#38bdf8\"/><path d=\"M62 34 L70 16 L50 26Z\" fill=\"#38bdf8\"/>"],
  "Oolong": ["#f9a8d4", null, "<ellipse cx=\"43\" cy=\"54\" rx=\"10\" ry=\"7\" fill=\"#f472b6\"/><circle cx=\"39\" cy=\"54\" r=\"2\" fill=\"#be185d\"/><circle cx=\"47\" cy=\"54\" r=\"2\" fill=\"#be185d\"/>"],
  "Hit": ["#a78bfa", null, "<ellipse cx=\"43\" cy=\"28\" rx=\"18\" ry=\"12\" fill=\"#7c3aed\"/><circle cx=\"35\" cy=\"46\" r=\"3\" fill=\"#dc2626\"/><circle cx=\"51\" cy=\"46\" r=\"3\" fill=\"#dc2626\"/>"],
  "Zamasu": ["#5eead4", "#f8fafc", "<path d=\"M28 34 L36 8 L43 28 L50 8 L58 34 Q43 22 28 34Z\" fill=\"#f8fafc\"/><circle cx=\"66\" cy=\"46\" r=\"4\" fill=\"#facc15\"/>"],
  "Kale": ["#e8c39a", "#111827", "<circle cx=\"20\" cy=\"30\" r=\"7\" fill=\"#111827\"/><rect x=\"24\" y=\"66\" width=\"38\" height=\"20\" fill=\"#dc2626\"/>"],
  "Caulifla": ["#fde8d8", "#111827", "<path d=\"M20 44 Q14 14 43 12 Q72 14 66 44 Q60 24 43 24 Q26 24 20 44Z\" fill=\"#111827\"/>"],
  "Toppo": ["#e8c39a", "#f8fafc", "<path d=\"M26 52 Q43 84 60 52 L60 74 Q43 88 26 74Z\" fill=\"#f8fafc\"/>"],
  "Kefla": ["#fde8d8", "#111827", "<path d=\"M20 44 Q14 12 43 10 Q72 12 66 44 Q60 22 43 22 Q26 22 20 44Z\" fill=\"#111827\"/><circle cx=\"20\" cy=\"46\" r=\"4\" fill=\"#facc15\"/><circle cx=\"66\" cy=\"46\" r=\"4\" fill=\"#facc15\"/>"],
  "Paragus": ["#e8c39a", "#9ca3af", "<path d=\"M28 56 Q43 68 58 56 L58 68 Q43 78 28 68Z\" fill=\"#9ca3af\"/><path d=\"M30 42 l8 8\" stroke=\"#92400e\" stroke-width=\"2\"/>"],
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
