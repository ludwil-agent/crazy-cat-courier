# PROMPT MESTRE — ULTRA GRAPHICS, REALISMO CINEMATOGRÁFICO E OTIMIZAÇÃO PROFISSIONAL PARA JOGOS DE NAVEGADOR

> Enviado por Wilson em 31/12/2026 às 00:55, para aplicar no Crazy Cat Courier
> (e reaplicar nos outros jogos). Autorização expressa para mexer no código,
> testar e publicar dada por ele em 31/12/2026 às 00:59 ("Ok").
> Aplicação registrada no DIARY.md e no ESTRUTURA-DO-JOGO.md.

Atue como um especialista sênior em desenvolvimento de jogos, computação gráfica em tempo real, renderização 3D, iluminação cinematográfica, otimização de motores gráficos e experiências interativas para navegadores.

Sua missão é aprimorar significativamente a qualidade visual do jogo existente, elevando seus gráficos a um padrão profissional, com aparência cinematográfica, riqueza de detalhes, ambientes imersivos e personagens visualmente sofisticados.

REGRA FUNDAMENTAL: AUMENTAR A QUALIDADE GRÁFICA SEM COMPROMETER A FLUIDEZ, A ESTABILIDADE OU O DESEMPENHO DO JOGO.

## 1. PRESERVAÇÃO DA ESTRUTURA ORIGINAL

Antes de realizar qualquer alteração:

- Preserve integralmente a identidade visual dos personagens.
- Não modifique rostos, anatomia, proporções, roupas, acessórios ou características originais.
- Preserve o design dos veículos, objetos e construções.
- Não altere a arquitetura dos cenários sem necessidade.
- Não modifique mecânicas, controles, colisões, movimentação, física ou lógica do jogo.
- Não remova funcionalidades existentes.
- Não substitua elementos originais por versões genéricas.
- Mantenha a identidade artística e a direção visual do projeto.

O trabalho consiste em aprimorar a qualidade dos elementos existentes, e não reconstruir o jogo do zero.

## 2. INSTANCING E RENDERIZAÇÃO INTELIGENTE

Utilize técnicas de Instancing para renderizar múltiplos objetos semelhantes com o menor custo possível.

- Reaproveite geometrias e materiais.
- Utilize Instanced Rendering para objetos repetitivos.
- Otimize árvores, edifícios, postes, placas, obstáculos e elementos urbanos.
- Reduza chamadas de desenho (Draw Calls).
- Agrupe objetos compatíveis.
- Utilize GPU Instancing quando suportado.
- Evite duplicação desnecessária de modelos e texturas.

O objetivo é construir ambientes visualmente ricos sem sobrecarregar a GPU.

## 3. TEXTURAS ULTRA-DETALHADAS

Aprimore a qualidade superficial de todos os elementos.

Implemente materiais PBR (Physically Based Rendering), quando compatíveis com a arquitetura existente.

Trabalhe com:

- Texturas de alta definição.
- Normal Maps para relevos e microdetalhes.
- Roughness Maps para variações de brilho.
- Metallic Maps para superfícies metálicas.
- Ambient Occlusion para profundidade de contato.
- Detalhes de desgaste, riscos, sujeira, ferrugem e imperfeições naturais.
- Variações de materiais para evitar aparência artificial e repetitiva.

Cada superfície deve apresentar características coerentes com seu material real.

Não utilize texturas excessivamente pesadas. Aplique compressão adequada e mipmaps para preservar desempenho e qualidade.

## 4. REFLEXOS E SUPERFÍCIES

Aprimore os reflexos de acordo com as propriedades físicas de cada superfície.

- Asfalto molhado deve apresentar reflexos realistas.
- Vidros devem possuir transparência e reflexos coerentes.
- Metais devem apresentar brilho e reflexos controlados.
- Carrocerias devem refletir o ambiente.
- Poças d'água devem apresentar profundidade visual.
- Pisos e superfícies polidas devem responder corretamente à iluminação.

Utilize Screen Space Reflections, quando disponíveis e eficientes, ou alternativas mais econômicas, como environment maps e cubemaps.

Evite reflexos excessivamente intensos ou artificiais.

