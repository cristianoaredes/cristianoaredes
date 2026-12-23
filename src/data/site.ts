import type { T } from './types';

const t = (pt: string, en: string): T => ({ pt, en });

export const SITE = 'https://aredes.me';

export const person = {
  name: 'Cristiano Arêdes',
  fullName: 'Cristiano Arêdes Costa',
  role: t('AI Engineer e Engenheiro de Software Sênior', 'AI Engineer & Senior Software Engineer'),
  place: t('São Paulo, Brasil', 'São Paulo, Brazil'),
  email: 'cristianoaredes@icloud.com',
  links: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/cristianoaredes/' },
    { name: 'GitHub', url: 'https://github.com/cristianoaredes' },
    { name: 'X', url: 'https://x.com/cristianoaredes' },
    { name: 'Medium', url: 'https://medium.com/@cristianoaredes' },
    { name: 'npm', url: 'https://www.npmjs.com/~cristianoaredes' },
  ],
};

export const ui = {
  skip: t('Ir para o conteúdo', 'Skip to content'),
  nav: t('Principal', 'Main'),
  other: t('English', 'Português'),
  themeDark: t('Tema escuro', 'Dark theme'),
  themeLight: t('Tema claro', 'Light theme'),
  home: t('Início', 'Home'),
  work: t('Casos', 'Work'),
  products: t('Produtos', 'Products'),
  more: t('Também no ar', 'Also live'),
  morePt: t('', 'In Portuguese, except Lente.'),
  invite: t('Piloto, por convite', 'Pilot, invite only'),
  apps: t('Na App Store', 'On the App Store'),
  oss: t('Código aberto', 'Open source'),
  about: t('Sobre', 'About'),
  path: t('Trajetória', 'Experience'),
  education: t('Formação', 'Education'),
  languages: t('Idiomas', 'Languages'),
  writing: t('Textos', 'Writing'),
  contact: t('Contato', 'Contact'),
  seeWork: t('Ver os casos', 'See the work'),
  getInTouch: t('Entrar em contato', 'Get in touch'),
  readCase: t('Ler o caso', 'Read the case'),
  production: t('Em produção', 'In production'),
  pilot: t('Piloto', 'Pilot'),
  context: t('Contexto', 'Context'),
  decided: t('Decisões', 'Decisions'),
  how: t('Como funciona', 'How it works'),
  proof: t('Verificação', 'Verification'),
  situation: t('Situação', 'Status'),
  stack: t('Stack', 'Stack'),
  source: t('Fonte', 'Source'),
  postOf: t('Post de {d} no LinkedIn', 'LinkedIn post, {d} (in Portuguese)'),
  since: t('Desde', 'Since'),
  older: t('Cinco artigos no Medium, de 2025', 'Five Medium articles from 2025'),
  drawCalls: t('Post sobre os draw calls', 'Post on the draw calls (in Portuguese)'),
  next: t('Próximo caso', 'Next case'),
  project: t('Projeto', 'Project'),
  what: t('O que é', 'What it is'),
  tools: t('Ferramentas', 'Tools'),
  toolsUnit: t('ferramentas', 'tools'),
  version: t('Versão', 'Version'),
  license: t('Licença', 'License'),
  inPt: t('', 'in Portuguese'),
  inEn: t('em inglês', ''),
  uiPt: t('', 'Interface in Portuguese.'),
  email: t('E-mail', 'Email'),
  copy: t('Copiar', 'Copy'),
  copied: t('Copiado', 'Copied'),
  portrait: t('Retrato de Cristiano Arêdes.', 'Portrait of Cristiano Arêdes.'),
};

