// Biohub Venture Master Mock Data

export const CONSORTIUM = [
  {
    id: 'igbm',
    name: 'IGBM',
    subname: 'Instituto de Genética Bárbara McClintock',
    color: '#5BB8D6',
    logoText: 'IGBM',
    logoImage: '/icon_igbm.png',
    tagline: 'Validación Científica, Genética & Biología Molecular',
    descriptor: 'Scientific Validation & Molecular Biology',
    stepTitle: '1. VALIDAR CIENCIA',
    image: '/image_igbm.png',
    objectPosition: 'center top',
    shortDesc: 'Laboratorio de referencia científica especializado en genética molecular, diagnóstico, bioinformática y validación experimental de base científica.',
    description: 'Institución especializada en genética, biología molecular, bioinformática y formación científica. Dentro de BHV aporta capacidades de validación experimental, diseño de pruebas, diagnóstico molecular y acompañamiento técnico para fortalecer la evidencia científica de productos y prototipos.',
    contribution: [
      'Revisión del diseño experimental y de la viabilidad técnica del MVP.',
      'Acceso a laboratorios y análisis de biología molecular.',
      'Bioinformática, estadística y procesamiento de datos biológicos.'
    ]
  },
  {
    id: 'biogenia',
    name: 'BioGenia',
    subname: 'Innovación & Transferencia Tecnológica',
    color: '#22B878',
    logoText: 'BioGenia',
    logoImage: '/icon_biogenia.png',
    tagline: 'Transferencia Tecnológica & Venture Building Científico',
    descriptor: 'Tech Transfer & Venture Building',
    stepTitle: '2. TRANSFERIR TECNOLOGÍA',
    image: '/image_biogenia.png',
    objectPosition: 'center center',
    shortDesc: 'Articulador entre ciencia y mercado mediante propiedad intelectual, vigilancia tecnológica y estructuración de paquetes de innovación.',
    description: 'BioGenia conecta ciencia y mercado mediante transferencia tecnológica, propiedad intelectual, vigilancia tecnológica y estructuración de proyectos de innovación. Su rol dentro de BHV es acompañar a las startups en la transformación de una tecnología o prototipo en una solución validada, protegible y preparada para acceder a mercado y financiamiento.',
    contribution: [
      'Estrategia de propiedad intelectual y transferencia tecnológica.',
      'Estructuración de proyectos para fondos de innovación (CTI).',
      'Vigilancia tecnológica y desarrollo de paquetes transferibles.'
    ]
  },
  {
    id: 'scale',
    name: 'Incubadora Scale',
    subname: 'Negocios de Triple Impacto & Aceleración',
    color: '#6B4DD6',
    logoText: 'Scale',
    logoImage: '/icon_scale.png',
    tagline: 'Incubación, Triple Impacto & Escalamiento de Mercado',
    descriptor: 'Incubation & Market Scaling',
    stepTitle: '3. ESCALAR NEGOCIO',
    image: '/image_scale.png',
    objectPosition: 'center center',
    shortDesc: 'Plataforma especializada en incubación de startups de triple impacto, desarrollo empresarial y conexión con el ecosistema emprendedor.',
    description: 'Incubadora especializada en emprendimientos de triple impacto con experiencia en programas, mentoría y acompañamiento de startups. En BHV fortalece la validación de modelo de negocio y la preparación de los equipos para crecer y conectarse con el ecosistema emprendedor.',
    contribution: [
      'Validación de modelo de negocio y Go-To-Market.',
      'Mentoría para crecimiento empresarial de triple impacto.',
      'Conexión con redes de ángeles inversionistas y fondos de impacto.'
    ]
  }
];

export const SERVICES = [
  {
    id: 'mentorship',
    number: '01',
    title: 'Mentoría Especializada',
    shortDesc: 'Acceso directo a más de 20 mentores especializados en biotecnología, finanzas, regulación amazónica y Go-To-Market.',
    benefits: [
      'Mentoría 1:1 semanal personalizada con científicos PhDs y mentores de negocios.',
      'Talleres técnicos de regulación (Protocolo de Nagoya & Acceso a Recursos Genéticos).',
      'Red estratégica de especialistas en biotecnología en LATAM.'
    ],
    fullDetails: 'Nuestro programa conecta a cada startup con un consejo asesor dedicado: un científico de nivel PhD de IGBM, un especialista en transferencia tecnológica de BioGenia y un mentor en estructura de negocios de Scale.'
  },
  {
    id: 'capital',
    number: '02',
    title: 'Acceso a Capital & Financiamiento',
    shortDesc: 'Conexión garantizada con el Club de Inversionistas BHV y fondos de impacto para rondas Pre-Seed.',
    benefits: [
      'Presentación directa en Demo Day ante fondos de Venture Capital e inversionistas ángeles.',
      'Acceso a grants no reembolsables (CONCYTEC, ProInnóvate, USAID).',
      'Estructuras de inversión flexible para startups biotecnológicas.'
    ],
    fullDetails: 'Facilitamos la preparación de Data Rooms, modelado financiero e introducción a fondos de capital semilla.'
  },
  {
    id: 'corporate',
    number: '03',
    title: 'Alianzas Corporativas & Pilotos',
    shortDesc: 'Validación en mercado real conectando tu solución con corporaciones e instituciones aliadas.',
    benefits: [
      'Oportunidad de ejecutar programas piloto de validación comercial.',
      'Acceso a cadenas de suministro y laboratorios corporativos.',
      'Path directo hacia acuerdos de distribución o co-inversión estratégica.'
    ],
    fullDetails: 'Trabajamos con aliados corporativos e institucionales para levantar retos reales de la industria y conectar con nuestras startups.'
  },
  {
    id: 'education',
    number: '04',
    title: 'Educación & Herramientas Tech',
    shortDesc: 'Kit de herramientas digitales premium, simuladores financieros y módulos educativos de frontera.',
    benefits: [
      'Acceso a simuladores financieros y herramientas de analítica.',
      'Credits en infraestructura cloud y plataformas de prototipado rápido.',
      'Módulos de Lean Bio-Startup, Design Thinking y Unit Economics.'
    ],
    fullDetails: 'Entregamos un stack tecnológico y metodológico para asegurar que el equipo acelere su desarrollo.'
  },
  {
    id: 'blockchain',
    number: '05',
    title: 'Certificación Blockchain',
    shortDesc: 'Emisión de certificados digitales inmutables en Blockcerts para respaldar hitos de trazabilidad e impacto.',
    benefits: [
      'Trazabilidad verificable de origen amazónico para inversores y clientes.',
      'Credenciales digitales verificables en LinkedIn para el equipo fundador.',
      'Respaldo transparente de compromisos de Reparto de Beneficios (ABS).'
    ],
    fullDetails: 'Utilizamos tecnología blockchain para certificar la autenticidad de la investigación y el origen botánico/microbiano.'
  },
  {
    id: 'preacceleration',
    number: '06',
    title: 'Pre-aceleración & Seguimiento 12M',
    shortDesc: 'Acompañamiento continuo post-bootcamp para las startups seleccionadas.',
    benefits: [
      'Soporte continuo de mentoría avanzada.',
      'Acompañamiento en el cierre de rondas de inversión.',
      'Estructura de expansión regional a nivel LATAM.'
    ],
    fullDetails: 'El bootcamp no termina en el Demo Day. Acompañamos a las mejores startups en su escalamiento comercial.'
  }
];

export const SERVICES_CATALOG = [
  {
    id: 'bio-incubation',
    title: 'Incubación y Aceleración Bio',
    subtitle: 'De la idea científica al modelo de negocio escalable',
    category: 'Venture Building',
    icon: 'Rocket',
    badge: 'Core BHV',
    tagline: 'Acompañamiento intensivo de 8 semanas para startups de bioeconomía amazónica con mentoría científica, tecnológica y de negocios.',
    features: [
      'Diagnóstico SRL (Startup Readiness Level) y TRL con el consorcio.',
      'Validación científica de prototipos en laboratorios de IGBM.',
      'Estructuración de modelo de negocio y unit economics con Scale.',
      'Estrategia de propiedad intelectual y empaquetamiento con BioGenia.',
      'Pitch training y acceso al Demo Day con inversionistas regionales.'
    ],
    target: 'Startups en etapas tempranas (TRL 3-6) con base científica en bioeconomía.',
    deliverable: 'Dossier de validación técnica, deck para inversionistas y plan de escalamiento.'
  },
  {
    id: 'scientific-validation',
    title: 'Validación Científica y Ensayos de Laboratorio',
    subtitle: 'Evidencia técnica rigurosa para tu producto biotecnológico',
    category: 'I+D & Laboratorios',
    icon: 'FlaskConical',
    badge: 'IGBM Lab',
    tagline: 'Servicios especializados de biología molecular, genómica, microbiología y bioinformática para respaldar la eficacia de tus bioinsumos.',
    features: [
      'Ensayos microbiológicos in vitro y perfiles de actividad biológica.',
      'Secuenciación y caracterización genómica de cepas nativas.',
      'Bioinformática: análisis metagenómico y predicción in silico.',
      'Diseño experimental y protocolos de estabilidad de formulaciones.',
      'Informes técnicos certificados para trámites regulatorios.'
    ],
    target: 'Startups y empresas que necesitan certificar científicamente sus bioingredientes.',
    deliverable: 'Informe técnico de validación científica con firma de investigadores IGBM.'
  },
  {
    id: 'tech-transfer',
    title: 'Propiedad Intelectual y Transferencia Tecnológica',
    subtitle: 'Protege tu innovación y llévala al mercado con éxito',
    category: 'Transferencia Tecnológica',
    icon: 'ShieldCheck',
    badge: 'BioGenia',
    tagline: 'Asesoría integral en patentes, secretos industriales, acuerdos de transferencia de material (MTA) y cumplimiento de Nagoya.',
    features: [
      'Búsquedas de anterioridad y análisis de patentabilidad.',
      'Redacción y tramitación de solicitudes de patentes nacionales e internacionales (PCT).',
      'Cumplimiento del Protocolo de Nagoya y Contratos de Acceso a Recursos Genéticos.',
      'Diseño de contratos de licenciamiento y acuerdos de transferencia tecnológica.',
      'Vigilancia tecnológica e inteligencia competitiva en bioeconomía.'
    ],
    target: 'Investigadores, universidades y startups que generan activos de propiedad intelectual.',
    deliverable: 'Estrategia de protección de PI y contratos de transferencia tecnológica listos para firma.'
  },
  {
    id: 'open-innovation',
    title: 'Innovación Abierta y Venture Client',
    subtitle: 'Conecta desafíos corporativos con soluciones de startups',
    category: 'Innovación Corporativa',
    icon: 'Building2',
    badge: 'Matchmaking',
    tagline: 'Diseño y ejecución de programas de retos de innovación para grandes empresas que buscan incorporar soluciones de bioeconomía en su cadena de valor.',
    features: [
      'Mapeo y priorización de desafíos corporativos de sostenibilidad.',
      'Scouting y selección de startups biotecnológicas en LATAM.',
      'Diseño y facilitación de pruebas de concepto (PoC) y pilotos de campo.',
      'Acuerdos de co-desarrollo y modelos de Venture Client.',
      'Medición de impacto ambiental y alineación con metas ESG/Net-Zero.'
    ],
    target: 'Corporaciones de alimentos, cosmética, agroindustria y química verde.',
    deliverable: 'Reporte de scouting, pilotos ejecutados y plan de integración comercial.'
  },
  {
    id: 'impact-metrics',
    title: 'Medición de Impacto y Certificación Bio',
    subtitle: 'Cuantifica y certifica tu impacto regenerativo en la Amazonía',
    category: 'Impacto & ESG',
    icon: 'LineChart',
    badge: 'Scale Impact',
    tagline: 'Metodologías para medir, reportar y monetizar el impacto positivo en biodiversidad, reducción de carbono y desarrollo de comunidades.',
    features: [
      'Línea base y KPIs de impacto ambiental, social y económico.',
      'Alineación con estándares de créditos de biodiversidad y carbono de alta integridad.',
      'Monitoreo de trazabilidad y deforestación cero en cadenas de suministro.',
      'Preparación para certificaciones B Corp, FSC, Orgánico y Comercio Justo.',
      'Reportes de impacto para fondos de inversión de impacto y organismos multilaterales.'
    ],
    target: 'Empresas y startups que buscan monetizar su impacto o reportar bajo marcos ESG.',
    deliverable: 'Matriz de impacto verificable y reporte listo para inversionistas de impacto.'
  },
  {
    id: 'funding-strategy',
    title: 'Estructuración Financiera y Acceso a Fondos CTI',
    subtitle: 'Financiamiento no reembolsable y preparación para rondas de inversión',
    category: 'Finanzas & Capital',
    icon: 'Coins',
    badge: 'Scale & BioGenia',
    tagline: 'Formulación de proyectos para fondos públicos de innovación (ProInnóvate, CONCYTEC, fondecyt) y estructuración de rondas pre-seed/seed.',
    features: [
      'Identificación y postulación a fondos concursables no reembolsables de I+D+i.',
      'Modelado financiero y valoración de startups de base científica.',
      'Estructuración de instrumentos de inversión: SAFE, notas convertibles y equity.',
      'Conexión directa con la red de ángeles inversionistas de BHV y fondos VC de impacto.',
      'Data Room preparation y acompañamiento en Due Diligence técnico y legal.'
    ],
    target: 'Startups y grupos de investigación que buscan apalancar capital para escalar.',
    deliverable: 'Propuestas de fondos CTI presentadas y Data Room estructurado para inversores.'
  }
];

