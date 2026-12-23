# Design do aredes.me

Editorial técnico. A frase diz o que ele faz e, ao lado, o visitante opera uma regra de verdade: o portão que decide quem aprova um gasto. Tipografia, linhas finas e espaço; nada de sombra ou enfeite.

## Cor

Neutros e um destaque, definidos com `light-dark()` em `src/styles/global.css`.

| Token | Claro | Escuro | Uso |
| --- | --- | --- | --- |
| `--bg` | `#ffffff` | `#111315` | fundo |
| `--fg` | `#15181b` | `#eceef0` | texto e botão principal |
| `--muted` | `#5a6068` | `#a0a7ae` | texto de apoio |
| `--line` | `#dfe2e5` | `#2c3034` | linhas de 1 px |
| `--rail` | `#c4c9ce` | `#4a5157` | trecho do portão ainda não percorrido |
| `--accent` | `#b93716` | `#ff8262` | ponto de decisão e foco |

O destaque tem significado: marca onde uma pessoa ou uma regra pode dizer não. Não use para decorar.

O tema segue o sistema. O botão guarda a escolha contrária em `localStorage`; voltar ao tema do sistema apaga a escolha.

## Tipografia

- Schibsted Grotesk (OFL-1.1) em tudo. Pesos 400, 500 e 600.
- Geist Mono (OFL-1.1) só em código, nome de pacote, contagem, versão, licença e data.
- Seis tamanhos, `--t1` a `--t6`: 14, 15, 17, 22, 32 e 44 px (no celular, os três últimos são 20, 26 e 31). O título da página de caso usa 38 px no desktop.
- Texto corrido com até 72 caracteres (`54ch` nesta fonte) por linha.

## Espaço e layout

- Largura máxima de 1120 px de conteúdo; margem de 40 px, ou 20 px no celular.
- Abertura em duas colunas a partir de 1000 px: a frase e o portão, com 420 px.
- Acima de 900 px, o título da seção vira rótulo numa coluna de 200 px e acompanha a seção enquanto ela rola. No celular ele é maior que os títulos dos itens.
- O cabeçalho fica preso no topo. No celular, só a linha do menu.
- 120 px entre seções, 80 px no celular.

## Componentes

- **Portão** (`Gate.astro` e `scripts/gate.ts`): simulação do caso do Voxi Jingle. Três estados (falta aprovar, aprovado, gerado) e a versão do pedido. As regras são as do caso; as mensagens ficam em `gate`, em `src/data/site.ts`. A altura não muda entre os estados.
- **Trilho** (`RailFigure.astro`): o diagrama dos outros casos. Recebe etapas, retorno, ramos paralelos e regras gerais em `src/data/cases.ts`, e desenha uma versão horizontal e uma vertical.
- **Miniatura** (`RailGlyph.astro`): o mesmo trilho sem texto, na lista de casos.
- **Linhas** (`.rows`, `.dated`, `.table`, `.facts`, `.decisions`): toda lista é separada por linha de 1 px.
- **Situação**: ponto cheio para produção, vazado para piloto, sempre com o texto.
- **Cartão** (`Tile.astro`): quatro grandes, em duas colunas, e os demais pequenos (`small`), em três. No celular o pequeno põe a imagem ao lado do texto. Produto que só abre com convite leva o ponto vazado e "Piloto, por convite".
- **Captura** (`.shot`): recorte real do produto em 8:5, perto o bastante para ler. Borda de 1 px. Se o produto é fechado, a imagem é a arte da tela de entrada. O recorte não leva número de uso nem depoimento.
- **Seta**: → abre neste site, ↗ abre em outro.

## Movimento

Cada movimento responde a uma pergunta. Sem resposta, não entra.

| Onde | O que explica | Como | Tempo |
| --- | --- | --- | --- |
| Portão, ida | até onde o pedido chegou | trechos por `scaleY`, pontos por `scale` | 320 ms por trecho |
| Portão, recusa | o agente não passa | o ponto balança 5 px e volta | 380 ms |
| Portão, retorno | a aprovação caiu e o pedido recomeça | o trilho recolhe e o caminho de volta se desenha | 520 ms |
| Lista para caso | é o mesmo caso | View Transitions: o título e a miniatura viram o título e o diagrama; o resto entra depois | 380 ms |
| Abertura para caso | é a mesma simulação | cabeçalho e portão ficam parados | sem animação |
| Menu | em que seção estou | a marca desliza por `transform` | 260 ms |
| Tema | é a mesma página | transição de opacidade; o ícone gira meia volta | 160 e 320 ms |
| Copiar e-mail | deu certo | o rótulo troca por "Copiado" | 200 ms |
| Diagramas | a ordem de leitura | linhas por `scale`, textos por `opacity`, uma vez ao entrar na tela | 260 ms por peça |
| Setas e botões | é clicável, foi clicado | `transform` | 120 a 180 ms |

- Curva: `cubic-bezier(0.2, 0.7, 0.2, 1)`. Só `transform` e `opacity`; cor pode esmaecer.
- O estado muda na hora e o movimento acompanha. Um clique no meio da animação vale.
- Nada em laço, nada preso à rolagem, nenhum texto esperando animação para aparecer.
- Com `prefers-reduced-motion`, tudo muda na hora. Sem JavaScript, o portão vira a lista dos quatro passos, com a regra escrita.
- **Recusados:** entrada em cascata das seções, parallax, texto digitando, contador e efeito ao passar o mouse nas capturas. Não explicam nada.

## Editar conteúdo

Os textos ficam em `src/data/site.ts` e `src/data/cases.ts`, com PT e EN lado a lado. `npm run build` gera as imagens de compartilhamento e falha se houver link quebrado, recurso externo ou diferença de estrutura entre os idiomas.
