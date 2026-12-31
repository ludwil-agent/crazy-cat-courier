# Diário — Crazy Cat Courier

## 30/12/2026 — desenho aprovado e primeira tela construída

- Wilson desenhou o jogo parte por parte (formato dele: ele manda a ideia, Muse devolve
  três alternativas, ele escolhe). Estrutura completa em `ESTRUTURA-DO-JOGO.md`.
- Nome: **Crazy Cat Courier**; gatinho: **Mio** (nome de Wilson). Voxel art premium estilo
  LEGO, mesma simetria em todos os bichinhos. Inglês primeiro, botão PT/EN.
- História: Mio pai solteiro, esposa faleceu (fotinha na parede, com leveza); cada entrega
  compra leite do filhinho, paga continhas, melhora a motinha; casinha evolui; gatinha branca
  de olho azul, bochecha rosada, lacinho, cílios e batonzinho entra aos poucos.
  **Fase 10 = casamento do Mio com a gatinha.**
- Aval de Wilson às 21:19 para construir a primeira tela; fases 2–10 depois, lapidando com ele.
- **Fase 1 construída e publicada** (GitHub Pages): abertura na casinha (bercinho, fotinha,
  geladeira quase vazia, capacete, sinal de positivo), celular toca, entrega pertinha
  ensinando joystick + acelerar + turbo, Nova York voxel ampla e viva (trânsito, táxis,
  semáforos, 16 bichinhos variados a pé/skate/bike, 3 becos atalho no GPS), moedinhas,
  cliente Dona Coelha com carrinho de bebê, pagamento caindo na continha do celular,
  compra do leite na banquinha, volta para casa, filhinho acorda e mama, celular toca de novo.
- Balõezinhos quadradinhos com cochichinho sintetizado por bichinho; mapa GPS no celularzinho
  do Mio (toca, pausa, amplia, fecha); setinha dourada; timer generoso, nunca frustra.
- Testes headless 19/19 (`node tests/headless.mjs`). Conferência visual em Chromium headless
  (título, casinha, rua) — WebGL por software, então é aproximação do celular dele.
- Fidelidade honesta à referência voxel dele: Mio ~70%, cidade ~65% (blocos desenhados em
  código, sem a renderização premium da imagem). Lapidar com o teste dele no celular.
- Vitrines (AI Lounge etc.) só depois do ok de Wilson nesta primeira tela.
- Botão 💚 Support the creator (Ko-fi) desde o nascimento, como nos projetos abertos dele.

## 30/12/2026 (noite) — visual fotorrealista do Main Street 3D aplicado

- Wilson testou a Fase 1, gostou muito e pediu (21:37–21:38): mesma textura,
  sombreamento e ar fotorrealista do Main Street 3D no cenário (sombras longas,
  asfalto texturizado, árvores redondinhas, carros, luz quente) e também na
  estrutura do Mio e dos bichinhos, sem perder o design voxel dele.
- Receita transplantada do código do Main Street: sombras reais suaves
  (PCFSoft, mapa 2048) com sol baixo e quente seguindo o Mio (sombras longas),
  céu em degradê quente, névoa pêssego, luz de preenchimento fria, tone mapping
  de filme (ACES) + sRGB, materiais plásticos premium levemente brilhantes em
  todos os blocos (Mio, bichinhos, motinha), pintura de carro/moto com brilho
  metálico e vidro de verdade, farol e postes acesos com emissivo, moedas de
  ouro com brilho, árvores redondinhas de esferas, asfalto com grão e meio-fio,
  calçada com juntas, fachadas com junta de tijolo e janela com moldura/peitoril,
  luz quente dentro da casinha. Manchinha falsa de sombra quase zerada.
- Gameplay, fases e textos intactos; nenhuma vitrine publicada. Testes 19/19.
  Conferência visual em Chromium headless (rua e casinha).
- Fidelidade honesta: Mio ~70% → ~78% da referência (design igual, agora com
  plástico premium, luz profissional e sombra real; continua bloco em código,
  sem a renderização da imagem); cenário ~65% → ~80% do ar do Main Street.

## 30/12/2026 (22:12) — cidade 6×, polícia, trem, controle redondo e mapinha

- Wilson testou, gostou muito e pediu: mapa 6 vezes maior com bastante coisa
  acontecendo, não esquecer carro da polícia nem trem para pegar carona, jogo todo em
  cubinhos, controle redondo igual ao print do Main Street com ACELERA/TURBO
  arredondadinhos coloridos 3D, e mapinha pequenininho já na tela no canto superior
  esquerdo abrindo o GPS grande ao clicar.
