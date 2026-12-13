import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Lock, ArrowLeft, LogOut, AlertTriangle, CheckCircle2,
  Globe, ShieldCheck, Upload, FileText,
  Sparkles, MapPin, ArrowRight, Image as ImageIcon
} from 'lucide-react';
import { saveTechnologySubmission } from '../services/dbService';
import { signOut } from '../services/authService';
import { isSupabaseEnabled } from '../lib/supabase';
import { useLanguage } from '../context/LanguageContext';

const INITIAL_EMPTY_FORM = {
  // 1. Confidencialidad & Titularidad
  confidentialityAccepted: false,
  ownershipType: 'direct', // 'direct' | 'representative'
  ownerName: '',
  contactPerson: '',
  contactEmail: '',
  whatsapp: '',
  website: '',

  // 2. Identificación y Características de la Tecnología
  title: '',
  shortSummary: '',
  description: '',
  keywords: '',
  category: '',
  techTypes: [],
  imagePreview: '',
  imageUrl: '',

  // 3. Origen, Despliegue y Validación Externa
  developedIn: '',
  deployedIn: '',
  technologyAppraisal: '',

  // 4. Beneficios Ambientales y Bioeconomía Regional
  envBenefits: [],
  summaryOfBenefits: '',

  // 5. Madurez (TRL), Alianzas, Propiedad Intelectual & Nagoya
  trlLevel: '',
  collaborationPartners: '',
  ipStatus: '',
  nagoyaStatus: '',

  // 6. Oportunidades de Negocio, Transferencia, Inversión y Adjuntos
  collaborationTypes: [],
  targetRegionsAndSectors: '',
  technicalAssistance: [],
  valueChainApplication: '',
  investmentSought: '', // 'Yes' | 'No' | ''
  investmentAmount: '',
  attachmentName: '',
  externalDocUrl: '',
};

