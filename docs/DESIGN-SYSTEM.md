# Design System — direção visual

## Paleta extraída do escudo fornecido
Cores aproximadas extraídas diretamente da imagem:
- Escarlate principal: `#B91617`
- Amarelo ouro: `#FDE403`
- Branco quente: `#FDFDFD`

Cores auxiliares recomendadas:
- Fundo escuro: `#120A0A`
- Vinho profundo: `#650D10`
- Texto claro: `#FFF9ED`
- Cinza de apoio: `#A8A2A0`

Usar amarelo como destaque, não como fundo dominante em todas as seções. Vermelho deve carregar a identidade.

## Direção gráfica
O próprio escudo deve inspirar o sistema:
- círculos concêntricos
- arcos
- linhas grossas
- recortes geométricos
- tipografia condensada/forte para títulos
- números gigantes (`1909`, `1939`)

Criar elementos decorativos em CSS/SVG simples, sem alterar o escudo oficial.

## Tipografia
Escolher fontes web gratuitas e de carregamento confiável. Combinação desejada:
- Display: condensada, esportiva/editorial, forte.
- Interface/texto: sans-serif limpa e altamente legível.

Evitar fontes caricatas de futebol e fontes excessivamente futuristas.

## Hero sem fotografia
Como não há abundância de fotos, o hero deve funcionar por direção de arte:
- fundo vermelho/vinho com profundidade
- escudo grande, íntegro, podendo ficar parcialmente fora do viewport
- arcos/círculos derivados do escudo
- textura muito sutil
- `GURI TEIMOSO` como headline
- `FOOTBALL CLUB RIOGRANDENSE · DESDE 1909`
- selo/destaque `CAMPEÃO GAÚCHO 1939`
- movimento discreto ao scroll/mouse, respeitando `prefers-reduced-motion`

Não aplicar efeitos que deformem o escudo.

## Cards de notícia
Dois modos:
1. Com foto real: imagem + overlay discreto + metadados.
2. Sem foto: card editorial com fundo vermelho/creme, categoria, data, título grande e elemento circular gráfico.

Assim o site não fica dependente de banco de imagens.

## Motion
- entrada suave de seções
- underline/nav animado
- números históricos com reveal
- parallax muito leve apenas em desktop
- hover elegante nos cards

Nada de animação exagerada, partículas aleatórias, neon, glassmorphism excessivo ou efeitos que prejudiquem desempenho.

## Responsividade
Mobile-first de verdade. No celular:
- hero continua forte
- headline não estoura
- menu vira drawer acessível
- cards empilham
- timeline histórica adapta para vertical
- botões >= 44px de área útil

## Acessibilidade
- contraste AA sempre que possível
- foco visível
- navegação por teclado
- alt text
- HTML semântico
- `prefers-reduced-motion`
