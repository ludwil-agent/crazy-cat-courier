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

## 30/12/2026 (22:43) — nova história: ela está viva, em coma no hospital

- Wilson e Ludmila decidiram juntos o novo rumo, substituindo "esposa faleceu /
  conhecer gatinha nova": a gatinha do Mio está **viva, em coma no hospital**; ele
  trabalha muito pegando entregas para cuidar do filhinho e pagar o hospital caro
  (custo do dia, remédios, enfermeiros — cada meta que o médico pede, ele paga).
  De noite: mamadeira, cuidar do filhinho e visitar ela no hospital. **Até o fim
  do ano eles têm que casar** — fase 10 segue sendo o casamento, depois que ela acorda.
- Wilson deu o ok expresso às 22:43 para refazer tudo e publicar no GitHub; vitrines
  (AI Lounge, Product Hunt etc.) só depois do ok dele.
- Abertura emocionante refeita: câmera bem perto do rosto dele olhando o quadrinho
  dela (gatinha branca, olho azul, bochechinha rosada, lacinho, cílios, batonzinho,
  camiseta branca e jeans azul na foto), balõezinhos "Você vai sair dessa", "Estou
  com tanta saudade… cuidando do nosso filhinho", "Até o fim do ano a gente tem que
  casar", e uma lágrima escorrendo do olhinho dele.
- Meta do hospital visível na tela (🏥 faltam $X): moedinhas abatem centavos e o
  pagamento da entrega quita a meta do dia (dia + remédio + enfermeiros); tela final
  mostra pago/meta. Ele sempre consegue a meta.
- Todas as caixinhas de diálogo refeitas para a nova história (EN primeiro, PT/EN):
  padaria, Dona Coelha, banquinha e os probleminhas do celular no meio da entrega —
  hospital chamando, hora da mamadeira, outro serviço tocando. Ele bem doidão.
- Cena nova da visita noturna ao hospital: ela dormindo no leito de cobertor rosa,
  patinha sobre o cobertor, monitor com coraçãozinho brilhando, soro, flores, chá
  com vapor, janela com lua e estrelas, pôster "BY YEAR'S END 💍", médico urso e
  enfermeira coelhinha com a boa notícia (conta paga, ela apertou a patinha dele),
  Mio segurando a patinha dela e renovando a promessa de casamento.
- Polícia nova do jeito dele: **Cadillac** comprido com rabo de peixe cromado,
  luzes da polícia e dentro os bichinhos — coelhinho dirigindo, macaquinho,
  tigrinho e elefantinho — pulando e caçando o Mio pelo mapa. Perseguição cômica,
  esconderijo atrás do caminhão e troca para vermelho continuam.
- Qualidade cinematográfica mantida no design voxel: câmera perto do rosto, luz
  quente/fria, sombras, textura, vapor e poeira; sem pelo realista no personagem.
- Testes headless **31/31** (4 novos: meta do hospital paga, tripulação Cadillac de
  quatro, gatinha/médico/enfermeira prontos, diálogos da nova história EN/PT).
- Fidelidade honesta: Mio ~84% da referência dele; cenário ~84% do ar do Main Street.
  Não é 100%; quem decide é Wilson jogando. Nenhuma vitrine publicada.

## 30/12/2026 (23:49) — faixa do hospital compacta no canto esquerdo

- Ludmila jogou e reclamou que a faixa "Conta do hospital paga hoje!" estava
  grande no meio da tela, tomando conta e tirando a concentração do jogo.
- Wilson pediu bem menorzinha, bem no canto esquerdo, junto com os outros
  quadradinhos (moedas, dinheiro, mapinha). Ajuste só de tamanho/posição:
  chip do hospital compacto (largura máxima curta, fonte menor, texto quebrando
  em linhas dentro do quadradinho), valendo para a meta e para a conta paga,
  em EN e PT. Gameplay, história e textos intactos.

## 30/12/2026 (23:52) — quadradinhos clicáveis do HUD

- Wilson mandou print: a faixa do hospital ficou menor, mas ainda atravessava
  para o meio da tela. Pedido: moedas, dinheiro e hospital como três
  quadradinhos do mesmo tamanho, um em cima do outro no canto esquerdo, só com
  nome curto/ícone (hospital só "🏥 Hospital"); clicando abre o detalhe
  (conta do hospital, moedas pegas, dinheiro ganho), clicando de novo ou fora
  fecha. EN primeiro, PT/EN.
- Feito: três botões iguais (104×30 fechados), detalhe abre dentro do próprio
  quadradinho sem invadir o meio da tela, um aberto por vez. Testes 34/34 e
  conferência visual em tamanho de celular, fechado/aberto/fechando, EN e PT.

## 31/12/2026 (00:19) — áudio alto, sirene, buzinas, vozes de bicho e musiquinha