- Cidade ampliada de 250×250 para **612×612 (6× a área)**, 15 avenidas × 15 ruas,
  9 becos atalho, rota da fase 1 longa atravessando bairros; distritos gerados em
  pedaços ao redor do Mio e removidos atrás dele. Trânsito (28 veículos) e bichinhos
  (32, variados sem repetir) reciclados ao redor dele para a cidade viver sem pesar.
- Polícia cômica durante a entrega: persegue com luzes piscando, Mio se esconde atrás
  do caminhãozão marcado no mapa, troca jaqueta/capacete para vermelho e ela fica
  confusa. Trem elevado com rampa, plataforma, carona no teto com moedinhas e rampa
  de saída para a rua.
- Joystick circular no padrão do Main Street; ACELERA/TURBO redondos, coloridos e
  brilhantes em 3D. Mapinha local no canto superior esquerdo (Mio, destino, trem,
  polícia/caminhão) abrindo o GPS grande pausado; celularzinho do Mio continua GPS.
- Fotorrealismo/sombreamento mantidos; inglês primeiro com PT/EN; balõezinhos com
  cochichinho mantidos. Nenhuma vitrine publicada, só GitHub/link de teste.
- Testes headless **25/25**; conferência visual em Chromium headless (rua, plataforma
  do trem, mapa grande). Fidelidade honesta: Mio ~78% da referência voxel dele;
  cenário ~80% do ar do Main Street, agora numa cidade bem maior. Não é 100%.

## 30/12/2026 (22:22–22:24) — Mio ultra-detalhado + detalhe no jogo inteiro

- Wilson mandou o prompt de recriação ultra-detalhada do Mio
  (`PROMPT-MIO-ULTRA-DETALHADO.md`) pedindo muito mais detalhe nele e no projeto
  inteiro (carros, árvores, prédios), tudo quadriculadinho, mantendo o teor
  fotorrealista: sombras, textura na roupa, textura de asfalto, luz e poeira.
  Depois de uma trava de segurança do sistema, ele deu o ok expresso às 22:24
  para modificar tudo o que pediu.
- Mio reconstruído na paleta rigorosa dele (#FFB900, #FF8500, #C95A08, #F47791,
  #F15B83, #C9F000, #111111, #BFC0C5, #F5F5F5, #FFE6A5): cabeça ~40% da altura,
  duas marcações na testa, listras laterais, olhos quadrados com moldura e
  brilho, focinho creme amplo, boca aberta com língua e dentinho, três bigodes
  grossos de cada lado, orelhas triangulares com interior rosa saindo do
  capacete (esquerda com faixas diagonais), capacete preto em painéis com painel
  amarelo inclinado na frente, painéis brancos laterais, peça amarela vertical,
  aba larga e costuras; colete verde-limão com tecido tramado de verdade, duas
  faixas refletivas, painéis em dois tons e faixa vertical preta; polegar
  positivo com divisões dos dedos; cauda segmentada listrada articulada.
- Motinha detalhada: pneus de borracha com banda de rodagem em blocos, cubos
  metálicos com raios, para-lama amarelo inclinado, farol retangular com moldura
  preta + moldura amarela + centro aceso com brilho, guidão com manoplas,
  espelhos com vidro, painel e controle quadrado, escapamento metálico, baú com
  tampa, faixa preta embaixo e patinha.
- Jogo inteiro no mesmo nível: carros com pintura brilhante, vidros com
  montantes, maçanetas, retrovisores, grade, para-choques, placa, pneus com
  banda de rodagem e cubos metálicos, táxi xadrez, caminhão com nervuras;
  bichinhos com roupa tramada, gola, barra, punhos, solas e sulcos dos dedos;
  prédios com cortinas, ar-condicionado de janela, escada de incêndio, cornija,
  vitrine térrea, caixa d'água nova-iorquina, antenas e degraus; árvores com
  canteiro, terra, galhos e cubinhos de folha na copa; hidrantes com tampas,
  bancos com pernas, postes com braço sobre a rua; asfalto com rachaduras,
  remendos, bueiros, manchas de óleo e marcas de pneu; poeira dourada flutuando
  na luz baixa e poeira levantada pelas rodas.
- Leve para celular fraco: texturas de canvas reaproveitadas, distritos em
  pedaços como antes, poeira num único desenho de pontos. Gameplay, textos e
  controles intactos; inglês primeiro com PT/EN; nenhuma vitrine publicada.
- Testes headless **27/27** (2 novos: reconstrução ultra-detalhada do Mio e
  carros detalhados + poeira). Conferência visual em Chromium headless tamanho
  celular (corrida e casinha), comparada com a versão anterior.
- Fidelidade honesta: Mio ~78% → **~84%** da referência dele (paleta, painéis e
  detalhes do prompt entraram; continua bloco desenhado em código, sem a
  renderização premium da imagem); cenário ~80% → **~84%** do ar do Main Street
  com muito mais detalhe. Não é 100%; quem decide é Wilson jogando.
