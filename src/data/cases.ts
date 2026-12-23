import type { Case } from './types';

/** Fonte de cada caso: o post indicado em `post`, na data de `date`. */
export const cases: Case[] = [
  {
    id: 'voxi',
    slug: { pt: 'aprovacao-de-gasto-voxi-jingle', en: 'voxi-jingle-spend-approval' },
    title: {
      pt: 'Aprovação de gasto no servidor MCP do Voxi Jingle',
      en: 'Spend approval in the Voxi Jingle MCP server',
    },
    summary: {
      pt: 'O agente conversa com o estúdio e pede a música, mas não consegue aprovar o próprio gasto.',
      en: 'The agent can talk to the studio and request a song, but it cannot approve its own spending.',
    },
    status: 'production',
    date: '2026-12-21',
    post: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7540924214883721216',
    stack: ['TypeScript', 'MCP', 'OpenAPI', 'Zod', 'OAuth com PKCE|OAuth with PKCE', 'PostgreSQL'],
    context: [
      {
        pt: 'O Voxi Jingle é o nosso estúdio de jingles e músicas personalizadas com IA. Em novembro de 2026 ele ganhou uma API v1 com OpenAPI e um servidor MCP (Model Context Protocol) com 15 ferramentas. Os dois saem do mesmo catálogo de operações, com os mesmos schemas Zod.',
        en: 'Voxi Jingle is our studio for custom jingles and songs made with AI. In November 2026 it gained a v1 API described in OpenAPI and a Model Context Protocol (MCP) server with 15 tools. Both are generated from the same catalog of operations and share the same Zod schemas.',
      },
      {
        pt: 'Cada geração de música consome crédito. Com um agente do outro lado, era preciso decidir onde fica a aprovação do gasto.',
        en: 'Every song generated uses credits. With an agent on the other end, we had to decide where approval of that spending should live.',
      },
    ],
    decisions: [
      {
        what: { pt: 'A geração paga ficou em duas chamadas.', en: 'Paid generation takes two calls.' },
        why: {
          pt: 'A primeira devolve o custo e a autorização necessária, sem iniciar nada pago. A segunda só roda com a aprovação.',
          en: 'The first returns the cost and the authorization required, without starting anything paid. The second runs only once approval exists.',
        },
      },
      {
        what: { pt: 'A aprovação enviada pelo agente é recusada.', en: 'Approval sent by the agent is refused.' },
        why: {
          pt: 'A pessoa aprova dentro do Voxi, ou define no painel um orçamento finito para aquela credencial. O agente não consegue dizer que o usuário aprovou.',
          en: 'The person approves inside Voxi, or sets a finite budget for that credential in the dashboard. The agent has no way to claim that the user approved.',
        },
      },
      {
        what: { pt: 'A aprovação vale para uma versão do pedido.', en: 'Approval covers one version of the request.' },
        why: {
          pt: 'Se o pedido mudar depois, ela cai e precisa ser feita de novo.',
          en: 'If the request changes afterwards, the approval lapses and has to be given again.',
        },
      },
      {
        what: { pt: 'O orçamento é reservado com lock no PostgreSQL.', en: 'Budget is reserved under a PostgreSQL lock.' },
        why: {
          pt: 'Um dos testes de aceitação dispara 8 reservas ao mesmo tempo contra o último crédito: 1 passa e 7 voltam com orçamento excedido.',
          en: 'One acceptance test fires 8 simultaneous reservations at the last remaining credit: 1 succeeds and 7 come back as over budget.',
        },
      },
    ],
    how: [
      {
        pt: 'O acesso usa OAuth com PKCE (só S256), com escopos separados para ler, escrever, gerar e acessar o áudio. A geração leva uma chave de idempotência.',
        en: 'Access uses OAuth with PKCE (S256 only), with separate scopes for reading, writing, generating and accessing audio. Generation carries an idempotency key.',
      },
    ],
    proof: {
      pt: 'Em 21/12/2026, a suíte de aceitação das integrações rodou com PostgreSQL de verdade: 135 testes, todos passando.',
      en: 'On 21 December 2026 the integration acceptance suite ran against a real PostgreSQL database: 135 tests, all passing.',
    },
    rail: {
      alt: {
        pt: 'Diagrama em quatro passos. O agente monta o pedido. A ferramenta voxi_generation_prepare devolve o custo, sem iniciar nada pago. A pessoa aprova dentro do Voxi, ou já definiu um orçamento finito no painel. Só então voxi_generation_start gera a música. Se o pedido mudar, a aprovação cai e o fluxo volta ao início.',
        en: 'Four-step diagram. The agent puts the request together. The voxi_generation_prepare tool returns the cost without starting anything paid. The person approves inside Voxi, or has already set a finite budget in the dashboard. Only then does voxi_generation_start generate the song. If the request changes, the approval lapses and the flow goes back to the start.',
      },
      caption: {
        pt: 'O agente pede. Quem aprova o gasto é a pessoa.',
        en: 'The agent asks. The person approves the spending.',
      },
      nodes: [
        { t: { pt: 'Agente', en: 'Agent' }, s: { pt: 'conversa com o estúdio e monta o pedido', en: 'talks to the studio and builds the request' } },
        { t: { pt: 'voxi_generation_prepare', en: 'voxi_generation_prepare' }, mono: true, s: { pt: 'devolve o custo, sem iniciar nada pago', en: 'returns the cost, starts nothing paid' } },
        { t: { pt: 'Aprovação da pessoa', en: 'Approval by a person' }, key: true, s: { pt: 'dentro do Voxi, ou por um orçamento finito que ela definiu', en: 'inside Voxi, or through a finite budget they have set' } },
        { t: { pt: 'voxi_generation_start', en: 'voxi_generation_start' }, mono: true, s: { pt: 'gera a música e consome o crédito', en: 'generates the song and uses the credit' } },
      ],
      loop: { from: 2, to: 0, label: { pt: 'o pedido mudou: a aprovação cai', en: 'request changed: approval lapses' } },
    },
  },
  {
    id: 'lessons',
    slug: { pt: 'pipeline-de-aulas-com-ia', en: 'ai-lesson-pipeline' },
    title: {
      pt: 'Pipeline que gera aulas com IA numa plataforma de e-learning',
      en: 'An AI pipeline that writes lessons for an e-learning platform',
    },
    summary: {
      pt: 'Sete papéis com saída tipada. Quem decide a ordem é o código, não o modelo.',
      en: 'Seven roles with typed output. The code decides the order, not the model.',
    },
    status: 'production',
    date: '2026-12-15',
    post: 'https://www.linkedin.com/feed/update/urn:li:share:7538692298621186048',
    stack: ['Python', 'asyncio', 'PydanticAI', 'FastAPI', 'PostgreSQL com pgvector|PostgreSQL with pgvector', 'NestJS'],
    context: [
      {
        pt: 'A plataforma transforma material de origem em aulas, com texto, versão em vídeo e imagens. O trabalho foi dividido em sete papéis, e cada um faz uma coisa só.',
        en: 'The platform turns source material into lessons, with text, a video version and images. The work is split into seven roles, and each one does a single job.',
      },
    ],
    decisions: [
      {
        what: { pt: 'Quem decide a ordem é o código.', en: 'The code decides the order.' },
        why: {
          pt: 'A orquestração é em Python com asyncio, e cada papel usa PydanticAI com saída tipada e validada. É um workflow com papéis fixos, não um grupo de agentes livres.',
          en: 'Orchestration is Python with asyncio, and each role uses PydanticAI with typed, validated output. It is a workflow with fixed roles, not a group of free-roaming agents.',
        },
      },
      {
        what: { pt: 'A reprovação volta com o motivo.', en: 'A rejection comes back with the reason.' },
        why: {
          pt: 'Quando o avaliador, um LLM-as-a-judge, reprova, o papel refaz o trabalho sabendo quais critérios falharam, e não só com um “tente de novo”.',
          en: 'When the evaluator, an LLM-as-a-judge, rejects a result, the role redoes the work knowing which criteria failed, rather than just being told to try again.',
        },
      },
      {
        what: { pt: 'Nem todo papel usa o modelo principal.', en: 'Not every role uses the main model.' },
        why: {
          pt: 'Os papéis mais simples rodam num modelo mais barato. Os que escrevem rodam no principal, com fallback entre provedores.',
          en: 'The simpler roles run on a cheaper model. The ones that write run on the main model, with fallback between providers.',
        },
      },
      {
        what: { pt: 'O ajuste que mais ensinou foi no RAG.', en: 'The most instructive fix was in the RAG step.' },
        why: {
          pt: 'Num material de 880 mil caracteres, o redator recebia só 6,8% da fonte. Depois de ajustar a busca e os cortes, passou a receber 13,6%.',
          en: 'On a source of 880,000 characters, the writer was receiving only 6.8% of the material. After I adjusted retrieval and the cutoffs, it received 13.6%.',
        },
      },
    ],
    how: [
      {
        pt: 'O preparador organiza o material e busca o contexto no PostgreSQL com pgvector. O redator escreve a aula a partir dele, e o compilador junta as partes. O roteirista e o storyboard preparam a versão em vídeo. O avaliador confere o resultado contra critérios definidos, e o ilustrador busca as imagens.',
        en: 'The preparer organizes the material and retrieves context from PostgreSQL with pgvector. The writer drafts the lesson from it, and the compiler puts the parts together. The scriptwriter and the storyboard role prepare the video version. The evaluator checks the result against defined criteria, and the illustrator finds the images.',
      },
      {
        pt: 'O serviço de IA roda em FastAPI, separado da API em NestJS, e devolve o resultado por um callback assinado com HMAC.',
        en: 'The AI service runs on FastAPI, separate from the NestJS API, and returns its result through a callback signed with HMAC.',
      },
    ],
    rail: {
      alt: {
        pt: 'Diagrama dos sete papéis: preparador, redator, compilador, roteirista, storyboard, avaliador e ilustrador. Quando o avaliador reprova, o trabalho volta ao papel com os critérios que falharam.',
        en: 'Diagram of the seven roles: preparer, writer, compiler, scriptwriter, storyboard, evaluator and illustrator. When the evaluator rejects a result, the work goes back to the role with the criteria that failed.',
      },
      caption: {
        pt: 'Os papéis, na ordem em que os apresentei no LinkedIn. Quando o avaliador reprova, o papel refaz sabendo o que falhou.',
        en: 'The roles, in the order I presented them on LinkedIn. When the evaluator rejects a result, the role redoes it knowing what failed.',
      },
      nodes: [
        { t: { pt: 'Preparador', en: 'Preparer' }, s: { pt: 'organiza a fonte e busca o contexto', en: 'organizes the source, retrieves context' } },
        { t: { pt: 'Redator', en: 'Writer' }, s: { pt: 'escreve a aula', en: 'drafts the lesson' } },
        { t: { pt: 'Compilador', en: 'Compiler' }, s: { pt: 'junta as partes', en: 'puts the parts together' } },
        { t: { pt: 'Roteirista', en: 'Scriptwriter' }, s: { pt: 'prepara a versão em vídeo', en: 'prepares the video version' } },
        { t: { pt: 'Storyboard', en: 'Storyboard' }, s: { pt: 'prepara a versão em vídeo', en: 'prepares the video version' } },
        { t: { pt: 'Avaliador', en: 'Evaluator' }, key: true, s: { pt: 'confere contra critérios definidos', en: 'checks against defined criteria' } },
        { t: { pt: 'Ilustrador', en: 'Illustrator' }, s: { pt: 'busca as imagens', en: 'finds the images' } },
      ],
      loop: { from: 5, to: 4, open: true, key: true, label: { pt: 'reprovado: volta ao papel, com os critérios que falharam', en: 'rejected: back to the role, with the criteria that failed' } },
    },
  },
  {
    id: 'fraud',
    slug: { pt: 'analise-antifraude-com-agentes', en: 'health-plan-fraud-analysis' },
    title: {
      pt: 'Análise antifraude com agentes para uma operadora de planos de saúde',
      en: 'Agent-based fraud analysis for a health plan operator',
    },
    summary: {
      pt: 'Nenhum número entra no relatório se não saiu de uma consulta executada na mesma sessão.',
      en: 'No number goes into the report unless it came from a query run in the same session.',
    },
    status: 'pilot',
    date: '2026-12-16',
    post: 'https://www.linkedin.com/feed/update/urn:li:share:7538951148079149056',
    stack: ['Databricks Workflows', 'Databricks AI Gateway', 'SQL', 'LLM com tool use|LLM with tool use'],
    context: [
      {
        pt: 'O sistema lê as tabelas da camada gold de uma operadora de planos de saúde e aponta indícios que merecem análise. O risco principal é conhecido: um modelo que escreve um número que o banco não devolveu.',
        en: 'The system reads the gold-layer tables of a health plan operator and flags signs that deserve a closer look. The main risk is a familiar one: a model writing a number the database never returned.',
      },
    ],
    decisions: [
      {
        what: { pt: 'Todo número precisa de uma consulta.', en: 'Every number needs a query.' },
        why: {
          pt: 'Foi a regra mais importante que escrevi no prompt. A consulta usada fica gravada junto com cada alerta, como evidência.',
          en: 'It was the most important rule I wrote in the prompt. The query is stored with each alert as evidence.',
        },
      },
      {
        what: { pt: 'O agente nunca lê nome, CPF ou endereço.', en: 'The agent never reads names, taxpayer IDs or addresses.' },
        why: {
          pt: 'Ele só vê chaves substitutas. A reidentificação fica fora do agente, com uma pessoa autorizada, em linha com a LGPD.',
          en: 'It sees only surrogate keys. Re-identification happens outside the agent, by an authorized person, in line with the LGPD, Brazil’s data protection law.',
        },
      },
      {
        what: { pt: 'O agente escreve “indício”, nunca “fraude”.', en: 'The agent writes “indication”, never “fraud”.' },
        why: {
          pt: 'Quando um padrão pode ter explicação clínica, ele diz isso e recomenda validação, não punição.',
          en: 'When a pattern may have a clinical explanation, it says so and recommends validation, not punishment.',
        },
      },
      {
        what: { pt: 'O relatório recomenda; nenhuma medida é executada.', en: 'The report recommends; no action is carried out.' },
        why: {
          pt: 'O service principal só lê as tabelas de origem e só escreve nas de alertas.',
          en: 'The service principal can only read the source tables and only write to the alert tables.',
        },
      },
    ],
    how: [
      {
        pt: 'São cinco agentes no Databricks, um por tabela, e um consolidador. Cada agente é um LLM com tool use que chama uma ferramenta de SQL: descobre o esquema, mede a qualidade dos dados e aplica um catálogo de regras de detecção versionadas em SQL. Os cinco rodam em paralelo num Databricks Workflow, e as chamadas ao modelo passam pelo AI Gateway.',
        en: 'There are five agents on Databricks, one per table, and a consolidator. Each agent is an LLM with tool use that calls a SQL tool: it discovers the schema, measures data quality and applies a catalog of detection rules versioned in SQL. The five run in parallel in a Databricks Workflow, and model calls go through the AI Gateway.',
      },
      {
        pt: 'O consolidador junta os alertas e calcula uma nota de risco de 0 a 100 com quatro componentes: gravidade, recorrência, valor e amplitude. A nota define a fila e o prazo de cada caso.',
        en: 'The consolidator merges the alerts and calculates a risk score from 0 to 100 with four components: severity, recurrence, amount and breadth. The score sets the queue and the deadline for each case.',
      },
    ],
    rail: {
      alt: {
        pt: 'Diagrama. Cinco agentes, um por tabela gold, rodam em paralelo. A regra do prompt pede que cada número saia de uma consulta SQL executada na sessão, gravada com o alerta. O consolidador junta os alertas e calcula a nota de risco de 0 a 100. A nota define a fila e o prazo.',
        en: 'Diagram. Five agents, one per gold table, run in parallel. The rule in the prompt asks for every number to come from a SQL query run in the session and stored with the alert. The consolidator merges the alerts and calculates a risk score from 0 to 100. The score sets the queue and the deadline.',
      },
      caption: {
        pt: 'A regra do prompt: sem consulta executada na sessão, o número não entra.',
        en: 'The rule in the prompt: without a query run in the session, the number stays out.',
      },
      fan: { count: 5, each: { pt: 'Agente', en: 'Agent' }, label: { pt: 'Um agente por tabela gold, em paralelo', en: 'One agent per gold table, in parallel' } },
      nodes: [
        { t: { pt: 'Consulta SQL', en: 'SQL query' }, key: true, s: { pt: 'executada na sessão e gravada com o alerta', en: 'run in the session and stored with the alert' } },
        { t: { pt: 'Consolidador', en: 'Consolidator' }, s: { pt: 'junta os alertas e dá nota de 0 a 100', en: 'merges alerts and scores them from 0 to 100' } },
        { t: { pt: 'Fila e prazo', en: 'Queue and deadline' }, s: { pt: 'o relatório recomenda, não executa', en: 'the report recommends, it does not act' } },
      ],
    },
  },
  {
    id: 'marketing',
    slug: { pt: 'agente-para-marketing-de-banco', en: 'bank-marketing-agent' },
    title: {
      pt: 'Agente de IA para o marketing de um grande banco',
      en: 'An AI agent for the marketing team of a large bank',
    },
    summary: {
      pt: 'O pedido era automatizar a criação. O levantamento mostrou que o gargalo estava antes dela.',
      en: 'The request was to automate creative work. Discovery showed the bottleneck came before it.',
    },
    status: 'pilot',
    date: '2026-12-17',
    post: 'https://www.linkedin.com/feed/update/urn:li:share:7539313542932459520',
    stack: ['LangChain', 'RAG em ChromaDB|RAG on ChromaDB', 'BFF', 'Streamlit', 'C4'],
    context: [
      {
        pt: 'Antes de escrever uma linha do agente, passei semanas mapeando como uma peça nascia. Eram nove áreas pedindo peças, o marketing aprovando e uma agência interna produzindo, com uma demanda que variava mais de cinco vezes de um mês para outro.',
        en: 'Before writing a line of the agent, I spent weeks mapping how a piece of marketing came to be. Nine departments requested pieces, marketing approved them and an in-house agency produced them, with demand varying more than fivefold from one month to the next.',
      },
      {
        pt: 'Três coisas travavam o fluxo. O briefing chegava incompleto, e o texto de uma peça levava de 4 a 20 dias com as idas e vindas. A fila era controlada em planilha, sem uma linha de base confiável. E já havia gente usando IA por fora, sem governança, num setor regulado.',
        en: 'Three things held the work up. Briefs arrived incomplete, and the copy for one piece took 4 to 20 days of back and forth. The queue lived in a spreadsheet, with no reliable baseline. And people were already using AI on the side, without governance, in a regulated industry.',
      },
    ],
    decisions: [
      {
        what: { pt: 'A criação ficou assistida.', en: 'Creative work is assisted, not automated.' },
        why: {
          pt: 'O agente apoia a agência, não a substitui. A automação real ficou no mecânico: triagem, padronização do briefing e registro da entrega.',
          en: 'The agent supports the agency and does not replace it. Real automation went to the mechanical parts: triage, standardizing the brief and logging the delivery.',
        },
      },
      {
        what: { pt: 'O laço de revisão tem limite.', en: 'The review loop has a limit.' },
        why: {
          pt: 'O redator trabalha num laço gerador-crítico de até três rodadas, a mesma regra que a área já usava antes de passar a peça para outra pessoa.',
          en: 'The writer works in a generator-critic loop of up to three rounds, the same rule the team already followed before handing a piece to someone else.',
        },
      },
      {
        what: { pt: 'Toda aprovação tem human-in-the-loop.', en: 'Every approval has a human in the loop.' },
        why: {
          pt: 'Os guardrails bloqueiam a publicação quando não conseguem validar.',
          en: 'The guardrails block publication whenever they cannot validate.',
        },
      },
      {
        what: { pt: 'A primeira fase passou a ser medir.', en: 'The first phase became measurement.' },
        why: {
          pt: 'Sem linha de base, não havia como prometer ganho.',
          en: 'Without a baseline, there was no way to promise a gain.',
        },
      },
    ],
    how: [
      {
        pt: 'Um orquestrador sequencial conduz a esteira, e o desdobramento da peça por canal roda em paralelo.',
        en: 'A sequential orchestrator drives the workflow, and adapting the piece to each channel happens in parallel.',
      },
      {
        pt: 'No piloto, construí o agente com LangChain e RAG em ChromaDB, o BFF e a interface em Streamlit, e desenhei a arquitetura de destino em C4.',
        en: 'In the pilot I built the agent with LangChain and RAG on ChromaDB, the BFF and the Streamlit interface, and I designed the target architecture in C4.',
      },
    ],
    note: { pt: 'não foi para produção', en: 'did not go to production' },
    rail: {
      alt: {
        pt: 'Diagrama do fluxo: briefing, redator, crítico, canais em paralelo e entrega. Entre o crítico e o redator há um laço de até três rodadas. Duas regras valem para o fluxo inteiro: toda aprovação tem uma pessoa, e os guardrails bloqueiam a publicação quando não conseguem validar.',
        en: 'Diagram of the workflow: brief, writer, critic, channels in parallel and delivery. There is a loop of up to three rounds between critic and writer. Two rules cover the whole workflow: every approval involves a person, and the guardrails block publication when they cannot validate.',
      },
      caption: {
        pt: 'O fluxo desenhado. O piloto não foi para produção.',
        en: 'The workflow as designed. The pilot did not go to production.',
      },
      nodes: [
        { t: { pt: 'Briefing', en: 'Brief' }, s: { pt: 'triagem e padronização', en: 'triage and standardization' } },
        { t: { pt: 'Redator', en: 'Writer' }, s: { pt: 'escreve o texto da peça', en: 'drafts the copy' } },
        { t: { pt: 'Crítico', en: 'Critic' }, s: { pt: 'aponta o que refazer', en: 'points out what to redo' } },
        { t: { pt: 'Canais', en: 'Channels' }, parallel: true, s: { pt: 'desdobramento em paralelo', en: 'adapted in parallel' } },
        { t: { pt: 'Entrega', en: 'Delivery' }, s: { pt: 'registro automático', en: 'logged automatically' } },
      ],
      loop: { from: 2, to: 1, label: { pt: 'até três rodadas', en: 'up to three rounds' } },
      bands: [
        { pt: 'human-in-the-loop em toda aprovação', en: 'human in the loop for every approval' },
        { pt: 'guardrails: sem validação, não publica', en: 'guardrails: no validation, no publication' },
      ],
    },
  },
];

/** Pilha pode ter variante por idioma, no formato "pt|en". */
export const stackItem = (s: string, lang: 'pt' | 'en') => {
  const [pt, en] = s.split('|');
  return lang === 'en' ? (en ?? pt) : pt;
};