/** Simulação da abertura. As regras são as do caso `voxi`; `{v}` é a versão do pedido. */
export const gate = {
  title: t('Quem aprova o gasto é a pessoa', 'A person approves the spending'),
  sub: t(
    'Se o pedido mudar depois, a aprovação cai. É a regra do servidor MCP do Voxi Jingle.',
    'If the request changes afterwards, the approval lapses. That is the rule in the Voxi Jingle MCP server.',
  ),
  request: t('pedido v{v}', 'request v{v}'),
  pending: t('pendente', 'pending'),
  denied: t('recusado', 'refused'),
  seal: t('aprovada', 'approved'),
  wait: t('O custo voltou e nada foi cobrado. Você aprova?', 'The cost is back and nothing was charged. Do you approve?'),
  refused: t('Recusado. O agente não consegue aprovar o próprio gasto.', 'Refused. The agent cannot approve its own spending.'),
  ok: t('Aprovado, e só para a versão {v} do pedido.', 'Approved, for version {v} of the request only.'),
  lapsed: t('O pedido mudou e a aprovação caiu. A versão {v} precisa de outra.', 'The request changed, so the approval lapsed. Version {v} needs a new one.'),
  done: t('Música gerada. Só agora o crédito foi usado.', 'Song generated. Only now was the credit used.'),
  approve: t('Aprovar', 'Approve'),
  asAgent: t('Aprovar como agente', 'Approve as the agent'),
  generate: t('Gerar a música', 'Generate song'),
  change: t('Mudar o pedido', 'Change the request'),
  again: t('Recomeçar', 'Start over'),
  fine: t('Simulação. Nada é gerado nem cobrado aqui.', 'A simulation. Nothing is generated or charged here.'),
};

export const home = {
  title: t('Cristiano Arêdes, AI Engineer e Engenheiro de Software Sênior', 'Cristiano Arêdes, AI Engineer & Senior Software Engineer'),
  lead: t(
    'Construo agentes de IA, servidores MCP e sistemas de RAG que rodam em produção, do backend ao aplicativo.',
    'I build AI agents, MCP servers and RAG systems that run in production, from the backend to the app.',
  ),
  sub: t(
    'Trabalho com software há mais de 15 anos, com passagem por fintech e saúde.',
    'I have worked in software for more than 15 years, including fintech and healthcare.',
  ),
  about: [
    t(
      'Sou Forward Deployed Engineer e arquiteto de software na Neositten. Respondo de ponta a ponta por projetos de IA generativa para clientes corporativos, da definição do problema à integração, à validação e à entrega.',
      'I am a Forward Deployed Engineer and software architect at Neositten. I own generative AI projects for enterprise clients end to end, from defining the problem to integration, validation and release.',
    ),
    t(
      'Sou full stack desde o começo da carreira, com o mobile como ponto forte: Flutter, iOS e Android. Liderei times de engenharia na Neon e no Hospital Israelita Albert Einstein, fui arquiteto mobile no Banco BV e construí do zero os apps Flutter da LEET, em Malta.',
      'I have been a full-stack engineer since the start of my career, with mobile as my strongest area: Flutter, iOS and Android. I led engineering teams at Neon and Hospital Israelita Albert Einstein, was a mobile architect at Banco BV, and built LEET’s Flutter apps from scratch in Malta.',
    ),
    t(
      'Trabalho com IA aplicada desde 2024. Comecei com LLM no Recyco.app, meu app de reciclagem em Malta, e com agentes em CrewAI e LangChain num gerador de podcasts.',
      'I have worked with applied AI since 2024. I started with LLM features in Recyco.app, my recycling app in Malta, and with CrewAI and LangChain agents in a podcast generator.',
    ),
  ],
  contact: t(
    'Se o desafio envolve IA em produto, mobile em escala ou fintech, vamos conversar.',
    'If you are building AI into products, scaling a mobile app or working on a fintech challenge, let’s talk.',
  ),
};