export default function StartupPortalPage() {
  const navigate = useNavigate();
  const { tx } = useLanguage();

  const [userSession, setUserSession] = useState(() => {
    try {
      const saved = localStorage.getItem('bhv_startup_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      localStorage.removeItem('bhv_startup_user');
      return null;
    }
  });

  const [form, setForm] = useState(INITIAL_EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [publishedEntry, setPublishedEntry] = useState(null);

  const LATAM_CATEGORIES = [
    {
      value: 'Agroindustria & Bioinsumos Regenerativos',
      label: tx(
        'Agroindustria & Bioinsumos Regenerativos',
        'Agribusiness & Regenerative Bio-inputs',
        'Agroindústria & Bioinsumos Regenerativos'
      ),
    },
    {
      value: 'Biodiversidad & Ingredientes Nativos Amazónicos',
      label: tx(
        'Biodiversidad & Ingredientes Nativos Amazónicos',
        'Biodiversity & Native Amazonian Ingredients',
        'Biodiversidade & Ingredientes Nativos Amazônicos'
      ),
    },
    {
      value: 'Salud & Biotecnología Tropical',
      label: tx(
        'Salud & Biotecnología Tropical',
        'Health & Tropical Biotechnology',
        'Saúde & Biotecnologia Tropical'
      ),
    },
    {
      value: 'Biomateriales & Economía Circular',
      label: tx(
        'Biomateriales & Economía Circular',
        'Biomaterials & Circular Economy',
        'Biomateriais & Economia Circular'
      ),
    },
    {
      value: 'Agua, Efluentes & Biorremediación',
      label: tx(
        'Agua, Efluentes & Biorremediación',
        'Water, Effluents & Bioremediation',
        'Água, Efluentes & Biorremediação'
      ),
    },
    {
      value: 'Bioenergía, Bosques & Mercados de Carbono',
      label: tx(
        'Bioenergía, Bosques & Mercados de Carbono',
        'Bioenergy, Forests & Carbon Markets',
        'Bioenergia, Florestas & Mercados de Carbono'
      ),
    },
    {
      value: 'Bioinformática, Sensores & Monitoreo Ambiental',
      label: tx(
        'Bioinformática, Sensores & Monitoreo Ambiental',
        'Bioinformatics, Sensors & Environmental Monitoring',
        'Bioinformática, Sensores & Monitoramento Ambiental'
      ),
    },
  ];

  const TECH_TYPES = [
    {
      value: 'Material / Bioinsumo',
      label: tx('Material / Bioinsumo', 'Material / Bio-input', 'Material / Bioinsumo'),
    },
    {
      value: 'Proceso Biotecnológico',
      label: tx('Proceso Biotecnológico', 'Biotechnological Process', 'Processo Biotecnológico'),
    },
    {
      value: 'Formulación / Diseño',
      label: tx('Formulación / Diseño', 'Formulation / Design', 'Formulação / Design'),
    },
    {
      value: 'Sistema / Software / Bio-IA',
      label: tx('Sistema / Software / Bio-IA', 'System / Software / Bio-AI', 'Sistema / Software / Bio-IA'),
    },
    {
      value: 'Dispositivo o Equipo',
      label: tx('Dispositivo o Equipo', 'Device or Equipment', 'Dispositivo ou Equipamento'),
    },
    {
      value: 'Planta / Bioinstalación',
      label: tx('Planta / Bioinstalación', 'Plant / Bio-facility', 'Planta / Bioinstalação'),
    },
  ];

  const LATAM_COUNTRIES = [
    { value: 'Perú', label: tx('Perú', 'Peru', 'Peru') },
    { value: 'Colombia', label: tx('Colombia', 'Colombia', 'Colômbia') },
    { value: 'Brasil', label: tx('Brasil', 'Brazil', 'Brasil') },
    { value: 'Ecuador', label: tx('Ecuador', 'Ecuador', 'Equador') },
    { value: 'Chile', label: tx('Chile', 'Chile', 'Chile') },
    { value: 'México', label: tx('México', 'Mexico', 'México') },
    { value: 'Argentina', label: tx('Argentina', 'Argentina', 'Argentina') },
    { value: 'Bolivia', label: tx('Bolivia', 'Bolivia', 'Bolívia') },
    { value: 'Costa Rica', label: tx('Costa Rica', 'Costa Rica', 'Costa Rica') },
    { value: 'Uruguay', label: tx('Uruguay', 'Uruguay', 'Uruguai') },
    {
      value: 'Otro país LATAM / Global',
      label: tx('Otro país LATAM / Global', 'Other LATAM / Global Country', 'Outro país LATAM / Global'),
    },
  ];

  const ENV_BENEFITS = [
    {
      value: 'Conservación de Bosques y Amazonía',
      label: tx(
        'Conservación de Bosques y Amazonía',
        'Forest & Amazon Conservation',
        'Conservação de Florestas e Amazônia'
      ),
    },
    {
      value: 'Suelos y Agricultura Regenerativa',
      label: tx(
        'Suelos y Agricultura Regenerativa',
        'Soils & Regenerative Agriculture',
        'Solos e Agricultura Regenerativa'
      ),
    },
    {
      value: 'Agua y Tratamiento de Efluentes',
      label: tx(
        'Agua y Tratamiento de Efluentes',
        'Water & Effluent Treatment',
        'Água e Tratamento de Efluentes'
      ),
    },
    {
      value: 'Reducción de Gases de Efecto Invernadero (GEI)',
      label: tx(
        'Reducción de Gases de Efecto Invernadero (GEI)',
        'Greenhouse Gas (GHG) Reduction',
        'Redução de Gases de Efeito Estufa (GEE)'
      ),
    },
    {
      value: 'Biodiversidad y Ecosistemas Nativos',
      label: tx(
        'Biodiversidad y Ecosistemas Nativos',
        'Biodiversity & Native Ecosystems',
        'Biodiversidade e Ecossistemas Nativos'
      ),
    },
    {
      value: 'Valorización de Residuos Agroindustriales',
      label: tx(
        'Valorización de Residuos Agroindustriales',
        'Agro-industrial Waste Valorization',
        'Valorização de Resíduos Agroindustriais'
      ),
    },
    {
      value: 'Seguridad Alimentaria y Nutrición',
      label: tx(
        'Seguridad Alimentaria y Nutrición',
        'Food Security & Nutrition',
        'Segurança Alimentar e Nutrição'
      ),
    },
    {
      value: 'Transición Energética / Minería Sostenible',
      label: tx(
        'Transición Energética / Minería Sostenible',
        'Energy Transition / Sustainable Mining',
        'Transição Energética / Mineração Sustentável'
      ),
    },
  ];

  const TRL_OPTIONS = [
    {
      value: 'TRL 3 — Prueba de concepto experimental en laboratorio',
      label: tx(
        'TRL 3 — Prueba de concepto experimental en laboratorio',
        'TRL 3 — Experimental proof of concept in laboratory',
        'TRL 3 — Prova de conceito experimental em laboratório'
      ),
    },
    {
      value: 'TRL 4 — Tecnología validada en entorno de laboratorio',
      label: tx(
        'TRL 4 — Tecnología validada en entorno de laboratorio',
        'TRL 4 — Technology validated in laboratory environment',
        'TRL 4 — Tecnologia validada em ambiente de laboratório'
      ),
    },
    {
      value: 'TRL 5 — Validación funcional en entorno relevante (piloto inicial)',
      label: tx(
        'TRL 5 — Validación funcional en entorno relevante (piloto inicial)',
        'TRL 5 — Functional validation in relevant environment (initial pilot)',
        'TRL 5 — Validação funcional em ambiente relevante (piloto inicial)'
      ),
    },
    {
      value: 'TRL 6 — Prototipo demostrado en entorno relevante / campo',
      label: tx(
        'TRL 6 — Prototipo demostrado en entorno relevante / campo',
        'TRL 6 — Prototype demonstrated in relevant / field environment',
        'TRL 6 — Protótipo demonstrado em ambiente relevante / campo'
      ),
    },
    {
      value: 'TRL 7 — Demostración de sistema en entorno operativo real',
      label: tx(
        'TRL 7 — Demostración de sistema en entorno operativo real',
        'TRL 7 — System demonstration in real operational environment',
        'TRL 7 — Demonstração de sistema em ambiente operacional real'
      ),
    },
    {
      value: 'TRL 8 — Sistema completo, certificado y listo para escalar',
      label: tx(
        'TRL 8 — Sistema completo, certificado y listo para escalar',
        'TRL 8 — Complete system, certified and ready to scale',
        'TRL 8 — Sistema completo, certificado e pronto para escalar'
      ),
    },
    {
      value: 'TRL 9 — Tecnología comercial operando en el mercado',
      label: tx(
        'TRL 9 — Tecnología comercial operando en el mercado',
        'TRL 9 — Commercial technology operating in the market',
        'TRL 9 — Tecnologia comercial operando no mercado'
      ),
    },
  ];

  const IP_OPTIONS = [
    {
      value: 'Patente concedida (Oficina Nacional / PCT)',
      label: tx(
        'Patente concedida (Oficina Nacional / PCT)',
        'Granted patent (National Office / PCT)',
        'Patente concedida (Escritório Nacional / PCT)'
      ),
    },
    {
      value: 'Solicitud de patente en trámite (INDECOPI / SIC / INPI / PCT)',
      label: tx(
        'Solicitud de patente en trámite (INDECOPI / SIC / INPI / PCT)',
        'Patent application pending (INDECOPI / SIC / INPI / PCT)',
        'Pedido de patente em andamento (INDECOPI / SIC / INPI / PCT)'
      ),
    },
    {
      value: 'Secreto industrial resguardado',
      label: tx('Secreto industrial resguardado', 'Protected trade secret', 'Segredo industrial protegido'),
    },
    {
      value: 'Modelo de utilidad / Derecho de obtentor vegetal',
      label: tx(
        'Modelo de utilidad / Derecho de obtentor vegetal',
        'Utility model / Plant breeder’s right',
        'Modelo de utilidade / Direito de melhorista vegetal'
      ),
    },
    {
      value: 'Marca registrada / Software registrado',
      label: tx(
        'Marca registrada / Software registrado',
        'Registered trademark / Registered software',
        'Marca registrada / Software registrado'
      ),
    },
    {
      value: 'En evaluación — aún sin registro formal',
      label: tx(
        'En evaluación — aún sin registro formal',
        'Under evaluation — no formal registration yet',
        'Em avaliação — ainda sem registro formal'
      ),
    },
  ];

  const NAGOYA_OPTIONS = [
    {
      value: 'Cuenta con contrato o permiso de acceso (SERFOR / MINAM / Autoridad Nacional)',
      label: tx(
        'Cuenta con contrato o permiso de acceso (SERFOR / MINAM / Autoridad Nacional)',
        'Holds access contract or permit (SERFOR / MINAM / National Authority)',
        'Possui contrato ou permissão de acesso (SERFOR / MINAM / Autoridade Nacional)'
      ),
    },
    {
      value: 'En trámite regulatorio de acceso a recursos genéticos',
      label: tx(
        'En trámite regulatorio de acceso a recursos genéticos',
        'Genetic resource access permit currently in regulatory process',
        'Em trâmite regulatório de acesso a recursos genéticos'
      ),
    },
    {
      value: 'No aplica (no utiliza recursos genéticos o derivados nativos regulados)',
      label: tx(
        'No aplica (no utiliza recursos genéticos o derivados nativos regulados)',
        'Not applicable (does not use regulated native genetic resources or derivatives)',
        'Não se aplica (não utiliza recursos genéticos ou derivados nativos regulamentados)'
      ),
    },
  ];

  const COLLABORATION_OPTIONS = [
    {
      value: 'Piloto comercial / Validación en campo',
      label: tx(
        'Piloto comercial / Validación en campo',
        'Commercial pilot / Field validation',
        'Piloto comercial / Validação em campo'
      ),
    },
    {
      value: 'Licenciamiento de tecnología',
      label: tx(
        'Licenciamiento de tecnología',
        'Technology licensing',
        'Licenciamento de tecnologia'
      ),
    },
    {
      value: 'Venta directa / Suministro B2B',
      label: tx(
        'Venta directa / Suministro B2B',
        'Direct sale / B2B supply',
        'Venda direta / Fornecimento B2B'
      ),
    },
    {
      value: 'Co-desarrollo / Contrato de I+D+i',
      label: tx(
        'Co-desarrollo / Contrato de I+D+i',
        'Co-development / R&D&I contract',
        'Codesenvolvimento / Contrato de P&D&I'
      ),
    },
    {
      value: 'Joint Venture / Alianza estratégica',
      label: tx(
        'Joint Venture / Alianza estratégica',
        'Joint Venture / Strategic alliance',
        'Joint Venture / Aliança estratégica'
      ),
    },
  ];

  const TECH_ASSISTANCE_OPTIONS = [
    {
      value: 'Documentación y fichas técnicas',
      label: tx(
        'Documentación y fichas técnicas',
        'Documentation and technical datasheets',
        'Documentação e fichas técnicas'
      ),
    },
    {
      value: 'Envío de muestras / lotes piloto',
      label: tx(
        'Envío de muestras / lotes piloto',
        'Sample shipping / pilot batches',
        'Envio de amostras / lotes piloto'
      ),
    },
    {
      value: 'Capacitación y soporte técnico especializado',
      label: tx(
        'Capacitación y soporte técnico especializado',
        'Training and specialized technical support',
        'Capacitação e suporte técnico especializado'
      ),
    },
  ];

  const resolveLabel = (list, val) => list.find(o => o.value === val)?.label || val;

  const handleLogout = async () => {
    if (isSupabaseEnabled) await signOut();
    localStorage.removeItem('bhv_startup_user');
    setUserSession(null);
    navigate('/startups');
  };

  if (!userSession) {
    return (
      <div className="min-h-[70vh] bg-bio-cream py-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl border border-bio-navy/10 shadow-xl p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-bio-navy/10 text-bio-navy flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold text-bio-navy">
              {tx(
                'Espacio de Inscripción Tecnológica',
                'Technology Registration Workspace',
                'Espaço de Inscrição Tecnológica'
              )}
            </h1>
            <p className="text-xs sm:text-sm text-bio-textMuted leading-relaxed">
              {tx(
                'Inicia sesión desde el directorio de Startups para registrar tu ficha tecnológica y publicarla en el Marketplace BHV.',
                'Sign in from the Startups directory to register your technology sheet and publish it on the BHV Marketplace.',
                'Inicie sessão a partir do diretório de Startups para registrar sua ficha tecnológica e publicá-la no Marketplace BHV.'
              )}
            </p>
          </div>
          <Link
            to="/startups"
            className="inline-flex items-center justify-center w-full py-3 px-5 rounded-xl bg-bio-green hover:bg-bio-greenDark text-white font-extrabold text-xs uppercase tracking-wider transition-colors"
          >
            {tx(
              'Ir al Marketplace de Startups',
              'Go to Startups Marketplace',
              'Ir para o Marketplace de Startups'
            )}
          </Link>
        </div>
      </div>
    );
  }

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (formError) setFormError('');
  };

  const toggleMulti = (field, item) => {
    setForm(prev => {
      const list = prev[field] || [];
      const exists = list.includes(item);
      return {
        ...prev,
        [field]: exists ? list.filter(v => v !== item) : [...list, item],
      };
    });
    if (formError) setFormError('');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setFormError(
        tx(
          'La imagen supera los 4 MB. Sube una imagen JPG/PNG/WebP más ligera o pega un enlace.',
          'The image exceeds 4 MB. Upload a lighter JPG/PNG/WebP image or paste a direct link.',
          'A imagem excede 4 MB. Envie uma imagem JPG/PNG/WebP mais leve ou cole um link.'
        )
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm(prev => ({ ...prev, imagePreview: String(reader.result || '') }));
    };
    reader.readAsDataURL(file);
  };

  const handleAttachmentPick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setForm(prev => ({ ...prev, attachmentName: `${file.name} (${(file.size / 1024).toFixed(0)} KB)` }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!form.confidentialityAccepted) {
      setFormError(
        tx(
          'Debes confirmar la declaración de confidencialidad y secreto industrial antes de publicar.',
          'You must confirm the confidentiality and trade secret declaration before publishing.',
          'Você deve confirmar a declaração de confidencialidade e segredo industrial antes de publicar.'
        )
      );
      return;
    }
    if (!form.ownerName.trim() || !form.title.trim() || !form.shortSummary.trim() || !form.description.trim()) {
      setFormError(
        tx(
          'Completa los campos obligatorios de titularidad, título, resumen ejecutivo y descripción técnica.',
          'Please complete all required fields for ownership, title, executive summary, and technical description.',
          'Preencha os campos obrigatórios de titularidade, título, resumo executivo e descrição técnica.'
        )
      );
      return;
    }
    if (!form.category || !form.developedIn || !form.trlLevel || !form.ipStatus || !form.nagoyaStatus) {
      setFormError(
        tx(
          'Selecciona categoría, país de desarrollo, nivel TRL, propiedad intelectual y cumplimiento de biodiversidad.',
          'Please select category, country of development, TRL level, intellectual property, and biodiversity compliance.',
          'Selecione categoria, país de desenvolvimento, nível TRL, propriedade intelectual e conformidade de biodiversidade.'
        )
      );
      return;
    }
    if (form.techTypes.length === 0 || form.envBenefits.length === 0 || form.collaborationTypes.length === 0) {
      setFormError(
        tx(
          'Selecciona al menos un tipo de tecnología, un beneficio ambiental y un tipo de colaboración buscada.',
          'Please select at least one technology type, one environmental benefit, and one collaboration type sought.',
          'Selecione pelo menos um tipo de tecnologia, um benefício ambiental e um tipo de colaboração buscada.'
        )
      );
      return;
    }
    if (!form.summaryOfBenefits.trim()) {
      setFormError(
        tx(
          'Ingresa el resumen cuantificable de beneficios e impacto ambiental.',
          'Please enter the quantifiable summary of environmental benefits and impact.',
          'Insira o resumo quantificável de benefícios e impacto ambiental.'
        )
      );
      return;
    }
    if (!form.investmentSought) {
      setFormError(
        tx(
          'Indica si buscas levantar inversión actualmente (Sí o No).',
          'Please indicate whether you are currently raising investment (Yes or No).',
          'Indique se você busca captar investimento atualmente (Sim ou Não).'
        )
      );
      return;
    }

    setIsSubmitting(true);

    const resolvedImage =
      form.imagePreview ||
      form.imageUrl.trim() ||
      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80';

    const locCategory = resolveLabel(LATAM_CATEGORIES, form.category);
    const locCountry = resolveLabel(LATAM_COUNTRIES, form.developedIn);
    const locTrl = resolveLabel(TRL_OPTIONS, form.trlLevel);
    const locIp = resolveLabel(IP_OPTIONS, form.ipStatus);
    const locNagoya = resolveLabel(NAGOYA_OPTIONS, form.nagoyaStatus);
    const locTechTypes = form.techTypes.map(v => resolveLabel(TECH_TYPES, v));
    const locEnvBenefits = form.envBenefits.map(v => resolveLabel(ENV_BENEFITS, v));
    const locCollabTypes = form.collaborationTypes.map(v => resolveLabel(COLLABORATION_OPTIONS, v));
    const locTechAssistance = form.technicalAssistance.map(v => resolveLabel(TECH_ASSISTANCE_OPTIONS, v));

    const achievements = [
      form.technologyAppraisal.trim()
        ? `${tx('Validación', 'Validation', 'Validação')}: ${form.technologyAppraisal.trim()}`
        : null,
      `${tx('Propiedad Intelectual', 'Intellectual Property', 'Propriedade Intelectual')}: ${locIp}`,
      `${tx('Biodiversidad / Nagoya', 'Biodiversity / Nagoya', 'Biodiversidade / Nagoya')}: ${locNagoya}`,
      form.collaborationPartners.trim()
        ? `${tx('Aliados actuales', 'Current partners', 'Parceiros atuais')}: ${form.collaborationPartners.trim()}`
        : null,
    ].filter(Boolean);

    const payload = {
      ownerName: form.ownerName.trim(),
      title: form.title.trim(),
      shortSummary: form.shortSummary.trim(),
      description: form.description.trim(),
      category: locCategory,
      developedIn: locCountry,
      contactPerson: form.contactPerson.trim() || tx('Equipo Técnico', 'Technical Team', 'Equipe Técnica'),
      trlLevel: locTrl,
      stage:
        form.investmentSought === 'Yes'
          ? tx(
              `Buscando Inversión (${form.investmentAmount.trim() || 'Ronda Abierta'})`,
              `Raising Investment (${form.investmentAmount.trim() || 'Open Round'})`,
              `Buscando Investimento (${form.investmentAmount.trim() || 'Rodada Aberta'})`
            )
          : tx(
              `Disponible para ${locCollabTypes[0] || 'Transferencia'}`,
              `Available for ${locCollabTypes[0] || 'Tech Transfer'}`,
              `Disponível para ${locCollabTypes[0] || 'Transferência'}`
            ),
      summaryOfBenefits: form.summaryOfBenefits.trim(),
      technologyAppraisal: form.technologyAppraisal.trim(),
      ipStatus: locIp,
      achievements,
      website: form.website.trim(),
      whatsapp: form.whatsapp.trim(),
      image: resolvedImage,
      investmentSought: form.investmentSought,
      investmentAmount: form.investmentAmount.trim(),
      marketplaceMeta: {
        ownershipType: form.ownershipType,
        contactEmail: form.contactEmail.trim() || userSession.email,
        keywords: form.keywords.trim(),
        techTypes: locTechTypes,
        deployedIn: form.deployedIn.trim(),
        envBenefits: locEnvBenefits,
        collaborationPartners: form.collaborationPartners.trim(),
        ipStatus: locIp,
        nagoyaStatus: locNagoya,
        collaborationTypes: locCollabTypes,
        targetRegionsAndSectors: form.targetRegionsAndSectors.trim(),
        technicalAssistance: locTechAssistance,
        valueChainApplication: form.valueChainApplication.trim(),
        attachmentName: form.attachmentName,
        externalDocUrl: form.externalDocUrl.trim(),
      },
    };

    const result = await saveTechnologySubmission(payload, null);
    setIsSubmitting(false);

    if (result?.success) {
      setPublishedEntry(result.entry);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setFormError(
        tx(
          'No se pudo publicar la ficha tecnológica. Revisa los datos e inténtalo nuevamente.',
          'Could not publish the technology sheet. Please review your data and try again.',
          'Não foi possível publicar a ficha tecnológica. Revise os dados e tente novamente.'
        )
      );
    }
  };

  // Cálculo simple de progreso de los 6 bloques
  const completedBlocks = [
    form.confidentialityAccepted && form.ownerName.trim() && form.contactPerson.trim(),
    form.title.trim() && form.shortSummary.trim() && form.description.trim() && form.category && form.techTypes.length > 0,
    form.developedIn && form.deployedIn.trim(),
    form.envBenefits.length > 0 && form.summaryOfBenefits.trim(),
    form.trlLevel && form.ipStatus && form.nagoyaStatus,
    form.collaborationTypes.length > 0 && form.investmentSought,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20">
      {/* ── Top Dedicated Page Banner (NO Popup Modal) ── */}
      <div className="bg-gradient-to-r from-bio-navy via-bio-navyDeep to-bio-navyDark text-white border-b border-bio-green/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/startups"
              className="inline-flex items-center space-x-1.5 text-xs font-bold text-gray-300 hover:text-bio-neon transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>
                {tx(
                  'Volver al Marketplace de Tecnologías',
                  'Back to Technology Marketplace',
                  'Voltar ao Marketplace de Tecnologias'
                )}
              </span>
            </Link>

            <div className="flex items-center space-x-3">
              <div className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="font-semibold text-gray-200">{userSession.email}</span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-red-500/20 border border-white/15 text-xs font-bold text-gray-200 hover:text-red-200 flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{tx('Cerrar sesión', 'Sign out', 'Encerrar sessão')}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-2">
            <div className="space-y-2 max-w-3xl">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-bio-green/20 border border-bio-green/40 text-bio-neon text-[11px] font-mono font-black uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5" />
                <span>
                  {tx(
                    'Registro Oficial • Estándar WIPO GREEN adaptado a LATAM',
                    'Official Registration • WIPO GREEN Standard Adapted to LATAM',
                    'Registro Oficial • Padrão WIPO GREEN adaptado à América Latina'
                  )}
                </span>
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                {tx(
                  'Inscripción de Ficha Tecnológica',
                  'Technology Sheet Registration',
                  'Inscrição de Ficha Tecnológica'
                )}
              </h1>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {tx(
                  'Completa los 6 bloques técnicos y comerciales para publicar tu biotecnología o solución sostenible en el Marketplace de Biohub Venture y conectarla con corporativos, aliados de I+D e inversionistas de Latinoamérica.',
                  'Complete the 6 technical and commercial blocks to publish your biotechnology or sustainable solution on the Biohub Venture Marketplace and connect with corporates, R&D allies, and investors across Latin America.',
                  'Preencha os 6 blocos técnicos e comerciais para publicar sua biotecnologia ou solução sustentável no Marketplace da Biohub Venture e conectá-la com corporações, parceiros de P&D e investidores da América Latina.'
                )}
              </p>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-right flex-shrink-0">
              <span className="text-[10px] font-mono uppercase text-bio-neon font-black block">
                {tx('Progreso de Ficha', 'Sheet Progress', 'Progresso da Ficha')}
              </span>
              <span className="text-lg font-extrabold text-white">
                {tx(
                  `${completedBlocks} de 6 bloques listos`,
                  `${completedBlocks} of 6 blocks ready`,
                  `${completedBlocks} de 6 blocos prontos`
                )}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Workspace Content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {publishedEntry ? (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl border-2 border-bio-green shadow-xl p-8 sm:p-10 text-center space-y-6 animate-fadeIn">
            <div className="w-16 h-16 rounded-2xl bg-bio-green/15 text-bio-green flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-mono font-black uppercase">
                {tx(
                  'Publicada en el Marketplace BHV',
                  'Published on the BHV Marketplace',
                  'Publicada no Marketplace BHV'
                )}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-bio-navy">
                {tx(
                  '¡Tu ficha tecnológica ya está en línea!',
                  'Your technology sheet is now live!',
                  'Sua ficha tecnológica já está online!'
                )}
              </h2>
              <p className="text-xs sm:text-sm text-bio-textMuted leading-relaxed">
                <strong>{publishedEntry.name}</strong> — <em>"{publishedEntry.tagline}"</em>{' '}
                {tx(
                  'fue registrada exitosamente y ya aparece en el catálogo público para empresas e inversionistas.',
                  'has been successfully registered and now appears in the public catalog for corporates and investors.',
                  'foi registrada com sucesso e já aparece no catálogo público para empresas e investidores.'
                )}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/startups')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-bio-green hover:bg-bio-greenDark text-white font-extrabold text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-md transition-all cursor-pointer"
              >
                <span>
                  {tx(
                    'Ver publicada en el Marketplace',
                    'View published on the Marketplace',
                    'Ver publicada no Marketplace'
                  )}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setForm(INITIAL_EMPTY_FORM);
                  setPublishedEntry(null);
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-bio-cream hover:bg-bio-paper text-bio-navy font-extrabold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                {tx(
                  'Inscribir otra tecnología',
                  'Register another technology',
                  'Inscrever outra tecnologia'
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* ── LEFT COLUMN (8 cols): Clean Empty 6-Block Form ── */}
            <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-6">
              {formError && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs font-bold flex items-start space-x-2.5">
                  <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              {/* BLOQUE 1: CONFIDENCIALIDAD & TITULARIDAD */}
              <section className="bg-white rounded-3xl border border-gray-200 shadow-xs p-6 sm:p-7 space-y-5">
                <div className="border-b border-gray-100 pb-3">
                  <span className="text-[10px] font-mono font-black uppercase text-bio-green tracking-wider block">
                    {tx(
                      'BLOQUE 1 DE 6 • SALVAGUARDA DE PI & CONTACTO',
                      'BLOCK 1 OF 6 • IP SAFEGUARD & CONTACT',
                      'BLOCO 1 DE 6 • SALVAGUARDA DE PI & CONTATO'
                    )}
                  </span>
                  <h2 className="text-lg font-extrabold text-bio-navy">
                    {tx(
                      'Declaración de Secreto Industrial y Titularidad',
                      'Trade Secret Declaration & Ownership',
                      'Declaração de Segredo Industrial e Titularidade'
                    )}
                  </h2>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs space-y-2">
                  <p className="font-extrabold text-amber-900 flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    <span>
                      {tx(
                        'Importante: No divulgues información confidencial no protegida',
                        'Important: Do not disclose unprotected confidential information',
                        'Importante: Não divulgue informações confidenciais desprotegidas'
                      )}
                    </span>
                  </p>
                  <p className="text-[11px] text-amber-900 leading-relaxed">
                    {tx(
                      'Esta ficha es de acceso público en el Marketplace. La divulgación en línea de fórmulas, cepas específicas o parámetros críticos antes de ingresar una solicitud ante ',
                      'This sheet is publicly accessible on the Marketplace. Online disclosure of formulas, specific strains, or critical parameters prior to filing an application before ',
                      'Esta ficha é de acesso público no Marketplace. A divulgação online de fórmulas, cepas específicas ou parâmetros críticos antes de protocolar um pedido junto ao '
                    )}
                    <strong>
                      {tx(
                        'INDECOPI, SIC, INPI u oficinas nacionales / PCT',
                        'INDECOPI, SIC, INPI, or national / PCT offices',
                        'INDECOPI, SIC, INPI ou escritórios nacionais / PCT'
                      )}
                    </strong>
                    {tx(
                      ' puede afectar el requisito de novedad para obtener una patente. Describe el ',
                      ' may affect the novelty requirement for obtaining a patent. Describe ',
                      ' pode afetar o requisito de novidade para obter uma patente. Descreva '
                    )}
                    <em>{tx('qué logra', 'what your technology achieves', 'o que sua tecnologia alcança')}</em>
                    {tx(' tu tecnología, no el ', ', not the ', ', não o ')}
                    <em>{tx('secreto industrial', 'trade secret', 'segredo industrial')}</em>
                    {tx(' de cómo replicarla.', ' of how to replicate it.', ' de como replicá-la.')}
                  </p>
                  <label className="flex items-start space-x-2.5 pt-2 cursor-pointer font-bold text-amber-950">
                    <input
                      type="checkbox"
                      checked={form.confidentialityAccepted}
                      onChange={(e) => updateField('confidentialityAccepted', e.target.checked)}
                      className="mt-0.5 rounded border-amber-400 text-bio-green focus:ring-bio-green"
                    />
                    <span>
                      {tx(
                        'Confirmo que la información ingresada es pública/comercial y no expone secretos industriales sin protección. *',
                        'I confirm that the submitted information is public/commercial and does not expose unprotected trade secrets. *',
                        'Confirmo que as informações inseridas são públicas/comerciais e não expõem segredos industriais sem proteção. *'
                      )}
                    </span>
                  </label>
                </div>

                <div className="space-y-2 text-xs">
                  <label className="block font-bold text-bio-navy">
                    {tx(
                      '¿Subes esta tecnología como titular directo o en representación de otra entidad (ej. OTRI universitaria / centro I+D)? *',
                      'Are you submitting this technology as a direct owner or on behalf of another entity (e.g. university TTO / R&D center)? *',
                      'Você envia esta tecnologia como titular direto ou representando outra entidade (ex.: NIT universitário / centro de P&D)? *'
                    )}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      {
                        id: 'direct',
                        label: tx(
                          'Soy parte de la Startup / Titular directo',
                          'I am part of the Startup / Direct owner',
                          'Faço parte da Startup / Titular direto'
                        ),
                      },
                      {
                        id: 'representative',
                        label: tx(
                          'Represento a una Universidad / Centro I+D / Tercero',
                          'I represent a University / R&D Center / Third party',
                          'Represento uma Universidade / Centro de P&D / Terceiro'
                        ),
                      },
                    ].map(opt => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateField('ownershipType', opt.id)}
                        className={`p-3 rounded-xl border text-left font-bold transition-all cursor-pointer ${
                          form.ownershipType === opt.id
                            ? 'bg-bio-navy text-white border-bio-navy'
                            : 'bg-gray-50 text-bio-navy border-gray-200 hover:border-bio-navy/30'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Nombre de la Startup / Entidad Titular *',
                        'Startup / Owner Entity Name *',
                        'Nome da Startup / Entidade Titular *'
                      )}
                    </label>
                    <input
                      type="text"
                      value={form.ownerName}
                      onChange={(e) => updateField('ownerName', e.target.value)}
                      placeholder={tx('Ej. Amazonia BioLabs S.A.C.', 'e.g. Amazonia BioLabs Inc.', 'Ex.: Amazonia BioLabs Ltda.')}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Responsable de Contacto Comercial *',
                        'Commercial Contact Lead *',
                        'Responsável pelo Contato Comercial *'
                      )}
                    </label>
                    <input
                      type="text"
                      value={form.contactPerson}
                      onChange={(e) => updateField('contactPerson', e.target.value)}
                      placeholder={tx(
                        'Ej. Dra. Valeria Rojas (CEO / Investigadora)',
                        'e.g. Dr. Valeria Rojas (CEO / Lead Researcher)',
                        'Ex.: Dra. Valeria Rojas (CEO / Pesquisadora)'
                      )}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Correo de Contacto para Oportunidades',
                        'Contact Email for Opportunities',
                        'E-mail de Contato para Oportunidades'
                      )}
                    </label>
                    <input
                      type="email"
                      value={form.contactEmail}
                      onChange={(e) => updateField('contactEmail', e.target.value)}
                      placeholder={tx('contacto@tustartup.bio', 'contact@yourstartup.bio', 'contato@suastartup.bio')}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'WhatsApp Corporativo (con código de país)',
                        'Corporate WhatsApp (with country code)',
                        'WhatsApp Corporativo (com código do país)'
                      )}
                    </label>
                    <input
                      type="text"
                      value={form.whatsapp}
                      onChange={(e) => updateField('whatsapp', e.target.value)}
                      placeholder={tx('Ej. +51 999 888 777', 'e.g. +51 999 888 777', 'Ex.: +55 11 99988-7766')}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Sitio Web o LinkedIn de la Startup',
                        'Startup Website or LinkedIn',
                        'Site ou LinkedIn da Startup'
                      )}
                    </label>
                    <input
                      type="text"
                      value={form.website}
                      onChange={(e) => updateField('website', e.target.value)}
                      placeholder={tx('https://www.tustartup.bio', 'https://www.yourstartup.bio', 'https://www.suastartup.bio')}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                    />
                  </div>
                </div>
              </section>

              {/* BLOQUE 2: CARACTERÍSTICAS DE LA TECNOLOGÍA */}
              <section className="bg-white rounded-3xl border border-gray-200 shadow-xs p-6 sm:p-7 space-y-5">
                <div className="border-b border-gray-100 pb-3">
                  <span className="text-[10px] font-mono font-black uppercase text-bio-green tracking-wider block">
                    {tx(
                      'BLOQUE 2 DE 6 • FICHA TÉCNICA PRINCIPAL',
                      'BLOCK 2 OF 6 • MAIN TECHNICAL DATASHEET',
                      'BLOCO 2 DE 6 • FICHA TÉCNICA PRINCIPAL'
                    )}
                  </span>
                  <h2 className="text-lg font-extrabold text-bio-navy">
                    {tx(
                      'Identificación y Características de la Tecnología',
                      'Technology Identification & Characteristics',
                      'Identificação e Características da Tecnologia'
                    )}
                  </h2>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Título Comercial de la Tecnología *',
                        'Commercial Title of the Technology *',
                        'Título Comercial da Tecnologia *'
                      )}
                    </label>
                    <input
                      type="text"
                      maxLength={200}
                      value={form.title}
                      onChange={(e) => updateField('title', e.target.value)}
                      placeholder={tx(
                        'Ej. Biopesticida foliar a base de endófitos amazónicos para control de roya en café y cacao',
                        'e.g. Foliar biopesticide based on Amazonian endophytes for rust control in coffee and cacao',
                        'Ex.: Biopesticida foliar à base de endófitos amazônicos para controle de ferrugem em café e cacau'
                      )}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Resumen Ejecutivo (máx. 500 caracteres — visible en tarjeta del Marketplace) *',
                        'Executive Summary (max 500 characters — displayed on Marketplace card) *',
                        'Resumo Executivo (máx. 500 caracteres — visível no card do Marketplace) *'
                      )}
                    </label>
                    <textarea
                      rows={2}
                      maxLength={500}
                      value={form.shortSummary}
                      onChange={(e) => updateField('shortSummary', e.target.value)}
                      placeholder={tx(
                        'Síntesis clara en 1 o 2 oraciones del problema que resuelve y su propuesta diferencial...',
                        'Clear 1–2 sentence synthesis of the problem solved and its unique value proposition...',
                        'Síntese clara em 1 ou 2 frases do problema que resolve e sua proposta diferencial...'
                      )}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-medium text-bio-navy leading-relaxed"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Descripción Detallada de la Solución *',
                        'Detailed Description of the Solution *',
                        'Descrição Detalhada da Solução *'
                      )}
                    </label>
                    <textarea
                      rows={4}
                      maxLength={4000}
                      value={form.description}
                      onChange={(e) => updateField('description', e.target.value)}
                      placeholder={tx(
                        'Describe el funcionamiento, ventajas competitivas frente a alternativas convencionales y casos de uso...',
                        'Describe how it works, competitive advantages over conventional alternatives, and use cases...',
                        'Descreva o funcionamento, vantagens competitivas frente a alternativas convencionais e casos de uso...'
                      )}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-medium text-bio-navy leading-relaxed"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx(
                          'Categoría de Bioeconomía LATAM *',
                          'LATAM Bioeconomy Category *',
                          'Categoria de Bioeconomia LATAM *'
                        )}
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) => updateField('category', e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                      >
                        <option value="">
                          {tx('Selecciona una categoría...', 'Select a category...', 'Selecione uma categoria...')}
                        </option>
                        {LATAM_CATEGORIES.map(c => (
                          <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx(
                          'Palabras Clave (separadas por comas)',
                          'Keywords (comma-separated)',
                          'Palavras-chave (separadas por vírgulas)'
                        )}
                      </label>
                      <input
                        type="text"
                        value={form.keywords}
                        onChange={(e) => updateField('keywords', e.target.value)}
                        placeholder={tx(
                          'Ej. biocontrol, cacao, microbioma, bioinsumos',
                          'e.g. biocontrol, cacao, microbiome, bio-inputs',
                          'Ex.: biocontrole, cacau, microbioma, bioinsumos'
                        )}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1.5">
                      {tx(
                        'Tipo de Tecnología (selecciona uno o más) *',
                        'Technology Type (select one or more) *',
                        'Tipo de Tecnologia (selecione um ou mais) *'
                      )}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {TECH_TYPES.map(t => {
                        const active = form.techTypes.includes(t.value);
                        return (
                          <button
                            key={t.value}
                            type="button"
                            onClick={() => toggleMulti('techTypes', t.value)}
                            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                              active
                                ? 'bg-bio-green text-white border-bio-green shadow-2xs'
                                : 'bg-gray-50 text-bio-navy/80 border-gray-200 hover:border-bio-green/50'
                            }`}
                          >
                            {active ? '✓ ' : ''}{t.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Subida de Imagen Principal */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx(
                          'Subir Imagen de la Tecnología (JPG, PNG, WebP)',
                          'Upload Technology Image (JPG, PNG, WebP)',
                          'Enviar Imagem da Tecnologia (JPG, PNG, WebP)'
                        )}
                      </label>
                      <label className="flex items-center justify-center space-x-2 w-full px-3.5 py-2.5 rounded-xl border-2 border-dashed border-bio-green/40 hover:border-bio-green bg-bio-green/5 text-bio-greenDark font-bold cursor-pointer transition-colors">
                        <Upload className="w-4 h-4" />
                        <span>
                          {form.imagePreview
                            ? tx('Cambiar imagen cargada', 'Change uploaded image', 'Alterar imagem carregada')
                            : tx('Seleccionar archivo de imagen', 'Select image file', 'Selecionar arquivo de imagem')}
                        </span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx(
                          'O pegar enlace directo de imagen (opcional)',
                          'Or paste direct image URL (optional)',
                          'Ou colar link direto da imagem (opcional)'
                        )}
                      </label>
                      <input
                        type="text"
                        value={form.imageUrl}
                        onChange={(e) => updateField('imageUrl', e.target.value)}
                        placeholder="https://..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* BLOQUE 3: ORIGEN, DESPLIEGUE Y VALIDACIÓN */}
              <section className="bg-white rounded-3xl border border-gray-200 shadow-xs p-6 sm:p-7 space-y-5">
                <div className="border-b border-gray-100 pb-3">
                  <span className="text-[10px] font-mono font-black uppercase text-bio-green tracking-wider block">
                    {tx(
                      'BLOQUE 3 DE 6 • TERRITORIO & VALIDACIÓN EXTERNA',
                      'BLOCK 3 OF 6 • TERRITORY & EXTERNAL VALIDATION',
                      'BLOCO 3 DE 6 • TERRITÓRIO & VALIDAÇÃO EXTERNA'
                    )}
                  </span>
                  <h2 className="text-lg font-extrabold text-bio-navy">
                    {tx(
                      'Origen Geográfico y Certificaciones',
                      'Geographic Origin & Certifications',
                      'Origem Geográfica e Certificações'
                    )}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'País donde se desarrolló la tecnología *',
                        'Country where the technology was developed *',
                        'País onde a tecnologia foi desenvolvida *'
                      )}
                    </label>
                    <select
                      value={form.developedIn}
                      onChange={(e) => updateField('developedIn', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                    >
                      <option value="">
                        {tx('Selecciona país...', 'Select country...', 'Selecione o país...')}
                      </option>
                      {LATAM_COUNTRIES.map(c => (
                        <option key={c.value} value={c.value}>{c.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Países donde opera o busca desplegarse *',
                        'Countries where it operates or seeks deployment *',
                        'Países onde opera ou busca implantar-se *'
                      )}
                    </label>
                    <input
                      type="text"
                      value={form.deployedIn}
                      onChange={(e) => updateField('deployedIn', e.target.value)}
                      placeholder={tx(
                        'Ej. Perú, Colombia, Ecuador y Brasil',
                        'e.g. Peru, Colombia, Ecuador, and Brazil',
                        'Ex.: Peru, Colômbia, Equador e Brasil'
                      )}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Evaluación Técnica, Registros Regulatorios o Reconocimientos',
                        'Technical Appraisal, Regulatory Registrations, or Awards',
                        'Avaliação Técnica, Registros Regulatórios ou Reconhecimentos'
                      )}
                    </label>
                    <textarea
                      rows={2}
                      maxLength={500}
                      value={form.technologyAppraisal}
                      onChange={(e) => updateField('technologyAppraisal', e.target.value)}
                      placeholder={tx(
                        'Indica si cuenta con ensayos en CITEs/universidades, registro SENASA/DIGESA/INVIMA/ANVISA, fondos ProInnóvate/CORFO o normas ISO...',
                        'Indicate if backed by university/CITE trials, SENASA/DIGESA/INVIMA/ANVISA registrations, ProInnóvate/CORFO grants, or ISO standards...',
                        'Indique se possui ensaios em universidades/centros de pesquisa, registro ANVISA/MAPA/SENASA/INVIMA, editais de fomento ou normas ISO...'
                      )}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-medium text-bio-navy"
                    />
                  </div>
                </div>
              </section>

              {/* BLOQUE 4: BENEFICIOS AMBIENTALES */}
              <section className="bg-white rounded-3xl border border-gray-200 shadow-xs p-6 sm:p-7 space-y-5">
                <div className="border-b border-gray-100 pb-3">
                  <span className="text-[10px] font-mono font-black uppercase text-bio-green tracking-wider block">
                    {tx(
                      'BLOQUE 4 DE 6 • SOSTENIBILIDAD & BIOECONOMÍA',
                      'BLOCK 4 OF 6 • SUSTAINABILITY & BIOECONOMY',
                      'BLOCO 4 DE 6 • SUSTENTABILIDADE & BIOECONOMIA'
                    )}
                  </span>
                  <h2 className="text-lg font-extrabold text-bio-navy">
                    {tx(
                      'Beneficios Ambientales y Métricas de Impacto',
                      'Environmental Benefits & Impact Metrics',
                      'Benefícios Ambientais e Métricas de Impacto'
                    )}
                  </h2>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-bio-navy mb-1.5">
                      {tx(
                        'Principales áreas de beneficio ambiental (selecciona las que apliquen) *',
                        'Primary environmental benefit areas (select all that apply) *',
                        'Principais áreas de benefício ambiental (selecione as que se aplicam) *'
                      )}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {ENV_BENEFITS.map(b => {
                        const active = form.envBenefits.includes(b.value);
                        return (
                          <button
                            key={b.value}
                            type="button"
                            onClick={() => toggleMulti('envBenefits', b.value)}
                            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                              active
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-gray-50 text-bio-navy/80 border-gray-200 hover:border-emerald-400'
                            }`}
                          >
                            {active ? '✓ ' : ''}{b.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Resumen Cuantificable de Beneficios Ambientales / Productivos *',
                        'Quantifiable Summary of Environmental / Productive Benefits *',
                        'Resumo Quantificável de Benefícios Ambientais / Produtivos *'
                      )}
                    </label>
                    <textarea
                      rows={2}
                      maxLength={400}
                      value={form.summaryOfBenefits}
                      onChange={(e) => updateField('summaryOfBenefits', e.target.value)}
                      placeholder={tx(
                        'Ej. Sustituye 60% de fungicidas químicos, recupera microbiota del suelo en 90 días y reduce costos por hectárea en 25%...',
                        'e.g. Replaces 60% of chemical fungicides, restores soil microbiota within 90 days, and cuts per-hectare costs by 25%...',
                        'Ex.: Substitui 60% de fungicidas químicos, recupera a microbiota do solo em 90 dias e reduz custos por hectare em 25%...'
                      )}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-medium text-bio-navy"
                    />
                  </div>
                </div>
              </section>

              {/* BLOQUE 5: MADUREZ (TRL), PI & PROTOCOLO DE NAGOYA */}
              <section className="bg-white rounded-3xl border border-gray-200 shadow-xs p-6 sm:p-7 space-y-5">
                <div className="border-b border-gray-100 pb-3">
                  <span className="text-[10px] font-mono font-black uppercase text-bio-green tracking-wider block">
                    {tx(
                      'BLOQUE 5 DE 6 • MADUREZ, PROPIEDAD INTELECTUAL & BIODIVERSIDAD',
                      'BLOCK 5 OF 6 • MATURITY, INTELLECTUAL PROPERTY & BIODIVERSITY',
                      'BLOCO 5 DE 6 • MATURIDADE, PROPRIEDADE INTELECTUAL & BIODIVERSIDADE'
                    )}
                  </span>
                  <h2 className="text-lg font-extrabold text-bio-navy">
                    {tx(
                      'Desarrollo Tecnológico (TRL), PI y Recursos Genéticos',
                      'Technology Readiness (TRL), IP & Genetic Resources',
                      'Desenvolvimento Tecnológico (TRL), PI e Recursos Genéticos'
                    )}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="sm:col-span-2">
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Nivel de Madurez Tecnológica (TRL) *',
                        'Technology Readiness Level (TRL) *',
                        'Nível de Maturidade Tecnológica (TRL) *'
                      )}
                    </label>
                    <select
                      value={form.trlLevel}
                      onChange={(e) => updateField('trlLevel', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                    >
                      <option value="">
                        {tx('Selecciona etapa TRL...', 'Select TRL stage...', 'Selecione o estágio TRL...')}
                      </option>
                      {TRL_OPTIONS.map(t => (
                        <option key={t.value} value={t.value}>{t.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Estado de Propiedad Intelectual *',
                        'Intellectual Property Status *',
                        'Status de Propriedade Intelectual *'
                      )}
                    </label>
                    <select
                      value={form.ipStatus}
                      onChange={(e) => updateField('ipStatus', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                    >
                      <option value="">
                        {tx('Selecciona estado de PI...', 'Select IP status...', 'Selecione o status de PI...')}
                      </option>
                      {IP_OPTIONS.map(ip => (
                        <option key={ip.value} value={ip.value}>{ip.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Acceso a Recursos Genéticos (Nagoya / Decisión 391) *',
                        'Access to Genetic Resources (Nagoya / Decision 391) *',
                        'Acesso a Recursos Genéticos (Nagoya / Decisão 391) *'
                      )}
                    </label>
                    <select
                      value={form.nagoyaStatus}
                      onChange={(e) => updateField('nagoyaStatus', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                    >
                      <option value="">
                        {tx('Selecciona cumplimiento...', 'Select compliance status...', 'Selecione a conformidade...')}
                      </option>
                      {NAGOYA_OPTIONS.map(n => (
                        <option key={n.value} value={n.value}>{n.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Aliados Actuales (Universidades, Empresas Piloto, Cooperativas o Fondos)',
                        'Current Partners (Universities, Pilot Companies, Cooperatives, or Funds)',
                        'Parceiros Atuais (Universidades, Empresas-Piloto, Cooperativas ou Fundos)'
                      )}
                    </label>
                    <input
                      type="text"
                      value={form.collaborationPartners}
                      onChange={(e) => updateField('collaborationPartners', e.target.value)}
                      placeholder={tx(
                        'Ej. Piloto con Cooperativa Agraria San Martín y validación molecular con universidad local',
                        'e.g. Pilot with San Martín Agrarian Cooperative and molecular validation with local university',
                        'Ex.: Piloto com Cooperativa Agrária San Martín e validação molecular com universidade local'
                      )}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                    />
                  </div>
                </div>
              </section>

              {/* BLOQUE 6: OPORTUNIDADES DE NEGOCIO, INVERSIÓN Y ADJUNTOS */}
              <section className="bg-white rounded-3xl border border-gray-200 shadow-xs p-6 sm:p-7 space-y-5">
                <div className="border-b border-gray-100 pb-3">
                  <span className="text-[10px] font-mono font-black uppercase text-bio-green tracking-wider block">
                    {tx(
                      'BLOQUE 6 DE 6 • TRANSFERENCIA COMERCIAL & CAPITAL',
                      'BLOCK 6 OF 6 • COMMERCIAL TRANSFER & CAPITAL',
                      'BLOCO 6 DE 6 • TRANSFERÊNCIA COMERCIAL & CAPITAL'
                    )}
                  </span>
                  <h2 className="text-lg font-extrabold text-bio-navy">
                    {tx(
                      'Oportunidades de Negocio, Inversión y Adjuntos',
                      'Business Opportunities, Investment & Attachments',
                      'Oportunidades de Negócio, Investimento e Anexos'
                    )}
                  </h2>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-bio-navy mb-1.5">
                      {tx(
                        'Tipo de colaboración comercial o tecnológica buscada *',
                        'Type of commercial or technological collaboration sought *',
                        'Tipo de colaboração comercial ou tecnológica buscada *'
                      )}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {COLLABORATION_OPTIONS.map(c => {
                        const active = form.collaborationTypes.includes(c.value);
                        return (
                          <button
                            key={c.value}
                            type="button"
                            onClick={() => toggleMulti('collaborationTypes', c.value)}
                            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                              active
                                ? 'bg-bio-navy text-white border-bio-navy'
                                : 'bg-gray-50 text-bio-navy/80 border-gray-200 hover:border-bio-navy/40'
                            }`}
                          >
                            {active ? '✓ ' : ''}{c.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx(
                          'Sectores Industriales o Regiones Objetivo',
                          'Target Industrial Sectors or Regions',
                          'Setores Industriais ou Regiões-Alvo'
                        )}
                      </label>
                      <input
                        type="text"
                        value={form.targetRegionsAndSectors}
                        onChange={(e) => updateField('targetRegionsAndSectors', e.target.value)}
                        placeholder={tx(
                          'Ej. Agroexportadoras de cacao/café en Comunidad Andina',
                          'e.g. Cacao/coffee agro-exporters across the Andean region',
                          'Ex.: Agroexportadoras de cacau/café na região Andina e Amazônica'
                        )}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx(
                          'Rol en la Cadena de Valor',
                          'Role in the Value Chain',
                          'Papel na Cadeia de Valor'
                        )}
                      </label>
                      <input
                        type="text"
                        value={form.valueChainApplication}
                        onChange={(e) => updateField('valueChainApplication', e.target.value)}
                        placeholder={tx(
                          'Ej. Producción primaria agrícola / Post-cosecha',
                          'e.g. Primary agricultural production / Post-harvest',
                          'Ex.: Produção primária agrícola / Pós-colheita'
                        )}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1.5">
                      {tx(
                        'Asistencia técnica disponible para el adoptante',
                        'Technical assistance available for adopters',
                        'Assistência técnica disponível para o adotante'
                      )}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {TECH_ASSISTANCE_OPTIONS.map(a => {
                        const active = form.technicalAssistance.includes(a.value);
                        return (
                          <button
                            key={a.value}
                            type="button"
                            onClick={() => toggleMulti('technicalAssistance', a.value)}
                            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                              active
                                ? 'bg-bio-green/15 text-bio-greenDark border-bio-green'
                                : 'bg-gray-50 text-bio-navy/80 border-gray-200 hover:border-bio-green/40'
                            }`}
                          >
                            {active ? '✓ ' : ''}{a.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end pt-1">
                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx(
                          '¿Buscas levantar inversión de capital actualmente? *',
                          'Are you currently raising equity investment? *',
                          'Você busca captar investimento de capital atualmente? *'
                        )}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { val: 'Yes', label: tx('Sí, ronda abierta', 'Yes, open round', 'Sim, rodada aberta') },
                          { val: 'No', label: tx('No por ahora', 'Not right now', 'Não por enquanto') },
                        ].map(opt => (
                          <button
                            key={opt.val}
                            type="button"
                            onClick={() => updateField('investmentSought', opt.val)}
                            className={`py-2.5 rounded-xl font-extrabold border transition-colors cursor-pointer ${
                              form.investmentSought === opt.val
                                ? 'bg-bio-green text-white border-bio-green'
                                : 'bg-gray-50 text-bio-navy border-gray-200'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {form.investmentSought === 'Yes' && (
                      <div>
                        <label className="block font-bold text-bio-navy mb-1">
                          {tx(
                            'Ticket Buscado y Etapa (Pre-Seed / Seed)',
                            'Target Ticket & Stage (Pre-Seed / Seed)',
                            'Ticket Buscado e Estágio (Pre-Seed / Seed)'
                          )}
                        </label>
                        <input
                          type="text"
                          value={form.investmentAmount}
                          onChange={(e) => updateField('investmentAmount', e.target.value)}
                          placeholder={tx('Ej. USD $120,000 (Pre-Seed)', 'e.g. USD $120,000 (Pre-Seed)', 'Ex.: USD $120,000 (Pre-Seed)')}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                        />
                      </div>
                    )}
                  </div>

                  {/* Material Adicional No Confidencial */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx(
                          'Adjuntar Brochure Público / One-Pager (PDF, PPT, DOC)',
                          'Attach Public Brochure / One-Pager (PDF, PPT, DOC)',
                          'Anexar Brochura Pública / One-Pager (PDF, PPT, DOC)'
                        )}
                      </label>
                      <label className="flex items-center justify-center space-x-2 w-full px-3.5 py-2.5 rounded-xl border border-gray-200 hover:border-bio-navy/40 bg-gray-50 text-bio-navy font-bold cursor-pointer transition-colors">
                        <FileText className="w-4 h-4 text-bio-green" />
                        <span className="truncate">
                          {form.attachmentName ||
                            tx(
                              'Seleccionar documento no confidencial',
                              'Select non-confidential document',
                              'Selecionar documento não confidencial'
                            )}
                        </span>
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx,.ppt,.pptx"
                          onChange={handleAttachmentPick}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx(
                          'Enlace a Video Demo o Deck Público (opcional)',
                          'Link to Demo Video or Public Deck (optional)',
                          'Link para Vídeo Demo ou Deck Público (opcional)'
                        )}
                      </label>
                      <input
                        type="text"
                        value={form.externalDocUrl}
                        onChange={(e) => updateField('externalDocUrl', e.target.value)}
                        placeholder={tx(
                          'https://youtube.com/... o Google Drive público',
                          'https://youtube.com/... or public Google Drive',
                          'https://youtube.com/... ou Google Drive público'
                        )}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green bg-gray-50/50 font-semibold text-bio-navy"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Bar */}
                <div className="pt-5 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-[11px] text-bio-textMuted">
                    {tx(
                      'Al publicar, la ficha aparecerá inmediatamente en el catálogo web de ',
                      'Upon publishing, the technology sheet will immediately appear in the public catalog at ',
                      'Ao publicar, a ficha aparecerá imediatamente no catálogo web em '
                    )}
                    <strong>/startups</strong>.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-bio-green hover:bg-bio-greenDark text-white font-extrabold text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-lg transition-all cursor-pointer disabled:opacity-60"
                  >
                    <Sparkles className="w-4 h-4 text-bio-neon" />
                    <span>
                      {isSubmitting
                        ? tx('Publicando Ficha...', 'Publishing Sheet...', 'Publicando Ficha...')
                        : tx(
                            'Publicar Ficha en el Marketplace',
                            'Publish Sheet to Marketplace',
                            'Publicar Ficha no Marketplace'
                          )}
                    </span>
                  </button>
                </div>
              </section>
            </form>

            {/* ── RIGHT COLUMN (4 cols): Live Marketplace Card Preview ── */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-5 py-3.5 bg-bio-navy text-white flex items-center justify-between">
                  <span className="text-[11px] font-mono font-black uppercase tracking-wider text-bio-neon">
                    {tx(
                      'Vista Previa en Marketplace',
                      'Marketplace Live Preview',
                      'Pré-visualização no Marketplace'
                    )}
                  </span>
                  <span className="text-[10px] text-gray-300">
                    {tx('Tiempo real', 'Real time', 'Tempo real')}
                  </span>
                </div>

                <div className="h-44 bg-gray-100 relative flex items-center justify-center overflow-hidden">
                  {form.imagePreview || form.imageUrl.trim() ? (
                    <img
                      src={form.imagePreview || form.imageUrl.trim()}
                      alt={tx('Vista previa', 'Preview', 'Pré-visualização')}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center text-gray-400 space-y-1 p-4">
                      <ImageIcon className="w-8 h-8 mx-auto opacity-60" />
                      <p className="text-[11px] font-semibold">
                        {tx('Tu imagen aparecerá aquí', 'Your image will appear here', 'Sua imagem aparecerá aqui')}
                      </p>
                    </div>
                  )}

                  {form.developedIn && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-xl bg-black/60 backdrop-blur-xs text-white text-[11px] font-bold flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-bio-neon" />
                      <span>{resolveLabel(LATAM_COUNTRIES, form.developedIn)}</span>
                    </span>
                  )}
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-bio-green/15 text-bio-greenDark text-[10px] font-extrabold">
                      {form.category
                        ? resolveLabel(LATAM_CATEGORIES, form.category)
                        : tx('Categoría por definir', 'Category TBD', 'Categoria a definir')}
                    </span>
                    {form.trlLevel && (
                      <span className="px-2.5 py-0.5 rounded-full bg-bio-cream text-bio-navy text-[10px] font-bold">
                        {resolveLabel(TRL_OPTIONS, form.trlLevel).split('—')[0].trim()}
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-bio-greenDark">
                      {form.ownerName || tx('Nombre de tu Startup', 'Your Startup Name', 'Nome da sua Startup')}
                    </p>
                    <h3 className="text-base font-extrabold text-bio-navy leading-snug mt-0.5">
                      {form.title || tx('Título comercial de tu tecnología', 'Commercial title of your technology', 'Título comercial da sua tecnologia')}
                    </h3>
                  </div>

                  <p className="text-xs text-bio-textMuted line-clamp-3 leading-relaxed">
                    {form.shortSummary ||
                      tx(
                        'A medida que completes el formulario, aquí verás cómo se presentará tu solución ante empresas e inversionistas en el Marketplace.',
                        'As you fill out the form, you will see how your solution will be presented to corporates and investors on the Marketplace.',
                        'À medida que você preencher o formulário, verá aqui como sua solução será apresentada a empresas e investidores no Marketplace.'
                      )}
                  </p>

                  {form.envBenefits.length > 0 && (
                    <div className="pt-2 border-t border-gray-100 flex flex-wrap gap-1">
                      {form.envBenefits.slice(0, 3).map(b => (
                        <span key={b} className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                          {resolveLabel(ENV_BENEFITS, b)}
                        </span>
                      ))}
                    </div>
                  )}

                  {form.collaborationTypes.length > 0 && (
                    <div className="pt-2 border-t border-gray-100 text-[11px] text-bio-navy">
                      <span className="font-extrabold block text-[10px] uppercase text-gray-400">
                        {tx('Busca:', 'Seeking:', 'Busca:')}
                      </span>
                      <span className="font-semibold">
                        {form.collaborationTypes.map(c => resolveLabel(COLLABORATION_OPTIONS, c)).join(' • ')}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-bio-cream/80 border border-bio-navy/10 text-[11px] text-bio-navy space-y-1.5">
                <div className="flex items-center space-x-1.5 font-extrabold">
                  <ShieldCheck className="w-4 h-4 text-bio-green" />
                  <span>
                    {tx(
                      'Adaptación Regional LATAM',
                      'LATAM Regional Adaptation',
                      'Adaptação Regional LATAM'
                    )}
                  </span>
                </div>
                <p className="text-bio-textMuted leading-relaxed">
                  {tx(
                    'A diferencia del formulario en inglés de WIPO GREEN, esta ficha integra cumplimiento del ',
                    'Unlike the standard WIPO GREEN form, this datasheet integrates compliance with the ',
                    'Diferentemente do formulário padrão do WIPO GREEN, esta ficha integra conformidade com o '
                  )}
                  <strong>
                    {tx(
                      'Protocolo de Nagoya / Decisión Andina 391',
                      'Nagoya Protocol / Andean Decision 391',
                      'Protocolo de Nagoya / Decisão Andina 391'
                    )}
                  </strong>
                  {tx(
                    ', registros sanitarios regionales y contacto directo B2B para Latinoamérica.',
                    ', regional sanitary registrations, and direct B2B contact for Latin America.',
                    ', registros sanitários regionais e contato direto B2B para a América Latina.'
                  )}
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
