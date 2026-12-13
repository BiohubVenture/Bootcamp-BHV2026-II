import { 
  Globe, 
  Lightbulb, 
  BarChart3, 
  ShieldCheck, 
  Coins, 
  Cpu, 
  TrendingUp, 
  Trophy 
} from 'lucide-react';

export const BOOTCAMP_PHASES = [
  {
    id: 'preseed',
    weeks: [1, 2, 3],
    name: 'Pre-seed: Descubrimiento y Validación',
    purpose: 'Entender el problema, validar la propuesta de valor y modelar el negocio con evidencia.',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    accentColor: '#10B981'
  },
  {
    id: 'foundation',
    weeks: [4, 5, 6],
    name: 'Foundation: Construcción de Cimientos',
    purpose: 'Definir la ruta regulatoria, financiera y de producto.',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    accentColor: '#3B82F6'
  },
  {
    id: 'scaling',
    weeks: [7, 8],
    name: 'Early Scaling: Tracción y Comunicación',
    purpose: 'Probar con usuarios, medir tracción y comunicar la oportunidad a inversores.',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    accentColor: '#8B5CF6'
  }
];

export const BOOTCAMP_SYLLABUS = [
  {
    week: 1,
    phaseId: 'preseed',
    phaseName: 'Pre-seed: Descubrimiento y Validación',
    title: 'Contexto Amazónico, Problema y Oportunidad',
    purpose: 'Definir un problema amazónico concreto con evidencia y formular una primera hipótesis de oportunidad verificable.',
    deliverableShort: 'Análisis de Problema & Contexto',
    icon: Globe,
    objective: 'Definir un problema amazónico concreto con evidencia, actores relevantes y una primera hipótesis de oportunidad verificable.',
    topics: [
      'Bioeconomía amazónica y cadenas de valor regionales.',
      'Problema central, causas y efectos.',
      'Mapeo de actores y contexto territorial.',
      'Árbol de problemas, 5 porqués, teoría del cambio e Ishikawa.'
    ],
    practicalWork: [
      'Construir el árbol de problemas con evidencia documental.',
      'Identificar y clasificar stakeholders según poder e interés.',
      'Formular la hipótesis inicial de oportunidad.'
    ],
    tools: ['Miro o Mural', 'Google Docs', 'Raven CRM', 'Canva'],
    keyDeliverable: 'Documento de análisis de problema y contexto: definición del problema, evidencia, mapeo de actores, árbol de problemas e hipótesis de oportunidad.',
    connection: 'El problema y el segmento identificados se convierten en la base de la propuesta de valor y del Customer Discovery de la semana 2.'
  },
  {
    week: 2,
    phaseId: 'preseed',
    phaseName: 'Pre-seed: Descubrimiento y Validación',
    title: 'Propuesta de Valor y Customer Discovery',
    purpose: 'Diseñar una propuesta de valor centrada en el cliente y contrastarla mediante entrevistas reales.',
    deliverableShort: 'VPC & Plan de Customer Discovery',
    icon: Lightbulb,
    objective: 'Diseñar una propuesta de valor centrada en el cliente y contrastarla mediante entrevistas reales.',
    topics: [
      'Propuesta de valor y Value Proposition Canvas.',
      'Jobs-to-be-Done, pains y gains.',
      'Segmentación de clientes en contextos amazónicos.',
      'Diseño de entrevistas y pipeline de Customer Discovery.'
    ],
    practicalWork: [
      'Completar el Value Proposition Canvas.',
      'Diseñar una guía de entrevistas de cinco fases.',
      'Construir un pipeline de 10 a 15 stakeholders y realizar las primeras entrevistas.'
    ],
    tools: ['Value Proposition Canvas', 'Miro o Mural', 'Otter.ai', 'Calendly', 'Raven CRM'],
    keyDeliverable: 'VPC completo y plan de Customer Discovery: perfil del segmento, pipeline de contactos, guía de entrevistas, hallazgos iniciales y propuesta de valor refinada.',
    connection: 'La evidencia de las entrevistas permite decidir qué hipótesis mantener, ajustar o replantear al estructurar el modelo de negocio.'
  },
  {
    week: 3,
    phaseId: 'preseed',
    phaseName: 'Pre-seed: Descubrimiento y Validación',
    title: 'Validación, Modelo de Negocio e Impacto',
    purpose: 'Convertir hallazgos de campo en decisiones de BMC, unit economics e indicadores de impacto socioambiental.',
    deliverableShort: 'Informe de Validación & BMC',
    icon: BarChart3,
    objective: 'Convertir los hallazgos de campo en decisiones sobre hipótesis, modelo de negocio, viabilidad económica e impacto.',
    topics: [
      'Análisis cualitativo de entrevistas y decisiones de perseverar, iterar o pivotar.',
      'Business Model Canvas de nueve bloques.',
      'CAC, LTV, margen bruto, payback y punto de equilibrio.',
      'Indicadores de impacto alineados con ODS, NDC e Impact Model Canvas.'
    ],
    practicalWork: [
      'Clasificar hipótesis según la evidencia recolectada.',
      'Construir el BMC con sustento de validación.',
      'Estimar unit economics e indicadores socioambientales.'
    ],
    tools: ['BMC Strategyzer', 'Google Sheets', 'IRIS+ (GIIN)'],
    keyDeliverable: 'Informe de validación, BMC, tabla de unit economics e indicadores de impacto con línea base, meta y método de medición.',
    connection: 'El modelo de negocio y los activos identificados orientan las decisiones regulatorias, de propiedad intelectual y de acceso a recursos de la semana 4.'
  },
  {
    week: 4,
    phaseId: 'foundation',
    phaseName: 'Foundation: Construcción de Cimientos',
    title: 'Regulación, Propiedad Intelectual y Beneficio Compartido',
    purpose: 'Definir una ruta regulatoria y de propiedad intelectual coherente con el uso responsable de recursos biológicos.',
    deliverableShort: 'Mapa Regulatorio & Estrategia PI',
    icon: ShieldCheck,
    objective: 'Definir una ruta regulatoria y de propiedad intelectual coherente con el producto, el mercado y el uso responsable de recursos biológicos.',
    topics: [
      'Organismos y requisitos regulatorios aplicables al sector.',
      'Mapa regulatorio con hitos, plazos y responsables.',
      'Patentes, secretos comerciales, derecho de obtentor y análisis FTO.',
      'Protocolo de Nagoya, Ley 27811, CPLI y beneficio compartido.'
    ],
    practicalWork: [
      'Ubicar los hitos regulatorios prioritarios en el roadmap.',
      'Identificar los activos intelectuales y su mecanismo de protección.',
      'Diseñar el esquema de beneficio compartido cuando aplique.'
    ],
    tools: ['Espacenet', 'Google Patents', 'Patentscope', 'Miro o Lucidchart', 'MINAM / INDECOPI'],
    keyDeliverable: 'Mapa regulatorio, estrategia de propiedad intelectual, análisis FTO preliminar, esquema de beneficio compartido y plan de acción regulatorio a 90 días.',
    connection: 'La ruta al mercado y los riesgos identificados definen los supuestos financieros, las necesidades de capital y las alianzas de la semana 5.'
  },
  {
    week: 5,
    phaseId: 'foundation',
    phaseName: 'Foundation: Construcción de Cimientos',
    title: 'Finanzas, Funding y Alianzas',
    purpose: 'Estimar la sostenibilidad financiera de la startup y priorizar las fuentes de capital y alianzas necesarias.',
    deliverableShort: 'Resumen Financiero & Funding',
    icon: Coins,
    objective: 'Estimar la sostenibilidad financiera de la startup y priorizar las fuentes de capital y alianzas necesarias para avanzar.',
    topics: [
      'Estado de resultados a cinco años y flujo de caja.',
      'Escenarios conservador, base y optimista.',
      'Estrategia de funding y crowdfunding pre-semilla.',
      'Mapa de aliados estratégicos.'
    ],
    practicalWork: [
      'Construir proyecciones financieras y explicitar sus supuestos.',
      'Priorizar fuentes de financiamiento según el hito que permiten alcanzar.',
      'Identificar al menos ocho aliados potenciales y su siguiente paso.'
    ],
    tools: ['Google Sheets', 'Crunchbase', 'PROCIENCIA', 'Miro'],
    keyDeliverable: 'Resumen financiero, estrategia de funding y mapa de alianzas conectado con los ingresos, costos y socios clave del BMC.',
    connection: 'Los supuestos de negocio y de financiamiento ayudan a decidir qué MVP construir primero y qué hipótesis debe validar.'
  },
  {
    week: 6,
    phaseId: 'foundation',
    phaseName: 'Foundation: Construcción de Cimientos',
    title: 'MVP y Prototipado con IA',
    purpose: 'Construir y documentar un MVP que permita validar una hipótesis de solución con el menor esfuerzo viable.',
    deliverableShort: 'MVP v1.0 Documentado & Roadmap',
    icon: Cpu,
    objective: 'Construir y documentar un MVP que permita validar una hipótesis de solución con el menor esfuerzo viable.',
    topics: [
      'Tipos de MVP para productos digitales, servicios y biotecnología.',
      'Ciclo Build-Measure-Learn aplicado al prototipado.',
      'Prototipado con Google AI Studio, Stitch, Figma y herramientas no-code.',
      'Decisiones técnicas y roadmap de producto de la versión 1.0 a la 3.0.'
    ],
    practicalWork: [
      'Seleccionar el tipo de MVP adecuado para la hipótesis prioritaria.',
      'Construir el flujo principal, protocolo de laboratorio o servicio manual.',
      'Documentar decisiones de inclusión, exclusión y revisión de componentes.'
    ],
    tools: ['Google AI Studio', 'Stitch', 'Figma', 'Bubble / Glide', 'Canva'],
    keyDeliverable: 'MVP v1.0 documentado: descripción, evidencia visual, enlace navegable cuando corresponda, decisiones técnicas y roadmap v1.0 a v3.0.',
    connection: 'El MVP se utiliza en la semana 7 para ejecutar un piloto, medir comportamiento real y priorizar mejoras.'
  },
  {
    week: 7,
    phaseId: 'scaling',
    phaseName: 'Early Scaling: Tracción y Comunicación',
    title: 'Piloto, KPIs y CRM',
    purpose: 'Probar el MVP con usuarios, traducir resultados en mejoras y organizar la tracción comercial con métricas y CRM.',
    deliverableShort: 'Reporte de Piloto & CRM Dashboard',
    icon: TrendingUp,
    objective: 'Probar el MVP con usuarios, traducir los resultados en mejoras y organizar la tracción comercial mediante métricas y CRM.',
    topics: [
      'Diseño y ejecución de prueba piloto.',
      'Innovation Accounting y aprendizaje validado.',
      'Priorización de mejoras para el MVP v2.0.',
      'Configuración de CRM, KPIs y dashboard de seguimiento.'
    ],
    practicalWork: [
      'Ejecutar el protocolo de piloto con métricas de éxito definidas.',
      'Identificar puntos de fricción y aplicar mejoras justificadas por datos.',
      'Configurar el pipeline comercial, contactos, etiquetas, workflows y dashboard.'
    ],
    tools: ['Raven CRM', 'Google Sheets', 'Looker Studio', 'Typeform', 'Loom'],
    keyDeliverable: 'Reporte de piloto, MVP v2.0, KPI dashboard y CRM configurado con evidencia de contactos, etapas y workflows.',
    connection: 'Los resultados del piloto y las métricas se convierten en la evidencia de tracción para el pitch, el Demo Day y el roadmap de la semana 8.'
  },
  {
    week: 8,
    phaseId: 'scaling',
    phaseName: 'Early Scaling: Tracción y Comunicación',
    title: 'Pitch, Demo Day y Roadmap',
    purpose: 'Comunicar la oportunidad de la startup con narrativa SpinPitch, evidencia de tracción y roadmap a 12 meses.',
    deliverableShort: 'Pitch Deck & Video Elevator Pitch',
    icon: Trophy,
    objective: 'Comunicar la oportunidad de la startup con una narrativa clara, evidencia de avance y una ruta creíble hacia los próximos 12 meses.',
    topics: [
      'Metodología SpinPitch y narrativa de inversión.',
      'Propuesta de valor, mercado, competencia, ingresos, equipo y tracción.',
      'Pitch deck de 12 diapositivas y video elevator pitch.',
      'Roadmap trimestral, preguntas del jurado y preparación para Demo Day.'
    ],
    practicalWork: [
      'Construir y ensayar el pitch con la evidencia generada durante el Bootcamp.',
      'Preparar un video de 60 a 90 segundos con subtítulos.',
      'Definir hitos, necesidades de capital y fuentes de financiamiento para 12 meses.'
    ],
    tools: ['Canva', 'Pitch.com', 'CapCut', 'Loom', 'SpeakAI'],
    keyDeliverable: 'Pitch deck final, video elevator pitch, roadmap de 12 meses e informe final de aprendizajes.',
    connection: 'El equipo llega al Demo Day con un portafolio de evidencia: problema validado, modelo de negocio, ruta regulatoria, proyecciones, MVP, piloto, indicadores y pitch.'
  }
];