/** `shot`: arquivo em src/assets/products, sem extensão. Pode variar por idioma. */
export const products = [
  {
    name: 'Codebase OPS',
    url: 'https://orqo.pro',
    urlEn: 'https://orqo.pro/en/',
    host: 'orqo.pro',
    shot: t('codebase-ops-pt', 'codebase-ops-en'),
    text: t(
      'Framework de AI SDLC da Orqo, minha marca técnica. Leva um pedido do briefing à entrega com critérios de aceite, gates de segurança e revisão independente. Funciona com Claude Code, Codex, Cursor e outros agentes de código.',
      'An AI SDLC framework from Orqo, my technical brand. It takes a request from brief to delivery with acceptance criteria, security gates and independent review. It works with Claude Code, Codex, Cursor and other coding agents.',
    ),
    alt: t('Rastro de um pedido de exemplo no Codebase OPS: o pedido, com dono definido, e a decisão, com três opções avaliadas e uma recusada.', 'Trail of a sample request in Codebase OPS: the request, with a named owner, and the decision, with three options reviewed and one rejected.'),
  },
  {
    name: 'Voxi Jingle',
    url: 'https://musica.voxidigital.com.br',
    host: 'musica.voxidigital.com.br',
    shot: t('voxi-jingle', 'voxi-jingle'),
    ptOnly: true,
    text: t(
      'Estúdio de jingles e músicas personalizadas com agentes de IA, com API em OpenAPI e servidor MCP de 15 ferramentas.',
      'A studio for custom jingles and songs made with AI agents, with an OpenAPI-described API and an MCP server with 15 tools.',
    ),
    alt: t('Tocador do Voxi Jingle com um jingle sertanejo de demonstração, de 29 segundos.', 'Voxi Jingle player with a 29-second demo jingle in the sertanejo style.'),
  },
  {
    name: 'Wrkout',
    url: 'https://wrkout.com.br',
    host: 'wrkout.com.br',
    shot: t('wrkout', 'wrkout'),
    ptOnly: true,
    text: t(
      'Gestão para estúdios de CrossFit Kids. A assistente de IA atende os pais no WhatsApp, agenda aulas e cuida das cobranças.',
      'Management software for CrossFit Kids studios. The AI assistant answers parents on WhatsApp, books classes and handles billing.',
    ),
    alt: t('Conversa de demonstração do Wrkout: um responsável pede matrícula no WhatsApp e a assistente Isa pergunta a idade da criança.', 'Wrkout demo conversation: a parent asks to enroll a child on WhatsApp and the Isa assistant asks for the child’s age.'),
  },
  {
    name: 'Rota da Cota',
    url: 'https://rotadacota.orqo.pro',
    host: 'rotadacota.orqo.pro',
    shot: t('rota-da-cota', 'rota-da-cota'),
    ptOnly: true,
    text: t(
      'Mostra os gastos da cota parlamentar dos deputados federais. A leitura é feita por um LLM, e cada observação leva aos lançamentos e ao documento oficial.',
      'Shows what members of Brazil’s Chamber of Deputies spend from their expense allowance. An LLM reads the data, and every observation links to the underlying entries and the official document.',
    ),
    alt: t('Observação gerada pelo Rota da Cota sobre um mês de gastos, com o botão que abre os 52 lançamentos. O parlamentar não é identificado.', 'An observation generated by Rota da Cota about one month of spending, with the button that opens its 52 entries. The deputy is not identified.'),
  },
];

