# Arcade Local

Portal arcade offline com 40 jogos (14 clássicos + 26 novos com física real), desenvolvido em HTML5, CSS3 e JavaScript puro.

## Como executar
1. Extraia `Arcade_Local.zip` para uma pasta.
2. Abra `index.html` em um navegador moderno (Chrome, Firefox, Edge ou Safari).
3. Não é necessário instalar dependências, iniciar servidor ou possuir conexão com a internet.

## Jogos
- **Snake:** setas ou WASD, pontuação e crescimento.
- **Tetris:** sete peças clássicas, rotação, próxima peça, níveis, linhas, pausa e queda instantânea.
- **Pong:** jogador contra CPU, placar até cinco pontos.
- **Flappy Bird:** gravidade, obstáculos e pontuação; espaço ou toque para voar.
- **Jogo da Velha:** jogador contra IA com bloqueio de jogadas vencedoras.
- **Jogo da Memória:** oito pares, tentativas e temporizador.
- **2048:** setas para mover, combinar peças e somar pontos.
- **Campo Minado:** tabuleiro 10×10 com dez minas; clique para revelar e botão direito para marcar.

## Novos jogos — Lote 1 (Futebol)
Todos seguem o mesmo padrão: tela inicial com instruções e dificuldade, **Começar**, **Pausar/Continuar**, **Reiniciar**, pontuação, tela de resultado com **Jogar Novamente** e recorde individual (integrado ao Ranking e às Estatísticas). Funcionam com mouse, toque e teclado.
- **Disputa de Pênaltis:** 5 cobranças contra o goleiro da IA, morte súbita em caso de empate. Mouse/toque: clique no ponto do gol, segure para carregar a força e solte. Teclado: setas + Espaço.
- **Seja o Goleiro:** 12 chutes (posições, velocidades e efeitos diferentes), 3 vidas. Arraste para mover o goleiro; setas no teclado.
- **Mira Certa:** acerte alvos no gol com vento lateral que desvia a bola.
- **Desafio do Travessão:** 10 chutes, cada um de mais longe; acerte a barra.
- **Física (js/physics.js):** gravidade, arrasto do ar, efeito Magnus (curva), quique com perda de energia, colisão real com traves e travessão, rede e vento. P pausa/continua em qualquer um deles.

## Novos jogos — Lote 2
- **Faltas:** 5 cobranças com barreira (que pula na dificuldade alta) e goleiro. A barra EFEITO (toque nela ou teclas Q/E) faz a bola curvar em volta da barreira.
- **Drible Maluco:** corra com a bola (presa ao pé por uma mola, balança nas curvas) desviando de marcadores e carrinhos. O botão DRIBLE (ou Espaço) faz uma arrancada lateral com invencibilidade; passar rente a um defensor dá bônus e combo.
- **Air Hockey:** primeiro a 7 gols contra a CPU. Colisões elásticas disco × taco e disco × borda; a batida ganha a velocidade do seu taco.
- **Corrida Infinita:** pule (segure para pular mais alto), deslize sob barras suspensas e colete orbes; a velocidade cresce com o tempo.

## Novos jogos — Lote 3
- **Boliche**: 10 quadros com strike/spare, pinos com colisão círculo×círculo (massas), canaletas, deslize para lançar e efeito pela curva do gesto.
- **Mini Golf**: 9 buracos com paredes, areia, água, rampas, bumpers e moinhos giratórios (colisão com superfície em movimento).
- **Pinball**: mesa inclinada com gravidade, flippers com velocidade angular, bumpers, estilingues, alvos, multiplicador e bola salva.
- **Doodle Jump**: pulo com gravidade, plataformas móveis/quebráveis, molas, hélice, monstros e tiros.
- Goleiros dos jogos de futebol com física real (salto, mergulho, queda e levantar). Espaço inicia/continua qualquer jogo. Telas maiores no PC.

## Funcionamento offline (Service Worker)
- O Service Worker (`sw.js`) e o manifesto (`manifest.webmanifest`) só funcionam quando o portal é servido por **http(s) ou localhost** (ex.: Vercel, GitHub Pages, `npx serve`). Abrir `index.html` direto do disco (`file://`) continua funcionando, mas sem instalação/cache do navegador.
- Instalação no Android: abra o endereço no Chrome > menu > "Instalar app".
- **A cada atualização de arquivos, aumente `CACHE_VERSION` em `sw.js`**, senão o navegador continua mostrando a versão antiga.

## Dados
Recordes, partidas, resultados e configurações são armazenados exclusivamente no `LocalStorage` do navegador. Os dados permanecem no dispositivo e no perfil de navegador utilizado. Limpar os dados do navegador pode removê-los.

## Estrutura
```text
Arcade_Local/
├── index.html
├── README.md
├── sw.js
├── manifest.webmanifest
├── css/style.css
├── js/app.js
├── js/games.js       (14 jogos originais)
├── js/games2.js      (framework padrão + Lote 1)
├── js/games3.js      (Lote 2)
├── js/games4.js      (Lote 3)
├── js/games5.js      (Lote 4)
├── js/games6.js      (Lote 5)
├── js/games7.js      (Lote 6)
├── js/games6b.js     (Lote 6.1 — Ritmo)
├── js/games8.js      (Lote 7 — Batalha Naval e Paciência)
├── js/physics.js     (física da bola)
├── js/pwa.js         (registro do Service Worker)
├── js/storage.js
└── assets/           (ícones)
```

## Observações
- Sem frameworks, bibliotecas, fontes remotas ou backend.
- O portal e os jogos funcionam localmente após a extração.
- O progresso é local a cada navegador/dispositivo.
- Todos os jogos têm os botões **Iniciar** e **Reiniciar**; ao sair de um jogo ele é encerrado por completo.
- Novos jogos: Quebra-blocos, Space Invaders, Forca e Sudoku (12 no total) e visual renovado.
- Também: Xadrez e Damas contra a IA; Pong, Flappy, Quebra-blocos, Space Invaders, Forca, Sudoku, Xadrez e Damas têm níveis de dificuldade.