export const RFS_ITEMS = [
  {
    id: 1,
    number: '01',
    title: 'Beneficio Compartido y Trazabilidad',
    pillar: 'Pillar I',
    pillarName: 'Trazabilidad & Gobernanza',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Soluciones blockchain e identidades digitales para asegurar el cumplimiento del Protocolo de Nagoya y el reparto justo de beneficios.',
    tam: 'USD 2.5B',
    problem: 'La falta de mecanismos transparentes de trazabilidad en cadenas de suministro amazónicas impide que las comunidades locales reciban regalías sobre recursos genéticos.',
    whyNow: 'Nuevas regulaciones europeas (EUDR) y leyes nacionales exigen prueba inmutable de origen libre de deforestación y reparto justo de beneficios.',
    targetProfile: 'Equipos con experiencia en Web3, contratos inteligentes, APIs de rastreo o legislación de biocomercio.',
    successMetrics: 'Piloto funcional con 1 comunidad indígena y 1 comprador corporativo internacional en 8 semanas.',
    marketSignal: 'Demanda: corporativos, certificadoras y comunidades',
    marketDemand: 'Corporativos, compradores responsables, certificadoras y comunidades necesitan demostrar origen, consentimiento y reparto justo de beneficios para sostener cadenas de suministro confiables.',
    opportunity: 'Crear soluciones de identidad digital, trazabilidad, contratos inteligentes y registro de evidencias para el biocomercio amazónico.',
    impact: {
      environmental: 'Menor riesgo de abastecimiento asociado a deforestación.',
      social: 'Más transparencia y reconocimiento de derechos comunitarios.',
      economic: 'Acceso a compradores y cadenas de mayor valor.'
    },
    proofPlan: 'Registrar el recorrido de un producto o recurso desde una comunidad hasta un comprador piloto.',
    safeguards: 'Validar consentimiento, gobernanza de datos, acuerdos de beneficio compartido y cumplimiento ABS antes de escalar.'
  },
  {
    id: 2,
    number: '02',
    title: 'Bioinsumos y Biofertilizantes',
    pillar: 'Pillar II',
    pillarName: 'Biotecnología Agrícola',
    image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Formulaciones microbianas autóctonas para regenerar suelos degradados y reemplazar fertilizantes sintéticos de carbono intensivo.',
    tam: 'USD 4.8B',
    problem: 'La agricultura convencional depende de nitrógeno sintético que degrada suelos amazónicos y genera emisiones masivas de gases de efecto invernadero.',
    whyNow: 'Escasez global y altos costos de fertilizantes químicos abren una ventana única para inoculantes biológicos locales de alto desempeño.',
    targetProfile: 'Biotecnólogos, microbiólogos de suelos y agrónomos con cepas prometedoras o consorcios fúngicos/bacterianos.',
    successMetrics: 'Ensayos de germinación acelerada y protocolo de liofilización validado a escala de laboratorio.',
    marketSignal: 'Demanda: productores, cooperativas y distribuidores agrícolas',
    marketDemand: 'Productores, cooperativas y distribuidores buscan alternativas biológicas que reduzcan dependencia de fertilizantes químicos, mejoren rendimiento y funcionen bajo condiciones locales.',
    opportunity: 'Desarrollar inoculantes, consorcios microbianos, biofertilizantes, bioestimulantes o herramientas de aplicación y monitoreo.',
    impact: {
      environmental: 'Recuperación de suelos y menor huella de carbono.',
      social: 'Fortalecimiento de productores y capacidades locales.',
      economic: 'Menor costo de insumos y mayor productividad.'
    },
    proofPlan: 'Demostrar desempeño inicial de la formulación y definir un protocolo de estabilización reproducible.',
    safeguards: 'Controlar bioseguridad, trazabilidad de cepas, estabilidad de formulación y compatibilidad con cultivos objetivo.'
  },
  {
    id: 3,
    number: '03',
    title: 'Alimentos del Futuro',
    pillar: 'Pillar III',
    pillarName: 'FoodTech & Nutrición',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Ingredientes superfood, proteínas alternativas y biomoléculas extraídas de plantas, hongos y microalgas amazónicas.',
    tam: 'USD 6.1B',
    problem: 'Los recursos de la bioeconomía amazónica (ej. camu camu, aguaje, sacha inchi) se exportan sin procesar, perdiendo hasta 90% del valor agregado.',
    whyNow: 'Consumidores globales demandan ingredientes funcionales limpios con alta densidad nutricional y origen regenerativo.',
    targetProfile: 'Ingenieros de alimentos, químicos de productos naturales y emprendedores de consumo masivo (CPG).',
    successMetrics: 'Prototipo organoléptico validado y análisis de vida útil completado.',
    marketSignal: 'Demanda: marcas foodtech, ingredientes y consumo saludable',
    marketDemand: 'Marcas de alimentos, fabricantes de ingredientes y consumidores buscan productos funcionales, limpios, nutritivos y con origen regenerativo verificable.',
    opportunity: 'Convertir plantas, frutos, hongos, microalgas o biomoléculas amazónicas en ingredientes, proteínas alternativas o productos de consumo.',
    impact: {
      environmental: 'Valorización sostenible de biodiversidad y menor presión extractiva.',
      social: 'Mayores ingresos para productores y comunidades.',
      economic: 'Más transformación local y acceso a mercados funcionales.'
    },
    proofPlan: 'Probar aceptación sensorial, formulación base y primera vida útil del prototipo.',
    safeguards: 'Verificar inocuidad, permisos sanitarios, trazabilidad de origen y claims nutricionales antes de comunicar beneficios.'
  },
  {
    id: 4,
    number: '04',
    title: 'Biotecnología para la Salud Humana',
    pillar: 'Pillar IV',
    pillarName: 'HealthTech & Farma',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Plataformas de descubrimiento de fármacos y moléculas bioactivas extraídas de la biodiversidad amazónica.',
    tam: 'USD 12.0B',
    problem: 'Menos del 1% de las plantas y microorganismos de la cuenca amazónica han sido caracterizados médicamente para descubrimiento terapéutico.',
    whyNow: 'La combinación de genómica de alto rendimiento e inteligencia artificial permite identificar compuestos en semanas en lugar de décadas.',
    targetProfile: 'Farmacéuticos, bioinformáticos y químicos analíticos con biblioteca de extractos o moléculas caracterizadas.',
    successMetrics: 'Ensayo in vitro de actividad biológica y dossier preliminar de propiedad intelectual.',
    marketSignal: 'Demanda: farma, laboratorios y centros de investigación',
    marketDemand: 'Empresas farmacéuticas, laboratorios y centros de investigación requieren moléculas, extractos y datos con actividad biológica demostrable y potencial protegible.',
    opportunity: 'Desarrollar plataformas de descubrimiento, bibliotecas de compuestos, métodos de caracterización o soluciones diagnósticas basadas en biodiversidad.',
    impact: {
      environmental: 'Valor científico que incentiva conservación de biodiversidad.',
      social: 'Nuevas herramientas para prevención, diagnóstico o tratamiento.',
      economic: 'Propiedad intelectual, licenciamiento y transferencia tecnológica.'
    },
    proofPlan: 'Obtener una lectura biológica preliminar y ordenar evidencia técnica para una ruta de propiedad intelectual.',
    safeguards: 'Revisar permisos de acceso genético, bioseguridad, ética de investigación y libertad de operación.'
  },
  {
    id: 5,
    number: '05',
    title: 'Biotecnología para la Salud Animal',
    pillar: 'Pillar V',
    pillarName: 'AgroVet Bio',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Aditivos nutricionales, vacunas biológicas y fitoterapéuticos para acuicultura y ganadería sostenible.',
    tam: 'USD 3.2B',
    problem: 'El uso excesivo de antibióticos en la producción animal genera resistencia bacteriana y contamina los ecosistemas acuáticos amazónicos.',
    whyNow: 'Prohibiciones regulatorias sobre antibióticos promotores de crecimiento exigen alternativas botánicas e inmunomoduladores naturales.',
    targetProfile: 'Veterinarios, biólogos acuícolas e inmunólogos con extractos antimicrobianos o probióticos animales.',
    successMetrics: 'Prueba de eficacia reductora de patógenos en acuicultura o aves a nivel de laboratorio.',
    marketSignal: 'Demanda: acuicultura, ganadería y laboratorios veterinarios',
    marketDemand: 'Productores, laboratorios veterinarios y empresas acuícolas buscan alternativas preventivas, nutricionales e inmunológicas con menor dependencia de antibióticos.',
    opportunity: 'Desarrollar probióticos, vacunas, extractos botánicos, inmunomoduladores o aditivos nutricionales para animales.',
    impact: {
      environmental: 'Menor contaminación de agua y suelo.',
      social: 'Sistemas productivos más seguros y resilientes.',
      economic: 'Reducción de pérdidas y acceso a mercados sanitarios exigentes.'
    },
    proofPlan: 'Validar una reducción preliminar de patógenos o respuesta funcional en un ensayo controlado.',
    safeguards: 'Considerar inocuidad animal, regulación veterinaria, estabilidad del producto y riesgos de resistencia.'
  },
  {
    id: 6,
    number: '06',
    title: 'Tecnologías para la Biodiversidad',
    pillar: 'Pillar VI',
    pillarName: 'DeepTech & IoT',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Sensores de eDNA, bioacústica con IA y drones de monitoreo de dosel para cuantificar créditos de biodiversidad.',
    tam: 'USD 1.8B',
    problem: 'La medición de biodiversidad amazónica es costosa, lenta y propensa a errores manuales, impidiendo el financiamiento verde transparente.',
    whyNow: 'El mercado emergente de créditos de biodiversidad requiere métodos digitales científicos auditables en tiempo real.',
    targetProfile: 'Ingenieros mecatrónicos, expertos en eDNA, desarrolladores de algoritmos bioacústicos.',
    successMetrics: 'Despliegue de nodo piloto con transmisión en tiempo real de datos bioacústicos o eDNA.',
    marketSignal: 'Demanda: conservación, MRV, gobiernos y compradores de créditos',
    marketDemand: 'Proyectos de conservación, compradores de créditos, fondos, gobiernos y corporativos necesitan medición, reporte y verificación más confiables.',
    opportunity: 'Aplicar eDNA, bioacústica, sensores, drones, imágenes satelitales o IA al monitoreo de ecosistemas.',
    impact: {
      environmental: 'Mejor conocimiento y protección de ecosistemas.',
      social: 'Empleo local y participación comunitaria en monitoreo.',
      economic: 'Mayor credibilidad para créditos y financiamiento verde.'
    },
    proofPlan: 'Instalar un nodo o flujo de datos piloto con una lectura ambiental verificable.',
    safeguards: 'Cuidar calidad de datos, calibración, privacidad territorial y protocolos de verificación científica.'
  },
  {
    id: 7,
    number: '07',
    title: 'Bioeconomía Circular',
    pillar: 'Pillar VII',
    pillarName: 'Materiales & Residuos',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Transformación de biomasa de desecho agrícola e industrial en bioplásticos, empaques miceliales y biochar.',
    tam: 'USD 5.5B',
    problem: 'Miles de toneladas de cascarilla de cacao, bagazo de fruta y madera de desecho se queman o pudren liberando metano en la región.',
    whyNow: 'La crisis de plásticos de un solo uso impulsa a multinacionales a sustituir empaques sintéticos por materiales compostables.',
    targetProfile: 'Ingenieros de materiales, biotecnólogos de micelio y diseñadores de producto sustentables.',
    successMetrics: 'Ficha técnica de resistencia mecánica y compostabilidad de prototipo compostable.',
    marketSignal: 'Demanda: empaques, consumo masivo y manufactura sostenible',
    marketDemand: 'Empresas de alimentos, comercio electrónico, consumo masivo y manufactura buscan sustituir materiales fósiles y reducir residuos de empaque.',
    opportunity: 'Transformar biomasa en bioplásticos, empaques miceliales, biochar, materiales compuestos o productos de mayor valor.',
    impact: {
      environmental: 'Reducción de residuos, quema y emisiones.',
      social: 'Nuevas oportunidades para cadenas productivas locales.',
      economic: 'Nuevos materiales, productos y modelos de valorización.'
    },
    proofPlan: 'Entregar un prototipo físico con medición inicial de resistencia, función y compostabilidad.',
    safeguards: 'Validar disponibilidad de biomasa, desempeño técnico, compostabilidad real y costos de manufactura.'
  },
  {
    id: 8,
    number: '08',
    title: 'Turismo Regenerativo y Bioemprendimientos',
    pillar: 'Pillar VIII',
    pillarName: 'Comunidades & Servicios',
    image: 'https://images.unsplash.com/photo-1608248597359-00e99d8b7468?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Plataformas tecnológicas que conectan turismo de ciencia y conservación con financiamiento directo a comunidades locales.',
    tam: 'USD 1.2B',
    problem: 'El ecoturismo tradicional genera ingresos volátiles que raras veces financian laboratorios de conservación comunitarios.',
    whyNow: 'Boom del turismo de propósito ("Science Tourism") y viajes con huella de carbono positiva.',
    targetProfile: 'Emprendedores turísticos, diseñadores de experiencias científicas y plataformas fintech comunitarias.',
    successMetrics: 'Red de 3 reservas comunitarias integradas con sistema de reserva y financiamiento.',
    marketSignal: 'Demanda: viajeros de propósito, reservas y operadores',
    marketDemand: 'Viajeros, operadores y reservas buscan experiencias de ciencia, conservación y propósito con beneficios locales verificables.',
    opportunity: 'Crear plataformas de reservas, experiencias científicas, sistemas de aporte comunitario y servicios de turismo con métricas de impacto.',
    impact: {
      environmental: 'Financiamiento directo para conservación.',
      social: 'Mayor control comunitario sobre la actividad turística.',
      economic: 'Diversificación de ingresos locales.'
    },
    proofPlan: 'Conectar tres reservas o comunidades a una oferta reservable con trazabilidad de aportes.',
    safeguards: 'Asegurar consentimiento comunitario, distribución transparente de ingresos y capacidad operativa de la experiencia.'
  },
  {
    id: 9,
    number: '09',
    title: 'Inteligencia Artificial Aplicada a Biología',
    pillar: 'Pillar IX',
    pillarName: 'Bio-AI & Bioinformática',
    image: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Modelos de lenguaje biológico (LLMs de proteínas) para predecir enzimas amazónicas hiperactivas y vías metabólicas.',
    tam: 'USD 8.4B',
    problem: 'El volumen de datos de secuenciación metagenómica amazónica supera la capacidad analítica humana sin modelos de IA avanzados.',
    whyNow: 'Advenimiento de biogeneración predictiva y modelos transformadores optimizados para química verde.',
    targetProfile: 'Data scientists, bioinformáticos y desarrolladores de IA apasionados por enzimas y proteínas.',
    successMetrics: 'Predicción in silico de 5 enzimas biocatalíticas con validación in vitro planeada.',
    marketSignal: 'Demanda: biotech, laboratorios, agroindustria y química verde',
    marketDemand: 'Empresas biotech, laboratorios, agroindustria y química verde buscan predecir moléculas, enzimas y rutas metabólicas con menor costo y tiempo de I+D.',
    opportunity: 'Aplicar modelos de lenguaje biológico, aprendizaje automático, bioinformática y simulación a biodiversidad y bioproducción.',
    impact: {
      environmental: 'Mejor uso de recursos biológicos y menos experimentación innecesaria.',
      social: 'Fortalecimiento de capacidades científicas regionales.',
      economic: 'Menores tiempos de descubrimiento y nueva propiedad intelectual.'
    },
    proofPlan: 'Priorizar cinco candidatos in silico y diseñar el plan de validación experimental.',
    safeguards: 'Revisar soberanía de datos, consentimiento, bioseguridad, reproducibilidad y uso responsable de modelos.'
  },
  {
    id: 10,
    number: '10',
    title: 'Financiamiento e Inversión Verde',
    pillar: 'Pillar X',
    pillarName: 'Climate FinTech',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Mecanismos de Blended Finance, tokenización de créditos de carbono y bonos de biodiversidad para la economía forestal.',
    tam: 'USD 9.0B',
    problem: 'Los pequeños productores sostenibles carecen de historial crediticio tradicional para acceder a financiamiento de bajo costo.',
    whyNow: 'Los compromisos Net-Zero de Fortune 500 exigen créditos de carbono de alta integridad con cobeneficios sociales probados.',
    targetProfile: 'Financistas verdes, desarrolladores fintech y especialistas en estructuración de bonos de impacto.',
    successMetrics: 'Estructuración de vehículo de financiamiento piloto para 50 hectáreas en manejo agroforestal.',
    marketSignal: 'Demanda: fondos, corporativos y proyectos forestales',
    marketDemand: 'Fondos, corporativos y desarrolladores de proyectos necesitan instrumentos de carbono y biodiversidad con integridad, trazabilidad y beneficios sociales demostrables.',
    opportunity: 'Diseñar mecanismos de blended finance, tokenización responsable, bonos de impacto, evaluación de riesgo y vehículos de inversión verde.',
    impact: {
      environmental: 'Financiamiento de conservación y manejo sostenible.',
      social: 'Mayor acceso a capital para productores y comunidades.',
      economic: 'Nuevos instrumentos, ingresos y canales de inversión.'
    },
    proofPlan: 'Modelar una estructura piloto para 50 hectáreas con métricas de impacto y flujo financiero.',
    safeguards: 'Evitar greenwashing, doble conteo, baja adicionalidad y estructuras financieras difíciles de auditar.'
  }
];

