/**
 * Copy oficial — "R&S Gestão e Obras | Português" (versão Brasil, rota "/br").
 * Texto transcrito do documento; alterar somente com aprovação.
 * Nos títulos, `lead` e `highlight` apenas dividem a frase para o destaque visual.
 * A versão em espanhol (Paraguai) está em es.ts e precisa manter exatamente a mesma estrutura.
 */

export const pt = {
  locale: "pt" as "pt" | "es",
  /** atributo lang do <html> e locale do Open Graph */
  lang: "pt-BR",
  ogLocale: "pt_BR",

  brand: "R&S Gestão e Obras",
  /** segunda linha da logo (minúsculas no cabeçalho, caixa alta na logo completa) */
  logoLine: "Gestão e Obras",
  tagline: ["Reformas", "Acabamentos", "Construção"],

  nav: {
    links: [
      { label: "Obras", href: "#obras" },
      { label: "Serviços", href: "#servicos" },
      { label: "Processo", href: "#processo" },
      { label: "Contato", href: "#contato" },
    ],
    cta: "Pedir orçamento",
  },

  /** Bloco 1 · Abertura */
  hero: {
    title: {
      lead: "Reformas residenciais e comerciais conduzidas com",
      highlight: "orçamento fechado e cronograma claro.",
    },
    text: "Organizamos a obra desde a definição técnica inicial até a entrega, coordenando as equipes em campo para que você acompanhe o avanço real a cada semana.",
    cta: "Consultar sobre minha reforma",
    note: "Informe qual imóvel você precisa reformar para definirmos os serviços necessários.",
  },

  /** Bloco 2 · Portfólio */
  portfolio: {
    eyebrow: "Obras entregues",
    title: { lead: "Resultados reais em", highlight: "imóveis já entregues." },
    text: "Cada reforma exige decisões práticas de layout e instalações para que o espaço funcione bem na rotina. Confira algumas das obras executadas pela nossa equipe.",
    cta: "Quero orçar minha reforma",
  },

  /** Títulos e tipos das fotos do portfólio, na mesma ordem de OBRAS (lib/config) */
  obras: [
    { title: "Apartamento", tag: "Reforma residencial" },
    { title: "Cozinha", tag: "Reforma residencial" },
    { title: "Loja", tag: "Adequação comercial" },
    { title: "Banheiro", tag: "Acabamentos" },
    { title: "Residência", tag: "Construção do zero" },
    { title: "Revestimentos", tag: "Acabamentos" },
  ],

  /** Bloco 3 · Serviços */
  services: {
    eyebrow: "Serviços",
    title: { lead: "Que obras", highlight: "executamos" },
    items: [
      {
        title: "Reformas residenciais",
        text: "Atualizamos casas e apartamentos ajustando o layout e as instalações ao uso real dos moradores.",
      },
      {
        title: "Acabamentos de obra",
        text: "Executamos revestimentos, pintura, marcenaria e ajustes finos com revisão técnica antes da entrega.",
      },
      {
        title: "Adequação comercial",
        text: "Preparamos lojas e escritórios considerando a operação diária e o prazo de abertura do negócio.",
      },
      {
        title: "Construção do zero",
        text: "Avaliamos o terreno e o projeto arquitetônico para definir a viabilidade técnica e dirigir toda a execução.",
      },
    ],
  },

  /** Bloco 4 · Identificação / problema */
  problem: {
    eyebrow: "O problema",
    title: { lead: "Por que tantas reformas atrasam e", highlight: "estouram o orçamento inicial." },
    /** um parágrafo do documento, dividido em dois marcadores (mesmas palavras) */
    text: [
      "Quando você contrata prestadores separados sem uma direção única, ninguém responde pela sequência entre os serviços.",
      "Um atraso na alvenaria trava a elétrica, o controle de materiais se perde e fica difícil saber qual percentual real foi executado ou quanto falta para concluir a obra.",
    ],
    closing: "Nosso trabalho começa ordenando essas dependências antes da primeira demolição.",
    /** cartões flutuantes que ilustram "um atraso na alvenaria trava a elétrica" */
    photoAlt: "Obra com etapas dependentes",
    stages: ["Demolição", "Alvenaria", "Elétrica", "Revestimentos"],
    cardLate: { title: "Alvenaria", text: "Atraso na etapa" },
    cardBlocked: { title: "Elétrica", text: "Travada pela alvenaria", note: "Revestimentos e pintura aguardando" },
  },

  /** Bloco 5 · Mecanismo / diferenciais */
  method: {
    eyebrow: "Diferenciais",
    title: { lead: "Como mantemos o controle técnico", highlight: "do início à entrega." },
    items: [
      {
        title: "Orçamento por etapas",
        text: "Discriminamos os serviços incluídos e as condições comerciais por escrito para que você saiba exatamente o que está contratando antes de aprovar a obra.",
      },
      {
        title: "Cronograma sequencial",
        text: "Definimos a entrada de cada equipe conforme a dependência técnica real entre os serviços, com datas de referência para acompanhar o andamento.",
      },
      {
        title: "Equipes qualificadas",
        text: "Alocamos técnicos e prestadores com experiência específica em cada frente, evitando improvisos no canteiro.",
      },
      {
        title: "Supervisão em campo",
        text: "Vistoriamos a execução no imóvel e enviamos reportes periódicos sobre o andamento real dos serviços.",
      },
    ],
    cta: "Pedir avaliação da minha obra",
  },

  /** Bloco 6 · Como funciona */
  process: {
    eyebrow: "Processo",
    title: { lead: "Como avançamos do primeiro contato", highlight: "até a entrega." },
    steps: [
      {
        title: "Levantamento inicial",
        text: "Você informa a localização do imóvel e o tipo de intervenção que planeja fazer.",
      },
      {
        title: "Avaliação técnica",
        text: "Analisamos as informações e, quando o caso exige, agendamos uma visita ao local para conferir medidas e condições estruturais.",
      },
      {
        title: "Envio da proposta",
        text: "Apresentamos o orçamento detalhado por serviço e as condições comerciais para sua análise.",
      },
      {
        title: "Programação da obra",
        text: "Com a proposta aprovada, fechamos a data de início e o calendário de entrada de cada equipe.",
      },
      {
        title: "Direção e entrega",
        text: "Coordenamos o trabalho no canteiro e conferimos cada etapa executada até a vistoria final com você.",
      },
    ],
    cta: "Falar pelo WhatsApp",
  },

  /** Bloco 7 · Manifesto */
  manifesto: {
    eyebrow: "Por que investir em uma reforma organizada",
    title: { lead: "Uma reforma bem dirigida protege", highlight: "seu patrimônio e seu tempo." },
    text: "Renovar um imóvel representa um investimento alto, em que decisões tomadas no improviso durante a obra costumam custar bem mais caro do que um bom planejamento prévio. Com o escopo fechado e a sequência de trabalho transparente, você decide compras e acabamentos sem correria e sabe exatamente onde cada valor está sendo aplicado.",
  },

  /** Bloco 8 · Comparação de propostas */
  compare: {
    eyebrow: "Comparação de propostas",
    title: { lead: "Antes de decidir pelo menor preço,", highlight: "compare o que cada orçamento inclui." },
    text: "Duas propostas podem apresentar valores bem diferentes simplesmente porque uma delas omite etapas, insumos auxiliares ou a coordenação entre equipes.",
    checklistIntro: "Antes de fechar contrato, vale verificar:",
    checklist: [
      "Quais serviços estão cobertos",
      "Quem acompanha os prestadores no local",
      "Qual é o critério para aprovar adicionais",
      "Como o avanço semanal será informado",
    ],
    closing: "Uma proposta clara permite comparar bases equivalentes sem surpresas no meio da execução.",
    cta: "Revisar o escopo do meu projeto",
  },

  /** Bloco 9 · Quem dirige sua obra */
  about: {
    eyebrow: "Quem dirige sua obra",
    title: { lead: "Quem dirige", highlight: "sua obra" },
    text: [
      "A R&S Gestão e Obras atua no mercado paraguaio executando reformas, acabamentos e construções com foco em direção técnica e cumprimento de prazos.",
      "Unimos planejamento de obra e controle direto em campo para entregar imóveis prontos para uso, sem transferir a coordenação diária ao proprietário.",
    ],
  },

  /** Bloco 10 · FAQ */
  faq: {
    eyebrow: "Dúvidas",
    title: { lead: "Perguntas", highlight: "frequentes" },
    items: [
      {
        q: "Que tipos de obras vocês executam?",
        a: "Executamos reformas residenciais e comerciais, acabamentos completos e construções do zero, definindo em cada projeto se a intervenção será parcial ou integral.",
      },
      {
        q: "Como peço um orçamento?",
        a: "Envie uma mensagem pelo WhatsApp informando em qual cidade está o imóvel e quais ambientes você pretende reformar. Com esses dados, agendamos o levantamento técnico.",
      },
      {
        q: "Quanto custa uma reforma?",
        a: "O valor depende da metragem, do estado atual das instalações, dos materiais escolhidos e dos serviços incluídos. Enviamos o orçamento fechado somente após a avaliação do imóvel.",
      },
      {
        q: "Quanto tempo leva a execução?",
        a: "O prazo varia conforme a complexidade técnica e o número de frentes de trabalho envolvidas. Você recebe o cronograma estimado junto com a proposta e as datas definitivas antes do início.",
      },
      {
        q: "Em quais regiões vocês atendem?",
        a: "Envie a localização exata do imóvel pelo WhatsApp para confirmarmos a disponibilidade operacional na sua região.",
      },
      {
        q: "A visita técnica tem custo?",
        a: "Informamos todas as condições da avaliação e da visita ao imóvel antes do agendamento.",
      },
      {
        q: "Posso contratar apenas uma parte da reforma?",
        a: "Sim, desde que o escopo seja tecnicamente viável. Informe quais serviços você precisa executar para confirmarmos se conseguimos assumir essa etapa.",
      },
    ],
  },

  /** Bloco 11 · CTA final */
  finalCta: {
    eyebrow: "Contato",
    title: { lead: "Consulte sobre", highlight: "sua reforma." },
    text: "Se você planeja reformar um imóvel residencial ou comercial, envie os dados básicos pelo WhatsApp para avaliarmos o escopo técnico e prepararmos seu orçamento.",
    cta: "Falar pelo WhatsApp",
  },

  /** Mensagem que já aparece escrita no chat quando a pessoa toca em qualquer botão de WhatsApp */
  whatsappMessage: "Olá! Vim pelo site e gostaria de saber mais informações",

  /** Formulário do bloco final: os campos só acrescentam detalhes à mensagem acima. */
  form: {
    /** abertura da mensagem quando o visitante preenche os campos */
    intro: "Olá! Vim pelo site e gostaria de saber mais informações.",
    cityLabel: "Cidade do imóvel",
    cityPlaceholder: "Ex.: Ciudad del Este",
    workLabel: "Ambiente ou tipo de obra",
    workPlaceholder: "Ex.: cozinha e banheiro",
    messageLabel: "Mensagem",
    /** `{v}` é substituído pelo que a pessoa digitou */
    cityDetail: "Meu imóvel fica em {v}.",
    workDetail: "Preciso reformar {v}.",
  },

  /** Textos soltos da interface */
  ui: {
    country: "Paraguai",
    home: "início",
    navMain: "Principal",
    navMenu: "Menu",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    prev: "Anterior",
    next: "Próximo",
    whatsappAria: "Falar pelo WhatsApp",
    footer: {
      whatsapp: "WhatsApp",
      instagram: "Instagram",
      institutional: "Institucional",
      privacy: "Política de privacidade",
      services: "Nossos Serviços",
      contact: "Contato",
      rights: "Todos os direitos reservados.",
    },
  },
};

export type Content = typeof pt;