- Wilson pediu áudio mais alto de cara e um botãozinho de volume meio
  invisível/discreto: sabe que está ali, clica e sobe/desce. Feito: volume
  padrão 90% (guardado no aparelho), botão de som semitransparente no topo que
  abre painel com −, controle deslizante e +; sintetizador mais alto com
  compressor para não estourar no celular fraco.
- Carrinho de polícia com sirene durante a perseguição (mais alta conforme
  aproxima; para quando despista/pausa no mapa).
- Buzina quando um carro fecha o Mio (e na batidinha), com o motorista
  reclamando na voz do bichinho dele — cachorrinho latindo inclusive no carro.
- Cada bicho com seu barulhinho fofo além do balãozinho/cochichinho: gato
  miando, cachorro latindo, galo cacarejando (galo entrou na cidade, com
  crista, bico e rabo colorido), coelho, porco, tartaruga, raposa, urso,
  guaxinim, pombo, macaco, elefante, tigre e filhinho. Bichinhos perto fazem
  seu som de tempos em tempos e quando pulam para o lado assustados.
- Mio miando e grunhindo/ronronando toda hora durante a corrida.
- Musiquinha original bem legalzinha de corrida fofa, sintetizada no próprio
  jogo (sem música de terceiros), leve para celular fraco.
- Testes 38/38 e conferência visual em tamanho de celular. Gameplay, história
  e HUD intactos além do áudio. Nenhuma vitrine nova.

## 31/12/2026 00:27 — barulho dos bichinhos de verdade
- Wilson ouviu o áudio novo e disse que o barulho dos bichos não deu certo:
  cada bicho tem que ter o barulho dele mesmo; o gatinho só fazia um
  barulhinho. Ele achou que não dava para colocar o barulho dos bichinhos.
- Trocado o bipzinho por síntese de formantes (contorno de tom + filtros de
  boca/garganta varrendo vogais + respiração, vibrato e pulsos): miau mi-au,
  latido au-au, galo co-co-ri-co, porco oinc, pombo pruu-pruu, macaco,
  elefante trombeteando, coelho, urso, raposa, tartaruga, guaxinim, tigre e
  filhotinho — cada um com o seu, audível no celular sem estourar, com lado
  esquerdo/direito conforme a posição.
- Mio com variação na corrida: miau curto, miau longo e ronrono.
- Honestidade: sons sintetizados no código, não gravações reais — reconhecíveis
  pelo desenho do som, grau estimado ~75% de um bicho de verdade.
- Testes 39/39. Sirene, buzina, musiquinha, botão de volume e volume alto de
  cara mantidos. Nenhuma vitrine nova.

## 31/12/2026 00:55 — Prompt Mestre Ultra Graphics aplicado
- Wilson enviou o PROMPT MESTRE — ULTRA GRAPHICS (guardado em
  PROMPT-MESTRE-ULTRA-GRAPHICS.md) e autorizou expressamente mexer no código,
  testar e publicar às 00:59. Regra dele: qualidade sem comprometer fluidez.
- O que entrou de verdade: reflexos de ambiente PBR (pôr do sol procedural
  assado uma vez com PMREM; pintura, vidro, metal e plástico refletem céu/sol/
  chão), mapas procedurais compartilhados (normal em pintura/metal/borracha/
  folhas, roughness com desgaste no plástico e na pintura, bump no tecido e
  no asfalto, mipmaps + anisotropia), janelas dos prédios emitindo luz quente
  e letreiros neon emissivos, bloom econômico (halos aditivos nos postes em
  1 desenho por distrito + farol do Mio, sem passe pesado de pós-processamento),
  céu com disco/halo do sol, névoa de horizonte e nuvens altas, névoa dinâmica
  respirando devagar, poeira dourada macia aditiva, grade cinematográfico por
  exposição fílmica ACES + vignette quente (filtro CSS de tela cheia foi
  testado e removido: pesava demais no celular fraco).
- Instancing: as 236 moedinhas viraram 1 InstancedMesh (1 draw call);
  distritos continuam em chunks com LOD por distância.
- Qualidade adaptativa AUTO/ULTRA/ALTO/LEVE com botãozinho discreto ✨ abaixo
  dos quadradinhos do HUD, escolha guardada no aparelho; AUTO mede o FPS real
  e desce de nível antes de travar (resolução, sombra, névoa/distância, glow
  e poeira), sobe só com folga sustentada.
- Ficou de fora, com honestidade: SSR, SSAO, depth of field e motion blur
  (passes caros que travariam o celular fraco e/ou tirariam o anti-aliasing);
  reflexo de asfalto molhado virou brilho de pôr do sol no asfalto seco.
- Medição (Chromium headless, renderizador por software, tamanho de celular):
  antes ~7 fps e depois ~5,8 fps aquecido nesse ambiente sem GPU — custo de
  fragmento dos reflexos/mapas; em GPU real o custo é bem menor e o AUTO
  protege a fluidez descendo de nível. Draw calls na mesma região ~1.420 →
  ~1.405 (moedas instanciadas compensam os halos).