export const TOP_STARTUPS = [
  {
    id: 1,
    rank: '#1',
    name: 'CRYBS',
    category: 'HealthTech & Farma',
    tagline: 'Diagnóstico molecular rápido y accesible de dengue y arbovirus.',
    description: 'Desarrolla kits moleculares basados en amplificación isotérmica y biosensoreado para detectar variantes de dengue en comunidades remotas sin requerir laboratorios centralizados.',
    country: 'Perú',
    founders: ['Carlos Rivera', 'Equipo Científico IGBM'],
    stage: 'Seed Round - USD 350K',
    badge: '🏆 1er Puesto Cohorte',
    image: '/startups/crybs.png',
    metrics: '98.5% precisión diagnóstica en menos de 30 minutos a bajo costo.',
    website: 'https://biohubventure.com/portfolio/crybs',
    linkedin: 'https://www.linkedin.com',
    whatsapp: '51999999999',
    srlLevel: 'SRL 6 (Validación en Entorno Relevante)',
    achievements: ['Ganador 1er Puesto Demo Day BHV 2026-I', 'Validación clínica con cepas nativas', 'Patente de kit diagnóstico en trámite']
  },
  {
    id: 2,
    rank: '#2',
    name: 'BioSafe Me',
    category: 'FoodTech & Bioinsumos',
    tagline: 'Bioconservación natural y biofagos para alimentos frescos.',
    description: 'Sustituye conservantes químicos tradicionales por soluciones biotecnológicas seguras a base de bacteriófagos y péptidos antimicrobianos para extender la vida útil de frutas y vegetales.',
    country: 'El Salvador',
    founders: ['Arlet Hernández'],
    stage: 'Pre-Seed - USD 180K',
    badge: 'Validación BHV',
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=800&q=80',
    metrics: '+40% vida útil en anaquel sin alterar propiedades organolépticas.',
    website: 'https://biohubventure.com/portfolio/biosafeme',
    linkedin: 'https://www.linkedin.com',
    whatsapp: '50379999999',
    srlLevel: 'SRL 5 (Tecnología Validada en Laboratorio)',
    achievements: ['Ensayos microbiológicos validados en IGBM', 'Alianza con exportadores centroamericanos', 'Acelerada en Cohorte BHV']
  },
  {
    id: 3,
    rank: '#3',
    name: 'ApiRobotics',
    category: 'Agritech & IA',
    tagline: 'Plataforma de polinización de precisión impulsada por IA y robótica.',
    description: 'Combina sensores IoT en colmenas y algoritmos de visión computacional para optimizar la polinización de cultivos amazónicos de alto valor como el cacao, palto y café.',
    country: 'Perú',
    founders: ['María Arana', 'Equipo Técnico ApiRobotics'],
    stage: 'Seed Round - USD 450K',
    badge: 'In Market',
    image: '/startups/apirobotics.png',
    metrics: '35% incremento de rinde agrícola en más de 1,200 hectáreas monitoreadas.',
    website: 'https://biohubventure.com/portfolio/apirobotics',
    linkedin: 'https://www.linkedin.com',
    whatsapp: '51988888888',
    srlLevel: 'SRL 7 (Demostración de Prototipo en Entorno Operativo)',
    achievements: ['Pilotos comerciales activos en San Martín y Junín', 'Hardware IoT certificado', 'Premio a la Innovación AgroTech']
  },
  {
    id: 4,
    rank: '#4',
    name: 'MIZETA',
    category: 'Biomateriales',
    tagline: 'Biomateriales sostenibles hechos a base de micelio amazónico.',
    description: 'Transforma residuos agroindustriales mediante cepas de hongos nativos para crear empaques biodegradables y cuero vegetal que reemplazan al tecnopor y plásticos fósiles.',
    country: 'Perú',
    founders: ['Frank Sarnaqué'],
    stage: 'Pre-Seed - USD 200K',
    badge: 'Raising',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80',
    metrics: '100% compostable en 45 días sin generar microplásticos.',
    website: 'https://biohubventure.com/portfolio/mizeta',
    linkedin: 'https://www.linkedin.com',
    whatsapp: '51977777777',
    srlLevel: 'SRL 5 (Prototipado de Materiales Validados)',
    achievements: ['Optimización de cepas miceliales en BioGenia', 'Prototipos de empaque para e-commerce', 'Premio Economía Circular']
  },
  {
    id: 5,
    rank: '#5',
    name: 'VETPHARMA',
    category: 'HealthTech & Farma',
    tagline: 'Diseño de vacunas recombinantes y formulaciones biológicas veterinarias.',
    description: 'Plataforma biotecnológica orientada al desarrollo de biológicos y vacunas veterinarias libres de antibióticos para ganadería y animales de compañía en la región andina.',
    country: 'Venezuela',
    founders: ['Javier David Uzcátegui'],
    stage: 'Seed Round - USD 300K',
    badge: 'DeepTech Bio',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80',
    metrics: 'Reducción del 80% en uso de antibióticos preventivos.',
    website: 'https://biohubventure.com/portfolio/vetpharma',
    linkedin: 'https://www.linkedin.com',
    whatsapp: '58412999999',
    srlLevel: 'SRL 5 (Validación Experimental en Inmunología)',
    achievements: ['Diseño bioinformático de epítopes vacunales', 'Ensayos preclínicos completados', 'Red de distribución regional']
  },
  {
    id: 6,
    rank: '#6',
    name: 'Akuasense',
    category: 'IoT & Monitoreo',
    tagline: 'Sensores biodegradables para monitoreo de suelos y agua.',
    description: 'Dispositivos autónomos que miden macronutrientes y salud del microbioma en cultivos amazónicos con transmisión de datos de largo alcance LoRaWAN.',
    country: 'Colombia',
    founders: ['Felipe Betancourt', 'Camila Osorio'],
    stage: 'Seed Round - USD 500K',
    badge: 'In Market',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
    metrics: 'Más de 3,000 hectáreas monitoreadas en tiempo real.',
    website: 'https://biohubventure.com/portfolio/akuasense',
    linkedin: 'https://www.linkedin.com',
    whatsapp: '57300999999',
    srlLevel: 'SRL 7 (Sistema Operativo en Campo)',
    achievements: ['Despliegue en 4 departamentos de Colombia', 'Integración con plataformas satelitales']
  },
  {
    id: 7,
    rank: '#7',
    name: 'Pompom',
    category: 'FoodTech',
    tagline: 'Snacks e ingredientes funcionales a base de superfructas amazónicas.',
    description: 'Procesamiento en frío de camu camu, aguaje y copoazú preservando el 99% de sus antioxidantes y polifenoles naturales para consumo masivo saludable.',
    country: 'Perú',
    founders: ['Mateo Silva', 'Sofía Thorne'],
    stage: 'Seed Round - USD 300K',
    badge: 'In Market',
    image: '/startups/pompon.png',
    metrics: 'Presencia en más de 120 puntos de venta y canal retail.',
    website: 'https://biohubventure.com/portfolio/pompom',
    linkedin: 'https://www.linkedin.com',
    whatsapp: '51966666666',
    srlLevel: 'SRL 8 (Producto Comercial Calificado)',
    achievements: ['Registro sanitario internacional', 'Crecimiento de ventas del 140% YoY']
  }
];

export const BOOTCAMP_WEEKS = [
  {
    week: '01',
    title: 'Contexto Amazónico & Diagnóstico',
    desc: 'Entendimiento profundo del ecosistema de la bioeconomía, comunidades nativas y desafíos regulatorios iniciales.',
    deliverable: 'Mapa de Desafíos & Matriz de Stakeholders Amazónicos.'
  },
  {
    week: '02',
    title: 'Propuesta de Valor & Biotecnología',
    desc: 'Definición del valor diferencial tecnológico y validación de la factibilidad científica de la solución con IGBM.',
    deliverable: 'Dossier de Validación Científica y Canvas de Propuesta de Valor.'
  },
  {
    week: '03',
    title: 'Modelo de Negocio & Unit Economics',
    desc: 'Estructuración del modelo de ingresos, escalabilidad comercial y análisis de costos de producción biorregional.',
    deliverable: 'Modelo Financiero Proyectado a 3 años (Jupyter / Excel).'
  },
  {
    week: '04',
    title: 'Validación con Clientes & Corporaciones',
    desc: 'Entrevistas profundas con clientes potenciales y reuniones de encaje con los corporativos aliados.',
    deliverable: 'Reporte de Customer Discovery con 30+ entrevistas.'
  },
  {
    week: '05',
    title: 'Producto Mínimo Viable (MVP)',
    desc: 'Desarrollo del prototipo biológico o digital funcional listo para ensayos de campo.',
    deliverable: 'Prototipo MVP testeado y Ficha Técnica de Producto.'
  },
  {
    week: '06',
    title: 'Go-To-Market & Transferencia Tecnológica',
    desc: 'Plan de ventas inicial, estrategia de canales, propiedad intelectual y paquetes tecnológicos con BioGenia.',
    deliverable: 'Roadmap de Lanzamiento al Mercado y Plan de Propiedad Intelectual.'
  },
  {
    week: '07',
    title: 'Finanzas & Medición de Impacto',
    desc: 'Proyección de métricas de triple impacto, créditos de biodiversidad y valoración para ronda de inversión con Scale.',
    deliverable: 'Deck de Inversión y Matriz de Métricas de Impacto Social/Ambiental.'
  },
  {
    week: '08',
    title: 'Demo Day & Conexión con Inversores',
    desc: 'Pitch final en vivo ante fondos de inversión, ángeles corporativos y representantes del consorcio.',
    deliverable: 'Presentación oficial en Demo Day y acceso al Data Room.'
  }
];

