import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X, CheckCircle2, ArrowRight, ExternalLink, ShieldCheck,
  Award, Sparkles, FileText, Download, Copy, Check, MessageCircle,
  Calendar, Lock, Clock, ArrowLeft, Lightbulb, Globe
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function StartupPortal({ isOpen, onClose, startup, userSession }) {
  const { tx } = useLanguage();
  const navigate = useNavigate();

  const isApplicant = userSession?.role === 'applicant';
  const role = isApplicant ? 'applicant' : 'alumni';

  const [activeTab, setActiveTab] = useState(isApplicant ? 'status' : 'cert');
  const [applicantStep, setApplicantStep] = useState(1);
  const [isDiagnosticCompleted, setIsDiagnosticCompleted] = useState(false);
  const [isApplicationSubmitted, setIsApplicationSubmitted] = useState(false);
  const [previewAdmittedList, setPreviewAdmittedList] = useState(false);

  const [quizActive, setQuizActive] = useState(false);
  const [quizStep, setQuizStep] = useState(1);
  const [copiedGuide, setCopiedGuide] = useState(false);

  const [diagnosticData, setDiagnosticData] = useState({
    challengeId: 2,
    customChallengeName: '',
    needIdx: 0,
    customNeed: '',
    impactIdx: 0,
    customImpact: '',
    maturityIdx: 1,
  });

  useEffect(() => {
    setActiveTab(isApplicant ? 'status' : 'cert');
  }, [isApplicant]);

  if (!isOpen) return null;

  const challenges = [
    { id: 1, number: '#01', name: tx('Beneficio Compartido y Trazabilidad', 'Benefit-Sharing & Traceability', 'Repartição de Benefícios e Rastreabilidade'), desc: tx('Protocolo de Nagoya, blockchain y reparto justo.', 'Nagoya Protocol, blockchain, and fair benefit-sharing.', 'Protocolo de Nagoya, blockchain e repartição justa.'), market: 'USD 2.5B' },
    { id: 2, number: '#02', name: tx('Bioinsumos y Biofertilizantes', 'Bio-inputs & Biofertilizers', 'Bioinsumos e Biofertilizantes'), desc: tx('Microorganismos nativos para regenerar suelos y sustituir químicos.', 'Native microorganisms to regenerate soils and replace chemicals.', 'Microrganismos nativos para regenerar solos e substituir químicos.'), market: 'USD 4.8B' },
    { id: 3, number: '#03', name: tx('Alimentos del Futuro', 'Future Foods', 'Alimentos do Futuro'), desc: tx('Superfoods, ingredientes funcionales y proteínas bio.', 'Superfoods, functional ingredients, and bio-proteins.', 'Superfoods, ingredientes funcionais e proteínas bio.'), market: 'USD 6.1B' },
    { id: 4, number: '#04', name: tx('Salud Humana & Moléculas Bioactivas', 'Human Health & Bioactive Molecules', 'Saúde Humana & Moléculas Bioativas'), desc: tx('Fitofármacos y principios activos de la biodiversidad.', 'Phytopharmaceuticals and active compounds from biodiversity.', 'Fitofármacos e princípios ativos da biodiversidade.'), market: 'USD 12.0B' },
    { id: 5, number: '#05', name: tx('Biotecnología para la Salud Animal', 'Animal Health Biotechnology', 'Biotecnologia para a Saúde Animal'), desc: tx('Probióticos y aditivos naturales para acuicultura y ganadería.', 'Probiotics and natural additives for aquaculture and livestock.', 'Probióticos e aditivos naturais para aquicultura e pecuária.'), market: 'USD 3.2B' },
    { id: 6, number: '#06', name: tx('Tecnologías para la Biodiversidad', 'Biodiversity Technologies', 'Tecnologias para a Biodiversidade'), desc: tx('eDNA, bioacústica, sensores e IoT para monitoreo ambiental.', 'eDNA, bioacoustics, sensors, and IoT for environmental monitoring.', 'eDNA, bioacústica, sensores e IoT para monitoramento ambiental.'), market: 'USD 1.8B' },
    { id: 7, number: '#07', name: tx('Bioeconomía Circular', 'Circular Bioeconomy', 'Bioeconomia Circular'), desc: tx('Bioplásticos, biochar y empaques de residuos agrícolas.', 'Bioplastics, biochar, and agricultural waste packaging.', 'Bioplásticos, biochar e embalagens de resíduos agrícolas.'), market: 'USD 5.5B' },
    { id: 8, number: '#08', name: tx('Turismo Regenerativo', 'Regenerative Tourism', 'Turismo Regenerativo'), desc: tx('Plataformas de conservación y turismo de ciencia.', 'Conservation platforms and science tourism.', 'Plataformas de conservação e turismo científico.'), market: 'USD 1.2B' },
    { id: 9, number: '#09', name: tx('Inteligencia Artificial Aplicada a Biología', 'AI Applied to Biology', 'Inteligência Artificial Aplicada à Biologia'), desc: tx('Modelos predictivos de enzimas y rutas metabólicas.', 'Predictive models for enzymes and metabolic pathways.', 'Modelos preditivos de enzimas e rotas metabólicas.'), market: 'USD 8.4B' },
    { id: 10, number: '#10', name: tx('Financiamiento e Inversión Verde', 'Green Finance & Investment', 'Financiamento e Investimento Verde'), desc: tx('Tokenización de créditos y bonos de biodiversidad.', 'Tokenized credits and biodiversity bonds.', 'Tokenização de créditos e títulos de biodiversidade.'), market: 'USD 9.0B' },
    { id: 'other', number: '✨', name: tx('Otro Desafío / Nueva Línea Biotecnológica', 'Other Challenge / New Biotech Line', 'Outro Desafio / Nova Linha Biotecnológica'), desc: tx('Línea innovadora no categorizada en los 10 pilares anteriores.', 'Innovative line outside the 10 core pillars.', 'Linha inovadora fora dos 10 pilares principais.'), market: tx('Oportunidad Emergente', 'Emerging Opportunity', 'Oportunidade Emergente') },
  ];

  const needOptions = [
    tx('Degradación de suelos agrícolas, pérdida de fertilidad y uso excesivo de fertilizantes químicos sintéticos.', 'Agricultural soil degradation, fertility loss, and overuse of synthetic chemical fertilizers.', 'Degradação de solos agrícolas, perda de fertilidade e uso excessivo de fertilizantes químicos sintéticos.'),
    tx('Falta de procesamiento local y pérdida de valor agregado en biomasa y frutos amazónicos.', 'Lack of local processing and value loss in Amazonian biomass and native fruits.', 'Falta de processamento local e perda de valor agregado em biomassa e frutos amazônicos.'),
    tx('Necesidad de diagnósticos rápidos, moléculas bioactivas y salud accesible en zonas tropicales.', 'Need for rapid diagnostics, bioactive molecules, and accessible healthcare in tropical regions.', 'Necessidade de diagnósticos rápidos, moléculas bioativas e saúde acessível em regiões tropicais.'),
    tx('Brechas de trazabilidad, cumplimiento de Nagoya y medición verificable de biodiversidad.', 'Gaps in traceability, Nagoya compliance, and verifiable biodiversity measurement.', 'Lacunas de rastreabilidade, conformidade com Nagoya e medição verificável de biodiversidade.'),
  ];

  const impactOptions = [
    tx('Regeneración y recuperación de suelos amazónicos sustituyendo insumos fósiles por consorcios biológicos.', 'Regeneration of Amazonian soils by replacing fossil inputs with biological consortia.', 'Regeneração de solos amazônicos substituindo insumos fósseis por consórcios biológicos.'),
    tx('Valorización sostenible de recursos nativos con reparto justo de beneficios a comunidades locales.', 'Sustainable valorization of native resources with fair benefit-sharing for local communities.', 'Valorização sustentável de recursos nativos com repartição justa de benefícios às comunidades locais.'),
    tx('Descarbonización y economía circular transformando residuos agroindustriales en biomateriales.', 'Decarbonization and circular economy by turning agro-industrial waste into biomaterials.', 'Descarbonização e economia circular transformando resíduos agroindustriais em biomateriais.'),
    tx('Innovación en salud humana o animal reduciendo antibióticos y costos de diagnóstico.', 'Human or animal health innovation reducing antibiotic use and diagnostic costs.', 'Inovação em saúde humana ou animal reduzindo antibióticos e custos de diagnóstico.'),
  ];

  const maturityOptions = [
    tx('Fase 1 (TRL 1-2 / CRL 1-2): Concepto Científico & Descubrimiento Inicial.', 'Phase 1 (TRL 1-2 / CRL 1-2): Scientific Concept & Early Discovery.', 'Fase 1 (TRL 1-2 / CRL 1-2): Conceito Científico & Descoberta Inicial.'),
    tx('Fase 2 (TRL 3-4 / CRL 3-4): Prueba de Concepto en Laboratorio & Validación de Propuesta.', 'Phase 2 (TRL 3-4 / CRL 3-4): Laboratory Proof of Concept & Value Validation.', 'Fase 2 (TRL 3-4 / CRL 3-4): Prova de Conceito em Laboratório & Validação de Proposta.'),
    tx('Fase 3 (TRL 5-6 / CRL 5-6): Prototipo en Entorno Relevante & Primeros Pilotos.', 'Phase 3 (TRL 5-6 / CRL 5-6): Relevant-Environment Prototype & Early Pilots.', 'Fase 3 (TRL 5-6 / CRL 5-6): Protótipo em Ambiente Relevante & Primeiros Pilotos.'),
    tx('Fase 4 (TRL 7+ / CRL 7+): Sistema Operacional & Tracción Comercial Activa.', 'Phase 4 (TRL 7+ / CRL 7+): Operational System & Active Commercial Traction.', 'Fase 4 (TRL 7+ / CRL 7+): Sistema Operacional & Tração Comercial Ativa.'),
  ];

  const currentChallenge =
    diagnosticData.challengeId === 'other'
      ? {
          name: diagnosticData.customChallengeName || tx('Línea de Innovación Biotecnológica Abierta', 'Open Biotech Innovation Line', 'Linha de Inovação Biotecnológica Aberta'),
          market: tx('Oportunidad Emergente', 'Emerging Opportunity', 'Oportunidade Emergente'),
          number: '✨',
        }
      : challenges.find((c) => c.id === diagnosticData.challengeId) || challenges[1];

  const resolvedNeed = diagnosticData.customNeed || needOptions[diagnosticData.needIdx];
  const resolvedImpact = diagnosticData.customImpact || impactOptions[diagnosticData.impactIdx];
  const resolvedMaturity = maturityOptions[diagnosticData.maturityIdx];

  const displayName =
    isApplicant
      ? tx('Mi Proyecto / Startup Biotecnológica', 'My Biotech Project / Startup', 'Meu Projeto / Startup Biotecnológica')
      : startup?.name || userSession?.startupName || 'BioStartup';

  const displayCountry = startup?.country || tx('Perú', 'Peru', 'Peru');

  const handleCopyGuide = () => {
    const guideText = tx(
      `=== FICHA GUÍA DE POSTULACIÓN - COHORTE 2027-I ===
Desafío: ${currentChallenge.number} ${currentChallenge.name} (${currentChallenge.market})
Problema: ${resolvedNeed}
Impacto: ${resolvedImpact}
Madurez: ${resolvedMaturity}`,
      `=== APPLICATION GUIDE SHEET - COHORT 2027-I ===
Challenge: ${currentChallenge.number} ${currentChallenge.name} (${currentChallenge.market})
Problem: ${resolvedNeed}
Impact: ${resolvedImpact}
Readiness: ${resolvedMaturity}`,
      `=== FICHA GUIA DE CANDIDATURA - COORTE 2027-I ===
Desafio: ${currentChallenge.number} ${currentChallenge.name} (${currentChallenge.market})
Problema: ${resolvedNeed}
Impacto: ${resolvedImpact}
Maturidade: ${resolvedMaturity}`
    );
    navigator.clipboard.writeText(guideText);
    setCopiedGuide(true);
    setTimeout(() => setCopiedGuide(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-bio-navyDeep/85 backdrop-blur-md animate-fadeIn overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-3xl max-w-5xl w-full my-auto shadow-2xl border border-bio-green/30 overflow-hidden flex flex-col max-h-[92vh]">
        {/* 1. HEADER */}
        <div className="bg-gradient-to-r from-bio-navy via-bio-navyDeep to-bio-navyDark text-white p-5 sm:p-7 border-b border-bio-green/20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-bio-neon/20 border border-bio-neon/40 text-bio-neon flex items-center justify-center font-extrabold text-sm">
                {displayName.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-black uppercase tracking-wider bg-bio-neon text-bio-navyDark">
                    {role === 'alumni'
                      ? tx('🎓 ESPACIO ALUMNI GRADUADO', '🎓 GRADUATED ALUMNI SPACE', '🎓 ESPAÇO ALUMNI GRADUADO')
                      : tx('📝 ONBOARDING DE POSTULACIÓN 2027-I', '📝 2027-I APPLICATION ONBOARDING', '📝 ONBOARDING DE CANDIDATURA 2027-I')}
                  </span>
                  <span className="text-xs text-gray-300 font-bold">{displayCountry}</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-white truncate leading-tight mt-0.5">
                  {displayName}
                </h1>
              </div>
            </div>

            <div className="flex items-center space-x-3 self-end sm:self-auto">
              <div className="hidden sm:flex items-center space-x-2 bg-white/10 px-3 py-1.5 rounded-xl border border-white/15 text-xs text-gray-200">
                <span className="w-2 h-2 rounded-full bg-bio-neon animate-pulse" />
                <span>
                  {role === 'alumni'
                    ? tx('Certificación BHV Activa', 'Active BHV Certification', 'Certificação BHV Ativa')
                    : tx('Pre-registro Abierto', 'Pre-registration Open', 'Pré-registro Aberto')}
                </span>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label={tx('Cerrar portal', 'Close portal', 'Fechar portal')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-white/10 text-xs">
            {role === 'alumni' ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate('/portal-startup');
                }}
                className="px-4 py-2 rounded-xl bg-bio-green text-white font-extrabold flex items-center space-x-1.5 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>
                  {tx('Ir a Inscribir Ficha Tecnológica →', 'Go to Technology Sheet Registration →', 'Ir para Inscrição de Ficha Tecnológica →')}
                </span>
              </button>
            ) : (
              <>
                <button
                  onClick={() => setActiveTab('status')}
                  className={`px-3.5 py-1.5 rounded-xl font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                    activeTab === 'status' ? 'bg-white text-bio-navy font-extrabold shadow-sm' : 'text-gray-300 hover:bg-white/10'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-bio-green" />
                  <span>{tx('Ruta de Postulación (4 Pasos)', 'Application Path (4 Steps)', 'Rota de Candidatura (4 Passos)')}</span>
                </button>

                <button
                  onClick={() => setActiveTab('bases')}
                  className={`px-3.5 py-1.5 rounded-xl font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                    activeTab === 'bases' ? 'bg-white text-bio-navy font-extrabold shadow-sm' : 'text-gray-300 hover:bg-white/10'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5 text-bio-green" />
                  <span>{tx('Cronograma & Bases Oficiales', 'Schedule & Official Rules', 'Cronograma & Regulamento Oficial')}</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* 2. BODY */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1 bg-bio-cream/40 space-y-6">
          {role === 'applicant' && activeTab === 'status' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Stepper Header Bar */}
              <div className="bg-white p-6 sm:p-7 rounded-3xl border border-bio-navy/10 shadow-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono font-black uppercase text-bio-greenDark tracking-wider block">
                      {tx('RUTA DE ADMISIÓN • COHORTE 2027-I', 'ADMISSION PATH • COHORT 2027-I', 'ROTA DE ADMISSÃO • COORTE 2027-I')}
                    </span>
                    <h3 className="text-lg font-extrabold text-bio-navy">
                      {tx('Paso a Paso para Ingresar al Bootcamp', 'Step-by-Step Guide to Join the Bootcamp', 'Passo a Passo para Ingressar no Bootcamp')}
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-bio-green/15 text-bio-greenDark text-xs font-mono font-black border border-bio-green/30">
                    {tx('Lista de Espera Abierta · Primer Semestre 2027', 'Waitlist Open · First Half 2027', 'Lista de Espera Aberta · Primeiro Semestre 2027')}
                  </span>
                </div>

                {/* 4 Steps */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setApplicantStep(1)}
                    className={`p-3.5 rounded-2xl text-left space-y-1 transition-all cursor-pointer border ${
                      applicantStep === 1
                        ? 'bg-bio-green/15 border-2 border-bio-green shadow-sm'
                        : isDiagnosticCompleted
                          ? 'bg-emerald-50 border-emerald-200'
                          : 'bg-white border-bio-navy/10 hover:border-bio-green/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-black text-bio-greenDark">01</span>
                      {isDiagnosticCompleted ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Lightbulb className="w-4 h-4 text-bio-green" />}
                    </div>
                    <h5 className="text-xs font-extrabold text-bio-navy">{tx('1. Desafíos & Idea', '1. Challenges & Idea', '1. Desafios & Ideia')}</h5>
                    <p className="text-[11px] text-bio-textMuted">{tx('Alineamiento de propuesta.', 'Proposal alignment.', 'Alinhamento da proposta.')}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setApplicantStep(2)}
                    className={`p-3.5 rounded-2xl text-left space-y-1 transition-all cursor-pointer border ${
                      applicantStep === 2
                        ? 'bg-bio-green/15 border-2 border-bio-green shadow-sm'
                        : isApplicationSubmitted
                          ? 'bg-emerald-50 border-emerald-200'
                          : 'bg-white border-bio-navy/10 hover:border-bio-green/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-black text-bio-greenDark">02</span>
                      {isApplicationSubmitted ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <FileText className="w-4 h-4 text-bio-green" />}
                    </div>
                    <h5 className="text-xs font-extrabold text-bio-navy">{tx('2. Lista de Espera', '2. Official Waitlist', '2. Lista de Espera')}</h5>
                    <p className="text-[11px] text-bio-textMuted">{tx('Formulario oficial.', 'Official pre-registration.', 'Formulário oficial.')}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setApplicantStep(3)}
                    className={`p-3.5 rounded-2xl text-left space-y-1 transition-all cursor-pointer border ${
                      applicantStep === 3
                        ? 'bg-bio-navy text-white border-2 border-bio-navy shadow-sm'
                        : 'bg-bio-paper/60 border-bio-navy/10 hover:border-bio-navy/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-mono font-black ${applicantStep === 3 ? 'text-bio-neon' : 'text-bio-navy/50'}`}>03</span>
                      <Lock className={`w-4 h-4 ${applicantStep === 3 ? 'text-bio-neon' : 'text-gray-400'}`} />
                    </div>
                    <h5 className={`text-xs font-extrabold ${applicantStep === 3 ? 'text-white' : 'text-bio-navy'}`}>{tx('3. Comité Científico', '3. Scientific Committee', '3. Comitê Científico')}</h5>
                    <p className={`text-[11px] ${applicantStep === 3 ? 'text-gray-300' : 'text-bio-textMuted'}`}>{tx('Evaluación técnica.', 'Technical review.', 'Avaliação técnica.')}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setApplicantStep(4)}
                    className={`p-3.5 rounded-2xl text-left space-y-1 transition-all cursor-pointer border ${
                      applicantStep === 4
                        ? 'bg-bio-navy text-white border-2 border-bio-navy shadow-sm'
                        : 'bg-bio-paper/60 border-bio-navy/10 hover:border-bio-navy/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-mono font-black ${applicantStep === 4 ? 'text-bio-neon' : 'text-bio-navy/50'}`}>04</span>
                      <Award className={`w-4 h-4 ${applicantStep === 4 ? 'text-bio-neon' : 'text-gray-400'}`} />
                    </div>
                    <h5 className={`text-xs font-extrabold ${applicantStep === 4 ? 'text-white' : 'text-bio-navy'}`}>{tx('4. Selección Oficial', '4. Official Selection', '4. Seleção Oficial')}</h5>
                    <p className={`text-[11px] ${applicantStep === 4 ? 'text-gray-300' : 'text-bio-textMuted'}`}>{tx('Publicación 2027-I.', '2027-I announcement.', 'Publicação 2027-I.')}</p>
                  </button>
                </div>
              </div>

              {/* STEP 1 DETAIL */}
              {applicantStep === 1 && (
                <div className="p-6 sm:p-8 rounded-3xl bg-white border border-bio-navy/10 shadow-sm space-y-6 animate-fadeIn">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-bio-navy/10">
                    <div className="flex items-center space-x-2.5">
                      <Lightbulb className="w-5 h-5 text-bio-green" />
                      <h4 className="text-base font-extrabold text-bio-navy">
                        {tx('Paso 1: Clarificación de Idea & 10 Desafíos Amazónicos', 'Step 1: Idea Alignment & 10 Amazonian Challenges', 'Passo 1: Alinhamento de Ideia & 10 Desafios Amazônicos')}
                      </h4>
                    </div>
                    {isDiagnosticCompleted && (
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-black border bg-emerald-50 text-emerald-700 border-emerald-300">
                        ✓ {tx('Ficha Guía Generada', 'Guide Sheet Ready', 'Ficha Guia Gerada')}
                      </span>
                    )}
                  </div>

                  {!quizActive && !isDiagnosticCompleted ? (
                    <div className="space-y-4">
                      <p className="text-xs sm:text-sm text-bio-textMuted leading-relaxed">
                        {tx(
                          'Este diagnóstico interactivo te ayudará a identificar en qué desafío amazónico postular, estructurar tu impacto regenerativo y generar tu Ficha Guía antes de registrarte en la lista de espera oficial.',
                          'This interactive diagnostic helps you identify which Amazonian challenge best fits your startup, structure your regenerative impact, and generate an Application Guide Sheet before joining the official waitlist.',
                          'Este diagnóstico interativo ajudará você a identificar em qual desafio amazônico postular, estruturar seu impacto regenerativo e gerar sua Ficha Guia antes de entrar na lista de espera oficial.'
                        )}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                        <div className="p-4 rounded-2xl bg-bio-cream border border-bio-navy/10 space-y-1">
                          <span className="font-mono font-black text-bio-greenDark text-[10px] block">{tx('PILARES BHV', 'BHV PILLARS', 'PILARES BHV')}</span>
                          <strong className="text-bio-navy block">{tx('10 Desafíos Amazónicos', '10 Amazonian Challenges', '10 Desafios Amazônicos')}</strong>
                          <span className="text-[11px] text-bio-textMuted">{tx('O línea biotecnológica abierta.', 'Or open biotech innovation line.', 'Ou linha biotecnológica aberta.')}</span>
                        </div>
                        <div className="p-4 rounded-2xl bg-bio-cream border border-bio-navy/10 space-y-1">
                          <span className="font-mono font-black text-bio-greenDark text-[10px] block">{tx('NECESIDAD & IMPACTO', 'NEED & IMPACT', 'NECESSIDADE & IMPACTO')}</span>
                          <strong className="text-bio-navy block">{tx('Problema Real & Propuesta', 'Real Problem & Value', 'Problema Real & Proposta')}</strong>
                          <span className="text-[11px] text-bio-textMuted">{tx('Sostenibilidad y valorización.', 'Sustainability and valorization.', 'Sustentabilidade e valorização.')}</span>
                        </div>
                        <div className="p-4 rounded-2xl bg-bio-cream border border-bio-navy/10 space-y-1">
                          <span className="font-mono font-black text-bio-greenDark text-[10px] block">{tx('MADUREZ DUAL', 'DUAL READINESS', 'MATURIDADE DUAL')}</span>
                          <strong className="text-bio-navy block">{tx('Nivel TRL / CRL', 'TRL / CRL Level', 'Nível TRL / CRL')}</strong>
                          <span className="text-[11px] text-bio-textMuted">{tx('Tecnología y validación comercial.', 'Technology and commercial validation.', 'Tecnologia e validação comercial.')}</span>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => setQuizActive(true)}
                          className="px-8 py-3.5 rounded-2xl bg-bio-green hover:bg-bio-greenDark text-white font-extrabold text-xs sm:text-sm flex items-center space-x-2 transition-all shadow-md cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4 text-bio-neon" />
                          <span>{tx('Iniciar Cuestionario de Alineamiento (4 Preguntas)', 'Start Alignment Questionnaire (4 Questions)', 'Iniciar Questionário de Alinhamento (4 Perguntas)')}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : quizActive ? (
                    <div className="space-y-5 animate-fadeIn">
                      <div className="flex items-center justify-between text-xs pb-2 border-b border-bio-navy/10">
                        <span className="font-mono font-black uppercase text-bio-green tracking-wider">
                          {tx(`Pregunta ${quizStep} de 4`, `Question ${quizStep} of 4`, `Pergunta ${quizStep} de 4`)}
                        </span>
                      </div>

                      {quizStep === 1 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[320px] overflow-y-auto pr-1">
                          {challenges.map((ch) => {
                            const selected = diagnosticData.challengeId === ch.id;
                            return (
                              <div
                                key={ch.id}
                                onClick={() => setDiagnosticData({ ...diagnosticData, challengeId: ch.id })}
                                className={`p-3 rounded-2xl border-2 cursor-pointer transition-all text-xs ${
                                  selected ? 'border-bio-green bg-bio-green/10' : 'border-bio-navy/10 bg-white hover:border-bio-navy/30'
                                }`}
                              >
                                <strong className="text-bio-navy block">{ch.number} {ch.name}</strong>
                                <p className="text-[11px] text-bio-textMuted">{ch.desc}</p>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {quizStep === 2 && (
                        <div className="space-y-2">
                          {needOptions.map((opt, idx) => (
                            <div
                              key={idx}
                              onClick={() => setDiagnosticData({ ...diagnosticData, needIdx: idx })}
                              className={`p-3 rounded-2xl border-2 cursor-pointer text-xs font-semibold ${
                                diagnosticData.needIdx === idx ? 'border-bio-green bg-bio-green/10 text-bio-navy' : 'border-bio-navy/10 bg-white text-bio-navy'
                              }`}
                            >
                              {opt}
                            </div>
                          ))}
                        </div>
                      )}

                      {quizStep === 3 && (
                        <div className="space-y-2">
                          {impactOptions.map((opt, idx) => (
                            <div
                              key={idx}
                              onClick={() => setDiagnosticData({ ...diagnosticData, impactIdx: idx })}
                              className={`p-3 rounded-2xl border-2 cursor-pointer text-xs font-semibold ${
                                diagnosticData.impactIdx === idx ? 'border-bio-green bg-bio-green/10 text-bio-navy' : 'border-bio-navy/10 bg-white text-bio-navy'
                              }`}
                            >
                              {opt}
                            </div>
                          ))}
                        </div>
                      )}

                      {quizStep === 4 && (
                        <div className="space-y-2">
                          {maturityOptions.map((opt, idx) => (
                            <div
                              key={idx}
                              onClick={() => setDiagnosticData({ ...diagnosticData, maturityIdx: idx })}
                              className={`p-3 rounded-2xl border-2 cursor-pointer text-xs font-semibold ${
                                diagnosticData.maturityIdx === idx ? 'border-bio-green bg-bio-green/10 text-bio-navy' : 'border-bio-navy/10 bg-white text-bio-navy'
                              }`}
                            >
                              {opt}
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-3 border-t border-bio-navy/10">
                        <button
                          type="button"
                          onClick={() => (quizStep > 1 ? setQuizStep(quizStep - 1) : setQuizActive(false))}
                          className="px-4 py-2 rounded-xl text-xs font-bold text-bio-navy hover:bg-bio-cream flex items-center space-x-1 cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>{tx('Atrás', 'Back', 'Voltar')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (quizStep < 4) setQuizStep(quizStep + 1);
                            else {
                              setQuizActive(false);
                              setIsDiagnosticCompleted(true);
                            }
                          }}
                          className="px-6 py-2.5 rounded-xl bg-bio-green hover:bg-bio-greenDark text-white text-xs font-extrabold cursor-pointer"
                        >
                          {quizStep < 4
                            ? tx('Siguiente →', 'Next →', 'Próximo →')
                            : tx('Generar Ficha Guía →', 'Generate Guide Sheet →', 'Gerar Ficha Guia →')}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5 animate-fadeIn">
                      <div className="p-6 rounded-3xl bg-gradient-to-br from-bio-navy via-bio-navyDeep to-bio-navyDark text-white border-2 border-bio-green space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3">
                          <span className="text-xs font-mono font-black uppercase text-bio-neon">
                            {tx('FICHA GUÍA DE POSTULACIÓN GENERADA', 'APPLICATION GUIDE SHEET GENERATED', 'FICHA GUIA DE CANDIDATURA GERADA')}
                          </span>
                          <button
                            type="button"
                            onClick={handleCopyGuide}
                            className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer"
                          >
                            {copiedGuide ? <Check className="w-3.5 h-3.5 text-bio-neon" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedGuide ? tx('¡Copiada!', 'Copied!', 'Copiada!') : tx('Copiar resumen', 'Copy summary', 'Copiar resumo')}</span>
                          </button>
                        </div>

                        <div className="space-y-2 text-xs text-gray-200">
                          <p><strong className="text-white">{tx('Desafío:', 'Challenge:', 'Desafio:')} </strong>{currentChallenge.number} {currentChallenge.name}</p>
                          <p><strong className="text-white">{tx('Problema:', 'Problem:', 'Problema:')} </strong>{resolvedNeed}</p>
                          <p><strong className="text-white">{tx('Impacto:', 'Impact:', 'Impacto:')} </strong>{resolvedImpact}</p>
                          <p><strong className="text-white">{tx('Madurez:', 'Readiness:', 'Maturidade:')} </strong>{resolvedMaturity}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setQuizActive(true);
                            setQuizStep(1);
                          }}
                          className="text-xs font-bold text-bio-navy hover:underline cursor-pointer"
                        >
                          {tx('Editar respuestas', 'Edit answers', 'Editar respostas')}
                        </button>
                        <button
                          type="button"
                          onClick={() => setApplicantStep(2)}
                          className="px-6 py-3 rounded-2xl bg-bio-green hover:bg-bio-greenDark text-white text-xs font-extrabold flex items-center space-x-2 cursor-pointer"
                        >
                          <span>{tx('Continuar al Paso 2 (Lista de Espera)', 'Continue to Step 2 (Waitlist)', 'Continuar para o Passo 2 (Lista de Espera)')}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 2 DETAIL */}
              {applicantStep === 2 && (
                <div className="p-6 sm:p-8 rounded-3xl bg-white border border-bio-navy/10 shadow-sm space-y-5 animate-fadeIn">
                  <div className="flex items-center space-x-2.5 text-bio-navy">
                    <FileText className="w-5 h-5 text-bio-green" />
                    <h4 className="text-base font-extrabold">
                      {tx('Paso 2: Pre-registro Oficial Cohorte 2027-I', 'Step 2: Official Cohort 2027-I Pre-registration', 'Passo 2: Pré-registro Oficial Coorte 2027-I')}
                    </h4>
                  </div>

                  <p className="text-xs sm:text-sm text-bio-textMuted leading-relaxed">
                    {tx(
                      'Completa el formulario oficial de lista de espera para asegurar acceso prioritario cuando abra la convocatoria del Primer Semestre 2027.',
                      'Complete the official waitlist form to secure priority access when the First Half 2027 call opens.',
                      'Preencha o formulário oficial da lista de espera para garantir acesso prioritário quando abrir a chamada do Primeiro Semestre de 2027.'
                    )}
                  </p>

                  <div className="p-5 rounded-2xl bg-bio-cream border border-bio-navy/10 space-y-2 text-xs text-bio-navy font-medium">
                    <div className="font-extrabold">
                      {tx('Requisitos clave:', 'Key requirements:', 'Requisitos principais:')}
                    </div>
                    <p>• {tx('Enfoque en bioeconomía, salud, agricultura regenerativa o biodiversidad LATAM.', 'Focus on bioeconomy, health, regenerative agriculture, or LATAM biodiversity.', 'Foco em bioeconomia, saúde, agricultura regenerativa ou biodiversidade LATAM.')}</p>
                    <p>• {tx('Equipo mínimo de 2 co-fundadores comprometidos con las 8 semanas.', 'Minimum team of 2 co-founders committed to the 8-week program.', 'Equipe mínima de 2 cofundadores comprometidos com as 8 semanas.')}</p>
                    <p>• {tx('Madurez tecnológica recomendada TRL 3 o superior.', 'Recommended technology readiness level TRL 3 or above.', 'Maturidade tecnológica recomendada TRL 3 ou superior.')}</p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-bio-navy/10">
                    <a
                      href="https://forms.gle/qeFm8qn5KRTwjGRj7"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-xl bg-bio-green hover:bg-bio-greenDark text-white text-xs font-extrabold transition-colors shadow-md flex items-center space-x-2"
                    >
                      <span>{tx('Abrir Formulario Oficial', 'Open Official Form', 'Abrir Formulário Oficial')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setIsApplicationSubmitted(true);
                        setApplicantStep(3);
                      }}
                      className="px-5 py-3 rounded-xl bg-bio-navy hover:bg-bio-navyDark text-white text-xs font-extrabold transition-colors cursor-pointer flex items-center space-x-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-bio-neon" />
                      <span>{tx('Marcar como Enviado →', 'Mark as Submitted →', 'Marcar como Enviado →')}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3 DETAIL */}
              {applicantStep === 3 && (
                <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-amber-300 shadow-md space-y-5 animate-fadeIn">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center space-x-2 text-amber-800">
                      <Lock className="w-5 h-5 text-amber-600" />
                      <h4 className="text-base font-extrabold">
                        {tx('Paso 3: Evaluación por el Comité Científico', 'Step 3: Scientific Committee Evaluation', 'Passo 3: Avaliação pelo Comitê Científico')}
                      </h4>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-mono font-bold flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-amber-700" />
                      <span>{tx('🔒 ETAPA DE EVALUACIÓN', '🔒 EVALUATION STAGE', '🔒 ETAPA DE AVALIAÇÃO')}</span>
                    </span>
                  </div>

                  <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-900 text-xs sm:text-sm space-y-2">
                    <p className="leading-relaxed">
                      {tx(
                        'El Comité Científico y de Inversión del Consorcio (IGBM, BioGenia e Incubadora Scale) evalúa la viabilidad técnica, la propiedad intelectual y el impacto en la bioeconomía regional de las startups pre-registradas para la Cohorte 2027-I.',
                        'The Consortium Scientific and Investment Committee (IGBM, BioGenia, and Scale Incubator) evaluates technical feasibility, intellectual property, and regional bioeconomy impact for startups pre-registered for Cohort 2027-I.',
                        'O Comitê Científico e de Investimento do Consórcio (IGBM, BioGenia e Incubadora Scale) avalia a viabilidade técnica, a propriedade intelectual e o impacto na bioeconomia regional das startups pré-cadastradas para a Coorte 2027-I.'
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="p-3.5 rounded-2xl bg-bio-cream border border-bio-navy/10 space-y-1">
                      <span className="font-mono font-bold text-bio-greenDark text-[10px] block">{tx('EVALUADOR 1', 'EVALUATOR 1', 'AVALIADOR 1')}</span>
                      <strong className="text-bio-navy block">{tx('Comité Científico IGBM', 'IGBM Scientific Committee', 'Comitê Científico IGBM')}</strong>
                      <span className="text-[11px] text-bio-textMuted">{tx('Rigor genético y biotecnológico.', 'Genetic and biotech rigor.', 'Rigor genético e biotecnológico.')}</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-bio-cream border border-bio-navy/10 space-y-1">
                      <span className="font-mono font-bold text-bio-greenDark text-[10px] block">{tx('EVALUADOR 2', 'EVALUATOR 2', 'AVALIADOR 2')}</span>
                      <strong className="text-bio-navy block">BioGenia Venture Studio</strong>
                      <span className="text-[11px] text-bio-textMuted">{tx('Propiedad intelectual y TRL.', 'Intellectual property and TRL.', 'Propriedade intelectual e TRL.')}</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-bio-cream border border-bio-navy/10 space-y-1">
                      <span className="font-mono font-bold text-bio-greenDark text-[10px] block">{tx('EVALUADOR 3', 'EVALUATOR 3', 'AVALIADOR 3')}</span>
                      <strong className="text-bio-navy block">{tx('Incubadora Scale', 'Scale Incubator', 'Incubadora Scale')}</strong>
                      <span className="text-[11px] text-bio-textMuted">{tx('Encaje de mercado y equipo.', 'Market fit and founding team.', 'Ajuste de mercado e equipe.')}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-bio-navy/10 text-xs text-bio-textMuted">
                    <span>{tx('¿Tienes consultas sobre tu postulación?', 'Questions about your application?', 'Tem dúvidas sobre sua candidatura?')}</span>
                    <a
                      href="https://wa.me/51925836543"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-bio-green hover:underline flex items-center space-x-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{tx('Contactar Soporte (+51 925 836 543)', 'Contact Support (+51 925 836 543)', 'Falar com Suporte (+51 925 836 543)')}</span>
                    </a>
                  </div>
                </div>
              )}

              {/* STEP 4 DETAIL */}
              {applicantStep === 4 && (
                <div className="space-y-5 animate-fadeIn">
                  {!previewAdmittedList ? (
                    <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-bio-navy shadow-md space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center space-x-2 text-bio-navy">
                          <Lock className="w-5 h-5 text-bio-green" />
                          <h4 className="text-base font-extrabold">
                            {tx('Paso 4: Selección Oficial & Lista de Admitidos', 'Step 4: Official Selection & Admitted Cohort', 'Passo 4: Seleção Oficial & Lista de Admitidos')}
                          </h4>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-bio-navy text-bio-neon text-xs font-mono font-bold">
                          {tx('🔒 PUBLICACIÓN COHORTE 2027-I', '🔒 COHORT 2027-I RELEASE', '🔒 PUBLICAÇÃO COORTE 2027-I')}
                        </span>
                      </div>

                      <div className="p-5 rounded-2xl bg-bio-paper/60 border border-bio-navy/15 text-bio-navy text-xs sm:text-sm space-y-2">
                        <p className="font-extrabold text-sm">
                          {tx(
                            'Publicación oficial programada para el Primer Semestre de 2027',
                            'Official announcement scheduled for First Half 2027',
                            'Publicação oficial programada para o Primeiro Semestre de 2027'
                          )}
                        </p>
                        <p className="text-bio-textMuted leading-relaxed">
                          {tx(
                            'La lista definitiva de las 15 startups admitidas para la Cohorte 2027-I será publicada una vez culminada la deliberación del comité evaluador.',
                            'The final list of 15 startups admitted to Cohort 2027-I will be published once the evaluation committee concludes deliberations.',
                            'A lista definitiva das 15 startups admitidas para a Coorte 2027-I será publicada após a deliberação do comitê avaliador.'
                          )}
                        </p>
                      </div>

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-bio-navy/10">
                        <span className="text-xs text-bio-textMuted font-medium">
                          {tx('Cupos limitados: 15 startups deep-tech y bioeconomía.', 'Limited spots: 15 deep-tech and bioeconomy startups.', 'Vagas limitadas: 15 startups deep-tech e bioeconomia.')}
                        </span>
                        <button
                          type="button"
                          onClick={() => setPreviewAdmittedList(true)}
                          className="px-4 py-2 rounded-xl bg-bio-green/10 hover:bg-bio-green text-bio-greenDark hover:text-white border border-bio-green/30 text-xs font-extrabold transition-all cursor-pointer"
                        >
                          <span>{tx('Simular Vista de Admitido (2027-I)', 'Simulate Admitted View (2027-I)', 'Simular Visão de Admitido (2027-I)')}</span>
                          <Sparkles className="w-3.5 h-3.5 inline ml-1.5" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-bio-navy via-bio-navyDeep to-bio-greenDark text-white border-2 border-bio-neon shadow-2xl space-y-6 animate-fadeIn">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-bio-neon/20 border border-bio-neon/30 text-bio-neon text-xs font-mono font-black uppercase">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{tx('¡ADMITIDO A LA COHORTE 2027-I!', 'ADMITTED TO COHORT 2027-I!', 'ADMITIDO NA COORTE 2027-I!')}</span>
                        </div>
                        <button
                          onClick={() => setPreviewAdmittedList(false)}
                          className="text-xs text-gray-300 hover:text-white underline cursor-pointer"
                        >
                          {tx('Volver a vista bloqueada', 'Return to locked view', 'Voltar à visão bloqueada')}
                        </button>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                          {tx('Bienvenido a la Cohorte 2027-I: Onboarding Inicial', 'Welcome to Cohort 2027-I: Initial Onboarding', 'Bem-vindo à Coorte 2027-I: Onboarding Inicial')}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                          {tx(
                            'Tu startup ha sido seleccionada entre las 15 bio-startups que iniciarán el programa de 8 semanas en el Primer Semestre 2027.',
                            'Your startup has been selected among the 15 bio-startups starting the 8-week program in First Half 2027.',
                            'Sua startup foi selecionada entre as 15 bio-startups que iniciarão o programa de 8 semanas no Primeiro Semestre de 2027.'
                          )}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-1">
                          <strong className="text-bio-neon text-xs block">{tx('1. Asignación de Mentor Principal', '1. Lead Mentor Assignment', '1. Designação de Mentor Principal')}</strong>
                          <p className="text-xs text-gray-200">{tx('Sesión 1-on-1 de diagnóstico inicial de laboratorio y modelo de negocio.', '1-on-1 initial laboratory and business model diagnostic session.', 'Sessão 1-on-1 de diagnóstico inicial de laboratório e modelo de negócios.')}</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-1">
                          <strong className="text-bio-neon text-xs block">{tx('2. Firma de Acuerdo y Código Ético', '2. Agreement & Ethics Code Signing', '2. Assinatura de Acordo e Código de Ética')}</strong>
                          <p className="text-xs text-gray-200">{tx('Compromiso de aceleración y resguardo de recursos biológicos.', 'Acceleration commitment and biological resource safeguarding.', 'Compromisso de aceleração e proteção de recursos biológicos.')}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* CRONOGRAMA & BASES */}
          {role === 'applicant' && activeTab === 'bases' && (
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-bio-navy/10 shadow-sm space-y-5 animate-fadeIn">
              <div className="pb-3 border-b border-bio-navy/10">
                <span className="text-[10px] font-mono font-black uppercase text-bio-green tracking-wider block">
                  {tx('DOCUMENTACIÓN OFICIAL', 'OFFICIAL DOCUMENTATION', 'DOCUMENTAÇÃO OFICIAL')}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-bio-navy">
                  {tx('Bases del Programa & Cronograma 2027-I', 'Program Rules & 2027-I Schedule', 'Regulamento do Programa & Cronograma 2027-I')}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-bio-cream/60 border border-bio-navy/10 space-y-3 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-2 text-bio-navy font-extrabold text-sm">
                      <FileText className="w-4 h-4 text-bio-green" />
                      <h4>{tx('Bases de Referencia (PDF)', 'Reference Rules (PDF)', 'Regulamento de Referência (PDF)')}</h4>
                    </div>
                    <p className="text-xs text-bio-textMuted leading-relaxed">
                      {tx(
                        'Revisa los criterios de selección, elegibilidad, propiedad intelectual y beneficios del Bootcamp.',
                        'Review selection criteria, eligibility, intellectual property guidelines, and Bootcamp benefits.',
                        'Confira os critérios de seleção, elegibilidade, propriedade intelectual e benefícios do Bootcamp.'
                      )}
                    </p>
                  </div>

                  <a
                    href="/Bases_Oficiales_BioHubVenture_2026II.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-bio-green hover:bg-bio-greenDark text-white text-xs font-extrabold transition-colors shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{tx('Descargar Bases (PDF)', 'Download Rules (PDF)', 'Baixar Regulamento (PDF)')}</span>
                  </a>
                </div>

                <div className="p-5 rounded-2xl bg-bio-cream/60 border border-bio-navy/10 space-y-3">
                  <div className="flex items-center space-x-2 text-bio-navy font-extrabold text-sm">
                    <Calendar className="w-4 h-4 text-bio-green" />
                    <h4>{tx('Fechas Clave Cohorte 2027-I', 'Cohort 2027-I Key Milestones', 'Datas-Chave Coorte 2027-I')}</h4>
                  </div>
                  <ul className="space-y-2 text-xs text-bio-navy font-medium">
                    <li className="flex items-center justify-between border-b border-bio-navy/5 pb-1">
                      <span>{tx('Lista de Espera:', 'Waitlist:', 'Lista de Espera:')}</span>
                      <strong className="text-bio-greenDark">{tx('Abierta (Acceso Prioritario)', 'Open (Priority Access)', 'Aberta (Acesso Prioritário)')}</strong>
                    </li>
                    <li className="flex items-center justify-between border-b border-bio-navy/5 pb-1">
                      <span>{tx('Convocatoria y Selección:', 'Open Call & Selection:', 'Chamada e Seleção:')}</span>
                      <strong className="text-bio-greenDark">{tx('Primer Semestre 2027', 'First Half 2027', 'Primeiro Semestre 2027')}</strong>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>{tx('Inicio del Bootcamp:', 'Bootcamp Kickoff:', 'Início do Bootcamp:')}</span>
                      <strong className="text-bio-greenDark">{tx('Primer Semestre 2027', 'First Half 2027', 'Primeiro Semestre 2027')}</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {role === 'alumni' && (
            <div className="bg-white p-8 rounded-3xl border border-bio-navy/10 text-center space-y-4">
              <h3 className="text-lg font-extrabold text-bio-navy">
                {tx('Inscripción de Ficha Tecnológica en el Marketplace', 'Marketplace Technology Sheet Registration', 'Inscrição de Ficha Tecnológica no Marketplace')}
              </h3>
              <p className="text-xs sm:text-sm text-bio-textMuted max-w-lg mx-auto">
                {tx(
                  'Accede a la sección dedicada a pantalla completa para registrar y publicar tu tecnología en el Marketplace BHV.',
                  'Access the dedicated full-page workspace to register and publish your technology in the BHV Marketplace.',
                  'Acesse a seção dedicada em tela cheia para registrar e publicar sua tecnologia no Marketplace BHV.'
                )}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate('/portal-startup');
                }}
                className="px-6 py-3 rounded-xl bg-bio-green hover:bg-bio-greenDark text-white text-xs font-extrabold cursor-pointer"
              >
                {tx('Abrir Espacio de Inscripción →', 'Open Registration Workspace →', 'Abrir Espaço de Inscrição →')}
              </button>
            </div>
          )}
        </div>

        {/* 3. FOOTER */}
        <div className="p-4 sm:p-5 bg-bio-paper/60 border-t border-bio-navy/10 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2 text-bio-textMuted font-medium">
            <ShieldCheck className="w-4 h-4 text-bio-green" />
            <span>
              {tx(
                'Portal Seguro Biohub Venture • Consorcio IGBM, BioGenia & Scale',
                'Biohub Venture Secure Portal • IGBM, BioGenia & Scale Consortium',
                'Portal Seguro Biohub Venture • Consórcio IGBM, BioGenia & Scale'
              )}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-bio-navy hover:bg-bio-navyDark text-white font-extrabold transition-colors cursor-pointer"
          >
            {tx('Cerrar', 'Close', 'Fechar')}
          </button>
        </div>
      </div>
    </div>
  );
}
