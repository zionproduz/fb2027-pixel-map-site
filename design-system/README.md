Identidade do **Festival do Brasil**, festa popular de **05 de janeiro de 2027**. Pense num cartaz lambe-lambe brasileiro: cores puras a 100%, letras pesadas e apertadas, bandeiras dos estados recortadas em módulos geométricos e textura de impressão gasta por cima. Não use degradê, transparência suave, cantos arredondados de interface nem sombra desfocada.

## Voz e conteúdo

- Escreva em português do Brasil, com tom popular e afirmativo. Use frases curtas, de faixa de rua: “Brasil segue em frente”, “Aqui é Brasil com S”, “O Brasil não cabe no quintal de ninguém”.
- Trechos de hino e canção popular vão em caixa baixa, em `enligas-display` (ex.: “verás que um filho teu não foge à luta”). As palavras de força ganham outra cor (“não foge” em `vermelho`, o resto em `azul-claro`).
- O local é Brasília: nos posts de atração, a data vem como `05 JAN 2027 - BSB`.
- A data aparece em toda peça, sempre como `05 JAN 2027`. Nos key visuals, empilhada em três linhas; nos cartazes, em linha com o `brilho` como separador (componente `Data`).
- O nome é **Festival do Brasil** (era Festival do Futuro até dez/2026). O “4” no lugar do A (FESTIV4L) existe só no logo; em texto corrido, escreva normal.
- Em peças de equipe, o nome da área vai em caixa alta (DIREÇÃO, ROTEIRO, CASTING / LINEUP…), com barra para separar duplas.
- Não use emoji. Para estrelas em texto, use ★★★★ (quatro, como na faixa “BRASIL SEGUE EM FRENTE ★★★★”).

## Logo

Vetores de `festival do brasil.ai` (IDV de 04/12/2026), todos em `azul-logo` no arquivo. Três versões:

- **Horizontal** (aplicação principal, `Logos/fb-logo-horizontal.svg`): FESTIV4L em cima, *do* BRASIL embaixo. Sobre `branco` é sempre `azul-logo`; sobre fundo de cor, em `branco` ou na tinta do key visual.
- **Vertical** (`Logos/fb-logo-vertical.svg`): FES / TIV4L·do / BRA / SIL. É a assinatura dos cartazes, capas, crachá e brindes (copo, ecobag, bottons, capinha).
- **Compacto** (`Logos/fb-logo-compacto.svg`): FES / TIV4L·do / BRASIL, para espaço quase quadrado (ecobag amarela).
- Cada versão tem um `-white.svg`. Para outra tinta, use o componente `Logo` (`versao`: `horizontal`, `vertical` ou `compacto`).
- O logo é desenhado com letras de quatro famílias: Burn (FE, TIV), Baserio (o S com laço), Chunk (4, L, BRASIL) e Enligas (o “do”). Nunca redigite o logo com fonte; use o vetor.
- **Área de proteção**: deixe livre em volta do logo uma margem de cerca de 7% da largura dele.
- **Lockup com losango**: no vertical, o `losango-bandeira` fica à direita do “BRA”; no horizontal, depois de “BRASIL”. Cor em `acento-sobre-<fundo>`. O componente `Logo` com `losango` faz isso. No key visual o losango não encosta no logo: vai grande no canto superior direito, ao lado da data.
- Nos cartazes de frase aparece também uma assinatura em duas linhas, FESTIVAL / *do* BRASIL com losango, sem o “4”. Ela não veio em vetor: não redesenhe; use o horizontal ou peça o arquivo.
- **Sombra de key visual**: o logo ganha uma extrusão sólida para baixo e à direita, sem desfoque, com contorno fino da cor do fundo (ver a tabela em Cor). Use só em key visual e cartaz; nunca em assinatura pequena.

## Cor

- A paleta são as dez cores da prancha Cores: `verde`, `azul`, `amarelo`, `vermelho`, `ciano`, `roxo`, `laranja`, `verde-bandeira`, `marinho`, `azul-claro`. Complete com `branco` e `preto`. Use cada cor sempre chapada.
- O texto sobre cada fundo segue `tinta-sobre-<cor>`: `preto` sobre `verde`, `amarelo`, `ciano` e `laranja`; `branco` sobre o resto. Branco sobre `vermelho` (4,0:1) e sobre `verde-bandeira` (3,1:1) só serve para títulos de 24px ou mais.
- O acento de cada fundo segue `acento-sobre-<cor>`, igual às capas de WhatsApp (ex.: `amarelo` + `preto` + losango `vermelho`).
- As quatro variações de key visual (componente `KeyVisual`):

| variação | fundo | letra | sombra | data | losango |
|---|---|---|---|---|---|
| azul-amarelo | `azul` | `amarelo` | `verde` | `ciano` | `branco` |
| azul | `azul` | `branco` | `vermelho` | `ciano` | `branco` |
| amarelo | `amarelo` | `branco` | `azul` | `roxo` | `ciano` |
| roxo | `roxo` | `branco` | `amarelo` | `amarelo` | `ciano` |