/** Cartões pequenos. `invite`: piloto que só abre com convite; a imagem é a arte da tela de entrada. */
export const more = [
  {
    name: 'Me Liga Noel',
    url: 'https://meliganoel.com.br',
    host: 'meliganoel.com.br',
    shot: t('me-liga-noel', 'me-liga-noel'),
    text: t(
      'O Papai Noel liga no horário marcado e conversa por até 2 minutos. É um agente de voz de IA, em tempo real.',
      'Santa calls at the scheduled time and talks for up to 2 minutes. It is an AI voice agent, in real time.',
    ),
    alt: t('Abertura do site: “Uma chamada inesquecível diretamente do Polo Norte”.', 'Site opening, in Portuguese: “An unforgettable call straight from the North Pole”.'),
  },
  {
    name: 'Lente',
    url: 'https://lente.orqo.pro',
    host: 'lente.orqo.pro',
    extra: { name: 'Chrome Web Store', url: 'https://chromewebstore.google.com/detail/lente/geeoiafghfbfpljncgkfpinbchoefoje' },
    shot: t('lente-pt', 'lente-en'),
    text: t(
      'Extensão do Chrome para capturar a página, marcar o que importa e montar o contexto visual para LLMs.',
      'A Chrome extension for capturing a page, marking what matters and building the visual context for LLMs.',
    ),
    alt: t('Editor do Lente com o marca-texto ativo sobre uma página de checkout fictícia.', 'Lente editor with the marker active over a fictional checkout page.'),
  },
  {
    name: 'Voxly',
    url: 'https://voxly.orqo.pro',
    host: 'voxly.orqo.pro',
    shot: t('voxly', 'voxly'),
    text: t(
      'Transcreve conversas, identifica quem falou e monta entregáveis em que cada ponto volta ao trecho de origem.',
      'Transcribes conversations, identifies who spoke and builds deliverables where every point leads back to its source.',
    ),
    alt: t('Exemplo de entregável da Voxly: um playbook em revisão, com a citação ligada ao minuto 36:42 da conversa.', 'Sample Voxly deliverable: a playbook under review, with a quote linked to minute 36:42 of the conversation.'),
  },
  {
    name: 'Orqo Studio',
    url: 'https://studio.orqo.pro',
    host: 'studio.orqo.pro',
    invite: true,
    shot: t('orqo-studio', 'orqo-studio'),
    text: t(
      'O projeto começa em uma conversa, vira um plano e segue com squads de agentes e aprovação humana.',
      'A project starts as a conversation, becomes a plan and moves on with agent squads and human approval.',
    ),
    alt: t('Arte do Orqo Studio: uma rosácea roxa feita de linhas.', 'Orqo Studio artwork: a purple rosette made of lines.'),
  },
  {
    name: 'Orqo Indie',
    url: 'https://indie.orqo.pro',
    host: 'indie.orqo.pro',
    invite: true,
    shot: t('orqo-indie', 'orqo-indie'),
    text: t(
      'Personagens animados, cenários e efeitos para jogos 2D, pelo navegador ou pelo agente de IA.',
      'Animated characters, backgrounds and effects for 2D games, from the browser or from an AI agent.',
    ),
    alt: t('Arte do Orqo Indie: uma raposa de cachecol azul corre por um vale entre montanhas.', 'Orqo Indie artwork: a fox in a blue scarf runs through a valley between mountains.'),
  },
  {
    name: 'Orqo Connect',
    url: 'https://connect.orqo.pro/connect',
    host: 'connect.orqo.pro',
    invite: true,
    shot: t('orqo-connect', 'orqo-connect'),
    text: t(
      'Liga agentes de código às ferramentas da equipe por MCP. Cada pessoa autoriza e revoga os seus.',
      'Connects coding agents to team tools over MCP. Each person authorizes and revokes their own.',
    ),
    alt: t('Arte do Orqo Connect: duas ondas de linhas se encontram em um nó de código.', 'Orqo Connect artwork: two waves of lines meet at a code node.'),
  },
];