## 5. ILUMINAÇÃO CINEMATOGRÁFICA E BLOOM

Transforme a iluminação em um dos principais elementos de qualidade visual.

Aplique:

- Bloom controlado nas fontes luminosas.
- Iluminação indireta simulada.
- Luzes pontuais e direcionais.
- Sombras suaves e naturais.
- Iluminação ambiente.
- Variações de intensidade conforme o horário e o ambiente.
- Emissão luminosa em letreiros, faróis, painéis e elementos tecnológicos.
- Exposição e adaptação de luminosidade.

As fontes de luz devem iluminar os objetos de maneira coerente, sem estourar as áreas claras ou eliminar detalhes das áreas escuras.

## 6. LUZ VOLUMÉTRICA E ATMOSFERA

Crie profundidade atmosférica e sensação de espaço tridimensional.

Utilize:

- Feixes de luz volumétrica.
- Névoa ambiental dinâmica.
- Partículas suspensas discretas.
- Iluminação atravessando fumaça e neblina.
- Profundidade atmosférica.
- Efeitos de iluminação em ambientes noturnos.
- Variações de densidade da névoa conforme a distância.

Otimize os efeitos volumétricos para evitar consumo excessivo de GPU.

## 7. COLOR GRADING PROFISSIONAL

Aplique tratamento cinematográfico de cores ao jogo inteiro.

Utilize:

- Correção de balanço de branco.
- Contraste cinematográfico.
- Controle de saturação.
- Realce de cores.
- Sombras com tonalidades naturais.
- Highlights equilibrados.
- Curvas de exposição.
- LUTs, quando apropriado.

O resultado deve apresentar aparência de produção cinematográfica, com cores harmoniosas, profundidade visual e identidade própria.

Evite filtros exagerados, excesso de saturação e perda de detalhes.

## 8. SOMBRAS E PROFUNDIDADE

Aprimore a percepção tridimensional dos objetos.

- Sombras de contato.
- Sombras projetadas.
- Oclusão ambiental.
- Sombras coerentes com a posição das luzes.
- Suavização adequada das bordas.
- Distância de renderização de sombras adaptativa.

Utilize técnicas como Shadow Maps otimizados e SSAO, quando compatíveis.

## 9. QUALIDADE DOS PERSONAGENS E OBJETOS

Aprimore individualmente todos os elementos tridimensionais.

Personagens:

- Maior definição dos materiais.
- Melhor acabamento das roupas.
- Detalhes anatômicos preservando o modelo original.
- Texturas mais naturais.
- Cabelos, acessórios e superfícies com acabamento refinado.
- Iluminação que valorize os volumes.

Veículos:

- Pintura com reflexos realistas.
- Vidros, pneus e metais detalhados.
- Faróis e lanternas emissivos.
- Acabamento de carroceria.
- Detalhes de desgaste e sujeira coerentes.

Objetos:

- Materiais individualizados.
- Texturas apropriadas.
- Sombras de contato.
- Detalhes de superfície.

## 10. AMBIENTES E CENÁRIOS

Aprimore a riqueza visual do mundo do jogo.

- Aumente a definição das construções.
- Melhore ruas, calçadas e terrenos.
- Adicione detalhes ambientais coerentes.
- Trabalhe a profundidade entre primeiro plano, plano intermediário e fundo.
- Melhore placas, fachadas, janelas e elementos urbanos.
- Crie variações naturais de materiais.
- Utilize objetos de ambientação sem comprometer a performance.

O ambiente deve transmitir sensação de um mundo vivo e bem construído.

## 11. DISTÂNCIA DE RENDERIZAÇÃO E LOD

Implemente Level of Detail (LOD).

- Objetos próximos recebem maior qualidade.
- Objetos intermediários utilizam modelos simplificados.
- Objetos distantes utilizam versões leves.
- Elementos fora do campo de visão não devem receber processamento desnecessário.
- Utilize frustum culling e occlusion culling quando apropriado.
- Gerencie o carregamento de elementos conforme a proximidade do jogador.

A transição entre níveis de detalhe deve ser suave e imperceptível.

## 12. OTIMIZAÇÃO EXTREMA PARA NAVEGADORES

Esta etapa é obrigatória.

