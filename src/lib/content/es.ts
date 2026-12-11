/**
 * Copy "R&S Gestión y Obras | Español" — versión Paraguay (rota "/py").
 * Tradução fiel do texto em português (pt.ts); a estrutura precisa ser idêntica.
 */
import type { Content } from "./pt";

export const es: Content = {
  locale: "es",
  lang: "es-PY",
  ogLocale: "es_PY",

  brand: "R&S Gestión y Obras",
  logoLine: "Gestión y Obras",
  tagline: ["Reformas", "Acabados", "Construcción"],

  nav: {
    links: [
      { label: "Obras", href: "#obras" },
      { label: "Servicios", href: "#servicos" },
      { label: "Proceso", href: "#processo" },
      { label: "Contacto", href: "#contato" },
    ],
    cta: "Pedir presupuesto",
  },

  hero: {
    title: {
      lead: "Reformas residenciales y comerciales conducidas con",
      highlight: "presupuesto cerrado y cronograma claro.",
    },
    text: "Organizamos la obra desde la definición técnica inicial hasta la entrega, coordinando a los equipos en campo para que usted siga el avance real cada semana.",
    cta: "Consultar sobre mi reforma",
    note: "Indique qué inmueble necesita reformar para definir los servicios necesarios.",
  },

  portfolio: {
    eyebrow: "Obras entregadas",
    title: { lead: "Resultados reales en", highlight: "inmuebles ya entregados." },
    text: "Cada reforma exige decisiones prácticas de distribución e instalaciones para que el espacio funcione bien en la rutina diaria. Conozca algunas de las obras ejecutadas por nuestro equipo.",
    cta: "Quiero presupuestar mi reforma",
  },

  obras: [
    { title: "Departamento", tag: "Reforma residencial" },
    { title: "Cocina", tag: "Reforma residencial" },
    { title: "Local comercial", tag: "Adecuación comercial" },
    { title: "Baño", tag: "Acabados" },
    { title: "Residencia", tag: "Construcción desde cero" },
    { title: "Revestimientos", tag: "Acabados" },
  ],

  services: {
    eyebrow: "Servicios",
    title: { lead: "Qué obras", highlight: "ejecutamos" },
    items: [
      {
        title: "Reformas residenciales",
        text: "Actualizamos casas y departamentos ajustando la distribución y las instalaciones al uso real de los moradores.",
      },
      {
        title: "Acabados de obra",
        text: "Ejecutamos revestimientos, pintura, carpintería y ajustes finos con revisión técnica antes de la entrega.",
      },
      {
        title: "Adecuación comercial",
        text: "Preparamos locales y oficinas considerando la operación diaria y el plazo de apertura del negocio.",
      },
      {
        title: "Construcción desde cero",
        text: "Evaluamos el terreno y el proyecto arquitectónico para definir la viabilidad técnica y dirigir toda la ejecución.",
      },
    ],
  },

  problem: {
    eyebrow: "El problema",
    title: { lead: "Por qué tantas reformas se atrasan y", highlight: "superan el presupuesto inicial." },
    text: [
      "Cuando usted contrata prestadores por separado, sin una dirección única, nadie responde por la secuencia entre los servicios.",
      "Un atraso en la albañilería frena la instalación eléctrica, se pierde el control de los materiales y resulta difícil saber qué porcentaje real se ejecutó o cuánto falta para concluir la obra.",
    ],
    closing: "Nuestro trabajo comienza ordenando esas dependencias antes de la primera demolición.",
    photoAlt: "Obra con etapas dependientes",
    stages: ["Demolición", "Albañilería", "Electricidad", "Revestimientos"],
    cardLate: { title: "Albañilería", text: "Atraso en la etapa" },
    cardBlocked: { title: "Electricidad", text: "Frenada por la albañilería", note: "Revestimientos y pintura en espera" },
  },

  method: {
    eyebrow: "Diferenciales",
    title: { lead: "Cómo mantenemos el control técnico", highlight: "del inicio a la entrega." },
    items: [
      {
        title: "Presupuesto por etapas",
        text: "Detallamos por escrito los servicios incluidos y las condiciones comerciales para que usted sepa exactamente qué está contratando antes de aprobar la obra.",
      },
      {
        title: "Cronograma secuencial",
        text: "Definimos la entrada de cada equipo según la dependencia técnica real entre los servicios, con fechas de referencia para seguir el avance.",
      },
      {
        title: "Equipos calificados",
        text: "Asignamos técnicos y prestadores con experiencia específica en cada frente, evitando improvisaciones en la obra.",
      },
      {
        title: "Supervisión en campo",
        text: "Inspeccionamos la ejecución en el inmueble y enviamos reportes periódicos sobre el avance real de los servicios.",
      },
    ],
    cta: "Pedir evaluación de mi obra",
  },

  process: {
    eyebrow: "Proceso",
    title: { lead: "Cómo avanzamos desde el primer contacto", highlight: "hasta la entrega." },
    steps: [
      {
        title: "Relevamiento inicial",
        text: "Usted nos informa la ubicación del inmueble y el tipo de intervención que planea realizar.",
      },
      {
        title: "Evaluación técnica",
        text: "Analizamos la información y, cuando el caso lo requiere, agendamos una visita al lugar para verificar medidas y condiciones estructurales.",
      },
      {
        title: "Envío de la propuesta",
        text: "Presentamos el presupuesto detallado por servicio y las condiciones comerciales para su análisis.",
      },
      {
        title: "Programación de la obra",
        text: "Con la propuesta aprobada, fijamos la fecha de inicio y el calendario de entrada de cada equipo.",
      },
      {
        title: "Dirección y entrega",
        text: "Coordinamos el trabajo en obra y verificamos cada etapa ejecutada hasta la inspección final con usted.",
      },
    ],
    cta: "Hablar por WhatsApp",
  },

  manifesto: {
    eyebrow: "Por qué invertir en una reforma organizada",
    title: { lead: "Una reforma bien dirigida protege", highlight: "su patrimonio y su tiempo." },
    text: "Renovar un inmueble representa una inversión alta, en la que las decisiones tomadas a último momento durante la obra suelen costar mucho más que una buena planificación previa. Con el alcance cerrado y la secuencia de trabajo transparente, usted decide compras y acabados sin apuro y sabe exactamente dónde se aplica cada valor.",
  },

  compare: {
    eyebrow: "Comparación de propuestas",
    title: { lead: "Antes de decidir por el menor precio,", highlight: "compare qué incluye cada presupuesto." },
    text: "Dos propuestas pueden presentar valores muy diferentes simplemente porque una de ellas omite etapas, insumos auxiliares o la coordinación entre equipos.",
    checklistIntro: "Antes de firmar el contrato, conviene verificar:",
    checklist: [
      "Qué servicios están cubiertos",
      "Quién acompaña a los prestadores en el lugar",
      "Cuál es el criterio para aprobar adicionales",
      "Cómo se informará el avance semanal",
    ],
    closing: "Una propuesta clara permite comparar bases equivalentes sin sorpresas en medio de la ejecución.",
    cta: "Revisar el alcance de mi proyecto",
  },

  about: {
    eyebrow: "Quién dirige su obra",
    title: { lead: "Quién dirige", highlight: "su obra" },
    text: [
      "R&S Gestión y Obras actúa en el mercado paraguayo ejecutando reformas, acabados y construcciones con foco en la dirección técnica y el cumplimiento de plazos.",
      "Unimos la planificación de obra y el control directo en campo para entregar inmuebles listos para usar, sin transferir la coordinación diaria al propietario.",
    ],
  },

  faq: {
    eyebrow: "Dudas",
    title: { lead: "Preguntas", highlight: "frecuentes" },
    items: [
      {
        q: "¿Qué tipos de obras ejecutan?",
        a: "Ejecutamos reformas residenciales y comerciales, acabados completos y construcciones desde cero, definiendo en cada proyecto si la intervención será parcial o integral.",
      },
      {
        q: "¿Cómo pido un presupuesto?",
        a: "Envíe un mensaje por WhatsApp indicando en qué ciudad está el inmueble y qué ambientes pretende reformar. Con esos datos, agendamos el relevamiento técnico.",
      },
      {
        q: "¿Cuánto cuesta una reforma?",
        a: "El valor depende de la superficie, del estado actual de las instalaciones, de los materiales elegidos y de los servicios incluidos. Enviamos el presupuesto cerrado solamente después de evaluar el inmueble.",
      },
      {
        q: "¿Cuánto tiempo lleva la ejecución?",
        a: "El plazo varía según la complejidad técnica y la cantidad de frentes de trabajo involucrados. Usted recibe el cronograma estimado junto con la propuesta y las fechas definitivas antes del inicio.",
      },
      {
        q: "¿En qué zonas atienden?",
        a: "Envíe la ubicación exacta del inmueble por WhatsApp para que confirmemos la disponibilidad operativa en su zona.",
      },
      {
        q: "¿La visita técnica tiene costo?",
        a: "Informamos todas las condiciones de la evaluación y de la visita al inmueble antes de agendarla.",
      },
      {
        q: "¿Puedo contratar solo una parte de la reforma?",
        a: "Sí, siempre que el alcance sea técnicamente viable. Indique qué servicios necesita ejecutar para confirmar si podemos asumir esa etapa.",
      },
    ],
  },

  finalCta: {
    eyebrow: "Contacto",
    title: { lead: "Consulte sobre", highlight: "su reforma." },
    text: "Si planea reformar un inmueble residencial o comercial, envíe los datos básicos por WhatsApp para que evaluemos el alcance técnico y preparemos su presupuesto.",
    cta: "Hablar por WhatsApp",
  },

  whatsappMessage: "¡Hola! Vine por el sitio y me gustaría saber más información",

  form: {
    cityLabel: "Ciudad del inmueble",
    cityPlaceholder: "Ej.: Ciudad del Este",
    workLabel: "Ambiente o tipo de obra",
    workPlaceholder: "Ej.: cocina y baño",
    messageLabel: "Mensaje",
    cityDetail: "Mi inmueble está en {v}.",
    workDetail: "Necesito reformar {v}.",
  },

  ui: {
    country: "Paraguay",
    home: "inicio",
    navMain: "Principal",
    navMenu: "Menú",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    prev: "Anterior",
    next: "Siguiente",
    whatsappAria: "Hablar por WhatsApp",
    footer: {
      whatsapp: "WhatsApp",
      instagram: "Instagram",
      institutional: "Institucional",
      privacy: "Política de privacidad",
      services: "Nuestros servicios",
      contact: "Contacto",
      rights: "Todos los derechos reservados.",
    },
  },
};