export const apps = [
  {
    name: 'HyperPuck',
    url: 'https://apps.apple.com/br/app/hyperpuck-air-hockey/id6825120734',
    since: '2026-11-13',
    post: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7532092302782115841',
    shot: 'hyperpuck',
    text: t(
      'Air hockey 3D em Flutter. O adversário enxerga o disco com atraso, e a cena caiu de 122 para 29 draw calls.',
      '3D air hockey in Flutter. The opponent sees the puck with a delay, and the scene went from 122 to 29 draw calls.',
    ),
    alt: t('Placar e mesa do HyperPuck durante uma partida.', 'HyperPuck scoreboard and table during a match.'),
  },
  {
    name: 'Minha Restituição IRPF',
    url: 'https://apps.apple.com/br/app/minha-restitui%C3%A7%C3%A3o-irpf/id6765799051',
    since: '2026-09-07',
    shot: 'minha-restituicao',
    text: t(
      'App para iPhone que lê recibos no próprio aparelho e separa as deduções do imposto de renda.',
      'An iPhone app that reads receipts on the device and sorts out the deductions for Brazilian income tax.',
    ),
    alt: t('Tela do Minha Restituição IRPF com uma estimativa de exemplo.', 'Minha Restituição IRPF screen with a sample refund estimate.'),
  },
  {
    name: 'Credo Quest',
    url: 'https://apps.apple.com/br/app/credo-quest-catequese/id6844683911',
    since: '2026-12-09',
    shot: 'credo-quest',
    text: t('Catequese em missões diárias, em Flutter.', 'Catechesis in daily missions, built in Flutter.'),
    alt: t('Pergunta de uma missão do Credo Quest.', 'A question from a Credo Quest mission.'),
  },
];

const gh = 'https://github.com/cristianoaredes/';
/** `tools`: ferramentas do servidor MCP. Vazio quando não se aplica. */
export const oss = [
  { name: 'MCP DadosBR', url: gh + 'mcp-dadosbr', tools: 29, version: '0.7.0', license: 'AGPL-3.0', text: t('Dados públicos brasileiros: CNPJ, CEP, IBGE, Banco Central, PNCP, Querido Diário, TCU, DataJud e CGU. Só leitura, com 5 painéis interativos (MCP Apps).', 'Brazilian public data: company registry, postal codes, statistics, central bank, procurement, official gazettes, audit court, court cases and federal comptroller. Read-only, with 5 interactive panels (MCP Apps).') },
  { name: 'MCP TSE', url: gh + 'mcp-tse', tools: 7, version: '0.1.0', license: 'AGPL-3.0', text: t('Dados eleitorais.', 'Brazilian election data.') },
  { name: 'MCP Orçamento', url: gh + 'mcp-orcamento', tools: 8, version: '0.1.0', license: 'AGPL-3.0', text: t('Orçamento público e relatórios fiscais.', 'Public budgets and fiscal reports.') },
  { name: 'MCP Câmara', url: gh + 'mcp-camara', tools: 62, version: '1.0.6', license: 'MIT', text: t('Dados da Câmara dos Deputados.', 'Data from Brazil’s Chamber of Deputies.') },
  { name: 'MCP Senado', url: gh + 'mcp-senado', tools: 56, version: '0.2.1', license: 'MIT', text: t('Dados do Senado Federal. Projeto independente, não é do Senado.', 'Data from Brazil’s Federal Senate. An independent project, not run by the Senate.') },
  { name: 'mcp-mobile-server', mono: true, url: gh + 'mcp-mobile-server', tools: 36, version: '2.3.0', license: 'MIT', text: t('Ferramentas de Android, iOS e Flutter para agentes.', 'Android, iOS and Flutter tooling for agents.') },
  { name: 'foundationmodels', mono: true, url: gh + 'foundationmodels-js', version: '2.0.0', license: 'AGPL-3.0', text: t('Runtime em TypeScript para os Apple Foundation Models, com versões para Dart e Swift. 10 pacotes no npm.', 'A TypeScript runtime for Apple Foundation Models, with Dart and Swift versions. 10 packages on npm.') },
  { name: 'super-app-flutter-sample', mono: true, url: gh + 'super-app-flutter-sample', version: '', license: '', text: t('Exemplo de super app modular em Flutter, com GoRouter, GetIt e BLoC.', 'A sample modular super app in Flutter, with GoRouter, GetIt and BLoC.') },
];
/** 10.082 em 22/12/2026: DadosBR, Câmara, Senado e mobile, de 01/01/2025 a 21/12/2026 (API do npm). */
export const downloads = t(
  'Mais de 10 mil downloads no npm, somando DadosBR, Câmara, Senado e mobile, de janeiro de 2025 a 21 de dezembro de 2026.',
  'More than 10,000 npm downloads across DadosBR, Câmara, Senado and mobile, from January 2025 to 21 December 2026.',
);
/** MCP por extenso, uma vez, na seção em que o termo mais aparece. */
export const glossary = t(
  'MCP é o Model Context Protocol, o padrão aberto que a Anthropic lançou em novembro de 2024 para ligar modelos a dados e ferramentas.',
  'MCP is the Model Context Protocol, the open standard Anthropic released in November 2024 to connect models to data and tools.',
);