- O padrão de bandeiras usa uma subpaleta própria: `marinho`, `azul-claro`, `vermelho`, `branco`, `laranja`, `verde-bandeira`. Não coloque `verde` neon, `ciano` nem `roxo` dentro do padrão.

## Tipografia

- **Principais.** `burn-display` (TBJ Burn ExtraBold) para chamadas, títulos e atrações. `chunk-display` (Chunk) para frases curtas largas e para a data. As duas vão sempre em caixa alta.
- **Secundárias.** `enligas-display` (Enligas, caixa baixa, entrelinha 0,756) para frases poéticas. `relaxe-display` (Relaxe, caixa alta irregular) para frases de cartaz. O arquivo da Relaxe não desenha acentos: se a frase tem Á, Ã, É ou Ç, desenhe o acento à parte ou troque por Burn ou Chunk.
- **Rótulos.** `rotulo` (Burn ExtraBold 32,2px, letras espaçadas) para títulos de seção. `rotulo-aplicacao` (Burn Light + Burn ExtraBold) para legendas de duas palavras, como “APLICAÇÃO **PRINCIPAL**”.
- **Capas de equipe.** `capa-area` (Barlow Regular) no nome da área, em arco.
- **Baserio** serve só para o S do logo.
- Componha os títulos empilhados, com entrelinha fechada. Na mesma frase, misture tamanhos e famílias (“o BRASIL / NÃO CABE / no QUINTAL / de NINGUÉM”). Dê a cada linha uma cor e uma sombra sólida deslocada (`TextoSombra`).

## Elementos, padrão e textura

- **Formas** (`Forma`, vetores em `Elementos/`): brilho, losango-bandeira, cata-vento, xadrez-diagonal, sol e estrela. Use sempre chapadas, em uma cor da paleta, espalhadas como pontuação. O brilho é o separador de data e o “cintilar” em volta do logo.
- **Faixa ornamental** (`Ornamento`, `Faixa`): arabesco branco com estrelas e o olho-bandeira (`amarelo` e `azul` fixos). Vai no rodapé dos key visuals, repetida e intercalada com “BRASIL SEGUE EM FRENTE ★★★★”, e nas laterais dos cartazes.
- **Padrão de bandeiras** (`Padrao`, `Padrao/padrao-bandeiras.svg`): mosaico de módulos de 128px (15 × 8,5 em 1920×1080) feito com as bandeiras dos estados. Use como moldura de cartaz, faixa no topo do key visual e superfície de brinde (copo, ecobag, credencial). Recorte o padrão; não deforme.
- **Texturas** (`Textura`, `Texturas/`): grit, dirt, halftone, rolled ink e ink tex, em preto sobre transparente. Aplique em multiplicar sobre a peça pronta, com intensidade entre 0,25 e 0,6.

## Peças

- **Capa de WhatsApp** (`CapaPerfil`): logo vertical + losango + nome da área em arco, nas dez combinações do `Perfil whatsapp.ai` (a IDV nova ainda não refez as capas; a composição foi adaptada ao logo novo).
- **Key visual 16:9** (`KeyVisual`): logo horizontal ocupando a largura toda, data empilhada e losango grande no canto superior direito, faixa do padrão no topo à direita, brilhos, faixa ornamental no rodapé e textura.
- **Cartaz de frase 1080×1440** (`Cartaz`): moldura de padrão, miolo de cor chapada, logo no topo, frase empilhada no meio e data em linha embaixo.
- **Posts 1080×1350**: `PostFrase` (frase sobre o padrão), `PostLineup` (painel girado com os nomes) e `PostAtracao` (foto em retícula duotone e nomes com selo “convida”). Todos fecham com `FaixaData`.
- **Crachá 54×86 mm** (`Credencial`): padrão, logo vertical, foto, nome em `amarelo` sobre `marinho` e faixa de função.
- **Botton** (`Botton`): as quatro artes da prancha.
- **Brindes**: ecobag, copo, camiseta, boné, body, toalha, pulseira, caderno e capinha não têm componente. Siga os mockups em `Aplicacoes/`: padrão de bandeiras cobrindo a peça com o logo vertical aplicado, ou campo chapado (`amarelo`, `vermelho`) com logo e frase em `enligas-display`.
- Os mockups de todas as pranchas e as peças finais estão em `Aplicacoes/`.
- **Avatar das redes**: o perfil usa um monograma “4L” num círculo. O vetor não veio nos arquivos; não redesenhe, peça o arquivo.
- **Cartazes da IDV nova** (`Aplicacoes/cartaz-*.jpg`): logo vertical grande sobre faixa diagonal (azul, verde, amarelo), frases (“Aqui é Brasil com S”, “Eu acredito é na rapaziada”, “Minha carne é de carnaval”, “Puro suco de Brasil”, “Rede social melhor que essa não há”), cartaz da mão (Lula) e os seis bichos em gravura colorida (capivara, caramelo, lobo-guará, mico-leão, onça, tucano) com o logo vertical em faixa diagonal.

## Iconografia

A marca não tem biblioteca de ícones: as seis formas de composição fazem esse papel. Não use ícones de linha de terceiros nem emoji.