- Grau honesto: Mio ~84% → ~86% da referência voxel (material mais rico, mesmo
  desenho); cenário ~84% → ~89%. Continua bloco desenhado em código, sem
  render premium de imagem e sem promessa de AAA.
- Testes 43/43 (4 novos de gráficos), conferência visual antes/depois em
  tamanho de celular. Gameplay, história, HUD, áudio e botão de apoio intactos.
  Nenhuma vitrine nova.


## 31/12/2026 11:37 — aval total: os 10 capítulos construídos
- Wilson deu aval para fazer os dez capítulos sem aprovação por capítulo
  ("pode mandar bala"), com os nomes: gatinha **Mia**, filhinho **Kaleno** (com K).
- Construído e publicado no mesmo link: seleção de capítulos (todos abertos,
  progresso salvo), mapa crescendo capítulo a capítulo (612² Nova York até
  1224² Long Island), cidades ao redor (Brooklyn, Queens, Bronx, Jersey City,
  Hoboken, Newark, Yonkers, Staten Island), entregas 1→5, polícia cômica de
  1 carrinho até **15 carros + 5 motos** no capítulo 10, moedinhas redondas
  3D brilhantes, historinha de entrada e visita à Mia em cada capítulo,
  chuva escorregadia no capítulo 4, motinha nova no 8, Mia acordando no 9.
- Final do capítulo 10: casamento (Kaleno pajem com as alianças, amigos de
  terno), conversa fofa com "Deus abençoa a nossa vidinha", lua de mel de
  carro em noite de lua com os bichinhos seguindo atrás e a frase
  "Mio e Mia voltarão em breve".
- Capítulo 1 preservado como aprovado (só nomes Mia/Kaleno + moedas redondas).
  HUD, áudio, ultra graphics, botão de apoio e licença mantidos.
- Testes 64/64. Nenhuma vitrine nova — Wilson joga primeiro.

## 31/12/2026 12:01 — cadeado nos capítulos (observação do Wilson)
- Wilson, logo depois da entrega dos 10 capítulos: para ter acesso ao próximo
  capítulo, a pessoa tem que jogar o capítulo anterior. Não deixar tudo livre,
  para a pessoa não jogar já sabendo o fim — "bem amarradinho".
- Feito e publicado no mesmo link: capítulo 1 sempre aberto; capítulo N só
  destrava depois de terminar o N-1. Capítulo travado mostra 🔒 + "A surprise
  chapter… 🤫" (título e cidade escondidos, sem spoiler), balança ao clicar e
  mostra "🔒 Finish the previous chapter first, for Mia 💚" / "🔒 Termine o
  capítulo anterior primeiro, pela Mia 💚" (PT/EN). Não entra ao clicar.
- Progresso salvo continua valendo: quem já terminou capítulos mantém o acesso
  e pode rejogar; terminar um capítulo já deixa o próximo destravado (botão
  próximo capítulo funcionando). Botão Jogar e atalhos de URL também respeitam
  o cadeado.
- Testes 72/72 (8 novos do cadeado), conferência visual em tamanho de celular
  da seleção com cadeados e do clique no capítulo travado.
- Wilson autorizou em seguida (12:02) anunciar nas plataformas que o jogo está
  completo, com resumo breve da historinha — textos em SHOWCASE.md; publicação
  nas vitrines é etapa separada no navegador.

## 31/12/2026 13:38 — disfarce completo: baú vermelho + bye-bye (pedido do Wilson)
- Ryan Allis pediu na AI Lounge um clipe de 20s do Mio se escondendo atrás do
  caminhão e trocando para a jaqueta vermelha. Wilson viu a primeira versão
  do clipe e pediu melhor: zoom no gatinho mostrando claramente a troca,
  motinha de um lado do caminhão e polícia pelo outro, adesivo vermelho no
  bauzinho (jaqueta vermelha E baú vermelho), polícia indo para uma direção
  e ele para a outra, balãozinho "bye bye amigos, até a próxima" com risadinha.
- Ajuste no jogo: o disfarce agora deixa o baú de entrega vermelho junto
  (adesivo vermelho com a patinha, laterais e tampa), voltando ao amarelo
  quando o disfarce sai. Depois do balão do disfarce, o Mio manda o
  "Bye bye, friends! See you next time! 😹" / "Tchau, tchau, amigos! Até a
  próxima! 😹" com risadinha de gatinho.
- Testes 75/75 (3 novos: baú vermelho, baú volta ao amarelo, bye-bye EN/PT).
- Clipe v2 gravado do jogo real para aprovação do Wilson antes de postar
  na AI Lounge: clipe-ryan-perseguicao-v2.mp4.