## Ajustes 2
- **Sudoku:** erros ilimitados, −3 pontos por erro.
- **Mini Golf:** 20 mapas; Fácil = 9 mais fáceis, Normal = mistura aleatória, Difícil = 9 mais difíceis.
- **2048:** peças deslizam e as fusões dão um "pulso"; também aceita deslizar o dedo.
- **Quebra-blocos:** power-ups caem dos blocos (+3 bolas e bola gigante, mais lenta e que atravessa blocos).
- **Space Invaders:** inimigos mais lentos e power-ups (tiro rápido, triplo e perfurante).

## Novos jogos — Lote 4
- **Geometry Dash:** cubo que corre sozinho, pula espinhos, buracos e blocos, trampolins, 3 vidas e pontos de retorno; fase fixa por dificuldade (verificada como possível por um planejador automático).
- **Helicopter:** segure para subir, gravidade real, caverna gerada com passagem cada vez mais estreita, blocos e moedas.
- **Tower Stack:** empilhe blocos que deslizam; a sobra cai com gravidade, perfeitos dão combo e o bloco volta a crescer.
- **Labirinto:** 3 fases com labirintos novos, bolinha com inércia e colisão, joystick por arrasto, moedas e relógio; no Difícil o labirinto fica no escuro.

## Novos jogos — Lote 5 (Reflexo)
- **Toupeira:** 60 s, grade 3×3, combo, toupeira dourada, bombas (Normal e Difícil), martelo animado e atalhos de teclado numérico.
- **Simon Says:** 4 cores com sons, sequência crescente, mais rápida a cada rodada; vidas e meta por dificuldade.
- **Teste de Reação:** 5 rodadas medidas em ms, penalidade por clique antecipado e sinais falsos azuis (Normal e Difícil).
- **Pesca:** barco, linha e anzol com física (pêndulo, gravidade e arrasto na água), peixes de valores diferentes, águas-vivas com choque e bota velha.

## Novos jogos — Lote 6
- **Asteroids:** nave com inércia (sem atrito), tela que dá a volta, asteroides que se partem em 3 tamanhos, disco voador que atira, ondas crescentes.
- **Sobrevivência:** arena com hordas, tiro automático no mais próximo, cristais de XP, 8 melhorias à escolha a cada nível (incl. lâminas orbitais) e joystick por arrasto.
- **Tango (Sol e Lua):** grade 6×6 gerada na hora com solução única garantida (gerador + solucionador), sinais = e ×, destaque de erros e pontuação por tempo/erros.

## Lote 6.1 — Ritmo
- **Ritmo** (estilo Friday Night Funkin' / piano de teclas): 4 pistas, setas que caem, notas longas, combos (×4), barra de vida, julgamento Perfeito/Ótimo/Bom/Erro e nota final (S–D).
- A música (bateria, baixo e melodia) é **sintetizada pelo navegador**, então não há arquivos de áudio e funciona 100% offline. As fases são geradas por código: Aurora (Fácil, 96 BPM), Neon Rush (Normal, 120 BPM) e Overdrive (Difícil, 132 BPM).
- Teclas: D F J K ou setas. No celular, toque direto nas pistas (multitoque).

## Lote 2 — Jogos estilo LinkedIn + 8 Ball Pool (2026-12-18)
- Novos: **Queens, Zip, Mini Sudoku, Patches, Sumbreak, Pinpoint, Crossclimb e Wend** (os do LinkedIn que faltavam; o Tango já existia), em português e sem limite diário, mais **8 Ball Pool** (sinuca contra a IA). Total: **49 jogos**.

## Lote 1 — Paciência e Ritmo (2026-12-18)
- Paciência: botão **💡 Dica** (tecla H) destaca um movimento possível; embaralhar o monte é ilimitado, 3 primeiros grátis e do 4º em diante tira ponto.
- Ritmo: **6 músicas** para escolher na tela inicial e trocar pelo PAUSADO (Aurora, Neon Rush, Overdrive, Cidade Neon, Funk da Madrugada, Pixel Heart), cada uma com ritmo, melodia e cor próprios.

## Trocar dificuldade no PAUSADO (2026-12-16)
- Nos jogos com dificuldade, a tela **PAUSADO** (ESC ou botão Pausar) mostra Fácil/Normal/Difícil com a atual marcada e desabilitada; clicar em outra reinicia o jogo na nova dificuldade.

## Clássicos com Pausar e resultado (2026-12-16)
- Os 14 clássicos ganharam botão **Pausar** (tecla P ou Esc; pausa sozinho ao trocar de aba) e **tela de resultado** com pontos, recorde e **Jogar Novamente**, no mesmo visual dos jogos novos.

## Filtro por categoria (2026-12-16)
- Chips na tela inicial: Todos, Futebol, Arcade, Ação, Esportes, Estratégia, Lógica, Reflexo e Ritmo, cada um com a contagem de jogos. A escolha fica salva e cada card mostra a etiqueta da categoria.

## Lote 7
- **Batalha Naval:** posicionar a frota (manual ou sorteio), turnos contra a IA (Fácil: quase aleatória; Normal: caça e mira; Difícil: cálculo de probabilidade).
- **Paciência (Klondike):** toque para mover automático ou arraste; Fácil compra 1 carta, Normal compra 3, Difícil compra 3 com 2 reciclagens; desfazer, fim automático.
- Testados com partidas completas simuladas (lógica, IA, arrastar, desfazer, reciclagem e término automático). Veja `RELATORIO.md`.
