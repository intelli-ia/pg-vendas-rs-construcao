/**
 * Copy "R&S Gestión y Obras | Español" — versión Paraguay, principal (rota "/").
 * Copy aprovada pelo cliente (voseo); a estrutura precisa ser idêntica à de pt.ts.
 */
import type { Content } from "./pt";

export const es: Content = {
  locale: "es",
  lang: "es-PY",
  ogLocale: "es_PY",

  brand: "R&S Gestión y Obras",
  logoLine: "Gestión y Obras",
  tagline: ["Reformas", "Terminaciones", "Construcción"],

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
      lead: "Reformas residenciales y comerciales dirigidas con",
      highlight: "presupuesto cerrado y cronograma claro.",
    },
    text: "Organizamos la obra desde la definición técnica inicial hasta la entrega, coordinando a los gremios en campo para que sepas qué avanza cada semana.",
    cta: "Consultar por mi reforma",
    note: "Contanos qué inmueble querés intervenir para definir qué trabajos requiere tu obra.",
  },

  portfolio: {
    eyebrow: "Obras entregadas",
    title: { lead: "Resultados reales en", highlight: "ambientes ya entregados." },
    text: "Cada reforma exige decisiones prácticas de distribución e instalaciones para que el espacio funcione bien en el uso diario. Revisá algunas de las obras que ya ejecutamos.",
    cta: "Quiero cotizar mi reforma",
  },

  obras: [
    { title: "Departamento", tag: "Reforma residencial" },
    { title: "Cocina", tag: "Reforma residencial" },
    { title: "Local comercial", tag: "Adecuación comercial" },
    { title: "Baño", tag: "Terminaciones" },
    { title: "Residencia", tag: "Construcción desde cero" },
    { title: "Revestimientos", tag: "Terminaciones" },
  ],

  services: {
    eyebrow: "Servicios",
    title: { lead: "Qué obras", highlight: "ejecutamos" },
    items: [
      {
        title: "Reformas residenciales",
        text: "Actualizamos casas y departamentos adaptando la distribución y las instalaciones a las necesidades de quienes los habitan.",
      },
      {
        title: "Terminaciones de obra",
        text: "Ejecutamos revestimientos, pintura, carpintería y ajustes finos con revisión técnica antes de la entrega.",
      },
      {
        title: "Adecuación comercial",
        text: "Preparamos oficinas, locales y consultorios considerando la funcionalidad operativa y los plazos de apertura.",
      },
      {
        title: "Construcción desde cero",
        text: "Evaluamos tu terreno y tus planos para definir la viabilidad técnica y dirigir la ejecución completa.",
      },
    ],
  },

  problem: {
    eyebrow: "El problema",
    title: { lead: "Por qué tantas reformas se atrasan y", highlight: "superan el presupuesto inicial." },
    text: [
      "Cuando contratás gremios por separado sin una dirección única, nadie responde por la secuencia entre oficios.",
      "Un retraso en albañilería frena la parte eléctrica, los materiales pierden control y resulta difícil saber qué porcentaje real se ejecutó ni cuánto falta para cerrar la obra.",
    ],
    closing: "Nuestro trabajo empieza ordenando esas dependencias antes de demoler la primera pared.",
    photoAlt: "Obra con etapas dependientes",
    stages: ["Demolición", "Albañilería", "Electricidad", "Revestimientos"],
    cardLate: { title: "Albañilería", text: "Retraso en la etapa" },
    cardBlocked: { title: "Electricidad", text: "Frenada por la albañilería", note: "Terminaciones y pintura en espera" },
  },

  method: {
    eyebrow: "Diferenciales",
    title: { lead: "Cómo mantenemos el control técnico", highlight: "de principio a fin." },
    items: [
      {
        title: "Presupuesto por rubros",
        text: "Detallamos las partidas incluidas y las condiciones comerciales por escrito para que sepas qué contratás antes de aprobar la obra.",
      },
      {
        title: "Cronograma secuencial",
        text: "Ordenamos la entrada de cada oficio según la dependencia real de los trabajos, con fechas de referencia para seguir el avance.",
      },
      {
        title: "Oficios calificados",
        text: "Asignamos técnicos y cuadrillas con experiencia específica en cada rubro en lugar de improvisar soluciones en obra.",
      },
      {
        title: "Supervisión en campo",
        text: "Verificamos la ejecución en el inmueble y te reportamos el estado real de los trabajos con frecuencia definida.",
      },
    ],
    cta: "Pedir evaluación de mi obra",
  },

  process: {
    eyebrow: "Proceso",
    title: { lead: "Cómo avanzamos desde la consulta", highlight: "hasta la entrega." },
    steps: [
      {
        title: "Relevamiento inicial",
        text: "Nos enviás la ubicación del inmueble y el tipo de intervención que tenés en mente.",
      },
      {
        title: "Evaluación técnica",
        text: "Revisamos la información y, cuando el proyecto lo requiere, agendamos una visita al lugar para relevar medidas y condiciones existentes.",
      },
      {
        title: "Envío de propuesta",
        text: "Preparamos el presupuesto desglosado con los trabajos incluidos y las condiciones comerciales para tu revisión.",
      },
      {
        title: "Programación de obra",
        text: "Con la propuesta aprobada, fijamos la fecha de inicio y el calendario de trabajo para cada oficio.",
      },
      {
        title: "Dirección y entrega",
        text: "Coordinamos a las cuadrillas en campo y controlamos la ejecución de cada rubro hasta la revisión final con vos.",
      },
    ],
    cta: "Escribinos por WhatsApp",
  },

  manifesto: {
    eyebrow: "Por qué invertir en una reforma organizada",
    title: { lead: "Una reforma bien dirigida protege", highlight: "tu patrimonio y tu tiempo." },
    text: "Renovar un inmueble implica una inversión relevante, donde las decisiones improvisadas en plena obra suelen costar más que una buena planificación previa. Cuando los rubros están definidos y el orden de trabajo es transparente, resolvés compras y definiciones estéticas sin apuros y sabés en qué se aplica cada monto invertido.",
  },

  compare: {
    eyebrow: "Comparación de propuestas",
    title: { lead: "Antes de decidir por el precio más bajo,", highlight: "compará qué incluye cada presupuesto." },
    text: "Dos cotizaciones pueden mostrar cifras muy distintas simplemente porque una omite partidas, materiales auxiliares o la coordinación entre oficios.",
    checklistIntro: "Antes de contratar, conviene verificar:",
    checklist: [
      "Qué trabajos están cubiertos",
      "Quién dirige a las cuadrillas en el lugar",
      "Con qué criterio se aprueba un adicional",
      "Cómo se informa el avance semanal",
    ],
    closing: "Una propuesta detallada te permite evaluar opciones equivalentes sin sorpresas durante la ejecución.",
    cta: "Revisar el alcance de mi proyecto",
  },

  about: {
    eyebrow: "Quiénes dirigen tu obra",
    title: { lead: "Quiénes dirigen", highlight: "tu obra." },
    text: [
      "R&S Gestión y Obras actúa en el mercado paraguayo ejecutando reformas, terminaciones y construcciones con foco en dirección técnica y cumplimiento de plazos.",
      "Reunimos planificación de obra y control directo en campo para entregar inmuebles listos para usar, sin trasladar la coordinación diaria al propietario.",
    ],
  },

  faq: {
    eyebrow: "Dudas",
    title: { lead: "Preguntas", highlight: "frecuentes" },
    items: [
      {
        q: "¿Qué tipo de obras realizan?",
        a: "Ejecutamos reformas en viviendas y locales comerciales, terminaciones completas y construcciones desde cero, definiendo en cada caso si la intervención será parcial o integral.",
      },
      {
        q: "¿Cómo solicito un presupuesto?",
        a: "Escribinos por WhatsApp indicando en qué ciudad está el inmueble y qué ambientes querés intervenir. Con esos datos coordinamos el relevamiento técnico.",
      },
      {
        q: "¿Cuánto cuesta una reforma?",
        a: "El valor varía según los metros cuadrados, el estado actual de las instalaciones, los materiales elegidos y los rubros incluidos. Emitimos un presupuesto cerrado recién después de evaluar el inmueble.",
      },
      {
        q: "¿Cuánto tiempo demora la ejecución?",
        a: "El plazo se calcula en función de la complejidad técnica y la cantidad de oficios involucrados. Recibís el cronograma estimado junto con la propuesta y las fechas definitivas antes de iniciar.",
      },
      {
        q: "¿En qué zonas trabajan?",
        a: "Indicanos la ubicación exacta de tu inmueble por WhatsApp para confirmar disponibilidad operativa en tu zona.",
      },
      {
        q: "¿La visita técnica tiene costo?",
        a: "Las condiciones de la evaluación y de la visita al inmueble se informan con claridad antes de agendarla.",
      },
      {
        q: "¿Puedo contratar solo una parte de la reforma?",
        a: "Sí, siempre que el alcance sea técnicamente viable. Contanos qué rubros necesitás resolver para confirmar si podemos tomarlos.",
      },
    ],
  },

  finalCta: {
    eyebrow: "Contacto",
    title: { lead: "Consultá por", highlight: "tu reforma." },
    text: "Si planeás renovar tu casa, departamento o local comercial, escribinos con los datos básicos del inmueble para analizar los trabajos necesarios y preparar tu presupuesto.",
    cta: "Escribinos por WhatsApp",
  },

  whatsappMessage: "Hola, quiero consultar por una reforma. Mi inmueble está en [ciudad] y necesito intervenir [ambiente/tipo de obra].",

  form: {
    intro: "Hola, quiero consultar por una reforma.",
    cityLabel: "Ciudad del inmueble",
    cityPlaceholder: "Ej.: Ciudad del Este",
    workLabel: "Ambiente o tipo de obra",
    workPlaceholder: "Ej.: cocina y baño",
    messageLabel: "Mensaje",
    cityDetail: "Mi inmueble está en {v}.",
    workDetail: "Necesito intervenir {v}.",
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
    whatsappAria: "Escribinos por WhatsApp",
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
