import React, { useState } from 'react';
import {
  X, Sparkles, ArrowLeft, Lightbulb, Check, Copy, ExternalLink
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function SrlAssessmentModal({ isOpen, onClose, onOpenApply }) {
  const { tx } = useLanguage();
  const [currentStep, setCurrentStep] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [copiedGuide, setCopiedGuide] = useState(false);

  const [diagnosticData, setDiagnosticData] = useState({
    challengeId: 2,
    customChallengeName: '',
    marketNeedIdx: 0,
    customNeed: '',
    impactGoalIdx: 0,
    customImpact: '',
    maturityIdx: 1,
  });

  if (!isOpen) return null;

  const challenges = [
    {
      id: 1,
      number: '#01',
      name: tx('Beneficio Compartido y Trazabilidad', 'Benefit-Sharing & Traceability', 'Repartição de Benefícios e Rastreabilidade'),
      desc: tx('Protocolo de Nagoya, blockchain y reparto justo.', 'Nagoya Protocol, blockchain, and fair benefit-sharing.', 'Protocolo de Nagoya, blockchain e repartição justa.'),
      market: 'USD 2.5B',
    },
    {
      id: 2,
      number: '#02',
      name: tx('Bioinsumos y Biofertilizantes', 'Bio-inputs & Biofertilizers', 'Bioinsumos e Biofertilizantes'),
      desc: tx('Microorganismos nativos para regenerar suelos y sustituir químicos.', 'Native microorganisms to regenerate soils and replace chemicals.', 'Microrganismos nativos para regenerar solos e substituir químicos.'),
      market: 'USD 4.8B',
    },
    {
      id: 3,
      number: '#03',
      name: tx('Alimentos del Futuro', 'Future Foods', 'Alimentos do Futuro'),
      desc: tx('Superfoods, ingredientes funcionales y proteínas bio.', 'Superfoods, functional ingredients, and bio-proteins.', 'Superfoods, ingredientes funcionais e proteínas bio.'),
      market: 'USD 6.1B',
    },
    {
      id: 4,
      number: '#04',
      name: tx('Salud Humana & Moléculas Bioactivas', 'Human Health & Bioactive Molecules', 'Saúde Humana & Moléculas Bioativas'),
      desc: tx('Fitofármacos y principios activos de la biodiversidad.', 'Phytopharmaceuticals and active compounds from biodiversity.', 'Fitofármacos e princípios ativos da biodiversidade.'),
      market: 'USD 12.0B',
    },
    {
      id: 5,
      number: '#05',
      name: tx('Biotecnología para la Salud Animal', 'Animal Health Biotechnology', 'Biotecnologia para a Saúde Animal'),
      desc: tx('Probióticos y aditivos naturales para acuicultura y ganadería.', 'Probiotics and natural additives for aquaculture and livestock.', 'Probióticos e aditivos naturais para aquicultura e pecuária.'),
      market: 'USD 3.2B',
    },
    {
      id: 6,
      number: '#06',
      name: tx('Tecnologías para la Biodiversidad', 'Biodiversity Technologies', 'Tecnologias para a Biodiversidade'),
      desc: tx('eDNA, bioacústica, sensores e IoT para monitoreo ambiental.', 'eDNA, bioacoustics, sensors, and IoT for environmental monitoring.', 'eDNA, bioacústica, sensores e IoT para monitoramento ambiental.'),
      market: 'USD 1.8B',
    },
    {
      id: 7,
      number: '#07',
      name: tx('Bioeconomía Circular', 'Circular Bioeconomy', 'Bioeconomia Circular'),
      desc: tx('Bioplásticos, biochar y empaques de residuos agrícolas.', 'Bioplastics, biochar, and agricultural waste packaging.', 'Bioplásticos, biochar e embalagens de resíduos agrícolas.'),
      market: 'USD 5.5B',
    },
    {
      id: 8,
      number: '#08',
      name: tx('Turismo Regenerativo', 'Regenerative Tourism', 'Turismo Regenerativo'),
      desc: tx('Plataformas de conservación y turismo de ciencia.', 'Conservation platforms and science tourism.', 'Plataformas de conservação e turismo científico.'),
      market: 'USD 1.2B',
    },
    {
      id: 9,
      number: '#09',
      name: tx('Inteligencia Artificial Aplicada a Biología', 'AI Applied to Biology', 'Inteligência Artificial Aplicada à Biologia'),
      desc: tx('Modelos predictivos de enzimas y rutas metabólicas.', 'Predictive models for enzymes and metabolic pathways.', 'Modelos preditivos de enzimas e rotas metabólicas.'),
      market: 'USD 8.4B',
    },
    {
      id: 10,
      number: '#10',
      name: tx('Financiamiento e Inversión Verde', 'Green Finance & Investment', 'Financiamento e Investimento Verde'),
      desc: tx('Tokenización de créditos y bonos de biodiversidad.', 'Tokenized credits and biodiversity bonds.', 'Tokenização de créditos e títulos de biodiversidade.'),
      market: 'USD 9.0B',
    },
    {
      id: 'other',
      number: '✨',
      name: tx('Otro Desafío / Nueva Línea Biotecnológica', 'Other Challenge / New Biotech Line', 'Outro Desafio / Nova Linha Biotecnológica'),
      desc: tx('Línea innovadora no categorizada en los 10 pilares anteriores.', 'Innovative line outside the 10 core pillars.', 'Linha inovadora não categorizada nos 10 pilares anteriores.'),
      market: tx('Oportunidad Emergente', 'Emerging Opportunity', 'Oportunidade Emergente'),
    },
  ];

  const needOptions = [
    tx(
      'Productividad & Suelos: Degradación de tierras agrícolas, baja fertilidad o plagas que afectan cultivos amazónicos.',
      'Productivity & Soils: Agricultural land degradation, low fertility, or pests affecting Amazonian crops.',
      'Produtividade & Solos: Degradação de terras agrícolas, baixa fertilidade ou pragas em culturas amazônicas.'
    ),
    tx(
      'Valor Agregado & Desperdicio: Falta de procesamiento local y pérdida de valor en biomasa, frutas o recursos nativos.',
      'Added Value & Waste: Lack of local processing and value loss in biomass, fruits, or native resources.',
      'Valor Agregado & Desperdício: Falta de processamento local e perda de valor em biomassa, frutas ou recursos nativos.'
    ),
    tx(
      'Salud, Diagnóstico & Nutrición: Carencia de fármacos accesibles, desnutrición o enfermedades tropicales desatendidas.',
      'Health, Diagnostics & Nutrition: Lack of accessible therapeutics, malnutrition, or neglected tropical diseases.',
      'Saúde, Diagnóstico & Nutrição: Falta de fármacos acessíveis, desnutrição ou doenças tropicais negligenciadas.'
    ),
    tx(
      'Trazabilidad & Transparencia: Falta de verificación de deforestación, incumplimiento de Nagoya o baja integridad en créditos verdes.',
      'Traceability & Transparency: Lack of deforestation verification, Nagoya compliance gaps, or low-integrity green credits.',
      'Rastreabilidade & Transparência: Falta de verificação de desmatamento, lacunas de Nagoya ou baixa integridade em créditos verdes.'
    ),
  ];

  const impactOptions = [
    tx(
      'Regeneración & Conservación: Preservar ecosistemas forestales y recuperar suelos sin agroquímicos nocivos.',
      'Regeneration & Conservation: Preserve forest ecosystems and restore soils without harmful agrochemicals.',
      'Regeneração & Conservação: Preservar ecossistemas florestais e recuperar solos sem agroquímicos nocivos.'
    ),
    tx(
      'Bienestar & Salud Bioactiva: Soluciones terapéuticas o alimentos funcionales con alta evidencia científica.',
      'Wellness & Bioactive Health: Therapeutic solutions or functional foods backed by strong scientific evidence.',
      'Bem-estar & Saúde Bioativa: Soluções terapêuticas ou alimentos funcionais com alta evidência científica.'
    ),
    tx(
      'Descarbonización & Circularidad: Sustituir plásticos e insumos fósiles por biomateriales compostables.',
      'Decarbonization & Circularity: Replace plastics and fossil inputs with compostable biomaterials.',
      'Descarbonização & Circularidade: Substituir plásticos e insumos fósseis por biomateriais compostáveis.'
    ),
    tx(
      'Biocomercio Justo & Comunidades: Generar empleos formales y distribución transparente de beneficios locales.',
      'Fair Bio-trade & Communities: Create formal jobs and transparent local benefit-sharing.',
      'Biocomércio Justo & Comunidades: Gerar empregos formais e distribuição transparente de benefícios locais.'
    ),
  ];

  const maturityOptions = [
    tx(
      'Fase 1 (TRL 1-2 / CRL 1-2): Concepto Científico & Descubrimiento Inicial (Hipótesis fundamentada y entrevistas preliminares).',
      'Phase 1 (TRL 1-2 / CRL 1-2): Scientific Concept & Early Discovery (Grounded hypothesis and preliminary interviews).',
      'Fase 1 (TRL 1-2 / CRL 1-2): Conceito Científico & Descoberta Inicial (Hipótese fundamentada e entrevistas preliminares).'
    ),
    tx(
      'Fase 2 (TRL 3-4 / CRL 3-4): Prueba de Concepto & Validación de Propuesta (Ensayos in vitro con modelo de negocio preliminar).',
      'Phase 2 (TRL 3-4 / CRL 3-4): Proof of Concept & Value Validation (In vitro assays with preliminary business model).',
      'Fase 2 (TRL 3-4 / CRL 3-4): Prova de Conceito & Validação de Proposta (Ensaios in vitro com modelo de negócio preliminar).'
    ),
    tx(
      'Fase 3 (TRL 5-6 / CRL 5-6): Prototipo en Entorno Relevante & Pilotos en Negociación (Pruebas de campo con cartas de intención LOIs).',
      'Phase 3 (TRL 5-6 / CRL 5-6): Prototype in Relevant Environment & Pilots in Negotiation (Field trials with LOIs).',
      'Fase 3 (TRL 5-6 / CRL 5-6): Protótipo em Ambiente Relevante & Pilotos em Negociação (Testes de campo com cartas de intenção).'
    ),
    tx(
      'Fase 4 (TRL 7+ / CRL 7+): Tecnología Operacional & Tracción Comercial (Solución en escala real con primeras ventas o clientes activos).',
      'Phase 4 (TRL 7+ / CRL 7+): Operational Technology & Commercial Traction (Real-scale solution with early sales or active clients).',
      'Fase 4 (TRL 7+ / CRL 7+): Tecnologia Operacional & Tração Comercial (Solução em escala real com primeiras vendas ou clientes ativos).'
    ),
  ];

  const currentChallenge =
    diagnosticData.challengeId === 'other'
      ? {
          name:
            diagnosticData.customChallengeName ||
            tx('Línea de Innovación Biotecnológica Abierta', 'Open Biotech Innovation Line', 'Linha de Inovação Biotecnológica Aberta'),
          market: tx('Oportunidad Emergente de Alto Crecimiento', 'High-Growth Emerging Opportunity', 'Oportunidade Emergente de Alto Crescimento'),
          number: '✨',
        }
      : challenges.find((c) => c.id === diagnosticData.challengeId) || challenges[1];

  const resolvedNeed = diagnosticData.customNeed || needOptions[diagnosticData.marketNeedIdx];
  const resolvedImpact = diagnosticData.customImpact || impactOptions[diagnosticData.impactGoalIdx];
  const resolvedMaturity = maturityOptions[diagnosticData.maturityIdx];

  const handleCopyGuide = () => {
    const guideText = tx(
      `=== FICHA GUÍA DE POSTULACIÓN - BIOHUB VENTURE 2027-I ===
Desafío Oficial Asignado: Desafío ${currentChallenge.number}: ${currentChallenge.name} (Mercado: ${currentChallenge.market})

PUNTOS CLAVE PARA EL FORMULARIO:
1. PROBLEMA / NECESIDAD: ${resolvedNeed}
2. PROPUESTA DE VALOR & IMPACTO: ${resolvedImpact}
3. MADUREZ COMBINADA (TRL/CRL): ${resolvedMaturity}`,
      `=== APPLICATION GUIDE SHEET - BIOHUB VENTURE 2027-I ===
Assigned Official Challenge: Challenge ${currentChallenge.number}: ${currentChallenge.name} (Market: ${currentChallenge.market})

KEY POINTS FOR YOUR APPLICATION:
1. PROBLEM / NEED: ${resolvedNeed}
2. VALUE PROPOSITION & IMPACT: ${resolvedImpact}
3. COMBINED READINESS (TRL/CRL): ${resolvedMaturity}`,
      `=== FICHA GUIA DE CANDIDATURA - BIOHUB VENTURE 2027-I ===
Desafio Oficial Atribuído: Desafio ${currentChallenge.number}: ${currentChallenge.name} (Mercado: ${currentChallenge.market})

PONTOS-CHAVE PARA SUA CANDIDATURA:
1. PROBLEMA / NECESSIDADE: ${resolvedNeed}
2. PROPOSTA DE VALOR & IMPACTO: ${resolvedImpact}
3. MATURIDADE COMBINADA (TRL/CRL): ${resolvedMaturity}`
    );

    navigator.clipboard.writeText(guideText);
    setCopiedGuide(true);
    setTimeout(() => setCopiedGuide(false), 2000);
  };

  const handleNext = () => {
    if (currentStep < 3) setCurrentStep((prev) => prev + 1);
    else setShowResults(true);
  };

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep((prev) => prev - 1);
  };

  const handleFinishAndApply = () => {
    onClose();
    window.open('https://forms.gle/qeFm8qn5KRTwjGRj7', '_blank');
    if (onOpenApply) onOpenApply();
  };

  const stepLabels = [
    tx('10 Desafíos Amazónicos', '10 Amazonian Challenges', '10 Desafios Amazônicos'),
    tx('Necesidad o Problema Crítico', 'Critical Market Need', 'Necessidade ou Problema Crítico'),
    tx('Impacto & Propuesta de Valor', 'Impact & Value Proposition', 'Impacto & Proposta de Valor'),
    tx('Madurez Dual (TRL / CRL)', 'Dual Readiness (TRL / CRL)', 'Maturidade Dual (TRL / CRL)'),
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-bio-navyDark/85 backdrop-blur-md animate-fadeIn overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-bio-green/30 overflow-hidden flex flex-col my-auto max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-bio-navy via-bio-navyDeep to-bio-navyDark text-white p-5 sm:p-6 relative flex items-center justify-between border-b border-bio-green/20">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-bio-green/20 text-bio-neon flex items-center justify-center font-extrabold border border-bio-neon/30">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-white">
                {tx('Diagnóstico SRL & 10 Desafíos Amazónicos', 'SRL Diagnostic & 10 Amazonian Challenges', 'Diagnóstico SRL & 10 Desafios Amazônicos')}
              </h3>
              <p className="text-xs text-bio-neon font-medium">
                {tx(
                  'Alineamiento de propuesta y generación de Ficha Guía de Postulación',
                  'Proposal alignment and Application Guide Sheet generator',
                  'Alinhamento de proposta e geração de Ficha Guia de Candidatura'
                )}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-bio-green transition-colors cursor-pointer"
            aria-label={tx('Cerrar modal', 'Close modal', 'Fechar modal')}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-5 flex-1 bg-bio-cream/30">
          {!showResults ? (
            <div className="space-y-5">
              {/* Progress Indicator */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-bio-navy">
                  <span>
                    {tx(`Paso ${currentStep + 1} de 4`, `Step ${currentStep + 1} of 4`, `Passo ${currentStep + 1} de 4`)}: {stepLabels[currentStep]}
                  </span>
                  <span className="text-bio-green font-mono">{Math.round(((currentStep + 1) / 4) * 100)}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-bio-green transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / 4) * 100}%` }}
                  />
                </div>
              </div>

              {/* STEP 1 */}
              {currentStep === 0 && (
                <div className="space-y-3.5 animate-fadeIn">
                  <div>
                    <span className="text-[10px] font-black uppercase text-bio-green tracking-wider block">
                      {tx('PREGUNTA 1 DE 4', 'QUESTION 1 OF 4', 'PERGUNTA 1 DE 4')}
                    </span>
                    <h4 className="text-base sm:text-lg font-extrabold text-bio-navy">
                      {tx(
                        '¿A cuál de nuestros 10 Desafíos Amazónicos responde tu tecnología?',
                        'Which of our 10 Amazonian Challenges does your technology address?',
                        'A qual dos nossos 10 Desafios Amazônicos sua tecnologia responde?'
                      )}
                    </h4>
                    <p className="text-xs text-bio-textMuted mt-0.5">
                      {tx(
                        'Selecciona tu pilar temático oficial o elige la opción abierta para especificar tu línea.',
                        'Select your official thematic pillar or choose the open option to specify your line.',
                        'Selecione seu pilar temático oficial ou escolha a opção aberta para especificar sua linha.'
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
                    {challenges.map((ch) => {
                      const isSelected = diagnosticData.challengeId === ch.id;
                      return (
                        <div
                          key={ch.id}
                          onClick={() => setDiagnosticData({ ...diagnosticData, challengeId: ch.id })}
                          className={`p-3 rounded-2xl border-2 cursor-pointer transition-all flex items-start space-x-2.5 text-xs ${
                            isSelected
                              ? 'border-bio-green bg-bio-green/10 shadow-xs'
                              : 'border-bio-navy/10 bg-white hover:border-bio-navy/30'
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                              isSelected ? 'border-bio-green bg-bio-green text-white' : 'border-bio-navy/30'
                            }`}
                          >
                            {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                          </div>
                          <div className="min-w-0">
                            <strong className="text-bio-navy block truncate">
                              {ch.number} {ch.name}
                            </strong>
                            <p className="text-[11px] text-bio-textMuted leading-tight">{ch.desc}</p>
                            <span className="text-[10px] text-bio-greenDark font-mono font-bold block pt-0.5">
                              {tx('Mercado', 'Market', 'Mercado')}: {ch.market}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {diagnosticData.challengeId === 'other' && (
                    <div className="p-3.5 rounded-2xl bg-bio-neon/10 border border-bio-neon/40 space-y-1 animate-fadeIn">
                      <label className="block text-xs font-extrabold text-bio-navy">
                        {tx('Describe tu Desafío o Línea Biotecnológica:', 'Describe your Challenge or Biotech Line:', 'Descreva seu Desafio ou Linha Biotecnológica:')}
                      </label>
                      <input
                        type="text"
                        value={diagnosticData.customChallengeName}
                        onChange={(e) => setDiagnosticData({ ...diagnosticData, customChallengeName: e.target.value })}
                        placeholder={tx(
                          'Ej. Biorremediación de fuentes hídricas amazónicas',
                          'e.g. Bioremediation of Amazonian water sources',
                          'Ex.: Biorremediação de fontes hídricas amazônicas'
                        )}
                        className="w-full px-3 py-2 rounded-xl border border-bio-navy/20 focus:outline-none focus:border-bio-green bg-white font-bold text-bio-navy text-xs"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* STEP 2 */}
              {currentStep === 1 && (
                <div className="space-y-3.5 animate-fadeIn">
                  <div>
                    <span className="text-[10px] font-black uppercase text-bio-green tracking-wider block">
                      {tx('PREGUNTA 2 DE 4', 'QUESTION 2 OF 4', 'PERGUNTA 2 DE 4')}
                    </span>
                    <h4 className="text-base sm:text-lg font-extrabold text-bio-navy">
                      {tx(
                        '¿Qué necesidad crítica o problema de mercado busca resolver tu solución?',
                        'What critical market need or problem does your solution address?',
                        'Que necessidade crítica ou problema de mercado sua solução busca resolver?'
                      )}
                    </h4>
                    <p className="text-xs text-bio-textMuted mt-0.5">
                      {tx(
                        'Identifica el dolor principal en el ecosistema o la industria.',
                        'Identify the primary pain point in the ecosystem or industry.',
                        'Identifique a dor principal no ecossistema ou na indústria.'
                      )}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {needOptions.map((opt, idx) => {
                      const isSelected = diagnosticData.marketNeedIdx === idx && !diagnosticData.customNeed;
                      return (
                        <div
                          key={idx}
                          onClick={() => setDiagnosticData({ ...diagnosticData, marketNeedIdx: idx, customNeed: '' })}
                          className={`p-3 rounded-2xl border-2 cursor-pointer transition-all flex items-center space-x-3 text-xs ${
                            isSelected
                              ? 'border-bio-green bg-bio-green/10 font-extrabold text-bio-navy'
                              : 'border-bio-navy/10 bg-white hover:border-bio-navy/30 text-bio-navy font-semibold'
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                              isSelected ? 'border-bio-green bg-bio-green text-white' : 'border-bio-navy/30'
                            }`}
                          >
                            {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                          </div>
                          <span>{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="space-y-1 pt-1">
                    <label className="block text-xs font-bold text-bio-navy">
                      {tx(
                        'O describe tu problema con tus propias palabras (Opcional):',
                        'Or describe your problem in your own words (Optional):',
                        'Ou descreva seu problema com suas próprias palavras (Opcional):'
                      )}
                    </label>
                    <input
                      type="text"
                      value={diagnosticData.customNeed}
                      onChange={(e) => setDiagnosticData({ ...diagnosticData, customNeed: e.target.value })}
                      placeholder={tx(
                        'Ej. Pérdida de cosechas de frutos nativos por falta de bioconservantes',
                        'e.g. Post-harvest loss of native fruits due to lack of bio-preservatives',
                        'Ex.: Perda de colheitas de frutas nativas por falta de bioconservantes'
                      )}
                      className="w-full px-3 py-2 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-white font-medium text-bio-navy text-xs"
                    />
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {currentStep === 2 && (
                <div className="space-y-3.5 animate-fadeIn">
                  <div>
                    <span className="text-[10px] font-black uppercase text-bio-green tracking-wider block">
                      {tx('PREGUNTA 3 DE 4', 'QUESTION 3 OF 4', 'PERGUNTA 3 DE 4')}
                    </span>
                    <h4 className="text-base sm:text-lg font-extrabold text-bio-navy">
                      {tx(
                        '¿Cuál es el impacto regenerativo y propuesta de valor de tu proyecto?',
                        'What is the regenerative impact and value proposition of your project?',
                        'Qual é o impacto regenerativo e a proposta de valor do seu projeto?'
                      )}
                    </h4>
                    <p className="text-xs text-bio-textMuted mt-0.5">
                      {tx(
                        'Priorizamos proyectos con triple impacto positivo en la Amazonía.',
                        'We prioritize projects with positive triple impact across the Amazon.',
                        'Priorizamos projetos com triplo impacto positivo na Amazônia.'
                      )}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {impactOptions.map((opt, idx) => {
                      const isSelected = diagnosticData.impactGoalIdx === idx && !diagnosticData.customImpact;
                      return (
                        <div
                          key={idx}
                          onClick={() => setDiagnosticData({ ...diagnosticData, impactGoalIdx: idx, customImpact: '' })}
                          className={`p-3 rounded-2xl border-2 cursor-pointer transition-all flex items-center space-x-3 text-xs ${
                            isSelected
                              ? 'border-bio-green bg-bio-green/10 font-extrabold text-bio-navy'
                              : 'border-bio-navy/10 bg-white hover:border-bio-navy/30 text-bio-navy font-semibold'
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                              isSelected ? 'border-bio-green bg-bio-green text-white' : 'border-bio-navy/30'
                            }`}
                          >
                            {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                          </div>
                          <span>{opt}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="space-y-1 pt-1">
                    <label className="block text-xs font-bold text-bio-navy">
                      {tx(
                        'O describe tu propuesta de impacto personalizada (Opcional):',
                        'Or describe your custom impact proposition (Optional):',
                        'Ou descreva sua proposta de impacto personalizada (Opcional):'
                      )}
                    </label>
                    <input
                      type="text"
                      value={diagnosticData.customImpact}
                      onChange={(e) => setDiagnosticData({ ...diagnosticData, customImpact: e.target.value })}
                      placeholder={tx(
                        'Ej. Pago justo a 100 familias y reducción de 30 ton de fertilizantes sintéticos',
                        'e.g. Fair pay for 100 families and 30-ton reduction in synthetic fertilizers',
                        'Ex.: Pagamento justo a 100 famílias e redução de 30 ton de fertilizantes sintéticos'
                      )}
                      className="w-full px-3 py-2 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-white font-medium text-bio-navy text-xs"
                    />
                  </div>
                </div>
              )}

              {/* STEP 4 */}
              {currentStep === 3 && (
                <div className="space-y-3.5 animate-fadeIn">
                  <div>
                    <span className="text-[10px] font-black uppercase text-bio-green tracking-wider block">
                      {tx('PREGUNTA 4 DE 4', 'QUESTION 4 OF 4', 'PERGUNTA 4 DE 4')}
                    </span>
                    <h4 className="text-base sm:text-lg font-extrabold text-bio-navy">
                      {tx(
                        '¿Cuál es el nivel de madurez combinado (TRL Tecnológico / CRL Comercial)?',
                        'What is your combined readiness level (Technological TRL / Commercial CRL)?',
                        'Qual é o seu nível de maturidade combinado (TRL Tecnológico / CRL Comercial)?'
                      )}
                    </h4>
                    <p className="text-xs text-bio-textMuted mt-0.5">
                      {tx(
                        'Define tu avance técnico y de mercado para planificar el soporte de laboratorios.',
                        'Define your technical and market progress to plan laboratory and venture support.',
                        'Defina seu avanço técnico e de mercado para planejar o suporte laboratorial.'
                      )}
                    </p>
                  </div>

                  <div className="space-y-2">
                    {maturityOptions.map((opt, idx) => {
                      const isSelected = diagnosticData.maturityIdx === idx;
                      return (
                        <div
                          key={idx}
                          onClick={() => setDiagnosticData({ ...diagnosticData, maturityIdx: idx })}
                          className={`p-3 rounded-2xl border-2 cursor-pointer transition-all flex items-center space-x-3 text-xs ${
                            isSelected
                              ? 'border-bio-green bg-bio-green/10 font-extrabold text-bio-navy'
                              : 'border-bio-navy/10 bg-white hover:border-bio-navy/30 text-bio-navy font-semibold'
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                              isSelected ? 'border-bio-green bg-bio-green text-white' : 'border-bio-navy/30'
                            }`}
                          >
                            {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                          </div>
                          <span>{opt}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="pt-3 border-t border-bio-navy/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentStep === 0}
                  className="px-4 py-2 rounded-xl text-xs font-extrabold text-bio-navy disabled:opacity-30 hover:bg-bio-cream transition-colors flex items-center cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                  <span>{tx('Anterior', 'Previous', 'Anterior')}</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2.5 rounded-xl bg-bio-green hover:bg-bio-greenDark text-white text-xs font-extrabold transition-all shadow-md flex items-center cursor-pointer"
                >
                  <span>
                    {currentStep === 3
                      ? tx('Generar Ficha Guía de Postulación →', 'Generate Application Guide Sheet →', 'Gerar Ficha Guia de Candidatura →')
                      : tx('Siguiente Paso →', 'Next Step →', 'Próximo Passo →')}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5 animate-fadeIn">
              <div className="p-5 rounded-3xl bg-gradient-to-br from-bio-navy via-bio-navyDeep to-bio-navyDark text-white border-2 border-bio-green shadow-xl space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-bio-neon" />
                    <span className="text-[11px] font-mono font-black uppercase text-bio-neon tracking-wider">
                      {tx('FICHA GUÍA DE POSTULACIÓN GENERADA', 'APPLICATION GUIDE SHEET GENERATED', 'FICHA GUIA DE CANDIDATURA GERADA')}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyGuide}
                    className="px-3 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer transition-colors border border-white/20"
                  >
                    {copiedGuide ? <Check className="w-3 h-3 text-bio-neon" /> : <Copy className="w-3 h-3" />}
                    <span>
                      {copiedGuide
                        ? tx('¡Guía Copiada!', 'Guide Copied!', 'Guia Copiado!')
                        : tx('Copiar Atributos', 'Copy Summary', 'Copiar Resumo')}
                    </span>
                  </button>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-2xl bg-white/10 border border-white/15 space-y-0.5">
                    <span className="text-[10px] font-mono uppercase text-bio-neon font-black block">
                      🎯 {tx('Desafío Oficial Asignado:', 'Assigned Official Challenge:', 'Desafio Oficial Atribuído:')}
                    </span>
                    <strong className="text-white text-xs sm:text-sm block">
                      {tx('Desafío', 'Challenge', 'Desafio')} {currentChallenge.number}: {currentChallenge.name}
                    </strong>
                    <span className="text-[11px] text-emerald-300 font-mono font-bold block">
                      {tx('Oportunidad de Mercado', 'Market Opportunity', 'Oportunidade de Mercado')}: {currentChallenge.market}
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/10 border border-white/15 space-y-1.5 text-gray-200">
                    <span className="text-[10px] font-mono uppercase text-bio-neon font-black block">
                      💡 {tx('Puntos Clave para tu Postulación:', 'Key Points for Your Application:', 'Pontos-Chave para sua Candidatura:')}
                    </span>
                    <p>
                      <strong className="text-white">● {tx('Problema', 'Problem', 'Problema')}: </strong>
                      {resolvedNeed}
                    </p>
                    <p>
                      <strong className="text-white">● {tx('Propuesta & Impacto', 'Value & Impact', 'Proposta & Impacto')}: </strong>
                      {resolvedImpact}
                    </p>
                    <p>
                      <strong className="text-white">● {tx('Madurez TRL/CRL', 'TRL/CRL Readiness', 'Maturidade TRL/CRL')}: </strong>
                      <span className="text-emerald-300">{resolvedMaturity}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-200 text-amber-950 text-xs space-y-2">
                <div className="flex items-center space-x-1.5 font-extrabold text-amber-900">
                  <Lightbulb className="w-4 h-4 text-amber-600" />
                  <span>
                    {tx(
                      'Consejos del Comité Evaluador para llenar tu Formulario:',
                      'Evaluation Committee Tips for Your Application:',
                      'Dicas do Comitê Avaliador para preencher seu Formulário:'
                    )}
                  </span>
                </div>
                <ul className="space-y-1 text-amber-900 leading-relaxed font-medium">
                  <li>
                    ● <strong>{tx('Claridad en el Problema:', 'Problem Clarity:', 'Clareza no Problema:')}</strong>{' '}
                    {tx(
                      'Utiliza el texto de tu necesidad para explicar la urgencia en la Amazonía.',
                      'Use your identified need to explain the urgency in the Amazon basin.',
                      'Use o texto da sua necessidade para explicar a urgência na Amazônia.'
                    )}
                  </li>
                  <li>
                    ● <strong>{tx('Rigor Científico:', 'Scientific Rigor:', 'Rigor Científico:')}</strong>{' '}
                    {tx(
                      'Menciona el estado de tu prototipo y los ensayos que validarás con el apoyo de IGBM.',
                      'Highlight your prototype stage and the assays you aim to validate with IGBM.',
                      'Mencione o estágio do seu protótipo e os ensaios que validará com apoio do IGBM.'
                    )}
                  </li>
                  <li>
                    ● <strong>{tx('Equipo Dedicado:', 'Dedicated Team:', 'Equipe Dedicada:')}</strong>{' '}
                    {tx(
                      'Resalta las capacidades técnicas y de negocio de tus co-fundadores.',
                      'Highlight the complementary scientific and business skills of your co-founders.',
                      'Destaque as capacidades técnicas e de negócios dos seus cofundadores.'
                    )}
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowResults(false);
                    setCurrentStep(0);
                  }}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-bio-navy/20 text-bio-navy font-bold text-xs hover:bg-bio-cream cursor-pointer"
                >
                  {tx('Volver a responder', 'Retake diagnostic', 'Responder novamente')}
                </button>

                <button
                  type="button"
                  onClick={handleFinishAndApply}
                  className="w-full sm:w-auto px-7 py-3 rounded-2xl bg-bio-green hover:bg-bio-greenDark text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>
                    {tx(
                      '✅ Abrir Formulario de Lista de Espera 2027-I →',
                      '✅ Open Cohort 2027-I Waitlist Form →',
                      '✅ Abrir Formulário da Lista de Espera 2027-I →'
                    )}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