export const path = [
  { when: t('mai/2026 – atual', 'May 2026 – present'), org: t('Neositten', 'Neositten'), role: t('Forward Deployed Engineer e arquiteto de software', 'Forward Deployed Engineer & Software Architect') },
  { when: t('out/2025 – ago/2026', 'Oct 2025 – Aug 2026'), org: t('Avanade', 'Avanade'), role: t('Consultor, arquitetura mobile e React', 'Consultant, mobile and React architecture') },
  { when: t('mai/2025 – out/2025', 'May 2025 – Oct 2025'), org: t('NAVA', 'NAVA'), role: t('Development Architect II, num cliente do setor bancário', 'Development Architect II, at a banking client') },
  { when: t('out/2024 – mar/2025', 'Oct 2024 – Mar 2025'), org: t('ília, alocado na XP', 'ília, assigned to XP'), role: t('Mobile Developer III, Flutter', 'Mobile Developer III, Flutter') },
  { when: t('mai/2023 – mai/2024', 'May 2023 – May 2024'), org: t('LEET, Malta', 'LEET, Malta'), role: t('Senior Front-End Developer, Flutter', 'Senior Front-End Developer, Flutter') },
  { when: t('ago/2022 – nov/2022', 'Aug 2022 – Nov 2022'), org: t('Axenya', 'Axenya'), role: t('Especialista mobile, Flutter', 'Mobile Specialist, Flutter') },
  { when: t('jun/2021 – mai/2022', 'Jun 2021 – May 2022'), org: t('Neon', 'Neon'), role: t('Software Engineering Manager, squads iOS e Android', 'Software Engineering Manager, iOS and Android squads') },
  { when: t('jul/2020 – jun/2021', 'Jul 2020 – Jun 2021'), org: t('Hospital Israelita Albert Einstein', 'Hospital Israelita Albert Einstein'), role: t('Coordenador de Engenharia de Software e arquiteto mobile', 'Software Engineering Coordinator & Mobile Architect') },
  { when: t('set/2019 – jul/2020', 'Sep 2019 – Jul 2020'), org: t('Banco BV', 'Banco BV'), role: t('Arquiteto mobile', 'Mobile Architect') },
  { when: t('jul/2019 – set/2019', 'Jul 2019 – Sep 2019'), org: t('Banco Pan', 'Banco Pan'), role: t('Engenheiro iOS sênior', 'Senior iOS Engineer') },
  { when: t('jul/2017 – mai/2019', 'Jul 2017 – May 2019'), org: t('Cinemark Brasil', 'Cinemark Brasil'), role: t('Líder técnico, iOS', 'Technical Lead, iOS') },
  { when: t('2010 – 2017', '2010 – 2017'), org: t('Empresas de Minas Gerais e do Paraná', 'Companies in Minas Gerais and Paraná, Brazil'), role: t('Desenvolvimento web, full stack e mobile', 'Web, full-stack and mobile development') },
];