const PHASES_TRANSLATIONS = {
  EN: {
    preseed: {
      name: 'Pre-seed: Discovery & Validation',
      purpose: 'Understand the problem, validate the value proposition, and model the business with evidence.'
    },
    foundation: {
      name: 'Foundation: Building Core Foundations',
      purpose: 'Define the regulatory, financial, and product roadmap.'
    },
    scaling: {
      name: 'Early Scaling: Traction & Communication',
      purpose: 'Test with users, measure traction, and communicate the opportunity to investors.'
    }
  },
  PT: {
    preseed: {
      name: 'Pre-seed: Descoberta e Validação',
      purpose: 'Entender o problema, validar a proposta de valor e modelar o negócio com evidências.'
    },
    foundation: {
      name: 'Foundation: Construção de Fundamentos',
      purpose: 'Definir a rota regulatória, financeira e de produto.'
    },
    scaling: {
      name: 'Early Scaling: Tração e Comunicação',
      purpose: 'Testar com usuários, medir a tração e comunicar a oportunidade a investidores.'
    }
  }
};

const SYLLABUS_TRANSLATIONS = {
  EN: {
    1: {
      phaseName: 'Pre-seed: Discovery & Validation',
      title: 'Amazonian Context, Problem & Opportunity',
      purpose: 'Define a concrete Amazonian problem backed by evidence and formulate an initial verifiable opportunity hypothesis.',
      deliverableShort: 'Problem & Context Analysis',
      objective: 'Define a concrete Amazonian problem with supporting evidence, relevant stakeholders, and an initial verifiable opportunity hypothesis.',
      topics: [
        'Amazonian bioeconomy and regional value chains.',
        'Core problem, root causes, and effects.',
        'Stakeholder mapping and territorial context.',
        'Problem tree, 5 Whys, Theory of Change, and Ishikawa diagram.'
      ],
      practicalWork: [
        'Build the problem tree backed by documentary evidence.',
        'Identify and classify stakeholders by power and interest.',
        'Formulate the initial opportunity hypothesis.'
      ],
      tools: ['Miro or Mural', 'Google Docs', 'Raven CRM', 'Canva'],
      keyDeliverable: 'Problem and context analysis document: problem definition, evidence, stakeholder mapping, problem tree, and opportunity hypothesis.',
      connection: 'The identified problem and customer segment become the foundation for the value proposition and Customer Discovery in Week 2.'
    },
    2: {
      phaseName: 'Pre-seed: Discovery & Validation',
      title: 'Value Proposition & Customer Discovery',
      purpose: 'Design a customer-centric value proposition and test it through real interviews.',
      deliverableShort: 'VPC & Customer Discovery Plan',
      objective: 'Design a customer-centric value proposition and validate it through real interviews.',
      topics: [
        'Value proposition and Value Proposition Canvas.',
        'Jobs-to-be-Done, pains, and gains.',
        'Customer segmentation in Amazonian contexts.',
        'Interview design and Customer Discovery pipeline.'
      ],
      practicalWork: [
        'Complete the Value Proposition Canvas.',
        'Design a five-stage interview guide.',
        'Build a pipeline of 10 to 15 stakeholders and conduct the first interviews.'
      ],
      tools: ['Value Proposition Canvas', 'Miro or Mural', 'Otter.ai', 'Calendly', 'Raven CRM'],
      keyDeliverable: 'Completed VPC and Customer Discovery plan: segment profile, contact pipeline, interview guide, initial findings, and refined value proposition.',
      connection: 'Interview evidence determines which hypotheses to keep, refine, or rethink when structuring the business model.'
    },
    3: {
      phaseName: 'Pre-seed: Discovery & Validation',
      title: 'Validation, Business Model & Impact',
      purpose: 'Translate field findings into BMC decisions, unit economics, and socio-environmental impact indicators.',
      deliverableShort: 'Validation Report & BMC',
      objective: 'Turn field findings into decisions regarding hypotheses, business model, economic viability, and impact.',
      topics: [
        'Qualitative interview analysis and persevere, iterate, or pivot decisions.',
        'Nine-block Business Model Canvas.',
        'CAC, LTV, gross margin, payback, and break-even point.',
        'Impact indicators aligned with SDGs, NDCs, and the Impact Model Canvas.'
      ],
      practicalWork: [
        'Classify hypotheses based on collected evidence.',
        'Build a validation-backed BMC.',
        'Estimate unit economics and socio-environmental indicators.'
      ],
      tools: ['BMC Strategyzer', 'Google Sheets', 'IRIS+ (GIIN)'],
      keyDeliverable: 'Validation report, BMC, unit economics table, and impact indicators with baseline, target, and measurement methodology.',
      connection: 'The business model and identified assets guide the regulatory, intellectual property, and resource-access decisions in Week 4.'
    },
    4: {
      phaseName: 'Foundation: Building Core Foundations',
      title: 'Regulation, Intellectual Property & Benefit-Sharing',
      purpose: 'Define a regulatory and intellectual property pathway aligned with the responsible use of biological resources.',
      deliverableShort: 'Regulatory Map & IP Strategy',
      objective: 'Define a regulatory and intellectual property roadmap consistent with the product, target market, and responsible use of biological resources.',
      topics: [
        'Sector-specific regulatory bodies and requirements.',
        'Regulatory roadmap with milestones, timelines, and owners.',
        'Patents, trade secrets, plant breeders’ rights, and FTO analysis.',
        'Nagoya Protocol, Law 27811, FPIC, and equitable benefit-sharing.'
      ],
      practicalWork: [
        'Place priority regulatory milestones on the roadmap.',
        'Identify intellectual assets and their protection mechanisms.',
        'Design the benefit-sharing framework where applicable.'
      ],
      tools: ['Espacenet', 'Google Patents', 'Patentscope', 'Miro or Lucidchart', 'MINAM / INDECOPI'],
      keyDeliverable: 'Regulatory map, intellectual property strategy, preliminary FTO analysis, benefit-sharing framework, and 90-day regulatory action plan.',
      connection: 'The route to market and identified risks shape the financial assumptions, capital requirements, and partnerships in Week 5.'
    },
    5: {
      phaseName: 'Foundation: Building Core Foundations',
      title: 'Finance, Funding & Partnerships',
      purpose: 'Estimate the startup’s financial sustainability and prioritize required funding sources and strategic partnerships.',
      deliverableShort: 'Financial Summary & Funding Plan',
      objective: 'Estimate the startup’s financial sustainability and prioritize the capital sources and partnerships needed to move forward.',
      topics: [
        'Five-year income statement and cash flow.',
        'Conservative, base, and optimistic scenarios.',
        'Pre-seed funding and crowdfunding strategy.',
        'Strategic partner mapping.'
      ],
      practicalWork: [
        'Build financial projections and document underlying assumptions.',
        'Prioritize funding sources based on the milestones they unlock.',
        'Identify at least eight potential partners and define the next step for each.'
      ],
      tools: ['Google Sheets', 'Crunchbase', 'PROCIENCIA', 'Miro'],
      keyDeliverable: 'Financial summary, funding strategy, and partnership map linked to the BMC’s revenue streams, cost structure, and key partners.',
      connection: 'Business and funding assumptions help determine which MVP to build first and which hypothesis it must validate.'
    },
    6: {
      phaseName: 'Foundation: Building Core Foundations',
      title: 'MVP & AI-Powered Prototyping',
      purpose: 'Build and document an MVP to validate a solution hypothesis with minimum viable effort.',
      deliverableShort: 'Documented MVP v1.0 & Roadmap',
      objective: 'Build and document an MVP capable of validating a solution hypothesis with the minimum viable effort.',
      topics: [
        'MVP types for digital products, services, and biotechnology.',
        'Build-Measure-Learn loop applied to prototyping.',
        'Prototyping with Google AI Studio, Stitch, Figma, and no-code tools.',
        'Technical decisions and product roadmap from v1.0 to v3.0.'
      ],
      practicalWork: [
        'Select the appropriate MVP type for the priority hypothesis.',
        'Build the core user flow, laboratory protocol, or concierge service.',
        'Document component inclusion, exclusion, and iteration decisions.'
      ],
      tools: ['Google AI Studio', 'Stitch', 'Figma', 'Bubble / Glide', 'Canva'],
      keyDeliverable: 'Documented MVP v1.0: description, visual evidence, navigable link where applicable, technical decisions, and v1.0–v3.0 roadmap.',
      connection: 'The MVP is deployed in Week 7 to run a pilot, measure real user behavior, and prioritize improvements.'
    },
    7: {
      phaseName: 'Early Scaling: Traction & Communication',
      title: 'Pilot, KPIs & CRM',
      purpose: 'Test the MVP with users, turn findings into product improvements, and organize commercial traction with metrics and CRM.',
      deliverableShort: 'Pilot Report & CRM Dashboard',
      objective: 'Test the MVP with users, translate results into improvements, and organize commercial traction through KPIs and a CRM.',
      topics: [
        'Pilot test design and execution.',
        'Innovation Accounting and validated learning.',
        'Prioritizing improvements for MVP v2.0.',
        'CRM setup, KPIs, and tracking dashboard.'
      ],
      practicalWork: [
        'Execute the pilot protocol with defined success metrics.',
        'Identify friction points and apply data-backed improvements.',
        'Configure the sales pipeline, contacts, tags, workflows, and dashboard.'
      ],
      tools: ['Raven CRM', 'Google Sheets', 'Looker Studio', 'Typeform', 'Loom'],
      keyDeliverable: 'Pilot report, MVP v2.0, KPI dashboard, and configured CRM showing contacts, stages, and workflows.',
      connection: 'Pilot results and metrics become the traction evidence for the investor pitch, Demo Day, and 12-month roadmap in Week 8.'
    },
    8: {
      phaseName: 'Early Scaling: Traction & Communication',
      title: 'Pitch, Demo Day & Roadmap',
      purpose: 'Communicate the startup opportunity using the SpinPitch narrative, traction evidence, and a 12-month roadmap.',
      deliverableShort: 'Pitch Deck & Elevator Pitch Video',
      objective: 'Communicate the startup opportunity with a clear narrative, evidence of progress, and a credible roadmap for the next 12 months.',
      topics: [
        'SpinPitch methodology and investment narrative.',
        'Value proposition, market, competition, revenue, team, and traction.',
        '12-slide pitch deck and elevator pitch video.',
        'Quarterly roadmap, jury Q&A, and Demo Day preparation.'
      ],
      practicalWork: [
        'Build and rehearse the pitch backed by evidence generated during the Bootcamp.',
        'Produce a 60- to 90-second subtitled pitch video.',
        'Define milestones, capital requirements, and funding sources for 12 months.'
      ],
      tools: ['Canva', 'Pitch.com', 'CapCut', 'Loom', 'SpeakAI'],
      keyDeliverable: 'Final pitch deck, elevator pitch video, 12-month roadmap, and final learning report.',
      connection: 'Each team arrives at Demo Day with an evidence portfolio: validated problem, business model, regulatory pathway, projections, MVP, pilot, KPIs, and pitch.'
    }
  },
  PT: {
    1: {
      phaseName: 'Pre-seed: Descoberta e Validação',
      title: 'Contexto Amazônico, Problema e Oportunidade',
      purpose: 'Definir um problema amazônico concreto com evidências e formular uma primeira hipótese de oportunidade verificável.',
      deliverableShort: 'Análise de Problema & Contexto',
      objective: 'Definir um problema amazônico concreto com evidências, atores relevantes e uma primeira hipótese de oportunidade verificável.',
      topics: [
        'Bioeconomia amazônica e cadeias de valor regionais.',
        'Problema central, causas e efeitos.',
        'Mapeamento de atores e contexto territorial.',
        'Árvore de problemas, 5 porquês, teoria da mudança e Ishikawa.'
      ],
      practicalWork: [
        'Construir a árvore de problemas com evidência documental.',
        'Identificar e classificar stakeholders segundo poder e interesse.',
        'Formular a hipótese inicial de oportunidade.'
      ],
      tools: ['Miro ou Mural', 'Google Docs', 'Raven CRM', 'Canva'],
      keyDeliverable: 'Documento de análise de problema e contexto: definição do problema, evidências, mapeamento de atores, árvore de problemas e hipótese de oportunidade.',
      connection: 'O problema e o segmento identificados tornam-se a base da proposta de valor e do Customer Discovery da semana 2.'
    },
    2: {
      phaseName: 'Pre-seed: Descoberta e Validação',
      title: 'Proposta de Valor e Customer Discovery',
      purpose: 'Desenhar uma proposta de valor centrada no cliente e validá-la por meio de entrevistas reais.',
      deliverableShort: 'VPC & Plano de Customer Discovery',
      objective: 'Desenhar uma proposta de valor centrada no cliente e testá-la por meio de entrevistas reais.',
      topics: [
        'Proposta de valor e Value Proposition Canvas.',
        'Jobs-to-be-Done, dores (pains) e ganhos (gains).',
        'Segmentação de clientes em contextos amazônicos.',
        'Roteiro de entrevistas e pipeline de Customer Discovery.'
      ],
      practicalWork: [
        'Preencher o Value Proposition Canvas.',
        'Elaborar um roteiro de entrevistas em cinco etapas.',
        'Construir um pipeline de 10 a 15 stakeholders e realizar as primeiras entrevistas.'
      ],
      tools: ['Value Proposition Canvas', 'Miro ou Mural', 'Otter.ai', 'Calendly', 'Raven CRM'],
      keyDeliverable: 'VPC completo e plano de Customer Discovery: perfil do segmento, pipeline de contatos, roteiro de entrevistas, descobertas iniciais e proposta de valor refinada.',
      connection: 'As evidências das entrevistas permitem decidir quais hipóteses manter, ajustar ou reformular ao estruturar o modelo de negócio.'
    },
    3: {
      phaseName: 'Pre-seed: Descoberta e Validação',
      title: 'Validação, Modelo de Negócio e Impacto',
      purpose: 'Converter descobertas de campo em decisões de BMC, unit economics e indicadores de impacto socioambiental.',
      deliverableShort: 'Relatório de Validação & BMC',
      objective: 'Transformar as descobertas de campo em decisões sobre hipóteses, modelo de negócio, viabilidade econômica e impacto.',
      topics: [
        'Análise qualitativa de entrevistas e decisões de perseverar, iterar ou pivotar.',
        'Business Model Canvas de nove blocos.',
        'CAC, LTV, margem bruta, payback e ponto de equilíbrio.',
        'Indicadores de impacto alinhados aos ODS, NDC e Impact Model Canvas.'
      ],
      practicalWork: [
        'Classificar hipóteses com base nas evidências coletadas.',
        'Construir o BMC sustentado por validação.',
        'Estimar unit economics e indicadores socioambientais.'
      ],
      tools: ['BMC Strategyzer', 'Google Sheets', 'IRIS+ (GIIN)'],
      keyDeliverable: 'Relatório de validação, BMC, tabela de unit economics e indicadores de impacto com linha de base, meta e método de mensuração.',
      connection: 'O modelo de negócio e os ativos identificados orientam as decisões regulatórias, de propriedade intelectual e de acesso a recursos da semana 4.'
    },
    4: {
      phaseName: 'Foundation: Construção de Fundamentos',
      title: 'Regulação, Propriedade Intelectual e Repartição de Benefícios',
      purpose: 'Definir uma rota regulatória e de propriedade intelectual coerente com o uso responsável de recursos biológicos.',
      deliverableShort: 'Mapa Regulatório & Estratégia de PI',
      objective: 'Definir uma rota regulatória e de propriedade intelectual coerente com o produto, o mercado e o uso responsável de recursos biológicos.',
      topics: [
        'Órgãos e requisitos regulatórios aplicáveis ao setor.',
        'Mapa regulatório com marcos, prazos e responsáveis.',
        'Patentes, segredos comerciais, direito de melhorista e análise FTO.',
        'Protocolo de Nagoya, Lei 27811, CLPI e repartição de benefícios.'
      ],
      practicalWork: [
        'Posicionar os marcos regulatórios prioritários no roadmap.',
        'Identificar os ativos intelectuais e seu mecanismo de proteção.',
        'Desenhar o esquema de repartição de benefícios quando aplicável.'
      ],
      tools: ['Espacenet', 'Google Patents', 'Patentscope', 'Miro ou Lucidchart', 'MINAM / INDECOPI'],
      keyDeliverable: 'Mapa regulatório, estratégia de propriedade intelectual, análise FTO preliminar, esquema de repartição de benefícios e plano de ação regulatório de 90 dias.',
      connection: 'A rota para o mercado e os riscos identificados definem as premissas financeiras, necessidades de capital e parcerias da semana 5.'
    },
    5: {
      phaseName: 'Foundation: Construção de Fundamentos',
      title: 'Finanças, Funding e Parcerias',
      purpose: 'Estimar a sustentabilidade financeira da startup e priorizar as fontes de capital e parcerias necessárias.',
      deliverableShort: 'Resumo Financeiro & Funding',
      objective: 'Estimar a sustentabilidade financeira da startup e priorizar as fontes de capital e parcerias necessárias para avançar.',
      topics: [
        'Demonstração de resultados de cinco anos e fluxo de caixa.',
        'Cenários conservador, base e otimista.',
        'Estratégia de funding e crowdfunding pré-seed.',
        'Mapeamento de parceiros estratégicos.'
      ],
      practicalWork: [
        'Construir projeções financeiras e explicitar suas premissas.',
        'Priorizar fontes de financiamento segundo o marco que permitem alcançar.',
        'Identificar ao menos oito parceiros potenciais e definir o próximo passo.'
      ],
      tools: ['Google Sheets', 'Crunchbase', 'PROCIENCIA', 'Miro'],
      keyDeliverable: 'Resumo financeiro, estratégia de funding e mapa de parcerias conectado às receitas, custos e parceiros-chave do BMC.',
      connection: 'As premissas de negócio e de financiamento ajudam a decidir qual MVP construir primeiro e qual hipótese ele deve validar.'
    },
    6: {
      phaseName: 'Foundation: Construção de Fundamentos',
      title: 'MVP e Prototipagem com IA',
      purpose: 'Construir e documentar um MVP que permita validar uma hipótese de solução com o menor esforço viável.',
      deliverableShort: 'MVP v1.0 Documentado & Roadmap',
      objective: 'Construir e documentar um MVP que permita validar uma hipótese de solução com o menor esforço viável.',
      topics: [
        'Tipos de MVP para produtos digitais, serviços e biotecnologia.',
        'Ciclo Build-Measure-Learn aplicado à prototipagem.',
        'Prototipagem com Google AI Studio, Stitch, Figma e ferramentas no-code.',
        'Decisões técnicas e roadmap de produto da versão 1.0 à 3.0.'
      ],
      practicalWork: [
        'Selecionar o tipo de MVP adequado para a hipótese prioritária.',
        'Construir o fluxo principal, protocolo de laboratório ou serviço manual.',
        'Documentar decisões de inclusão, exclusão e revisão de componentes.'
      ],
      tools: ['Google AI Studio', 'Stitch', 'Figma', 'Bubble / Glide', 'Canva'],
      keyDeliverable: 'MVP v1.0 documentado: descrição, evidência visual, link navegável quando aplicável, decisões técnicas e roadmap v1.0 a v3.0.',
      connection: 'O MVP é utilizado na semana 7 para executar um piloto, medir o comportamento real e priorizar melhorias.'
    },
    7: {
      phaseName: 'Early Scaling: Tração e Comunicação',
      title: 'Piloto, KPIs e CRM',
      purpose: 'Testar o MVP com usuários, traduzir resultados em melhorias e organizar a tração comercial com métricas e CRM.',
      deliverableShort: 'Relatório de Piloto & CRM Dashboard',
      objective: 'Testar o MVP com usuários, traduzir os resultados em melhorias e organizar a tração comercial por meio de métricas e CRM.',
      topics: [
        'Desenho e execução de teste-piloto.',
        'Innovation Accounting e aprendizado validado.',
        'Priorização de melhorias para o MVP v2.0.',
        'Configuração de CRM, KPIs e dashboard de acompanhamento.'
      ],
      practicalWork: [
        'Executar o protocolo de piloto com métricas de sucesso definidas.',
        'Identificar pontos de fricção e aplicar melhorias justificadas por dados.',
        'Configurar o pipeline comercial, contatos, tags, workflows e dashboard.'
      ],
      tools: ['Raven CRM', 'Google Sheets', 'Looker Studio', 'Typeform', 'Loom'],
      keyDeliverable: 'Relatório de piloto, MVP v2.0, dashboard de KPIs e CRM configurado com evidências de contatos, etapas e workflows.',
      connection: 'Os resultados do piloto e as métricas tornam-se a evidência de tração para o pitch, o Demo Day e o roadmap da semana 8.'
    },
    8: {
      phaseName: 'Early Scaling: Tração e Comunicação',
      title: 'Pitch, Demo Day e Roadmap',
      purpose: 'Comunicar a oportunidade da startup com narrativa SpinPitch, evidência de tração e roadmap de 12 meses.',
      deliverableShort: 'Pitch Deck & Vídeo Elevator Pitch',
      objective: 'Comunicar a oportunidade da startup com uma narrativa clara, evidência de avanço e um caminho crível para os próximos 12 meses.',
      topics: [
        'Metodologia SpinPitch e narrativa de investimento.',
        'Proposta de valor, mercado, concorrência, receitas, equipe e tração.',
        'Pitch deck de 12 slides e vídeo elevator pitch.',
        'Roadmap trimestral, perguntas da banca e preparação para o Demo Day.'
      ],
      practicalWork: [
        'Construir e ensaiar o pitch com as evidências geradas durante o Bootcamp.',
        'Preparar um vídeo de 60 a 90 segundos com legendas.',
        'Definir marcos, necessidades de capital e fontes de financiamento para 12 meses.'
      ],
      tools: ['Canva', 'Pitch.com', 'CapCut', 'Loom', 'SpeakAI'],
      keyDeliverable: 'Pitch deck final, vídeo elevator pitch, roadmap de 12 meses e relatório final de aprendizados.',
      connection: 'A equipe chega ao Demo Day com um portfólio de evidências: problema validado, modelo de negócio, rota regulatória, projeções, MVP, piloto, indicadores e pitch.'
    }
  }
};

export function getBootcampData(lang = 'ES') {
  const phaseDict = PHASES_TRANSLATIONS[lang];
  const syllabusDict = SYLLABUS_TRANSLATIONS[lang];
  if (!phaseDict || !syllabusDict) {
    return { BOOTCAMP_PHASES, BOOTCAMP_SYLLABUS };
  }

  return {
    BOOTCAMP_PHASES: BOOTCAMP_PHASES.map((phase) => {
      const t = phaseDict[phase.id];
      return t ? { ...phase, ...t } : phase;
    }),
    BOOTCAMP_SYLLABUS: BOOTCAMP_SYLLABUS.map((item) => {
      const t = syllabusDict[item.week];
      return t ? { ...item, ...t } : item;
    }),
  };
}
