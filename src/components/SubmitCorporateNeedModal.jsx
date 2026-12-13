import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Lock,
  EyeOff,
  Send,
  CheckCircle2,
  ShieldCheck,
  Handshake
} from 'lucide-react';
import { saveCorporateNeedSubmission } from '../services/dbService';
import { useLanguage } from '../context/LanguageContext';

const CATEGORY_OPTIONS = [
  { value: 'Biotecnología Agrícola & Bioinsumos', es: 'Biotecnología Agrícola & Bioinsumos', en: 'Agri-Biotech & Bio-Inputs', pt: 'Biotecnologia Agrícola & Bioinsumos' },
  { value: 'Alimentos del Futuro & Superfoods', es: 'Alimentos del Futuro & Superfoods', en: 'Future Foods & Superfoods', pt: 'Alimentos do Futuro & Superfoods' },
  { value: 'Trazabilidad & Cadenas de Suministro', es: 'Trazabilidad & Cadenas de Suministro', en: 'Traceability & Supply Chains', pt: 'Rastreabilidade & Cadeias de Suprimentos' },
  { value: 'Biomateriales & Bioempaques', es: 'Biomateriales & Bioempaques', en: 'Biomaterials & Bio-Packaging', pt: 'Biomateriais & Bioembalagens' },
  { value: 'Cosmecéutica & Bioingredientes', es: 'Cosmecéutica & Bioingredientes', en: 'Cosmeceuticals & Bio-Ingredients', pt: 'Cosmecêutica & Bioingredientes' },
  { value: 'Gestión de Residuos & Economía Circular', es: 'Gestión de Residuos & Economía Circular', en: 'Waste Management & Circular Economy', pt: 'Gestão de Resíduos & Economia Circular' },
  { value: 'Captura de Carbono & Biodiversidad', es: 'Captura de Carbono & Biodiversidad', en: 'Carbon Capture & Biodiversity', pt: 'Captura de Carbono & Biodiversidade' },
  { value: 'Salud & Biotecnología Médica', es: 'Salud & Biotecnología Médica', en: 'Health & Medical Biotechnology', pt: 'Saúde & Biotecnologia Médica' }
];

const SECTOR_OPTIONS = [
  { value: 'Agroindustria & Alimentos', es: 'Agroindustria & Alimentos', en: 'Agribusiness & Food', pt: 'Agroindústria & Alimentos' },
  { value: 'Farmacéutica & Salud', es: 'Farmacéutica & Salud', en: 'Pharmaceuticals & Healthcare', pt: 'Farmacêutica & Saúde' },
  { value: 'Cosmética & Cuidado Personal', es: 'Cosmética & Cuidado Personal', en: 'Cosmetics & Personal Care', pt: 'Cosmética & Cuidados Pessoais' },
  { value: 'Energía & Biocombustibles', es: 'Energía & Biocombustibles', en: 'Energy & Biofuels', pt: 'Energia & Biocombustíveis' },
  { value: 'Bebidas & Superfoods', es: 'Bebidas & Superfoods', en: 'Beverages & Superfoods', pt: 'Bebidas & Superfoods' },
  { value: 'Química & Empaques', es: 'Química & Empaques', en: 'Chemicals & Packaging', pt: 'Química & Embalagens' },
  { value: 'Forestal & Maderera', es: 'Forestal & Maderera', en: 'Forestry & Timber', pt: 'Florestal & Madeireira' },
  { value: 'Otro Sector Industrial', es: 'Otro Sector Industrial', en: 'Other Industrial Sector', pt: 'Outro Setor Industrial' }
];