export const education = [
  { when: t('2025 – 2027', '2025 – 2027'), org: t('USP/Esalq', 'USP/Esalq'), role: t('MBA em Data Science e Analytics, em andamento', 'MBA in Data Science and Analytics, in progress') },
  { when: t('2020 – 2022', '2020 – 2022'), org: t('USP', 'USP'), role: t('MBA em Digital Business', 'MBA in Digital Business') },
  { when: t('2008 – 2011', '2008 – 2011'), org: t('UNIPAC', 'UNIPAC'), role: t('Sistemas de Informação', 'Information Systems') },
];
export const languages = t('Português nativo e inglês profissional.', 'Native Portuguese and professional English.');

const li = 'https://www.linkedin.com/feed/update/urn:li:';
const md = 'https://medium.com/@cristianoaredes/';
/** `lang` é o idioma do texto de destino. Os títulos são traduzidos na lista. Post que virou caso fica só na página do caso. */
export const posts = [
  { date: '2026-12-18', url: li + 'share:7539714421967892481', lang: 'pt', title: t('Agentes mandaram 79% dos tokens que passaram pelo OpenRouter em novembro', 'Agents sent 79% of the tokens that went through OpenRouter in November') },
  { date: '2026-11-30', url: li + 'ugcPost:7533146774031458305', lang: 'pt', title: t('24.878 tokens antes da primeira chamada de ferramenta', '24,878 tokens before the first tool call') },
  { date: '2026-11-30', url: li + 'ugcPost:7533236164279820288', lang: 'pt', title: t('US$ 298,54 por ano só com o catálogo de ferramentas', 'US$298.54 a year on the tool catalog alone') },
  { date: '2026-11-27', url: li + 'ugcPost:7532188108306472960', lang: 'pt', title: t('O adversário do HyperPuck que enxerga o disco com atraso', 'The HyperPuck opponent that sees the puck with a delay') },
  { date: '2026-11-23', url: li + 'ugcPost:7530719675769602048', lang: 'pt', title: t('Rota da Cota com o S5, da Maritaca AI', 'Rota da Cota with S5, from Maritaca AI') },
  { date: '2026-11-13', url: li + 'share:7527036554389921792', lang: 'pt', title: t('S5-nano em seis GPUs', 'S5-nano on six GPUs') },
];
export const articles = [
  { date: '2025-05-15', url: md + 'mcp-e-a-rede-que-conecta-agentes-de-ia-explorando-o-ecossistema-de-hubs-e-registros-essenciais-8c27f0dad617', lang: 'pt', title: t('MCP e a Rede que Conecta Agentes de IA', 'MCP and the network that connects AI agents') },
  { date: '2025-05-14', url: md + 'openai-codex-cli-guia-de-ia-no-terminal-para-devs-3b9830d31abc', lang: 'pt', title: t('OpenAI Codex CLI: Guia de IA no Terminal para Devs', 'OpenAI Codex CLI: a guide to AI in the terminal for developers') },
  { date: '2025-04-18', url: md + 'mcp-e-a2a-como-protocolos-emergentes-est%C3%A3o-remodelando-o-desenvolvimento-de-software-a0431e096c53', lang: 'pt', title: t('MCP e A2A: Como Protocolos Emergentes Estão Remodelando o Desenvolvimento de Software', 'MCP and A2A: how emerging protocols are reshaping software development') },
  { date: '2025-04-15', url: md + 'a-guerra-das-ides-com-ia-o-novo-campo-de-batalha-tecnol%C3%B3gico-e0389ecda32c', lang: 'pt', title: t('A Guerra das IDEs com IA', 'The AI IDE war') },
  { date: '2025-04-14', url: md + 'llms-txt-enhancing-web-content-for-ai-interaction-9ae0f80c6da6', lang: 'en', title: t('llms.txt: como melhorar o conteúdo da web para a interação com IA', 'llms.txt: Enhancing Web Content for AI Interaction') },
];