export const TESTIMONIALS = [
  {
    quote: 'BHV fue clave para validar nuestro modelo biotecnológico y conectar con los aliados corporativos indicados. Hoy escalamos soluciones en 3 países.',
    name: 'Valeria Rojas',
    role: 'Co-founder',
    company: 'ApiRobotics (Perú)',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
  },
  {
    quote: 'La mentoría científica del IGBM, la estructuración de transferencia tecnológica de BioGenia y el soporte empresarial de Scale nos abrieron puertas regionales.',
    name: 'Andrés Díaz',
    role: 'Co-founder',
    company: 'MIZETA (Colombia)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  },
  {
    quote: 'Más que un bootcamp, Biohub Venture es la comunidad que impulsa la verdadera bioeconomía con propósito y rigor científico.',
    name: 'María Fernanda Silva',
    role: 'Mentora & Inversionista',
    company: 'Impacta VC',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80'
  }
];

export const METRICS = [
  { value: '2', label: 'Cohortes completadas', icon: 'Award' },
  { value: '30', label: 'Startups incubadas', icon: 'Rocket' },
  { value: '5', label: 'Países de origen', sublabel: 'LATAM', icon: 'Globe' },
  { value: '5', label: 'Aliados corporativos', icon: 'Building2' },
  { value: '$16,000', label: 'En capital movilizado', icon: 'DollarSign' },
  { value: '20', label: 'Mentores activos', icon: 'Users' }
];

const LOCALIZED_MOCK_DATA = {
  EN: {
    CONSORTIUM: {
      igbm: {
        subname: 'Barbara McClintock Institute of Genetics',
        tagline: 'Scientific Validation, Genetics & Molecular Biology',
        descriptor: 'Scientific Validation & Molecular Biology',
        stepTitle: '1. VALIDATE SCIENCE',
        shortDesc: 'Reference scientific laboratory specializing in molecular genetics, diagnostics, bioinformatics, and science-based experimental validation.',
        description: 'Institution specializing in genetics, molecular biology, bioinformatics, and scientific training. Within BHV, it contributes experimental validation capabilities, assay design, molecular diagnostics, and technical guidance to strengthen the scientific evidence behind products and prototypes.',
        contribution: [
          'Review of experimental design and technical feasibility of the MVP.',
          'Access to laboratories and molecular biology analysis.',
          'Bioinformatics, statistics, and biological data processing.'
        ]
      },
      biogenia: {
        subname: 'Innovation & Technology Transfer',
        tagline: 'Technology Transfer & Scientific Venture Building',
        descriptor: 'Tech Transfer & Venture Building',
        stepTitle: '2. TRANSFER TECHNOLOGY',
        shortDesc: 'Bridge between science and market through intellectual property, technology watch, and innovation package structuring.',
        description: 'BioGenia connects science and the market through technology transfer, intellectual property, competitive intelligence, and innovation project structuring. Within BHV, its role is to guide startups in transforming a technology or prototype into a validated, protectable solution ready for market entry and financing.',
        contribution: [
          'Intellectual property and technology transfer strategy.',
          'Project structuring for STI innovation grants and funds.',
          'Technology watch and development of transferable technology packages.'
        ]
      },
      scale: {
        name: 'Scale Incubator',
        subname: 'Triple-Impact Ventures & Acceleration',
        tagline: 'Incubation, Triple Impact & Market Scaling',
        descriptor: 'Incubation & Market Scaling',
        stepTitle: '3. SCALE BUSINESS',
        shortDesc: 'Platform specializing in incubating triple-impact startups, business development, and entrepreneurial ecosystem connections.',
        description: 'Incubator specializing in triple-impact ventures with extensive experience in startup programs, mentorship, and business coaching. Within BHV, it strengthens business model validation and prepares founding teams to scale and connect with the entrepreneurial ecosystem.',
        contribution: [
          'Business model validation and Go-To-Market strategy.',
          'Mentorship for triple-impact business growth.',
          'Access to angel investor networks and impact funds.'
        ]
      }
    },
    SERVICES: {
      mentorship: {
        title: 'Specialized Mentorship',
        shortDesc: 'Direct access to 20+ mentors specializing in biotechnology, finance, Amazonian regulation, and Go-To-Market.',
        benefits: [
          'Personalized weekly 1:1 mentorship with PhD scientists and business mentors.',
          'Technical regulatory workshops (Nagoya Protocol & Genetic Resource Access).',
          'Strategic network of biotechnology specialists across LATAM.'
        ],
        fullDetails: 'Our program pairs each startup with a dedicated advisory board: a PhD-level scientist from IGBM, a technology transfer specialist from BioGenia, and a business structuring mentor from Scale.'
      },
      capital: {
        title: 'Access to Capital & Financing',
        shortDesc: 'Guaranteed connection to the BHV Investor Club and impact funds for Pre-Seed rounds.',
        benefits: [
          'Direct pitch at Demo Day in front of Venture Capital funds and angel investors.',
          'Access to non-dilutive grants (CONCYTEC, ProInnóvate, USAID).',
          'Flexible investment structures tailored to biotech startups.'
        ],
        fullDetails: 'We support Data Room preparation, financial modeling, and warm introductions to seed capital funds.'
      },
      corporate: {
        title: 'Corporate Partnerships & Pilots',
        shortDesc: 'Real-market validation connecting your solution with partner corporations and institutions.',
        benefits: [
          'Opportunity to run commercial validation pilot programs.',
          'Access to corporate supply chains and R&D laboratories.',
          'Direct pathway toward distribution agreements or strategic co-investment.'
        ],
        fullDetails: 'We work closely with corporate and institutional partners to source real industry challenges and match them with our startups.'
      },
      education: {
        title: 'Education & Tech Tools',
        shortDesc: 'Premium digital toolkit, financial simulators, and cutting-edge educational modules.',
        benefits: [
          'Access to financial simulators and analytics tools.',
          'Cloud infrastructure credits and rapid prototyping platforms.',
          'Modules on Lean Bio-Startup, Design Thinking, and Unit Economics.'
        ],
        fullDetails: 'We deliver a full technological and methodological stack to ensure teams accelerate their product and business development.'
      },
      blockchain: {
        title: 'Blockchain Certification',
        shortDesc: 'Issuance of immutable digital certificates via Blockcerts to back traceability and impact milestones.',
        benefits: [
          'Verifiable Amazonian origin traceability for investors and customers.',
          'Verifiable LinkedIn digital credentials for the founding team.',
          'Transparent backing of Access and Benefit-Sharing (ABS) commitments.'
        ],
        fullDetails: 'We leverage blockchain technology to certify research authenticity and botanical or microbial origin.'
      },
      preacceleration: {
        title: 'Pre-Acceleration & 12M Follow-Up',
        shortDesc: 'Continuous post-bootcamp support for top selected startups.',
        benefits: [
          'Ongoing advanced mentorship support.',
          'Hands-on guidance through investment round closings.',
          'Regional expansion framework across LATAM.'
        ],
        fullDetails: 'The bootcamp does not end at Demo Day. We continue supporting top-performing startups throughout their commercial scaling.'
      }
    },
    SERVICES_CATALOG: {
      'bio-incubation': {
        title: 'Bio Incubation & Acceleration',
        subtitle: 'From scientific idea to scalable business model',
        category: 'Venture Building',
        badge: 'Core BHV',
        tagline: 'Intensive 8-week program for Amazonian bioeconomy startups combining scientific, technological, and business mentorship.',
        features: [
          'SRL (Startup Readiness Level) and TRL assessment with the consortium.',
          'Scientific prototype validation at IGBM laboratories.',
          'Business model and unit economics structuring with Scale.',
          'Intellectual property strategy and tech packaging with BioGenia.',
          'Pitch training and Demo Day access with regional investors.'
        ],
        target: 'Early-stage startups (TRL 3–6) with a scientific foundation in the bioeconomy.',
        deliverable: 'Technical validation dossier, investor pitch deck, and scaling roadmap.'
      },
      'scientific-validation': {
        title: 'Scientific Validation & Laboratory Assays',
        subtitle: 'Rigorous technical evidence for your biotech product',
        category: 'R&D & Laboratories',
        badge: 'IGBM Lab',
        tagline: 'Specialized molecular biology, genomics, microbiology, and bioinformatics services to substantiate the efficacy of your bio-inputs.',
        features: [
          'In vitro microbiological assays and biological activity profiling.',
          'Genomic sequencing and characterization of native strains.',
          'Bioinformatics: metagenomic analysis and in silico prediction.',
          'Experimental design and formulation stability protocols.',
          'Certified technical reports for regulatory filings.'
        ],
        target: 'Startups and companies needing scientific certification for their bio-ingredients.',
        deliverable: 'Scientific validation technical report signed by IGBM researchers.'
      },
      'tech-transfer': {
        title: 'Intellectual Property & Technology Transfer',
        subtitle: 'Protect your innovation and bring it to market successfully',
        category: 'Technology Transfer',
        badge: 'BioGenia',
        tagline: 'End-to-end advisory on patents, trade secrets, material transfer agreements (MTAs), and Nagoya Protocol compliance.',
        features: [
          'Prior art searches and patentability analysis.',
          'Drafting and filing of national and international (PCT) patent applications.',
          'Nagoya Protocol compliance and Genetic Resource Access Contracts.',
          'Licensing contract design and technology transfer agreements.',
          'Technology watch and competitive intelligence in the bioeconomy.'
        ],
        target: 'Researchers, universities, and startups generating intellectual property assets.',
        deliverable: 'IP protection strategy and signature-ready technology transfer agreements.'
      },
      'open-innovation': {
        title: 'Open Innovation & Venture Client',
        subtitle: 'Connect corporate challenges with startup solutions',
        category: 'Corporate Innovation',
        badge: 'Matchmaking',
        tagline: 'Design and execution of innovation challenge programs for corporations seeking to integrate bioeconomy solutions into their value chain.',
        features: [
          'Mapping and prioritization of corporate sustainability challenges.',
          'Scouting and selection of biotech startups across LATAM.',
          'Design and facilitation of Proofs of Concept (PoCs) and field pilots.',
          'Co-development agreements and Venture Client frameworks.',
          'Environmental impact measurement and alignment with ESG/Net-Zero targets.'
        ],
        target: 'Food, cosmetics, agribusiness, and green chemistry corporations.',
        deliverable: 'Scouting report, executed pilots, and commercial integration roadmap.'
      },
      'impact-metrics': {
        title: 'Impact Measurement & Bio Certification',
        subtitle: 'Quantify and certify your regenerative impact in the Amazon',
        category: 'Impact & ESG',
        badge: 'Scale Impact',
        tagline: 'Methodologies to measure, report, and monetize positive outcomes in biodiversity, carbon reduction, and community development.',
        features: [
          'Baseline and KPIs for environmental, social, and economic impact.',
          'Alignment with high-integrity biodiversity and carbon credit standards.',
          'Traceability and zero-deforestation monitoring across supply chains.',
          'Readiness support for B Corp, FSC, Organic, and Fair Trade certifications.',
          'Impact reporting for impact investment funds and multilateral agencies.'
        ],
        target: 'Companies and startups looking to monetize impact or report under ESG frameworks.',
        deliverable: 'Verifiable impact matrix and investor-ready impact report.'
      },
      'funding-strategy': {
        title: 'Financial Structuring & Access to STI Grants',
        subtitle: 'Non-dilutive funding and investment round readiness',
        category: 'Finance & Capital',
        badge: 'Scale & BioGenia',
        tagline: 'Grant proposal formulation for public innovation funds (ProInnóvate, CONCYTEC, Fondecyt) and pre-seed/seed round structuring.',
        features: [
          'Identification and application to competitive non-dilutive R&D&I grants.',
          'Financial modeling and valuation for science-based startups.',
          'Investment instrument structuring: SAFEs, convertible notes, and equity.',
          'Direct introductions to BHV’s angel investor network and impact VCs.',
          'Data Room preparation and technical/legal Due Diligence support.'
        ],
        target: 'Startups and research groups seeking to leverage capital for scaling.',
        deliverable: 'Submitted STI grant proposals and an investor-ready structured Data Room.'
      }
    },
    RFS_ITEMS: {
      1: {
        title: 'Equitable Benefit-Sharing & Traceability',
        pillar: 'Pillar I',
        pillarName: 'Traceability & Governance',
        shortDesc: 'Blockchain solutions and digital identities ensuring Nagoya Protocol compliance and fair benefit-sharing.',
        problem: 'The lack of transparent traceability mechanisms in Amazonian supply chains prevents local communities from receiving royalties on genetic resources.',
        whyNow: 'New European regulations (EUDR) and national frameworks require immutable proof of deforestation-free origin and fair benefit-sharing.',
        targetProfile: 'Teams experienced in Web3, smart contracts, tracking APIs, or biotrade regulation.',
        successMetrics: 'Functional pilot with 1 Indigenous community and 1 international corporate buyer within 8 weeks.',
        marketSignal: 'Demand: corporations, certifiers, and communities',
        marketDemand: 'Corporations, responsible buyers, certifiers, and communities need to prove origin, consent, and fair benefit-sharing to sustain trusted supply chains.',
        opportunity: 'Build digital identity, traceability, smart contract, and evidence-logging solutions for Amazonian biotrade.',
        impact: {
          environmental: 'Lower sourcing risk linked to deforestation.',
          social: 'Greater transparency and recognition of community rights.',
          economic: 'Access to higher-value buyers and supply chains.'
        },
        proofPlan: 'Track the journey of a product or resource from a community to a pilot buyer.',
        safeguards: 'Validate consent, data governance, benefit-sharing agreements, and ABS compliance before scaling.'
      },
      2: {
        title: 'Bio-Inputs & Biofertilizers',
        pillar: 'Pillar II',
        pillarName: 'Agricultural Biotechnology',
        shortDesc: 'Native microbial formulations to regenerate degraded soils and replace carbon-intensive synthetic fertilizers.',
        problem: 'Conventional agriculture relies on synthetic nitrogen that degrades Amazonian soils and generates massive greenhouse gas emissions.',
        whyNow: 'Global shortages and high chemical fertilizer costs open a unique window for high-performance local biological inoculants.',
        targetProfile: 'Biotechnologists, soil microbiologists, and agronomists working with promising strains or fungal/bacterial consortia.',
        successMetrics: 'Accelerated germination assays and a lab-validated freeze-drying protocol.',
        marketSignal: 'Demand: growers, cooperatives, and agricultural distributors',
        marketDemand: 'Growers, cooperatives, and distributors seek biological alternatives that cut dependence on chemical fertilizers, boost yields, and perform under local conditions.',
        opportunity: 'Develop inoculants, microbial consortia, biofertilizers, biostimulants, or application and monitoring tools.',
        impact: {
          environmental: 'Soil recovery and lower carbon footprint.',
          social: 'Stronger local growers and technical capabilities.',
          economic: 'Lower input costs and higher productivity.'
        },
        proofPlan: 'Demonstrate initial formulation performance and define a reproducible stabilization protocol.',
        safeguards: 'Control biosafety, strain traceability, formulation stability, and compatibility with target crops.'
      },
      3: {
        title: 'Future Foods',
        pillar: 'Pillar III',
        pillarName: 'FoodTech & Nutrition',
        shortDesc: 'Superfood ingredients, alternative proteins, and biomolecules extracted from Amazonian plants, fungi, and microalgae.',
        problem: 'Amazonian bioeconomy resources (e.g., camu camu, aguaje, sacha inchi) are exported unprocessed, losing up to 90% of added value.',
        whyNow: 'Global consumers demand clean-label functional ingredients with high nutritional density and regenerative origins.',
        targetProfile: 'Food engineers, natural product chemists, and CPG entrepreneurs.',
        successMetrics: 'Validated organoleptic prototype and completed shelf-life analysis.',
        marketSignal: 'Demand: foodtech brands, ingredient makers, and healthy CPG',
        marketDemand: 'Food brands, ingredient manufacturers, and consumers look for clean, nutritious, functional products with verifiable regenerative origins.',
        opportunity: 'Transform Amazonian plants, fruits, fungi, microalgae, or biomolecules into functional ingredients, alternative proteins, or consumer goods.',
        impact: {
          environmental: 'Sustainable valorization of biodiversity and reduced extractive pressure.',
          social: 'Higher incomes for local producers and communities.',
          economic: 'Greater local value-added processing and access to functional food markets.'
        },
        proofPlan: 'Validate sensory acceptance, base formulation, and initial prototype shelf life.',
        safeguards: 'Verify food safety, sanitary permits, origin traceability, and nutritional claims before marketing benefits.'
      },
      4: {
        title: 'Biotechnology for Human Health',
        pillar: 'Pillar IV',
        pillarName: 'HealthTech & Pharma',
        shortDesc: 'Drug discovery platforms and bioactive molecules derived from Amazonian biodiversity.',
        problem: 'Fewer than 1% of plants and microorganisms in the Amazon basin have been medically characterized for therapeutic discovery.',
        whyNow: 'Combining high-throughput genomics with artificial intelligence enables compound identification in weeks rather than decades.',
        targetProfile: 'Pharmacists, bioinformaticians, and analytical chemists with extract libraries or characterized molecules.',
        successMetrics: 'In vitro bioactivity assay and preliminary intellectual property dossier.',
        marketSignal: 'Demand: pharma, laboratories, and research centers',
        marketDemand: 'Pharmaceutical companies, laboratories, and research institutes require molecules, extracts, and data with demonstrable biological activity and protectable IP potential.',
        opportunity: 'Develop discovery platforms, compound libraries, characterization methods, or biodiversity-based diagnostic solutions.',
        impact: {
          environmental: 'Scientific value that incentivizes biodiversity conservation.',
          social: 'New tools for disease prevention, diagnostics, or treatment.',
          economic: 'Intellectual property, licensing, and technology transfer.'
        },
        proofPlan: 'Obtain a preliminary biological readout and organize technical evidence toward an IP pathway.',
        safeguards: 'Review genetic access permits, biosafety, research ethics, and freedom to operate.'
      },
      5: {
        title: 'Biotechnology for Animal Health',
        pillar: 'Pillar V',
        pillarName: 'AgroVet Bio',
        shortDesc: 'Nutritional additives, biological vaccines, and phytotherapeutics for sustainable aquaculture and livestock.',
        problem: 'Excessive antibiotic use in animal production drives antimicrobial resistance and pollutes Amazonian aquatic ecosystems.',
        whyNow: 'Regulatory bans on antibiotic growth promoters require botanical alternatives and natural immunomodulators.',
        targetProfile: 'Veterinarians, aquaculture biologists, and immunologists developing antimicrobial extracts or animal probiotics.',
        successMetrics: 'Lab-scale pathogen-reduction efficacy trial in aquaculture or poultry.',
        marketSignal: 'Demand: aquaculture, livestock, and veterinary labs',
        marketDemand: 'Producers, veterinary labs, and aquaculture operators seek preventive, nutritional, and immunological alternatives that reduce antibiotic reliance.',
        opportunity: 'Develop probiotics, vaccines, botanical extracts, immunomodulators, or nutritional feed additives for animals.',
        impact: {
          environmental: 'Reduced water and soil contamination.',
          social: 'Safer and more resilient animal production systems.',
          economic: 'Lower mortality losses and access to strict sanitary export markets.'
        },
        proofPlan: 'Validate preliminary pathogen reduction or functional response in a controlled trial.',
        safeguards: 'Address animal safety, veterinary regulation, product stability, and resistance risks.'
      },
      6: {
        title: 'Biodiversity Technologies',
        pillar: 'Pillar VI',
        pillarName: 'DeepTech & IoT',
        shortDesc: 'eDNA sensors, AI bioacoustics, and canopy-monitoring drones to quantify biodiversity credits.',
        problem: 'Measuring Amazonian biodiversity is costly, slow, and prone to manual error, hindering transparent green finance.',
        whyNow: 'The emerging biodiversity credit market demands real-time, auditable digital scientific methods.',
        targetProfile: 'Mechatronics engineers, eDNA specialists, and bioacoustic algorithm developers.',
        successMetrics: 'Deployment of a pilot node transmitting real-time bioacoustic or eDNA data.',
        marketSignal: 'Demand: conservation, MRV, governments, and credit buyers',
        marketDemand: 'Conservation projects, credit buyers, funds, governments, and corporations need more reliable measurement, reporting, and verification (MRV).',
        opportunity: 'Apply eDNA, bioacoustics, sensors, drones, satellite imagery, or AI to ecosystem monitoring.',
        impact: {
          environmental: 'Deeper understanding and protection of ecosystems.',
          social: 'Local employment and community participation in monitoring.',
          economic: 'Higher credibility for nature credits and green finance.'
        },
        proofPlan: 'Deploy a pilot sensor node or data pipeline delivering a verifiable environmental readout.',
        safeguards: 'Ensure data quality, sensor calibration, territorial privacy, and scientific verification protocols.'
      },
      7: {
        title: 'Circular Bioeconomy',
        pillar: 'Pillar VII',
        pillarName: 'Materials & Waste',
        shortDesc: 'Upcycling agricultural and industrial waste biomass into bioplastics, mycelium packaging, and biochar.',
        problem: 'Thousands of tons of cocoa husks, fruit pulp, and waste timber are burned or left to rot across the region, releasing methane.',
        whyNow: 'The single-use plastics crisis is pushing multinationals to replace synthetic packaging with compostable materials.',
        targetProfile: 'Materials engineers, mycelium biotechnologists, and sustainable product designers.',
        successMetrics: 'Technical datasheet covering mechanical strength and compostability of a compostable prototype.',
        marketSignal: 'Demand: packaging, CPG, and sustainable manufacturing',
        marketDemand: 'Food, e-commerce, CPG, and manufacturing companies seek to replace fossil-based materials and cut packaging waste.',
        opportunity: 'Convert waste biomass into bioplastics, mycelium packaging, biochar, composite materials, or higher-value products.',
        impact: {
          environmental: 'Reduced waste, open burning, and methane emissions.',
          social: 'New income opportunities across local productive chains.',
          economic: 'New biomaterials, products, and waste-valorization models.'
        },
        proofPlan: 'Deliver a physical prototype with baseline measurements of strength, function, and compostability.',
        safeguards: 'Validate biomass availability, technical performance, real compostability, and manufacturing economics.'
      },
      8: {
        title: 'Regenerative Tourism & Bio-Enterprises',
        pillar: 'Pillar VIII',
        pillarName: 'Communities & Services',
        shortDesc: 'Tech platforms connecting science and conservation tourism with direct financing for local communities.',
        problem: 'Traditional ecotourism generates volatile income that rarely funds community-run conservation laboratories.',
        whyNow: 'Rapid growth in purpose-driven travel ("Science Tourism") and carbon-positive journeys.',
        targetProfile: 'Tourism entrepreneurs, scientific experience designers, and community fintech platforms.',
        successMetrics: 'Network of 3 community reserves integrated into a booking and direct-funding system.',
        marketSignal: 'Demand: purpose-driven travelers, reserves, and tour operators',
        marketDemand: 'Travelers, operators, and nature reserves seek science, conservation, and purpose-led experiences with verifiable local benefits.',
        opportunity: 'Build booking platforms, scientific expeditions, community contribution systems, and impact-tracked tourism services.',
        impact: {
          environmental: 'Direct financing for habitat conservation.',
          social: 'Greater community governance over tourism activities.',
          economic: 'Diversification of local community income.'
        },
        proofPlan: 'Connect three reserves or communities to a bookable offering with traceable financial contributions.',
        safeguards: 'Ensure community consent, transparent revenue distribution, and operational readiness of the experience.'
      },
      9: {
        title: 'Artificial Intelligence Applied to Biology',
        pillar: 'Pillar IX',
        pillarName: 'Bio-AI & Bioinformatics',
        shortDesc: 'Biological language models (protein LLMs) to predict hyperactive Amazonian enzymes and metabolic pathways.',
        problem: 'The sheer volume of Amazonian metagenomic sequencing data exceeds human analytical capacity without advanced AI models.',
        whyNow: 'Breakthroughs in predictive generative biology and transformer models optimized for green chemistry.',
        targetProfile: 'Data scientists, bioinformaticians, and AI developers passionate about enzymes and proteins.',
        successMetrics: 'In silico prediction of 5 biocatalytic enzymes with a planned in vitro validation protocol.',
        marketSignal: 'Demand: biotech, labs, agribusiness, and green chemistry',
        marketDemand: 'Biotech firms, laboratories, agribusinesses, and green chemistry companies seek to predict molecules, enzymes, and metabolic pathways with lower R&D cost and time.',
        opportunity: 'Apply biological language models, machine learning, bioinformatics, and simulation to biodiversity and biomanufacturing.',
        impact: {
          environmental: 'Smarter use of biological resources and less redundant wet-lab experimentation.',
          social: 'Strengthening of regional scientific and computational talent.',
          economic: 'Shorter discovery timelines and novel intellectual property.'
        },
        proofPlan: 'Prioritize five in silico candidates and design the experimental validation plan.',
        safeguards: 'Review data sovereignty, informed consent, biosecurity, reproducibility, and responsible AI use.'
      },
      10: {
        title: 'Green Finance & Nature Investment',
        pillar: 'Pillar X',
        pillarName: 'Climate FinTech',
        shortDesc: 'Blended finance vehicles, carbon credit tokenization, and biodiversity bonds for the forest economy.',
        problem: 'Sustainable smallholder producers lack traditional credit histories needed to access affordable financing.',
        whyNow: 'Fortune 500 Net-Zero commitments require high-integrity carbon credits with proven social co-benefits.',
        targetProfile: 'Green finance specialists, fintech builders, and impact bond structurers.',
        successMetrics: 'Structuring of a pilot financing vehicle covering 50 hectares under agroforestry management.',
        marketSignal: 'Demand: funds, corporations, and forestry projects',
        marketDemand: 'Investment funds, corporations, and project developers need high-integrity, traceable carbon and biodiversity instruments with demonstrable social co-benefits.',
        opportunity: 'Design blended finance vehicles, responsible tokenization, impact bonds, risk-scoring tools, and green investment structures.',
        impact: {
          environmental: 'Sustained financing for conservation and regenerative forest management.',
          social: 'Expanded access to fair capital for smallholders and communities.',
          economic: 'New financial instruments, revenue streams, and investment channels.'
        },
        proofPlan: 'Model a 50-hectare pilot vehicle complete with impact metrics and financial cash flows.',
        safeguards: 'Prevent greenwashing, double counting, weak additionality, and opaque financial structures.'
      }
    },
    TOP_STARTUPS: {
      1: {
        category: 'HealthTech & Pharma',
        tagline: 'Rapid, affordable molecular diagnostics for dengue and arboviruses.',
        description: 'Develops molecular kits based on isothermal amplification and biosensing to detect dengue variants in remote communities without centralized laboratories.',
        country: 'Peru',
        founders: ['Carlos Rivera', 'IGBM Scientific Team'],
        stage: 'Seed Round - USD 350K',
        badge: '🏆 1st Place Cohort',
        metrics: '98.5% diagnostic accuracy in under 30 minutes at low cost.',
        srlLevel: 'SRL 6 (Validated in Relevant Environment)',
        achievements: ['1st Place Winner BHV Demo Day 2026-I', 'Clinical validation with native strains', 'Diagnostic kit patent pending']
      },
      2: {
        category: 'FoodTech & Bio-Inputs',
        tagline: 'Natural biopreservation and bacteriophages for fresh produce.',
        description: 'Replaces traditional chemical preservatives with safe biotech solutions based on bacteriophages and antimicrobial peptides to extend the shelf life of fruits and vegetables.',
        country: 'El Salvador',
        founders: ['Arlet Hernández'],
        stage: 'Pre-Seed - USD 180K',
        badge: 'BHV Validated',
        metrics: '+40% shelf life without altering organoleptic properties.',
        srlLevel: 'SRL 5 (Technology Validated in Lab)',
        achievements: ['Microbiological assays validated at IGBM', 'Partnership with Central American exporters', 'Accelerated in BHV Cohort']
      },
      3: {
        category: 'Agritech & AI',
        tagline: 'AI- and robotics-powered precision pollination platform.',
        description: 'Combines IoT hive sensors and computer vision algorithms to optimize pollination for high-value Amazonian crops such as cocoa, avocado, and coffee.',
        country: 'Peru',
        founders: ['María Arana', 'ApiRobotics Technical Team'],
        stage: 'Seed Round - USD 450K',
        badge: 'In Market',
        metrics: '35% crop yield increase across 1,200+ monitored hectares.',
        srlLevel: 'SRL 7 (Prototype Demonstrated in Operational Environment)',
        achievements: ['Active commercial pilots in San Martín and Junín', 'Certified IoT hardware', 'AgroTech Innovation Award']
      },
      4: {
        category: 'Biomaterials',
        tagline: 'Sustainable biomaterials grown from Amazonian mycelium.',
        description: 'Upcycles agro-industrial waste using native fungal strains to create biodegradable packaging and bio-leather that replace Styrofoam and fossil plastics.',
        country: 'Peru',
        founders: ['Frank Sarnaqué'],
        stage: 'Pre-Seed - USD 200K',
        badge: 'Raising',
        metrics: '100% compostable within 45 days with zero microplastics.',
        srlLevel: 'SRL 5 (Validated Material Prototyping)',
        achievements: ['Mycelium strain optimization at BioGenia', 'E-commerce packaging prototypes', 'Circular Economy Award']
      },
      5: {
        category: 'HealthTech & Pharma',
        tagline: 'Recombinant vaccine design and veterinary biological formulations.',
        description: 'Biotechnology platform developing antibiotic-free veterinary biologics and vaccines for livestock and companion animals across the Andean region.',
        country: 'Venezuela',
        founders: ['Javier David Uzcátegui'],
        stage: 'Seed Round - USD 300K',
        badge: 'DeepTech Bio',
        metrics: '80% reduction in preventive antibiotic use.',
        srlLevel: 'SRL 5 (Experimental Validation in Immunology)',
        achievements: ['Bioinformatic vaccine epitope design', 'Completed preclinical trials', 'Regional distribution network']
      },
      6: {
        category: 'IoT & Monitoring',
        tagline: 'Biodegradable sensors for real-time soil and water monitoring.',
        description: 'Autonomous devices measuring macronutrients and microbiome health in Amazonian crops using long-range LoRaWAN data transmission.',
        country: 'Colombia',
        founders: ['Felipe Betancourt', 'Camila Osorio'],
        stage: 'Seed Round - USD 500K',
        badge: 'In Market',
        metrics: 'Over 3,000 hectares monitored in real time.',
        srlLevel: 'SRL 7 (Field-Operational System)',
        achievements: ['Deployed across 4 departments in Colombia', 'Integrated with satellite platforms']
      },
      7: {
        category: 'FoodTech',
        tagline: 'Functional snacks and ingredients crafted from Amazonian superfruits.',
        description: 'Cold-processing of camu camu, aguaje, and cupuaçu preserving 99% of natural antioxidants and polyphenols for healthy mainstream consumption.',
        country: 'Peru',
        founders: ['Mateo Silva', 'Sofía Thorne'],
        stage: 'Seed Round - USD 300K',
        badge: 'In Market',
        metrics: 'Present in 120+ retail points of sale.',
        srlLevel: 'SRL 8 (Qualified Commercial Product)',
        achievements: ['International sanitary registration', '140% YoY sales growth']
      }
    },
    BOOTCAMP_WEEKS: {
      '01': {
        title: 'Amazonian Context & Diagnosis',
        desc: 'Deep understanding of the bioeconomy ecosystem, Indigenous communities, and initial regulatory challenges.',
        deliverable: 'Challenge Map & Amazonian Stakeholder Matrix.'
      },
      '02': {
        title: 'Value Proposition & Biotechnology',
        desc: 'Definition of technological differentiation and validation of scientific feasibility alongside IGBM.',
        deliverable: 'Scientific Validation Dossier & Value Proposition Canvas.'
      },
      '03': {
        title: 'Business Model & Unit Economics',
        desc: 'Revenue model structuring, commercial scalability, and bioregional production cost analysis.',
        deliverable: '3-Year Projected Financial Model (Jupyter / Excel).'
      },
      '04': {
        title: 'Customer & Corporate Validation',
        desc: 'In-depth interviews with prospective customers and fit sessions with corporate partners.',
        deliverable: 'Customer Discovery Report with 30+ interviews.'
      },
      '05': {
        title: 'Minimum Viable Product (MVP)',
        desc: 'Development of a functional biological or digital prototype ready for field testing.',
        deliverable: 'Tested MVP Prototype & Product Technical Datasheet.'
      },
      '06': {
        title: 'Go-To-Market & Technology Transfer',
        desc: 'Initial sales plan, channel strategy, intellectual property, and technology packages with BioGenia.',
        deliverable: 'Go-To-Market Launch Roadmap & IP Protection Plan.'
      },
      '07': {
        title: 'Finance & Impact Measurement',
        desc: 'Projection of triple-impact metrics, biodiversity credits, and valuation for an investment round with Scale.',
        deliverable: 'Investor Deck & Social/Environmental Impact Metrics Matrix.'
      },
      '08': {
        title: 'Demo Day & Investor Matchmaking',
        desc: 'Live final pitch before venture funds, corporate angels, and consortium leaders.',
        deliverable: 'Official Demo Day Presentation & Data Room Access.'
      }
    },
    TESTIMONIALS: [
      {
        quote: 'BHV was pivotal in validating our biotech model and connecting us with the right corporate partners. Today we are scaling solutions across 3 countries.',
        role: 'Co-founder',
        company: 'ApiRobotics (Peru)'
      },
      {
        quote: 'IGBM’s scientific mentorship, BioGenia’s tech-transfer structuring, and Scale’s business coaching opened regional doors for us.',
        role: 'Co-founder',
        company: 'MIZETA (Colombia)'
      },
      {
        quote: 'More than a bootcamp, Biohub Venture is the community driving authentic bioeconomy startups with purpose and scientific rigor.',
        role: 'Mentor & Investor',
        company: 'Impacta VC'
      }
    ],
    METRICS: [
      'Completed cohorts',
      'Incubated startups',
      'Countries of origin',
      'Corporate partners',
      'In capital mobilized',
      'Active mentors'
    ]
  },
  PT: {
    CONSORTIUM: {
      igbm: {
        subname: 'Instituto de Genética Bárbara McClintock',
        tagline: 'Validação Científica, Genética & Biologia Molecular',
        descriptor: 'Validação Científica & Biologia Molecular',
        stepTitle: '1. VALIDAR CIÊNCIA',
        shortDesc: 'Laboratório de referência científica especializado em genética molecular, diagnóstico, bioinformática e validação experimental de base científica.',
        description: 'Instituição especializada em genética, biologia molecular, bioinformática e formação científica. Dentro da BHV aporta capacidades de validação experimental, desenho de ensaios, diagnóstico molecular e acompanhamento técnico para fortalecer a evidência científica de produtos e protótipos.',
        contribution: [
          'Revisão do desenho experimental e da viabilidade técnica do MVP.',
          'Acesso a laboratórios e análises de biologia molecular.',
          'Bioinformática, estatística e processamento de dados biológicos.'
        ]
      },
      biogenia: {
        subname: 'Inovação & Transferência Tecnológica',
        tagline: 'Transferência Tecnológica & Venture Building Científico',
        descriptor: 'Transferência Tecnológica & Venture Building',
        stepTitle: '2. TRANSFERIR TECNOLOGIA',
        shortDesc: 'Articulador entre ciência e mercado por meio de propriedade intelectual, prospecção tecnológica e estruturação de pacotes de inovação.',
        description: 'A BioGenia conecta ciência e mercado mediante transferência tecnológica, propriedade intelectual, prospecção tecnológica e estruturação de projetos de inovação. Seu papel na BHV é acompanhar as startups na transformação de uma tecnologia ou protótipo em uma solução validada, protegível e preparada para acessar mercado e financiamento.',
        contribution: [
          'Estratégia de propriedade intelectual e transferência tecnológica.',
          'Estruturação de projetos para fundos de fomento à inovação (CT&I).',
          'Prospecção tecnológica e desenvolvimento de pacotes transferíveis.'
        ]
      },
      scale: {
        name: 'Incubadora Scale',
        subname: 'Negócios de Triplo Impacto & Aceleração',
        tagline: 'Incubação, Triplo Impacto & Escala de Mercado',
        descriptor: 'Incubação & Escala de Mercado',
        stepTitle: '3. ESCALAR NEGÓCIO',
        shortDesc: 'Plataforma especializada em incubação de startups de triplo impacto, desenvolvimento empresarial e conexão com o ecossistema empreendedor.',
        description: 'Incubadora especializada em empreendimentos de triplo impacto com experiência em programas, mentoria e acompanhamento de startups. Na BHV fortalece a validação do modelo de negócio e a preparação das equipes para crescer e se conectar com o ecossistema empreendedor.',
        contribution: [
          'Validação de modelo de negócio e estratégia Go-To-Market.',
          'Mentoria para crescimento empresarial de triplo impacto.',
          'Conexão com redes de investidores-anjo e fundos de impacto.'
        ]
      }
    },
    SERVICES: {
      mentorship: {
        title: 'Mentoria Especializada',
        shortDesc: 'Acesso direto a mais de 20 mentores especializados em biotecnologia, finanças, regulação amazônica e Go-To-Market.',
        benefits: [
          'Mentoria 1:1 semanal personalizada com cientistas PhDs e mentores de negócios.',
          'Workshops técnicos de regulação (Protocolo de Nagoya & Acesso a Recursos Genéticos).',
          'Rede estratégica de especialistas em biotecnologia na América Latina.'
        ],
        fullDetails: 'Nosso programa conecta cada startup a um conselho consultivo dedicado: um cientista PhD do IGBM, um especialista em transferência tecnológica da BioGenia e um mentor de estruturação de negócios da Scale.'
      },
      capital: {
        title: 'Acesso a Capital & Financiamento',
        shortDesc: 'Conexão garantida com o Clube de Investidores BHV e fundos de impacto para rodadas Pré-Seed.',
        benefits: [
          'Apresentação direta no Demo Day para fundos de Venture Capital e investidores-anjo.',
          'Acesso a subvenções não reembolsáveis (CONCYTEC, ProInnóvate, USAID).',
          'Estruturas flexíveis de investimento para startups de biotecnologia.'
        ],
        fullDetails: 'Facilitamos a preparação de Data Rooms, modelagem financeira e introdução a fundos de capital semente.'
      },
      corporate: {
        title: 'Parcerias Corporativas & Pilotos',
        shortDesc: 'Validação em mercado real conectando sua solução a corporações e instituições parceiras.',
        benefits: [
          'Oportunidade de executar programas-piloto de validação comercial.',
          'Acesso a cadeias de suprimentos e laboratórios corporativos.',
          'Caminho direto para acordos de distribuição ou coinvestimento estratégico.'
        ],
        fullDetails: 'Trabalhamos com parceiros corporativos e institucionais para mapear desafios reais da indústria e conectá-los às nossas startups.'
      },
      education: {
        title: 'Educação & Ferramentas Tech',
        shortDesc: 'Kit de ferramentas digitais premium, simuladores financeiros e módulos educacionais de fronteira.',
        benefits: [
          'Acesso a simuladores financeiros e ferramentas de analytics.',
          'Créditos em infraestrutura cloud e plataformas de prototipagem rápida.',
          'Módulos de Lean Bio-Startup, Design Thinking e Unit Economics.'
        ],
        fullDetails: 'Entregamos um stack tecnológico e metodológico completo para garantir que a equipe acelere seu desenvolvimento.'
      },
      blockchain: {
        title: 'Certificação Blockchain',
        shortDesc: 'Emissão de certificados digitais imutáveis em Blockcerts para respaldar marcos de rastreabilidade e impacto.',
        benefits: [
          'Rastreabilidade verificável de origem amazônica para investidores e clientes.',
          'Credenciais digitais verificáveis no LinkedIn para a equipe fundadora.',
          'Respaldo transparente de compromissos de Repartição de Benefícios (ABS).'
        ],
        fullDetails: 'Utilizamos tecnologia blockchain para certificar a autenticidade da pesquisa e a origem botânica ou microbiana.'
      },
      preacceleration: {
        title: 'Pré-aceleração & Acompanhamento 12M',
        shortDesc: 'Acompanhamento contínuo pós-bootcamp para as startups selecionadas.',
        benefits: [
          'Suporte contínuo de mentoria avançada.',
          'Acompanhamento no fechamento de rodadas de investimento.',
          'Estrutura de expansão regional na América Latina.'
        ],
        fullDetails: 'O bootcamp não termina no Demo Day. Acompanhamos as melhores startups em sua escala comercial.'
      }
    },
    SERVICES_CATALOG: {
      'bio-incubation': {
        title: 'Incubação e Aceleração Bio',
        subtitle: 'Da ideia científica ao modelo de negócio escalável',
        category: 'Venture Building',
        badge: 'Core BHV',
        tagline: 'Acompanhamento intensivo de 8 semanas para startups da bioeconomia amazônica com mentoria científica, tecnológica e de negócios.',
        features: [
          'Diagnóstico SRL (Startup Readiness Level) e TRL com o consórcio.',
          'Validação científica de protótipos nos laboratórios do IGBM.',
          'Estruturação de modelo de negócio e unit economics com a Scale.',
          'Estratégia de propriedade intelectual e empacotamento com a BioGenia.',
          'Treinamento de pitch e acesso ao Demo Day com investidores regionais.'
        ],
        target: 'Startups em estágio inicial (TRL 3–6) com base científica em bioeconomia.',
        deliverable: 'Dossiê de validação técnica, pitch deck para investidores e plano de escala.'
      },
      'scientific-validation': {
        title: 'Validação Científica e Ensaios de Laboratório',
        subtitle: 'Evidência técnica rigorosa para o seu produto biotecnológico',
        category: 'P&D & Laboratórios',
        badge: 'IGBM Lab',
        tagline: 'Serviços especializados de biologia molecular, genômica, microbiologia e bioinformática para comprovar a eficácia dos seus bioinsumos.',
        features: [
          'Ensaios microbiológicos in vitro e perfis de atividade biológica.',
          'Sequenciamento e caracterização genômica de cepas nativas.',
          'Bioinformática: análise metagenômica e predição in silico.',
          'Desenho experimental e protocolos de estabilidade de formulações.',
          'Laudos técnicos certificados para processos regulatórios.'
        ],
        target: 'Startups e empresas que precisam certificar cientificamente seus bioingredientes.',
        deliverable: 'Relatório técnico de validação científica assinado por pesquisadores do IGBM.'
      },
      'tech-transfer': {
        title: 'Propriedade Intelectual e Transferência Tecnológica',
        subtitle: 'Proteja sua inovação e leve-a ao mercado com sucesso',
        category: 'Transferência Tecnológica',
        badge: 'BioGenia',
        tagline: 'Assessoria completa em patentes, segredos industriais, acordos de transferência de material (MTA) e conformidade com Nagoya.',
        features: [
          'Buscas de anterioridade e análise de patenteabilidade.',
          'Redação e tramitação de pedidos de patentes nacionais e internacionais (PCT).',
          'Conformidade com o Protocolo de Nagoya e Contratos de Acesso a Recursos Genéticos.',
          'Elaboração de contratos de licenciamento e acordos de transferência tecnológica.',
          'Prospecção tecnológica e inteligência competitiva em bioeconomia.'
        ],
        target: 'Pesquisadores, universidades e startups que geram ativos de propriedade intelectual.',
        deliverable: 'Estratégia de proteção de PI e contratos de transferência tecnológica prontos para assinatura.'
      },
      'open-innovation': {
        title: 'Inovação Aberta e Venture Client',
        subtitle: 'Conecte desafios corporativos com soluções de startups',
        category: 'Inovação Corporativa',
        badge: 'Matchmaking',
        tagline: 'Desenho e execução de programas de desafios de inovação para grandes empresas que buscam incorporar soluções de bioeconomia em sua cadeia de valor.',
        features: [
          'Mapeamento e priorização de desafios corporativos de sustentabilidade.',
          'Scouting e seleção de startups de biotecnologia na América Latina.',
          'Desenho e facilitação de provas de conceito (PoC) e pilotos de campo.',
          'Acordos de codesenvolvimento e modelos de Venture Client.',
          'Mensuração de impacto ambiental e alinhamento com metas ESG/Net-Zero.'
        ],
        target: 'Corporações de alimentos, cosméticos, agronegócio e química verde.',
        deliverable: 'Relatório de scouting, pilotos executados e plano de integração comercial.'
      },
      'impact-metrics': {
        title: 'Mensuração de Impacto e Certificação Bio',
        subtitle: 'Quantifique e certifique seu impacto regenerativo na Amazônia',
        category: 'Impacto & ESG',
        badge: 'Scale Impact',
        tagline: 'Metodologias para medir, reportar e monetizar o impacto positivo em biodiversidade, redução de carbono e desenvolvimento comunitário.',
        features: [
          'Linha de base e KPIs de impacto ambiental, social e econômico.',
          'Alinhamento com padrões de créditos de biodiversidade e carbono de alta integridade.',
          'Monitoramento de rastreabilidade e desmatamento zero em cadeias de suprimentos.',
          'Preparação para certificações Sistema B, FSC, Orgânico e Comércio Justo.',
          'Relatórios de impacto para fundos de investimento de impacto e organismos multilaterais.'
        ],
        target: 'Empresas e startups que buscam monetizar seu impacto ou reportar sob estruturas ESG.',
        deliverable: 'Matriz de impacto verificável e relatório pronto para investidores de impacto.'
      },
      'funding-strategy': {
        title: 'Estruturação Financeira e Acesso a Fundos de CT&I',
        subtitle: 'Fomento não reembolsável e preparação para rodadas de investimento',
        category: 'Finanças & Capital',
        badge: 'Scale & BioGenia',
        tagline: 'Elaboração de projetos para editais públicos de inovação (ProInnóvate, CONCYTEC, Fondecyt) e estruturação de rodadas pré-seed/seed.',
        features: [
          'Identificação e submissão a editais de fomento não reembolsável de PD&I.',
          'Modelagem financeira e valuation de startups de base científica.',
          'Estruturação de instrumentos de investimento: SAFE, mútuos conversíveis e equity.',
          'Conexão direta com a rede de investidores-anjo da BHV e fundos VC de impacto.',
          'Preparação de Data Room e suporte em Due Diligence técnica e jurídica.'
        ],
        target: 'Startups e grupos de pesquisa que buscam alavancar capital para escalar.',
        deliverable: 'Projetos submetidos a editais de CT&I e Data Room estruturado para investidores.'
      }
    },
    RFS_ITEMS: {
      1: {
        title: 'Repartição de Benefícios e Rastreabilidade',
        pillar: 'Pilar I',
        pillarName: 'Rastreabilidade & Governança',
        shortDesc: 'Soluções em blockchain e identidades digitais para garantir a conformidade com o Protocolo de Nagoya e a repartição justa de benefícios.',
        problem: 'A falta de mecanismos transparentes de rastreabilidade nas cadeias produtivas amazônicas impede que comunidades locais recebam royalties sobre recursos genéticos.',
        whyNow: 'Novas regulações europeias (EUDR) e leis nacionais exigem prova imutável de origem livre de desmatamento e repartição justa de benefícios.',
        targetProfile: 'Equipes com experiência em Web3, contratos inteligentes, APIs de rastreamento ou legislação de biocomércio.',
        successMetrics: 'Piloto funcional com 1 comunidade indígena e 1 comprador corporativo internacional em 8 semanas.',
        marketSignal: 'Demanda: corporações, certificadoras e comunidades',
        marketDemand: 'Corporações, compradores responsáveis, certificadoras e comunidades precisam comprovar origem, consentimento e repartição justa de benefícios para sustentar cadeias confiáveis.',
        opportunity: 'Criar soluções de identidade digital, rastreabilidade, contratos inteligentes e registro de evidências para o biocomércio amazônico.',
        impact: {
          environmental: 'Menor risco de suprimento associado ao desmatamento.',
          social: 'Mais transparência e reconhecimento dos direitos comunitários.',
          economic: 'Acesso a compradores e cadeias de maior valor agregado.'
        },
        proofPlan: 'Registrar a jornada de um produto ou recurso desde uma comunidade até um comprador-piloto.',
        safeguards: 'Validar consentimento, governança de dados, acordos de repartição de benefícios e conformidade ABS antes de escalar.'
      },
      2: {
        title: 'Bioinsumos e Biofertilizantes',
        pillar: 'Pilar II',
        pillarName: 'Biotecnologia Agrícola',
        shortDesc: 'Formulações microbianas nativas para regenerar solos degradados e substituir fertilizantes sintéticos intensivos em carbono.',
        problem: 'A agricultura convencional depende de nitrogênio sintético que degrada solos amazônicos e gera emissões massivas de gases de efeito estufa.',
        whyNow: 'A escassez global e os altos custos de fertilizantes químicos abrem uma janela única para inoculantes biológicos locais de alto desempenho.',
        targetProfile: 'Biotecnólogos, microbiologistas de solo e agrônomos com cepas promissoras ou consórcios fúngicos/bacterianos.',
        successMetrics: 'Ensaios de germinação acelerada e protocolo de liofilização validado em escala laboratorial.',
        marketSignal: 'Demanda: produtores, cooperativas e distribuidores agrícolas',
        marketDemand: 'Produtores, cooperativas e distribuidores buscam alternativas biológicas que reduzam a dependência de fertilizantes químicos, aumentem a produtividade e funcionem nas condições locais.',
        opportunity: 'Desenvolver inoculantes, consórcios microbianos, biofertilizantes, bioestimulantes ou ferramentas de aplicação e monitoramento.',
        impact: {
          environmental: 'Recuperação de solos e menor pegada de carbono.',
          social: 'Fortalecimento de produtores e capacidades locais.',
          economic: 'Menor custo de insumos e maior produtividade.'
        },
        proofPlan: 'Demonstrar o desempenho inicial da formulação e definir um protocolo reprodutível de estabilização.',
        safeguards: 'Controlar biossegurança, rastreabilidade de cepas, estabilidade da formulação e compatibilidade com as culturas-alvo.'
      },
      3: {
        title: 'Alimentos do Futuro',
        pillar: 'Pilar III',
        pillarName: 'FoodTech & Nutrição',
        shortDesc: 'Ingredientes superfood, proteínas alternativas e biomoléculas extraídas de plantas, fungos e microalgas amazônicas.',
        problem: 'Os recursos da bioeconomia amazônica (ex.: camu-camu, buriti/aguaje, sacha inchi) são exportados sem processamento, perdendo até 90% do valor agregado.',
        whyNow: 'Consumidores globais demandam ingredientes funcionais clean-label com alta densidade nutricional e origem regenerativa.',
        targetProfile: 'Engenheiros de alimentos, químicos de produtos naturais e empreendedores de bens de consumo (CPG).',
        successMetrics: 'Protótipo organoléptico validado e análise de vida de prateleira concluída.',
        marketSignal: 'Demanda: marcas foodtech, indústrias de ingredientes e consumo saudável',
        marketDemand: 'Marcas de alimentos, fabricantes de ingredientes e consumidores buscam produtos funcionais, limpos, nutritivos e com origem regenerativa verificável.',
        opportunity: 'Transformar plantas, frutos, fungos, microalgas ou biomoléculas amazônicas em ingredientes, proteínas alternativas ou produtos de consumo.',
        impact: {
          environmental: 'Valorização sustentável da biodiversidade e menor pressão extrativista.',
          social: 'Maior renda para produtores e comunidades.',
          economic: 'Mais beneficiamento local e acesso a mercados funcionais.'
        },
        proofPlan: 'Testar aceitação sensorial, formulação-base e primeira vida útil do protótipo.',
        safeguards: 'Verificar segurança alimentar, registros sanitários, rastreabilidade de origem e alegações nutricionais antes de comunicar benefícios.'
      },
      4: {
        title: 'Biotecnologia para a Saúde Humana',
        pillar: 'Pilar IV',
        pillarName: 'HealthTech & Farma',
        shortDesc: 'Plataformas de descoberta de fármacos e moléculas bioativas extraídas da biodiversidade amazônica.',
        problem: 'Menos de 1% das plantas e microrganismos da bacia amazônica foram caracterizados clinicamente para descoberta terapêutica.',
        whyNow: 'A combinação de genômica de alto rendimento e inteligência artificial permite identificar compostos em semanas em vez de décadas.',
        targetProfile: 'Farmacêuticos, bioinformatas e químicos analíticos com bibliotecas de extratos ou moléculas caracterizadas.',
        successMetrics: 'Ensaio in vitro de atividade biológica e dossiê preliminar de propriedade intelectual.',
        marketSignal: 'Demanda: indústria farmacêutica, laboratórios e centros de pesquisa',
        marketDemand: 'Empresas farmacêuticas, laboratórios e centros de pesquisa buscam moléculas, extratos e dados com atividade biológica comprovável e potencial patenteável.',
        opportunity: 'Desenvolver plataformas de descoberta, bibliotecas de compostos, métodos de caracterização ou soluções diagnósticas baseadas na biodiversidade.',
        impact: {
          environmental: 'Valor científico que incentiva a conservação da biodiversidade.',
          social: 'Novas ferramentas para prevenção, diagnóstico ou tratamento.',
          economic: 'Propriedade intelectual, licenciamento e transferência tecnológica.'
        },
        proofPlan: 'Obter uma leitura biológica preliminar e organizar evidências técnicas para uma rota de propriedade intelectual.',
        safeguards: 'Revisar autorizações de acesso ao patrimônio genético, biossegurança, ética em pesquisa e liberdade de operação.'
      },
      5: {
        title: 'Biotecnologia para a Saúde Animal',
        pillar: 'Pilar V',
        pillarName: 'AgroVet Bio',
        shortDesc: 'Aditivos nutricionais, vacinas biológicas e fitoterápicos para aquicultura e pecuária sustentável.',
        problem: 'O uso excessivo de antibióticos na produção animal gera resistência bacteriana e contamina os ecossistemas aquáticos amazônicos.',
        whyNow: 'Proibições regulatórias sobre antibióticos promotores de crescimento exigem alternativas botânicas e imunomoduladores naturais.',
        targetProfile: 'Veterinários, biólogos de aquicultura e imunologistas com extratos antimicrobianos ou probióticos animais.',
        successMetrics: 'Teste laboratorial de eficácia na redução de patógenos em aquicultura ou avicultura.',
        marketSignal: 'Demanda: aquicultura, pecuária e laboratórios veterinários',
        marketDemand: 'Produtores, laboratórios veterinários e empresas aquícolas buscam alternativas preventivas, nutricionais e imunológicas com menor dependência de antibióticos.',
        opportunity: 'Desenvolver probióticos, vacinas, extratos botânicos, imunomoduladores ou aditivos nutricionais para saúde animal.',
        impact: {
          environmental: 'Menor contaminação da água e do solo.',
          social: 'Sistemas produtivos mais seguros e resilientes.',
          economic: 'Redução de perdas e acesso a mercados sanitários exigentes.'
        },
        proofPlan: 'Validar redução preliminar de patógenos ou resposta funcional em ensaio controlado.',
        safeguards: 'Considerar segurança animal, regulação veterinária, estabilidade do produto e riscos de resistência.'
      },
      6: {
        title: 'Tecnologias para a Biodiversidade',
        pillar: 'Pilar VI',
        pillarName: 'DeepTech & IoT',
        shortDesc: 'Sensores de eDNA, bioacústica com IA e drones de monitoramento de dossel para quantificar créditos de biodiversidade.',
        problem: 'A mensuração da biodiversidade amazônica é cara, lenta e sujeita a erros manuais, dificultando o financiamento verde transparente.',
        whyNow: 'O mercado emergente de créditos de biodiversidade exige métodos digitais científicos auditáveis em tempo real.',
        targetProfile: 'Engenheiros mecatrônicos, especialistas em eDNA e desenvolvedores de algoritmos bioacústicos.',
        successMetrics: 'Implantação de nó-piloto com transmissão em tempo real de dados bioacústicos ou de eDNA.',
        marketSignal: 'Demanda: conservação, MRV, governos e compradores de créditos',
        marketDemand: 'Projetos de conservação, compradores de créditos, fundos, governos e corporações precisam de mensuração, relato e verificação (MRV) mais confiáveis.',
        opportunity: 'Aplicar eDNA, bioacústica, sensores, drones, imagens de satélite ou IA ao monitoramento de ecossistemas.',
        impact: {
          environmental: 'Melhor conhecimento e proteção dos ecossistemas.',
          social: 'Emprego local e participação comunitária no monitoramento.',
          economic: 'Maior credibilidade para créditos de biodiversidade e finanças verdes.'
        },
        proofPlan: 'Instalar um nó ou fluxo de dados piloto com leitura ambiental verificável.',
        safeguards: 'Zelar pela qualidade dos dados, calibração, privacidade territorial e protocolos de verificação científica.'
      },
      7: {
        title: 'Bioeconomia Circular',
        pillar: 'Pilar VII',
        pillarName: 'Materiais & Resíduos',
        shortDesc: 'Transformação de biomassa residual agrícola e industrial em bioplásticos, embalagens de micélio e biochar.',
        problem: 'Milhares de toneladas de casca de cacau, bagaço de frutas e resíduos madeireiros são queimadas ou apodrecem liberando metano na região.',
        whyNow: 'A crise dos plásticos de uso único impulsiona multinacionais a substituir embalagens sintéticas por materiais compostáveis.',
        targetProfile: 'Engenheiros de materiais, biotecnólogos de micélio e designers de produtos sustentáveis.',
        successMetrics: 'Ficha técnica de resistência mecânica e compostabilidade de protótipo biodegradável.',
        marketSignal: 'Demanda: embalagens, bens de consumo e manufatura sustentável',
        marketDemand: 'Empresas de alimentos, e-commerce, bens de consumo e manufatura buscam substituir materiais fósseis e reduzir resíduos de embalagem.',
        opportunity: 'Transformar biomassa em bioplásticos, embalagens de micélio, biochar, compósitos ou produtos de maior valor.',
        impact: {
          environmental: 'Redução de resíduos, queimadas e emissões.',
          social: 'Novas oportunidades para cadeias produtivas locais.',
          economic: 'Novos materiais, produtos e modelos de valorização.'
        },
        proofPlan: 'Entregar um protótipo físico com medição inicial de resistência, funcionalidade e compostabilidade.',
        safeguards: 'Validar disponibilidade de biomassa, desempenho técnico, compostabilidade real e custos de fabricação.'
      },
      8: {
        title: 'Turismo Regenerativo e Bioempreendimentos',
        pillar: 'Pilar VIII',
        pillarName: 'Comunidades & Serviços',
        shortDesc: 'Plataformas tecnológicas que conectam turismo científico e de conservação ao financiamento direto de comunidades locais.',
        problem: 'O ecoturismo tradicional gera receitas voláteis que raramente financiam laboratórios comunitários de conservação.',
        whyNow: 'Crescimento acelerado do turismo de propósito ("Science Tourism") e viagens com impacto climático positivo.',
        targetProfile: 'Empreendedores de turismo, designers de experiências científicas e plataformas fintech comunitárias.',
        successMetrics: 'Rede de 3 reservas comunitárias integradas com sistema de reserva e financiamento direto.',
        marketSignal: 'Demanda: viajantes de propósito, reservas e operadoras',
        marketDemand: 'Viajantes, operadoras e reservas buscam experiências de ciência, conservação e propósito com benefícios locais verificáveis.',
        opportunity: 'Criar plataformas de reservas, experiências científicas, sistemas de contribuição comunitária e serviços turísticos com métricas de impacto.',
        impact: {
          environmental: 'Financiamento direto para a conservação.',
          social: 'Maior protagonismo comunitário sobre a atividade turística.',
          economic: 'Diversificação da renda local.'
        },
        proofPlan: 'Conectar três reservas ou comunidades a uma oferta reservável com rastreabilidade dos aportes.',
        safeguards: 'Garantir consentimento comunitário, distribuição transparente de receitas e capacidade operacional da experiência.'
      },
      9: {
        title: 'Inteligência Artificial Aplicada à Biologia',
        pillar: 'Pilar IX',
        pillarName: 'Bio-IA & Bioinformática',
        shortDesc: 'Modelos de linguagem biológica (LLMs de proteínas) para prever enzimas amazônicas hiperativas e rotas metabólicas.',
        problem: 'O volume de dados de sequenciamento metagenômico amazônico supera a capacidade analítica humana sem modelos avançados de IA.',
        whyNow: 'Avanço da biologia generativa preditiva e modelos transformers otimizados para química verde.',
        targetProfile: 'Cientistas de dados, bioinformatas e desenvolvedores de IA apaixonados por enzimas e proteínas.',
        successMetrics: 'Predição in silico de 5 enzimas biocatalíticas com plano de validação in vitro estruturado.',
        marketSignal: 'Demanda: biotech, laboratórios, agronegócio e química verde',
        marketDemand: 'Empresas biotech, laboratórios, agronegócio e química verde buscam prever moléculas, enzimas e rotas metabólicas com menor custo e tempo de P&D.',
        opportunity: 'Aplicar modelos de linguagem biológica, aprendizado de máquina, bioinformática e simulação à biodiversidade e bioprodução.',
        impact: {
          environmental: 'Melhor aproveitamento de recursos biológicos e menos experimentação desnecessária.',
          social: 'Fortalecimento das capacidades científicas regionais.',
          economic: 'Menores tempos de descoberta e nova propriedade intelectual.'
        },
        proofPlan: 'Priorizar cinco candidatos in silico e desenhar o plano de validação experimental.',
        safeguards: 'Revisar soberania de dados, consentimento, biossegurança, reprodutibilidade e uso responsável dos modelos.'
      },
      10: {
        title: 'Financiamento e Investimento Verde',
        pillar: 'Pilar X',
        pillarName: 'Climate FinTech',
        shortDesc: 'Mecanismos de Blended Finance, tokenização de créditos de carbono e títulos de biodiversidade para a economia florestal.',
        problem: 'Pequenos produtores sustentáveis carecem de histórico de crédito tradicional para acessar financiamento de baixo custo.',
        whyNow: 'Compromissos Net-Zero da Fortune 500 exigem créditos de carbono de alta integridade com cobenefícios sociais comprovados.',
        targetProfile: 'Especialistas em finanças verdes, desenvolvedores fintech e estruturadores de títulos de impacto.',
        successMetrics: 'Estruturação de veículo-piloto de financiamento para 50 hectares sob manejo agroflorestal.',
        marketSignal: 'Demanda: fundos, corporações e projetos florestais',
        marketDemand: 'Fundos, corporações e desenvolvedores de projetos precisam de instrumentos de carbono e biodiversidade com integridade, rastreabilidade e benefícios sociais comprováveis.',
        opportunity: 'Desenhar mecanismos de blended finance, tokenização responsável, títulos de impacto, análise de risco e veículos de investimento verde.',
        impact: {
          environmental: 'Financiamento contínuo para conservação e manejo sustentável.',
          social: 'Maior acesso a capital para produtores e comunidades.',
          economic: 'Novos instrumentos financeiros, receitas e canais de investimento.'
        },
        proofPlan: 'Modelar uma estrutura-piloto para 50 hectares com métricas de impacto e fluxo financeiro.',
        safeguards: 'Evitar greenwashing, dupla contagem, baixa adicionalidade e estruturas financeiras difíceis de auditar.'
      }
    },
    TOP_STARTUPS: {
      1: {
        category: 'HealthTech & Farma',
        tagline: 'Diagnóstico molecular rápido e acessível para dengue e arboviroses.',
        description: 'Desenvolve kits moleculares baseados em amplificação isotérmica e biossensores para detectar variantes de dengue em comunidades remotas sem depender de laboratórios centralizados.',
        country: 'Peru',
        founders: ['Carlos Rivera', 'Equipe Científica IGBM'],
        stage: 'Rodada Seed - USD 350K',
        badge: '🏆 1º Lugar Coorte',
        metrics: '98,5% de precisão diagnóstica em menos de 30 minutos a baixo custo.',
        srlLevel: 'SRL 6 (Validação em Ambiente Relevante)',
        achievements: ['Vencedora do 1º Lugar no Demo Day BHV 2026-I', 'Validação clínica com cepas nativas', 'Patente de kit diagnóstico em tramitação']
      },
      2: {
        category: 'FoodTech & Bioinsumos',
        tagline: 'Bioconservação natural e bacteriófagos para alimentos frescos.',
        description: 'Substitui conservantes químicos tradicionais por soluções biotecnológicas seguras à base de bacteriófagos e peptídeos antimicrobianos para ampliar a vida útil de frutas e hortaliças.',
        country: 'El Salvador',
        founders: ['Arlet Hernández'],
        stage: 'Pré-Seed - USD 180K',
        badge: 'Validação BHV',
        metrics: '+40% de vida de prateleira sem alterar propriedades organolépticas.',
        srlLevel: 'SRL 5 (Tecnologia Validada em Laboratório)',
        achievements: ['Ensaios microbiológicos validados no IGBM', 'Parceria com exportadores centro-americanos', 'Acelerada na Coorte BHV']
      },
      3: {
        category: 'Agritech & IA',
        tagline: 'Plataforma de polinização de precisão impulsionada por IA e robótica.',
        description: 'Combina sensores IoT em colmeias e algoritmos de visão computacional para otimizar a polinização de cultivos amazônicos de alto valor como cacau, abacate e café.',
        country: 'Peru',
        founders: ['María Arana', 'Equipe Técnica ApiRobotics'],
        stage: 'Rodada Seed - USD 450K',
        badge: 'No Mercado',
        metrics: '35% de aumento de produtividade agrícola em mais de 1.200 hectares monitorados.',
        srlLevel: 'SRL 7 (Demonstração de Protótipo em Ambiente Operacional)',
        achievements: ['Pilotos comerciais ativos em San Martín e Junín', 'Hardware IoT certificado', 'Prêmio de Inovação AgroTech']
      },
      4: {
        category: 'Biomateriais',
        tagline: 'Biomateriais sustentáveis produzidos a partir de micélio amazônico.',
        description: 'Transforma resíduos agroindustriais com cepas de fungos nativos para criar embalagens biodegradáveis e couro vegetal que substituem o isopor e plásticos fósseis.',
        country: 'Peru',
        founders: ['Frank Sarnaqué'],
        stage: 'Pré-Seed - USD 200K',
        badge: 'Captando',
        metrics: '100% compostável em 45 dias sem gerar microplásticos.',
        srlLevel: 'SRL 5 (Prototipagem de Materiais Validados)',
        achievements: ['Otimização de cepas miceliais na BioGenia', 'Protótipos de embalagem para e-commerce', 'Prêmio Economia Circular']
      },
      5: {
        category: 'HealthTech & Farma',
        tagline: 'Desenvolvimento de vacinas recombinantes e formulações biológicas veterinárias.',
        description: 'Plataforma biotecnológica voltada ao desenvolvimento de biológicos e vacinas veterinárias livres de antibióticos para pecuária e animais de companhia na região andina.',
        country: 'Venezuela',
        founders: ['Javier David Uzcátegui'],
        stage: 'Rodada Seed - USD 300K',
        badge: 'DeepTech Bio',
        metrics: 'Redução de 80% no uso preventivo de antibióticos.',
        srlLevel: 'SRL 5 (Validação Experimental em Imunologia)',
        achievements: ['Desenho bioinformático de epítopos vacinais', 'Ensaios pré-clínicos concluídos', 'Rede de distribuição regional']
      },
      6: {
        category: 'IoT & Monitoramento',
        tagline: 'Sensores biodegradáveis para monitoramento de solo e água.',
        description: 'Dispositivos autônomos que medem macronutrientes e saúde do microbioma em cultivos amazônicos com transmissão de dados de longo alcance via LoRaWAN.',
        country: 'Colômbia',
        founders: ['Felipe Betancourt', 'Camila Osorio'],
        stage: 'Rodada Seed - USD 500K',
        badge: 'No Mercado',
        metrics: 'Mais de 3.000 hectares monitorados em tempo real.',
        srlLevel: 'SRL 7 (Sistema Operacional em Campo)',
        achievements: ['Implantação em 4 departamentos da Colômbia', 'Integração com plataformas de satélite']
      },
      7: {
        category: 'FoodTech',
        tagline: 'Snacks e ingredientes funcionais à base de superfrutas amazônicas.',
        description: 'Processamento a frio de camu-camu, buriti (aguaje) e cupuaçu preservando 99% dos antioxidantes e polifenóis naturais para consumo saudável.',
        country: 'Peru',
        founders: ['Mateo Silva', 'Sofía Thorne'],
        stage: 'Rodada Seed - USD 300K',
        badge: 'No Mercado',
        metrics: 'Presença em mais de 120 pontos de venda e varejo.',
        srlLevel: 'SRL 8 (Produto Comercial Qualificado)',
        achievements: ['Registro sanitário internacional', 'Crescimento de vendas de 140% ao ano']
      }
    },
    BOOTCAMP_WEEKS: {
      '01': {
        title: 'Contexto Amazônico & Diagnóstico',
        desc: 'Compreensão profunda do ecossistema da bioeconomia, comunidades nativas e desafios regulatórios iniciais.',
        deliverable: 'Mapa de Desafios & Matriz de Stakeholders Amazônicos.'
      },
      '02': {
        title: 'Proposta de Valor & Biotecnologia',
        desc: 'Definição do diferencial tecnológico e validação da viabilidade científica da solução junto ao IGBM.',
        deliverable: 'Dossiê de Validação Científica e Canvas de Proposta de Valor.'
      },
      '03': {
        title: 'Modelo de Negócio & Unit Economics',
        desc: 'Estruturação do modelo de receita, escalabilidade comercial e análise de custos de produção biorregional.',
        deliverable: 'Modelo Financeiro Projetado para 3 anos (Jupyter / Excel).'
      },
      '04': {
        title: 'Validação com Clientes & Corporações',
        desc: 'Entrevistas aprofundadas com potenciais clientes e reuniões de alinhamento com corporações parceiras.',
        deliverable: 'Relatório de Customer Discovery com 30+ entrevistas.'
      },
      '05': {
        title: 'Produto Mínimo Viável (MVP)',
        desc: 'Desenvolvimento do protótipo biológico ou digital funcional pronto para testes de campo.',
        deliverable: 'Protótipo MVP testado e Ficha Técnica do Produto.'
      },
      '06': {
        title: 'Go-To-Market & Transferência Tecnológica',
        desc: 'Plano inicial de vendas, estratégia de canais, propriedade intelectual e pacotes tecnológicos com a BioGenia.',
        deliverable: 'Roadmap de Lançamento no Mercado e Plano de Propriedade Intelectual.'
      },
      '07': {
        title: 'Finanças & Mensuração de Impacto',
        desc: 'Projeção de métricas de triplo impacto, créditos de biodiversidade e valuation para rodada de investimento com a Scale.',
        deliverable: 'Pitch Deck de Investimento e Matriz de Métricas de Impacto Socioambiental.'
      },
      '08': {
        title: 'Demo Day & Conexão com Investidores',
        desc: 'Pitch final ao vivo para fundos de investimento, investidores-anjo corporativos e representantes do consórcio.',
        deliverable: 'Apresentação oficial no Demo Day e acesso ao Data Room.'
      }
    },
    TESTIMONIALS: [
      {
        quote: 'A BHV foi fundamental para validar nosso modelo biotecnológico e nos conectar com os parceiros corporativos certos. Hoje escalamos soluções em 3 países.',
        role: 'Co-founder',
        company: 'ApiRobotics (Peru)'
      },
      {
        quote: 'A mentoria científica do IGBM, a estruturação de transferência tecnológica da BioGenia e o suporte empresarial da Scale nos abriram portas regionais.',
        role: 'Co-founder',
        company: 'MIZETA (Colômbia)'
      },
      {
        quote: 'Mais do que um bootcamp, a Biohub Venture é a comunidade que impulsiona a verdadeira bioeconomia com propósito e rigor científico.',
        role: 'Mentora & Investidora',
        company: 'Impacta VC'
      }
    ],
    METRICS: [
      'Coortes concluídas',
      'Startups incubadas',
      'Países de origem',
      'Parceiros corporativos',
      'Em capital mobilizado',
      'Mentores ativos'
    ]
  }
};

export function getLocalizedData(lang = 'ES') {
  const dict = LOCALIZED_MOCK_DATA[lang];
  if (!dict) {
    return {
      CONSORTIUM,
      SERVICES,
      SERVICES_CATALOG,
      RFS_ITEMS,
      TOP_STARTUPS,
      BOOTCAMP_WEEKS,
      TESTIMONIALS,
      METRICS
    };
  }

  return {
    CONSORTIUM: CONSORTIUM.map((item) => {
      const t = dict.CONSORTIUM[item.id];
      return t ? { ...item, ...t } : item;
    }),
    SERVICES: SERVICES.map((item) => {
      const t = dict.SERVICES[item.id];
      return t ? { ...item, ...t } : item;
    }),
    SERVICES_CATALOG: SERVICES_CATALOG.map((item) => {
      const t = dict.SERVICES_CATALOG[item.id];
      return t ? { ...item, ...t } : item;
    }),
    RFS_ITEMS: RFS_ITEMS.map((item) => {
      const t = dict.RFS_ITEMS[item.id];
      return t ? { ...item, ...t, impact: t.impact ? { ...item.impact, ...t.impact } : item.impact } : item;
    }),
    TOP_STARTUPS: TOP_STARTUPS.map((item) => {
      const t = dict.TOP_STARTUPS[item.id];
      return t ? { ...item, ...t } : item;
    }),
    BOOTCAMP_WEEKS: BOOTCAMP_WEEKS.map((item) => {
      const t = dict.BOOTCAMP_WEEKS[item.week];
      return t ? { ...item, ...t } : item;
    }),
    TESTIMONIALS: TESTIMONIALS.map((item, idx) => {
      const t = dict.TESTIMONIALS[idx];
      return t ? { ...item, ...t } : item;
    }),
    METRICS: METRICS.map((item, idx) => ({
      ...item,
      label: dict.METRICS[idx] || item.label
    }))
  };
}

export function localizeStartup(startup, lang = 'ES') {
  if (!startup || (lang !== 'EN' && lang !== 'PT')) return startup;
  if (!startup.isVerifiedByFounder) {
    const localizedList = getLocalizedData(lang).TOP_STARTUPS;
    const match = localizedList.find(
      (s) =>
        String(s.id) === String(startup.id) ||
        (startup.name && s.name.toLowerCase() === String(startup.name).toLowerCase())
    );
    if (match) {
      return {
        ...startup,
        category: match.category,
        tagline: match.tagline,
        description: match.description,
        country: match.country,
        founders: match.founders,
        stage: match.stage,
        badge: match.badge,
        metrics: match.metrics,
        srlLevel: match.srlLevel,
        achievements: match.achievements
      };
    }
  }
  return startup;
}