const URGENCY_OPTIONS = [
  { value: 'Inmediato (0 - 3 meses)', es: 'Inmediato (0 - 3 meses)', en: 'Immediate (0 - 3 months)', pt: 'Imediato (0 - 3 meses)' },
  { value: 'Corto Plazo (3 - 6 meses)', es: 'Corto Plazo (3 - 6 meses)', en: 'Short Term (3 - 6 months)', pt: 'Curto Prazo (3 - 6 meses)' },
  { value: 'Mediano Plazo (6 - 12 meses)', es: 'Mediano Plazo (6 - 12 meses)', en: 'Medium Term (6 - 12 months)', pt: 'Médio Prazo (6 - 12 meses)' },
  { value: 'Exploración Estratégica (12+ meses)', es: 'Exploración Estratégica (12+ meses)', en: 'Strategic Exploration (12+ months)', pt: 'Exploração Estratégica (12+ meses)' }
];

const BUDGET_OPTIONS = [
  { value: 'USD $5K - $20K (Piloto Inicial)', es: 'USD $5K - $20K (Piloto Inicial)', en: 'USD $5K - $20K (Initial Pilot)', pt: 'USD $5K - $20K (Piloto Inicial)' },
  { value: 'USD $20K - $50K (Co-Desarrollo I+D)', es: 'USD $20K - $50K (Co-Desarrollo I+D)', en: 'USD $20K - $50K (R&D Co-Development)', pt: 'USD $20K - $50K (Co-Desenvolvimento P&D)' },
  { value: 'USD $50K - $150K (Escalamiento)', es: 'USD $50K - $150K (Escalamiento)', en: 'USD $50K - $150K (Scale-Up)', pt: 'USD $50K - $150K (Escalonamento)' },
  { value: 'USD $150K+ (Alianza Estratégica)', es: 'USD $150K+ (Alianza Estratégica)', en: 'USD $150K+ (Strategic Alliance)', pt: 'USD $150K+ (Aliança Estratégica)' },
  { value: 'A definir según propuesta', es: 'A definir según propuesta', en: 'To be defined based on proposal', pt: 'A definir conforme proposta' }
];

const DEFAULT_IP_BY_LANG = {
  ES: 'Propiedad compartida o licencia exclusiva de uso',
  EN: 'Shared ownership or exclusive license for use',
  PT: 'Propriedade compartilhada ou licença exclusiva de uso'
};

const DEFAULT_COUNTRY_BY_LANG = {
  ES: 'Perú',
  EN: 'Peru',
  PT: 'Peru'
};

