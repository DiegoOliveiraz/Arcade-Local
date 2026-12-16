# Relatório do projeto Arcade Local

## 1. Situação atual
- Portal arcade offline em **HTML + CSS + JavaScript puro**, visual escuro neon, com ranking, estatísticas e recorde individual por jogo, Service Worker (offline), manifest e ícones.
- **40 jogos no portal** (14 clássicos + 26 novos). A meta inicial era 38; passou para 40 com o **Tango** e o **Ritmo**, que você pediu depois.
- **Lote 7 fechado em 2026-12-16:** Batalha Naval e Paciência testados com partidas completas simuladas (ver seção 6). Este zip é a entrega completa do Lote 7.

## 2. O que foi entregue, em ordem
| Entrega | O que contém |
|---|---|
| Lote 1 (Futebol) | Disputa de Pênaltis, Seja o Goleiro, Mira Certa (com vento), Desafio do Travessão. Motor de física próprio (`physics.js`). |
| Animações nos antigos | Flappy, Snake, Pong, Breakout, Space Invaders, 2048 e Memory. |
| Lote 2 | Faltas, Drible Maluco, Air Hockey, Corrida Infinita. Service Worker, manifest e ícones. |
| Ajustes | Telas maiores no PC, Air Hockey mais fácil, Espaço inicia os jogos, goleiro com física real (salto, mergulho, queda e levantar), cobra mais responsiva. |
| Lote 3 | Boliche, Mini Golf, Pinball, Doodle Jump. |
| Dificuldade | Xadrez, Damas e Jogo da Velha recalibrados; Fácil/Normal/Difícil com os mesmos nomes em todos os jogos; Sudoku menos brutal. |
| Ajustes 2 | Sudoku com erros ilimitados (−3 pontos por erro); Mini Golf com 20 mapas; 2048 com animação de deslize; Quebra-blocos com power-ups; Space Invaders mais lento e com power-ups. |
| Lote 4 | Geometry Dash, Helicopter, Tower Stack, Labirinto. |
| Lote 5 | Toupeira, Simon Says, Teste de Reação, Pesca. |
| Lote 6 | Asteroids, Sobrevivência, Tango (Sol e Lua). |
| Lote 6.1 | Ritmo (estilo Friday Night Funkin' / piano de teclas), com música sintetizada no navegador. |
| Lote 7 | Batalha Naval e Paciência (Klondike). Fechado em 2026-12-16 com testes completos. |

## 3. Padrão de cada jogo novo
Tela inicial, Começar (também pelo **Espaço**), Pausar/Continuar, Reiniciar, instruções, pontuação, tela de resultado, Jogar Novamente, recorde individual, Fácil/Normal/Difícil, e funcionamento no PC e no celular. A tela dos jogos fica maior no PC.

## 4. Destaques técnicos
- **Física real:** gravidade, arrasto, quique, colisões círculo×círculo e círculo×parede, paredes móveis (flippers, moinhos), inércia, pêndulo (anzol da Pesca).
- **Puzzles gerados com solução única:** Tango (gerador + solucionador) e labirintos aleatórios.
- **IA com dificuldade calibrada por simulação:** Xadrez, Damas, Jogo da Velha, Batalha Naval, Air Hockey.
- **Música offline:** o jogo Ritmo sintetiza bateria, baixo e melodia no próprio navegador.

## 5. Dificuldade (resumo das calibragens)
- **Xadrez e Damas:** a IA erra de propósito. Um jogador "cuidadoso" simulado faz: Xadrez 100% / 96% / 75% e Damas 95% / 65% / 35% (Fácil / Normal / Difícil).
- **Jogo da Velha:** casual vence 79% / 50% / 17%.
- **Batalha Naval (simulação):** casual vence ~67% / 51% / 25%.
- **Ritmo:** jogador preciso faz Full Combo no Fácil e Normal; casual termina o Normal e perde no Difícil.
- **Metas de pontos** (Toupeira, Pesca, Asteroids, Simon) foram ajustadas com bots, que não erram como gente: podem precisar de ajuste.

## 6. Como foi testado
- Navegador Chromium automatizado com bots jogando e capturas de tela; simulações em Node para as partes de lógica.
- **Fechamento do Lote 7 (2026-12-16):** 59 verificações automáticas em Node sobre o código real de `games8.js` — 500 frotas aleatórias válidas; IA dos 3 níveis simulada em 1.500 partidas por nível (casual vence ~63% / ~51% / ~23%, conferindo a calibragem da seção 5); 300 embaralhamentos de Paciência válidos; regras do Klondike (cor/número, Rei em coluna vazia, fundação, revelar carta, sequência junta, pontuações); compra 1 e 3, reciclagem preservando a ordem e limite de 2 no Difícil; 200 partidas de bot sem carta sumir/duplicar; e a camada de jogo exercitada com toque/teclado simulados: posicionar/girar/desfazer/sortear/pronto, vencer e perder a Batalha Naval, comprar/desfazer/arrastar/toque automático/desistir na Paciência, término automático subindo as 52 cartas e vitória com bônus. Correção aplicada: tiro repetido na Batalha Naval agora avisa e não gasta o turno, e a mensagem acompanha acerto/água. **Não** houve captura de tela nesta rodada (o Chromium disponível aqui não abriu para automação) — o visual foi conferido por código e coordenadas, não por imagem.
- **Nunca testado em celular Android real** nem em outros navegadores.
- Os bots não substituem você jogando: o ajuste fino de dificuldade depende do seu teste.

## 6.1 Trocar dificuldade no PAUSADO (2026-12-16)
- Pedido de Diego: no PAUSADO (ESC ou botão Pausar), os jogos com dificuldade mostram Fácil/Normal/Difícil com a atual marcada e desabilitada; clicar em outra reinicia o jogo já na nova dificuldade, sem sair e voltar. Vale para os 24 jogos novos com `diffs` (framework em `games2.js`) e os 8 clássicos com seletor (Pong, Flappy, Jogo da Velha, Quebra-blocos, Space Invaders, Sudoku, Xadrez, Damas). Boliche, Pinball e os clássicos sem dificuldade não mostram a linha. Testado no Chromium: Batalha Naval, Pong e Sudoku trocando e reiniciando (Sudoku 34 -> 29 casas dadas), Boliche/Snake sem a linha, sem erros.

## 7. Pendências e pontos de atenção
1. ~~Lote 7: testar partida completa~~ — feito em 2026-12-16 (seção 6). Resta você jogar os dois no Android e dizer se a sensação está boa.
2. Testar tudo no **Android** (toque, tamanhos, som do Ritmo).
3. Ritmo: se o som parecer adiantado/atrasado no celular, falta um ajuste de calibração.
4. ~~Clássicos sem Pausar/tela de resultado~~ — feito em 2026-12-16: botão Pausar (tecla P/Esc, pausa automática ao sair da aba, tempo pausado não conta) e tela de resultado com pontos, recorde e Jogar Novamente nos 14 clássicos, centralizados no `setup()` de `games.js` (Tetris mantém a pausa própria e ganha a tela de resultado). Testado no Chromium: os 14 pausam e retomam; resultado conferido em Snake, Flappy, Jogo da Velha e Forca, sem erros no navegador.
5. ~~Filtro por categoria na tela inicial~~ — feito em 2026-12-16: chips Todos/Futebol/Arcade/Ação/Esportes/Estratégia/Lógica/Reflexo/Ritmo com contagem, etiqueta de categoria em cada card, contador filtrado e escolha salva nas configurações. Testado em Node (21 verificações) e no Chromium com capturas em largura de PC e de celular, sem erros no navegador.
6. O Service Worker só funciona servido por http(s) ou localhost (Vercel, por exemplo), não abrindo o `index.html` do disco. A cada atualização aumente `CACHE_VERSION` em `sw.js` (agora `arcade-local-v18-dificuldade`), senão o navegador mostra a versão antiga.

## 8. Estrutura de arquivos
`index.html` · `css/style.css` · `sw.js` · `manifest.webmanifest` · `assets/` · `js/`: `app.js` (portal), `storage.js` (recordes/ranking), `physics.js`, `games.js` (14 clássicos), `games2.js` (framework + Lote 1), `games3.js` (Lote 2), `games4.js` (Lote 3), `games5.js` (Lote 4), `games6.js` (Lote 5), `games7.js` (Lote 6), `games6b.js` (Lote 6.1), `games8.js` (Lote 7).

## 9. Lista dos 40 jogos
- **Clássicos (14):** Snake, Tetris, Pong, Flappy Bird, Jogo da Velha, Memory, 2048, Campo Minado, Quebra-blocos, Space Invaders, Forca, Sudoku, Xadrez, Damas.
- **Lotes 1 e 2 (8):** Disputa de Pênaltis, Seja o Goleiro, Mira Certa, Desafio do Travessão, Faltas, Drible Maluco, Air Hockey, Corrida Infinita.
- **Lote 3 (4):** Boliche, Mini Golf, Pinball, Doodle Jump.
- **Lote 4 (4):** Geometry Dash, Helicopter, Tower Stack, Labirinto.
- **Lote 5 (4):** Toupeira, Simon Says, Teste de Reação, Pesca.
- **Lote 6 (3):** Asteroids, Sobrevivência, Tango.
- **Lote 6.1 (1):** Ritmo.
- **Lote 7 (2):** Batalha Naval, Paciência.

## 10. Zips entregues
`Lote2` · `Ajustes` · `Lote3` · `Dificuldade` · `Ajustes2` · `Lote4` · `Lote5` · `Lote6` · `Lote6-1` · **este: `Lote7-dificuldade`** (o mais completo, contém tudo dos anteriores).