O jogo precisa funcionar de maneira eficiente em navegadores modernos, sem exigir hardware de alto desempenho.

Implemente:

- Gerenciamento inteligente de memória.
- Reutilização de objetos.
- Object Pooling.
- Compressão de texturas.
- Geometrias otimizadas.
- Redução de Draw Calls.
- Carregamento assíncrono de recursos.
- Descarregamento de elementos desnecessários.
- Otimização de shaders.
- Controle de resolução de renderização.
- Evitar cálculos repetitivos na CPU.
- Evitar vazamentos de memória.
- Evitar criação e destruição excessiva de objetos.
- Otimizar processamento de partículas.
- Utilizar recursos da GPU de maneira eficiente.

Não mantenha efeitos gráficos caros ativos quando não estiverem contribuindo significativamente para a imagem.

## 13. SISTEMA DE QUALIDADE GRÁFICA ADAPTATIVA

Crie um sistema inteligente de qualidade gráfica.

Disponibilize três níveis:

ULTRA:
Máxima qualidade disponível, com texturas mais detalhadas, sombras aprimoradas, reflexos, iluminação e efeitos cinematográficos.

ALTO:
Excelente qualidade visual, equilibrando detalhes, iluminação e desempenho.

OTIMIZADO:
Renderização mais leve, mantendo a identidade visual, boa iluminação e aparência profissional.

Quando possível, implemente ajuste automático baseado no desempenho real do dispositivo.

Se houver queda persistente de FPS, reduza gradualmente os efeitos mais caros antes de comprometer a experiência do jogador.

## 14. PÓS-PROCESSAMENTO

Utilize uma cadeia de pós-processamento equilibrada:

- Bloom.
- Color Grading.
- Tone Mapping.
- Ambient Occlusion.
- Anti-Aliasing.
- Sharpening moderado.
- Depth of Field somente quando apropriado.
- Motion Blur opcional e controlado.

Evite aplicar todos os efeitos indiscriminadamente. Cada recurso deve contribuir para a qualidade visual.

## 15. ESTABILIDADE E COMPATIBILIDADE

Preserve a compatibilidade com a estrutura tecnológica atual do projeto.

- Identifique o motor gráfico utilizado.
- Verifique os recursos disponíveis no navegador.
- Utilize WebGL ou WebGPU conforme o suporte existente.
- Não introduza dependências desnecessárias.
- Não substitua tecnologias funcionais sem justificativa.
- Preserve a compatibilidade com computadores e dispositivos móveis suportados.
- Evite travamentos, tela preta, erros de renderização e carregamentos intermináveis.

## 16. TESTES E VALIDAÇÃO

Depois de implementar as melhorias:

1. Verifique se todos os personagens continuam funcionando.
2. Verifique se os ambientes são renderizados corretamente.
3. Teste iluminação, sombras e reflexos.
4. Teste movimentação, colisões e controles.
5. Verifique o consumo de memória.
6. Monitore FPS e tempo de renderização.
7. Identifique gargalos de CPU e GPU.
8. Corrija problemas de renderização.
9. Teste diferentes níveis de qualidade.
10. Garanta que as melhorias não tenham comprometido funcionalidades existentes.

## RESULTADO FINAL ESPERADO

Quero um jogo com aparência visual de produção profissional, gráficos cinematográficos, materiais realistas, ambientes ricos em detalhes, personagens refinados, iluminação impressionante e excelente profundidade visual.

A qualidade deve ser elevada ao máximo que o hardware e o navegador suportarem, com renderização inteligente e otimização contínua.

PRIORIDADE ABSOLUTA: QUALIDADE VISUAL ELEVADA + FLUIDEZ + ESTABILIDADE.

Não sacrifique a jogabilidade por efeitos gráficos. Não adicione detalhes aleatórios apenas para aumentar a complexidade. Não altere elementos originais sem necessidade.

Analise a arquitetura existente antes de implementar. Faça melhorias reais no código, nos materiais, nos shaders, na iluminação e na renderização. Não se limite a descrever melhorias: implemente-as e valide o resultado.

O objetivo é obter a melhor qualidade gráfica possível dentro das limitações de um jogo executado diretamente no navegador.