export default function SubmitCorporateNeedModal({ isOpen, onClose, onSuccess }) {
  const { lang, tx } = useLanguage();

  const [formData, setFormData] = useState({
    // Anonimato & Contacto
    isAnonymous: false,
    companyName: '',
    sector: 'Agroindustria & Alimentos',
    contactPerson: '',
    email: '',
    whatsapp: '',
    website: '',

    // Detalles del Reto / Necesidad
    title: '',
    category: 'Biotecnología Agrícola & Bioinsumos',
    description: '',
    urgency: 'Mediano Plazo (6 - 12 meses)',

    // Contexto Técnico & Recursos
    estimatedBudget: 'USD $20K - $50K (Co-Desarrollo I+D)',
    country: DEFAULT_COUNTRY_BY_LANG[lang] || 'Perú',
    region: '',
    existingInfrastructure: '',
    previousAttempts: '',

    // Modelo de Vinculación Buscado
    collaborationTypes: ['codesarrollo', 'piloto'],
    ipExpectations: DEFAULT_IP_BY_LANG[lang] || DEFAULT_IP_BY_LANG.ES
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const closeRef = useRef(null);

  useEffect(() => {
    setFormData(prev => {
      const next = { ...prev };
      if (Object.values(DEFAULT_IP_BY_LANG).includes(prev.ipExpectations)) {
        next.ipExpectations = DEFAULT_IP_BY_LANG[lang] || DEFAULT_IP_BY_LANG.ES;
      }
      if (Object.values(DEFAULT_COUNTRY_BY_LANG).includes(prev.country)) {
        next.country = DEFAULT_COUNTRY_BY_LANG[lang] || DEFAULT_COUNTRY_BY_LANG.ES;
      }
      return next;
    });
  }, [lang]);

  // Tecla Escape para cerrar
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  // Focus inicial
  useEffect(() => {
    if (isOpen && closeRef.current) closeRef.current.focus();
  }, [isOpen]);

  if (!isOpen) return null;

  const collaborationTypesList = [
    {
      id: 'codesarrollo',
      label: tx('Co-Desarrollo de I+D', 'R&D Co-Development', 'Co-Desenvolvimento de P&D'),
      desc: tx(
        'Desarrollar la solución en conjunto con capacidades científicas/startups',
        'Jointly develop the solution alongside scientific teams and startups',
        'Desenvolver a solução em conjunto com capacidades científicas/startups'
      )
    },
    {
      id: 'piloto',
      label: tx('Piloto de Validación en Campo', 'Field Validation Pilot', 'Piloto de Validação em Campo'),
      desc: tx(
        'Poner a prueba la tecnología en nuestras instalaciones o cultivos',
        'Test the technology in our facilities, plants, or crop fields',
        'Testar a tecnologia em nossas instalações ou cultivos'
      )
    },
    {
      id: 'licencia',
      label: tx('Licenciamiento Tecnológico', 'Technology Licensing', 'Licenciamento Tecnológico'),
      desc: tx(
        'Incorporar patente o propiedad intelectual ya desarrollada',
        'Incorporate an already developed patent or intellectual property',
        'Incorporar patente ou propriedade intelectual já desenvolvida'
      )
    },
    {
      id: 'transferencia',
      label: tx('Transferencia de Conocimiento', 'Knowledge Transfer', 'Transferência de Conhecimento'),
      desc: tx(
        'Asistencia técnica y escalamiento de procesos',
        'Technical assistance and bioprocess scale-up',
        'Assistência técnica e escalonamento de processos'
      )
    },
    {
      id: 'venture_client',
      label: tx('Venture Client / Coinversión', 'Venture Client / Co-Investment', 'Venture Client / Coinvestimento'),
      desc: tx(
        'Evaluar convertirse en cliente ancla o coinversionista',
        'Evaluate becoming an anchor customer or co-investor',
        'Avaliar tornar-se cliente-âncora ou coinvestidor'
      )
    }
  ];

  const selectedSectorObj = SECTOR_OPTIONS.find(s => s.value === formData.sector);
  const localizedSelectedSector = selectedSectorObj
    ? tx(selectedSectorObj.es, selectedSectorObj.en, selectedSectorObj.pt)
    : formData.sector;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleCollaborationToggle = (id) => {
    setFormData(prev => {
      const exists = prev.collaborationTypes.includes(id);
      return {
        ...prev,
        collaborationTypes: exists
          ? prev.collaborationTypes.filter(item => item !== id)
          : [...prev.collaborationTypes, id]
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveError('');

    const result = await saveCorporateNeedSubmission(formData);
    setSaving(false);

    if (result.success) {
      setSubmitted(true);
      if (onSuccess) onSuccess(result.entry);
    } else {
      setSaveError(tx(
        'Ocurrió un error al registrar el desafío. Por favor intenta de nuevo.',
        'An error occurred while submitting the challenge. Please try again.',
        'Ocorreu um erro ao registrar o desafio. Por favor, tente novamente.'
      ));
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setCurrentStep(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bio-navyDark/85 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="corporate-modal-title"
    >
      <div className="bg-white w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl border border-bio-navy/10 relative my-6 max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-bio-navy text-white p-6 sm:p-8 relative">
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label={tx('Cerrar modal', 'Close modal', 'Fechar modal')}
            className="absolute top-5 right-5 p-2 text-gray-300 hover:text-white rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-bio-neon/20 text-bio-neon font-mono text-[11px] font-black uppercase tracking-wider border border-bio-neon/30 flex items-center gap-1.5">
              <Handshake className="w-3.5 h-3.5" />
              {tx('Bio-Matchmaking Corporativo', 'Corporate Bio-Matchmaking', 'Bio-Matchmaking Corporativo')}
            </span>
          </div>

          <h3 id="corporate-modal-title" className="text-2xl sm:text-3xl font-extrabold text-white">
            {tx('Publicar Desafío de Innovación Abierta', 'Submit Open Innovation Challenge', 'Publicar Desafio de Inovação Aberta')}
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 mt-1.5 leading-relaxed max-w-2xl">
            {tx(
              'Conecta tus necesidades tecnológicas con la red de startups, investigadores y científicos de Biohub Venture para co-desarrollar soluciones biotecnológicas.',
              'Connect your technology needs with Biohub Venture’s network of startups, researchers, and scientists to co-develop biotech solutions.',
              'Conecte suas necessidades tecnológicas com a rede de startups, pesquisadores e cientistas da Biohub Venture para codesenvolver soluções biotecnológicas.'
            )}
          </p>

          {/* Stepper Progress */}
          {!submitted && (
            <div className="flex items-center space-x-2 mt-6 pt-4 border-t border-white/10 text-xs">
              {[
                { step: 1, label: tx('1. Perfil & Anonimato', '1. Profile & Anonymity', '1. Perfil & Anonimato') },
                { step: 2, label: tx('2. El Desafío', '2. The Challenge', '2. O Desafio') },
                { step: 3, label: tx('3. Contexto Técnico', '3. Technical Context', '3. Contexto Técnico') },
                { step: 4, label: tx('4. Vinculación Buscada', '4. Desired Partnership', '4. Parceria Buscada') }
              ].map(s => (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setCurrentStep(s.step)}
                  className={`flex-1 py-1.5 px-2 rounded-lg font-extrabold text-center transition-all ${
                    currentStep === s.step
                      ? 'bg-bio-neon text-bio-navyDark shadow-md'
                      : currentStep > s.step
                      ? 'bg-bio-green/40 text-white'
                      : 'bg-white/10 text-gray-400 hover:bg-white/15'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 text-bio-textDark bg-bio-cream/30">
          
          {submitted ? (
            <div className="text-center py-10 space-y-5">
              <div className="w-20 h-20 rounded-full bg-bio-green/15 text-bio-green flex items-center justify-center mx-auto border-2 border-bio-green/30 shadow-inner">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <h4 className="text-3xl font-extrabold text-bio-navy">
                {tx('¡Desafío Registrado con Éxito!', 'Challenge Successfully Submitted!', 'Desafio Registrado com Sucesso!')}
              </h4>

              <p className="text-sm text-bio-textMuted max-w-lg mx-auto leading-relaxed">
                {tx(
                  'Tu necesidad tecnológica ha sido incorporada a nuestro motor de ',
                  'Your technology need has been added to our ',
                  'Sua necessidade tecnológica foi incorporada ao nosso motor de '
                )}
                <strong>Bio-Matchmaking</strong>
                {tx('.', ' engine.', '.')}
                {formData.isAnonymous ? (
                  <span className="block mt-2 font-bold text-bio-navy bg-bio-green/10 p-3 rounded-xl border border-bio-green/20">
                    {tx(
                      '🛡️ Publicado en modo CONFIDENCIAL / ANÓNIMO. Tu identidad está protegida y sólo el equipo de Biohub Venture gestionará las vinculaciones iniciales.',
                      '🛡️ Published in CONFIDENTIAL / ANONYMOUS mode. Your identity is protected and only the Biohub Venture team will manage initial introductions.',
                      '🛡️ Publicado em modo CONFIDENCIAL / ANÔNIMO. Sua identidade está protegida e apenas a equipe da Biohub Venture gerenciará as conexões iniciais.'
                    )}
                  </span>
                ) : (
                  <span className="block mt-2 font-bold text-bio-navy">
                    {tx(
                      'Publicado visibilizando tu empresa para conectar con startups y centros de I+D.',
                      'Published displaying your company name to connect directly with startups and R&D centers.',
                      'Publicado exibindo sua empresa para conectar com startups e centros de P&D.'
                    )}
                  </span>
                )}
              </p>

              <div className="pt-4 flex justify-center space-x-3">
                <button
                  onClick={handleReset}
                  className="px-8 py-3.5 rounded-xl bg-bio-green text-white font-extrabold text-xs uppercase tracking-wider hover:bg-bio-greenDark transition-colors shadow-md"
                >
                  {tx('Volver al Catálogo de Desafíos', 'Back to Challenge Catalog', 'Voltar ao Catálogo de Desafios')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {saveError && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                  {saveError}
                </div>
              )}

              {/* ── PASO 1: PERFIL & ANONIMATO ── */}
              {currentStep === 1 && (
                <div className="space-y-5 animate-fade-in">
                  
                  {/* Option Anónimo Box */}
                  <div className="p-5 rounded-2xl bg-white border-2 border-bio-green/40 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-9 h-9 rounded-xl bg-bio-navy text-bio-neon flex items-center justify-center font-bold">
                          <Lock className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-extrabold text-bio-navy">
                            {tx(
                              '¿Deseas publicar este reto de forma ANÓNIMA / CONFIDENCIAL?',
                              'Would you like to publish this challenge ANONYMOUSLY / CONFIDENTIALLY?',
                              'Deseja publicar este desafio de forma ANÔNIMA / CONFIDENCIAL?'
                            )}
                          </h4>
                          <p className="text-[11px] text-bio-textMuted">
                            {tx(
                              'Tus datos de contacto quedan protegidos en BHV y en la web pública solo se verá "Empresa Confidencial".',
                              'Your contact details remain protected by BHV, and only "Confidential Company" will appear publicly.',
                              'Seus dados de contato ficam protegidos na BHV e no site público aparecerá apenas "Empresa Confidencial".'
                            )}
                          </p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          name="isAnonymous"
                          checked={formData.isAnonymous}
                          onChange={handleChange}
                          className="sr-only peer"
                        />
                        <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-bio-green"></div>
                      </label>
                    </div>

                    {formData.isAnonymous && (
                      <div className="p-3 rounded-xl bg-bio-cream border border-bio-green/30 text-xs text-bio-navy font-bold flex items-center space-x-2">
                        <EyeOff className="w-4 h-4 text-bio-green flex-shrink-0" />
                        <span>
                          {tx(
                            `Modo Confidencial Activado: Se mostrará como "Empresa Confidencial • ${localizedSelectedSector}"`,
                            `Confidential Mode Enabled: Will appear as "Confidential Company • ${localizedSelectedSector}"`,
                            `Modo Confidencial Ativado: Será exibido como "Empresa Confidencial • ${localizedSelectedSector}"`
                          )}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-bio-navy mb-1">
                        {tx('Nombre de la Empresa / Organización *', 'Company / Organization Name *', 'Nome da Empresa / Organização *')}
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        required
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder={tx('Ej. Grupo AgroIndustrial del Sur', 'e.g. Southern AgroIndustrial Group', 'Ex. Grupo AgroIndustrial do Sul')}
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-white font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-bio-navy mb-1">
                        {tx('Sector o Industria *', 'Sector or Industry *', 'Setor ou Indústria *')}
                      </label>
                      <select
                        name="sector"
                        value={formData.sector}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-white font-semibold"
                      >
                        {SECTOR_OPTIONS.map(sec => (
                          <option key={sec.value} value={sec.value}>
                            {tx(sec.es, sec.en, sec.pt)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-bio-navy mb-1">
                        {tx('Persona de Contacto / Líder de Innovación *', 'Contact Person / Innovation Lead *', 'Pessoa de Contato / Líder de Inovação *')}
                      </label>
                      <input
                        type="text"
                        name="contactPerson"
                        required
                        value={formData.contactPerson}
                        onChange={handleChange}
                        placeholder={tx('Ej. Ing. Carlos Mendoza', 'e.g. Carlos Mendoza', 'Ex. Eng. Carlos Mendoza')}
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-white font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-bio-navy mb-1">
                        {tx('Correo Electrónico Corporativo *', 'Corporate Email *', 'E-mail Corporativo *')}
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={tx('carlos@empresa.com', 'carlos@company.com', 'carlos@empresa.com')}
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-white font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-bio-navy mb-1">
                        {tx('WhatsApp / Teléfono *', 'WhatsApp / Phone *', 'WhatsApp / Telefone *')}
                      </label>
                      <input
                        type="text"
                        name="whatsapp"
                        required
                        value={formData.whatsapp}
                        onChange={handleChange}
                        placeholder="+51 987 654 321"
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-white font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-bio-navy mb-1">
                      {tx('Sitio Web Corporativo (Opcional)', 'Corporate Website (Optional)', 'Site Corporativo (Opcional)')}
                    </label>
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      placeholder={tx('https://www.empresa.com', 'https://www.company.com', 'https://www.empresa.com')}
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-white font-semibold"
                    />
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="px-6 py-3 rounded-xl bg-bio-navy text-white text-xs font-extrabold uppercase tracking-wider hover:bg-bio-navyDark transition-colors"
                    >
                      {tx('Siguiente: Definición del Desafío →', 'Next: Challenge Definition →', 'Próximo: Definição do Desafio →')}
                    </button>
                  </div>

                </div>
              )}

              {/* ── PASO 2: EL DESAFÍO DE INNOVACIÓN ── */}
              {currentStep === 2 && (
                <div className="space-y-5 animate-fade-in">
                  
                  <div>
                    <label className="block text-xs font-extrabold text-bio-navy mb-1">
                      {tx(
                        'Título del Desafío / Necesidad Tecnológica * (Máx. 100 caracteres)',
                        'Challenge / Technology Need Title * (Max. 100 characters)',
                        'Título do Desafio / Necessidade Tecnológica * (Máx. 100 caracteres)'
                      )}
                    </label>
                    <input
                      type="text"
                      name="title"
                      required
                      maxLength={100}
                      value={formData.title}
                      onChange={handleChange}
                      placeholder={tx(
                        'Ej. Biofungicida natural para control de plagas en cultivos de cacao de alta humedad',
                        'e.g. Natural biofungicide for pest control in high-humidity cacao crops',
                        'Ex. Biofungicida natural para controle de pragas em lavouras de cacau de alta umidade'
                      )}
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-white font-semibold"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-bio-navy mb-1">
                        {tx('Categoría Biotecnológica *', 'Biotechnology Category *', 'Categoria Biotecnológica *')}
                      </label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-white font-semibold"
                      >
                        {CATEGORY_OPTIONS.map(cat => (
                          <option key={cat.value} value={cat.value}>
                            {tx(cat.es, cat.en, cat.pt)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-bio-navy mb-1">
                        {tx('Horizonte de Tiempo / Urgencia *', 'Timeline / Urgency *', 'Horizonte de Tempo / Urgência *')}
                      </label>
                      <select
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-bio-paper/30 font-semibold"
                      >
                        {URGENCY_OPTIONS.map(urg => (
                          <option key={urg.value} value={urg.value}>
                            {tx(urg.es, urg.en, urg.pt)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-bio-navy mb-1">
                      {tx(
                        'Descripción del Problema u Oportunidad de Innovación *',
                        'Problem or Innovation Opportunity Description *',
                        'Descrição do Problema ou Oportunidade de Inovação *'
                      )}
                    </label>
                    <textarea
                      name="description"
                      required
                      rows={5}
                      value={formData.description}
                      onChange={handleChange}
                      placeholder={tx(
                        'Describe claramente la necesidad técnica, los requerimientos de desempeño esperados y el impacto buscado en tus operaciones...',
                        'Clearly describe the technical need, expected performance requirements, and target impact on your operations...',
                        'Descreva claramente a necessidade técnica, os requisitos de desempenho esperados e o impacto buscado em suas operações...'
                      )}
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-white font-semibold"
                    />
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="px-5 py-2.5 rounded-xl border border-bio-navy/20 text-bio-navy text-xs font-bold hover:bg-white"
                    >
                      {tx('← Atrás', '← Back', '← Voltar')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      className="px-6 py-3 rounded-xl bg-bio-navy text-white text-xs font-extrabold uppercase tracking-wider hover:bg-bio-navyDark transition-colors"
                    >
                      {tx('Siguiente: Contexto Técnico →', 'Next: Technical Context →', 'Próximo: Contexto Técnico →')}
                    </button>
                  </div>

                </div>
              )}

              {/* ── PASO 3: CONTEXTO TÉCNICO & RECURSOS ── */}
              {currentStep === 3 && (
                <div className="space-y-5 animate-fade-in">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold text-bio-navy mb-1">
                        {tx('Presupuesto / Alcance Estimado *', 'Estimated Budget / Scope *', 'Orçamento / Escopo Estimado *')}
                      </label>
                      <select
                        name="estimatedBudget"
                        value={formData.estimatedBudget}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-white font-semibold"
                      >
                        {BUDGET_OPTIONS.map(b => (
                          <option key={b.value} value={b.value}>
                            {tx(b.es, b.en, b.pt)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-bio-navy mb-1">
                        {tx('País / Región de Aplicación *', 'Target Country / Region *', 'País / Região de Aplicação *')}
                      </label>
                      <input
                        type="text"
                        name="country"
                        required
                        value={formData.country}
                        onChange={handleChange}
                        placeholder={tx('Ej. Perú / Amazonía / LATAM', 'e.g. Peru / Amazonia / LATAM', 'Ex. Peru / Amazônia / LATAM')}
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-white font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-bio-navy mb-1">
                      {tx(
                        'Infraestructura Física o Recursos Disponibles (Opcional)',
                        'Available Physical Infrastructure or Resources (Optional)',
                        'Infraestrutura Física ou Recursos Disponíveis (Opcional)'
                      )}
                    </label>
                    <textarea
                      name="existingInfrastructure"
                      rows={2}
                      value={formData.existingInfrastructure}
                      onChange={handleChange}
                      placeholder={tx(
                        'Ej. Laboratorio de biología molecular disponible, 50 hectáreas de cultivo de prueba, planta piloto...',
                        'e.g. Molecular biology lab available, 50 hectares of test crops, pilot plant...',
                        'Ex. Laboratório de biologia molecular disponível, 50 hectares de cultivo de teste, planta piloto...'
                      )}
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-white font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-bio-navy mb-1">
                      {tx('Antecedentes o Intentos Previos (Opcional)', 'Background or Previous Attempts (Optional)', 'Histórico ou Tentativas Anteriores (Opcional)')}
                    </label>
                    <textarea
                      name="previousAttempts"
                      rows={2}
                      value={formData.previousAttempts}
                      onChange={handleChange}
                      placeholder={tx(
                        'Menciona si han probado otras soluciones antes y qué aspectos no lograron los resultados deseados...',
                        'Mention if you have tested other solutions previously and which aspects fell short of expectations...',
                        'Mencione se já testaram outras soluções antes e quais aspectos não alcançaram os resultados desejados...'
                      )}
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-white font-semibold"
                    />
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="px-5 py-2.5 rounded-xl border border-bio-navy/20 text-bio-navy text-xs font-bold hover:bg-white"
                    >
                      {tx('← Atrás', '← Back', '← Voltar')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(4)}
                      className="px-6 py-3 rounded-xl bg-bio-navy text-white text-xs font-extrabold uppercase tracking-wider hover:bg-bio-navyDark transition-colors"
                    >
                      {tx('Siguiente: Modelo de Vinculación →', 'Next: Collaboration Model →', 'Próximo: Modelo de Parceria →')}
                    </button>
                  </div>

                </div>
              )}

              {/* ── PASO 4: MODELO DE VINCULACIÓN BUSCADO (MATCHMAKING) ── */}
              {currentStep === 4 && (
                <div className="space-y-5 animate-fade-in">
                  
                  <div>
                    <label className="block text-xs font-extrabold text-bio-navy mb-2">
                      {tx(
                        'Selecciona los Modelos de Vinculación Interesantes (Puedes elegir varios):',
                        'Select Collaboration Models of Interest (You may select multiple):',
                        'Selecione os Modelos de Parceria de Interesse (Pode escolher vários):'
                      )}
                    </label>
                    <div className="grid grid-cols-1 gap-2.5">
                      {collaborationTypesList.map(col => {
                        const checked = formData.collaborationTypes.includes(col.id);
                        return (
                          <div
                            key={col.id}
                            onClick={() => handleCollaborationToggle(col.id)}
                            className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-start space-x-3 ${
                              checked
                                ? 'bg-bio-green/10 border-bio-green text-bio-navy'
                                : 'bg-white border-bio-navy/10 hover:border-bio-navy/30'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => {}}
                              className="mt-0.5 rounded text-bio-green focus:ring-bio-green"
                            />
                            <div>
                              <p className="text-xs font-extrabold text-bio-navy">{col.label}</p>
                              <p className="text-[11px] text-bio-textMuted">{col.desc}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-bio-navy mb-1">
                      {tx(
                        'Expectativa de Propiedad Intelectual / Acuerdos',
                        'Intellectual Property / Agreement Expectations',
                        'Expectativa de Propriedade Intelectual / Acordos'
                      )}
                    </label>
                    <input
                      type="text"
                      name="ipExpectations"
                      value={formData.ipExpectations}
                      onChange={handleChange}
                      placeholder={tx(
                        'Ej. Co-propiedad de patente, acuerdo de secreto, contrato de suministro exclusivo',
                        'e.g. Patent co-ownership, trade secret agreement, exclusive supply contract',
                        'Ex. Copropriedade de patente, acordo de segredo industrial, contrato de fornecimento exclusivo'
                      )}
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-bio-navy/20 focus:border-bio-green focus:outline-none bg-white font-semibold"
                    />
                  </div>

                  <div className="p-4 rounded-2xl bg-bio-navy text-white text-xs space-y-1">
                    <p className="font-extrabold text-bio-neon flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4" />
                      {tx('Garantía de Vinculación Biohub Venture', 'Biohub Venture Matchmaking Guarantee', 'Garantia de Conexão Biohub Venture')}
                    </p>
                    <p className="text-white/80 text-[11px] leading-relaxed">
                      {tx(
                        'El equipo de BHV evalúa la propuesta tecnológica de las startups antes de presentar las opciones de matchmaking para garantizar rigor científico y viabilidad técnica.',
                        'The BHV team evaluates startup technology proposals prior to presenting matchmaking options to ensure scientific rigor and technical feasibility.',
                        'A equipe da BHV avalia a proposta tecnológica das startups antes de apresentar as opções de matchmaking para garantir rigor científico e viabilidade técnica.'
                      )}
                    </p>
                  </div>

                  <div className="flex justify-between pt-4 border-t border-bio-navy/10">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      className="px-5 py-2.5 rounded-xl border border-bio-navy/20 text-bio-navy text-xs font-bold hover:bg-white"
                    >
                      {tx('← Atrás', '← Back', '← Voltar')}
                    </button>

                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center px-8 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider text-white bg-bio-green hover:bg-bio-greenDark shadow-lg transition-all disabled:opacity-60"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      <span>
                        {saving
                          ? tx('Registrando...', 'Submitting...', 'Registrando...')
                          : tx('Publicar Desafío para Bio-Matchmaking', 'Publish Challenge for Bio-Matchmaking', 'Publicar Desafio para Bio-Matchmaking')}
                      </span>
                    </button>
                  </div>

                </div>
              )}

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
