import React, { useState, useEffect } from 'react';
import {
  X, CheckCircle2, ShieldAlert, Leaf,
  ChevronRight, ChevronLeft, Send, Check, Edit3
} from 'lucide-react';
import { saveTechnologySubmission } from '../services/dbService';
import { useLanguage } from '../context/LanguageContext';

export default function SubmitTechnologyModal({ isOpen, onClose, userSession, targetStartup, onTechnologyAdded }) {
  const { tx } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState({
    // Contact
    isDirectOwner: true,
    ownerName: targetStartup?.name || userSession?.startupName || '',
    contactPerson: targetStartup?.founders?.[0] || '',
    contactEmail: userSession?.email || '',
    whatsapp: targetStartup?.whatsapp || '',
    website: targetStartup?.website || '',

    // Tech Features
    title: targetStartup?.tagline || '',
    shortSummary: targetStartup?.description || '',
    description: targetStartup?.description || '',
    keywords: targetStartup?.category || '',
    category: targetStartup?.category || 'FoodTech & Bioinsumos',
    techTypes: ['Proceso Biotecnológico', 'Biomaterial'],

    // Countries & Appraisal
    developedIn: targetStartup?.country || 'Perú',
    deployedIn: targetStartup?.country || 'Perú',
    technologyAppraisal: targetStartup?.achievements?.join(', ') || '',

    // Environmental Benefits
    benefits: ['Biodiversidad y Ecosistemas', 'Alimentos y Nutrición', 'Reducción de Gases GEI'],
    summaryOfBenefits: targetStartup?.metrics || '',

    // TRL / Readiness
    trlLevel: targetStartup?.srlLevel || 'TRL 5-6: Tecnología demostrada en entorno relevante (MVP Funcional)',

    // Business & Collaboration
    collaborationTypes: ['I+D conjunto / Transferencia tecnológica', 'Licenciamiento de Tecnología'],
    investmentSought: targetStartup?.stage?.toLowerCase().includes('seed') ? 'Yes' : 'No',
    investmentAmount: targetStartup?.stage || 'USD $250,000',

    // IP
    ipStatus: 'Patente en Trámite / Solicitud PCT'
  });

  // Re-sync if targetStartup changes
  useEffect(() => {
    if (targetStartup) {
      setFormData({
        isDirectOwner: true,
        ownerName: targetStartup.name || '',
        contactPerson: targetStartup.founders?.[0] || '',
        contactEmail: userSession?.email || '',
        whatsapp: targetStartup.whatsapp || '',
        website: targetStartup.website || '',
        title: targetStartup.tagline || '',
        shortSummary: targetStartup.description || '',
        description: targetStartup.description || '',
        keywords: targetStartup.category || '',
        category: targetStartup.category || 'FoodTech & Bioinsumos',
        techTypes: ['Proceso Biotecnológico', 'Biomaterial'],
        developedIn: targetStartup.country || 'Perú',
        deployedIn: targetStartup.country || 'Perú',
        technologyAppraisal: targetStartup.achievements?.join(', ') || '',
        benefits: ['Biodiversidad y Ecosistemas', 'Alimentos y Nutrición', 'Reducción de Gases GEI'],
        summaryOfBenefits: targetStartup.metrics || '',
        trlLevel: targetStartup.srlLevel || 'TRL 5-6: Tecnología demostrada en entorno relevante (MVP Funcional)',
        collaborationTypes: ['I+D conjunto / Transferencia tecnológica', 'Licenciamiento de Tecnología'],
        investmentSought: targetStartup.stage?.toLowerCase().includes('seed') ? 'Yes' : 'No',
        investmentAmount: targetStartup.stage || 'USD $250,000',
        ipStatus: 'Patente en Trámite / Solicitud PCT'
      });
    }
  }, [targetStartup, userSession]);

  if (!isOpen) return null;

  const techTypeOptions = [
    { value: 'Biomaterial', label: tx('Biomaterial', 'Biomaterial', 'Biomaterial') },
    { value: 'Diseño Genético / Molecular', label: tx('Diseño Genético / Molecular', 'Genetic / Molecular Design', 'Design Genético / Molecular') },
    { value: 'Proceso Biotecnológico', label: tx('Proceso Biotecnológico', 'Biotechnological Process', 'Processo Biotecnológico') },
    { value: 'Sistema / Software Bio-AI', label: tx('Sistema / Software Bio-AI', 'Bio-AI System / Software', 'Sistema / Software Bio-IA') },
    { value: 'Dispositivo o Equipo', label: tx('Dispositivo o Equipo', 'Device or Equipment', 'Dispositivo ou Equipamento') },
    { value: 'Bioinstalación / Planta', label: tx('Bioinstalación / Planta', 'Bio-facility / Plant', 'Bioinstalação / Planta') },
  ];

  const environmentalOptions = [
    { value: 'Agua y Cuerpos Hídricos', label: tx('Agua y Cuerpos Hídricos', 'Water & Water Bodies', 'Água e Corpos Hídricos') },
    { value: 'Suelo y Tierra', label: tx('Suelo y Tierra', 'Soil & Land', 'Solo e Terra') },
    { value: 'Aire', label: tx('Aire', 'Air', 'Ar') },
    { value: 'Bosques y Flora', label: tx('Bosques y Flora', 'Forests & Flora', 'Florestas e Flora') },
    { value: 'Alimentos y Nutrición', label: tx('Alimentos y Nutrición', 'Food & Nutrition', 'Alimentos e Nutrição') },
    { value: 'Biodiversidad y Ecosistemas', label: tx('Biodiversidad y Ecosistemas', 'Biodiversity & Ecosystems', 'Biodiversidade e Ecossistemas') },
    { value: 'Reducción de Gases GEI', label: tx('Reducción de Gases GEI', 'GHG Emissions Reduction', 'Redução de Gases GEE') },
    { value: 'Energía Limpia', label: tx('Energía Limpia', 'Clean Energy', 'Energia Limpa') },
    { value: 'Economía Circular', label: tx('Economía Circular', 'Circular Economy', 'Economia Circular') },
  ];

  const collaborationOptions = [
    { value: 'Licenciamiento de Tecnología', label: tx('Licenciamiento de Tecnología', 'Technology Licensing', 'Licenciamento de Tecnologia') },
    { value: 'Venta / Distribución', label: tx('Venta / Distribución', 'Sales / Distribution', 'Venda / Distribuição') },
    { value: 'Prestación de Servicios Bio', label: tx('Prestación de Servicios Bio', 'Bio Service Provision', 'Prestação de Serviços Bio') },
    { value: 'I+D conjunto / Transferencia tecnológica', label: tx('I+D conjunto / Transferencia tecnológica', 'Joint R&D / Technology Transfer', 'P&D conjunto / Transferência tecnológica') },
    { value: 'Joint Venture / Coinversión', label: tx('Joint Venture / Coinversión', 'Joint Venture / Co-investment', 'Joint Venture / Coinvestimento') },
    { value: 'Otros', label: tx('Otros', 'Other', 'Outros') },
  ];

  const trlOptions = [
    {
      code: 'TRL 1-2',
      value: 'TRL 1-2: Principios básicos observados & concepto formulado',
      label: tx(
        'TRL 1-2: Principios básicos observados & concepto formulado',
        'TRL 1-2: Basic principles observed & concept formulated',
        'TRL 1-2: Princípios básicos observados & conceito formulado'
      ),
    },
    {
      code: 'TRL 3-4',
      value: 'TRL 3-4: Prueba de concepto experimental & validación en laboratorio',
      label: tx(
        'TRL 3-4: Prueba de concepto experimental & validación en laboratorio',
        'TRL 3-4: Experimental proof of concept & laboratory validation',
        'TRL 3-4: Prova de conceito experimental & validação em laboratório'
      ),
    },
    {
      code: 'TRL 5-6',
      value: 'TRL 5-6: Tecnología demostrada en entorno relevante (MVP Funcional)',
      label: tx(
        'TRL 5-6: Tecnología demostrada en entorno relevante (MVP Funcional)',
        'TRL 5-6: Technology demonstrated in relevant environment (Functional MVP)',
        'TRL 5-6: Tecnologia demonstrada em ambiente relevante (MVP Funcional)'
      ),
    },
    {
      code: 'TRL 7',
      value: 'TRL 7: Demostración de prototipo en entorno operativo real',
      label: tx(
        'TRL 7: Demostración de prototipo en entorno operativo real',
        'TRL 7: Prototype demonstration in real operational environment',
        'TRL 7: Demonstração de protótipo em ambiente operacional real'
      ),
    },
    {
      code: 'TRL 8',
      value: 'TRL 8: Sistema completo, certificado y calificado para mercado',
      label: tx(
        'TRL 8: Sistema completo, certificado y calificado para mercado',
        'TRL 8: Complete system, certified and qualified for market',
        'TRL 8: Sistema completo, certificado e qualificado para mercado'
      ),
    },
    {
      code: 'TRL 9',
      value: 'TRL 9: Sistema comercial operando en mercado (En Escalamiento)',
      label: tx(
        'TRL 9: Sistema comercial operando en mercado (En Escalamiento)',
        'TRL 9: Commercial system operating in market (Scaling)',
        'TRL 9: Sistema comercial operando no mercado (Em Escala)'
      ),
    },
  ];

  const ipOptions = [
    { value: 'Patente Concedida', label: tx('Patente Concedida', 'Granted Patent', 'Patente Concedida') },
    { value: 'Patente en Trámite / Solicitud PCT', label: tx('Patente en Trámite / Solicitud PCT', 'Patent Pending / PCT Application', 'Patente em Andamento / Pedido PCT') },
    { value: 'Secreto Industrial / Trade Secret', label: tx('Secreto Industrial / Trade Secret', 'Trade Secret', 'Segredo Industrial / Trade Secret') },
    { value: 'Registro de Software / Copyright', label: tx('Registro de Software / Copyright', 'Software Registration / Copyright', 'Registro de Software / Copyright') },
    { value: 'En proceso de protección / Open Source', label: tx('En proceso de protección / Open Source', 'Protection in progress / Open Source', 'Em processo de proteção / Open Source') },
  ];

  const countryOptions = [
    { value: 'Perú', label: tx('Perú 🇵🇪', 'Peru 🇵🇪', 'Peru 🇵🇪') },
    { value: 'Colombia', label: tx('Colombia 🇨🇴', 'Colombia 🇨🇴', 'Colômbia 🇨🇴') },
    { value: 'Ecuador', label: tx('Ecuador 🇪🇨', 'Ecuador 🇪🇨', 'Equador 🇪🇨') },
    { value: 'El Salvador', label: tx('El Salvador 🇸🇻', 'El Salvador 🇸🇻', 'El Salvador 🇸🇻') },
    { value: 'Venezuela', label: tx('Venezuela 🇻🇪', 'Venezuela 🇻🇪', 'Venezuela 🇻🇪') },
  ];

  const deployedOptions = [
    ...countryOptions,
    { value: 'Regional LATAM', label: tx('Regional LATAM 🌎', 'Regional LATAM 🌎', 'Regional LATAM 🌎') },
  ];

  const resolveLabel = (list, val) => list.find(o => o.value === val)?.label || val;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleArrayItem = (field, item) => {
    setFormData(prev => {
      const list = prev[field] || [];
      if (list.includes(item)) {
        return { ...prev, [field]: list.filter(i => i !== item) };
      } else {
        return { ...prev, [field]: [...list, item] };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    const existingId = targetStartup && !targetStartup.isNew ? targetStartup.id : null;
    const localizedPayload = {
      ...formData,
      developedIn: resolveLabel(countryOptions, formData.developedIn).replace(/\s*[\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1F5FF}]+$/u, ''),
      deployedIn: resolveLabel(deployedOptions, formData.deployedIn).replace(/\s*[\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1F5FF}]+$/u, ''),
      trlLevel: resolveLabel(trlOptions, formData.trlLevel),
      ipStatus: resolveLabel(ipOptions, formData.ipStatus),
      techTypes: formData.techTypes.map(v => resolveLabel(techTypeOptions, v)),
      benefits: formData.benefits.map(v => resolveLabel(environmentalOptions, v)),
      collaborationTypes: formData.collaborationTypes.map(v => resolveLabel(collaborationOptions, v)),
    };
    const result = await saveTechnologySubmission(localizedPayload, existingId);
    setIsSaving(false);
    if (result.success) {
      setSubmitted(true);
      if (onTechnologyAdded) {
        onTechnologyAdded(result.entry, result.isUpdate);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bio-navyDeep/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 max-h-[92vh] overflow-y-auto space-y-6 shadow-2xl border border-bio-navy/10 relative flex flex-col">

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label={tx('Cerrar', 'Close', 'Fechar')}
          className="absolute top-6 right-6 p-2 rounded-full bg-bio-cream hover:bg-bio-navy/10 text-bio-navy transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-5 my-auto">
            <div className="w-16 h-16 bg-bio-green/20 text-bio-green rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-bio-navy">
                {targetStartup && !targetStartup.isNew
                  ? tx('¡Ficha de Startup Actualizada!', 'Startup Profile Updated!', 'Ficha da Startup Atualizada!')
                  : tx('¡Tecnología Registrada Exitosamente!', 'Technology Successfully Registered!', 'Tecnologia Registrada com Sucesso!')}
              </h3>
              <p className="text-xs sm:text-sm text-bio-textMuted max-w-lg mx-auto leading-relaxed">
                {tx('Los datos de ', 'The details for ', 'Os dados de ')}
                <strong>"{formData.ownerName}"</strong>
                {tx(
                  ' han sido guardados en la base de datos oficial de ',
                  ' have been saved to the official ',
                  ' foram salvos na base de dados oficial da '
                )}
                <strong>Biohub Venture</strong>
                {tx(
                  ' y ya están visibles con tus actualizaciones en el portafolio.',
                  ' database and are now visible with your updates in the portfolio.',
                  ' e já estão visíveis com suas atualizações no portfólio.'
                )}
              </p>
            </div>
            <button
              onClick={() => { setSubmitted(false); onClose(); }}
              className="px-6 py-2.5 rounded-xl bg-bio-navy text-white font-extrabold text-xs uppercase tracking-wider hover:bg-bio-green transition-colors"
            >
              {tx('Ver en el Portafolio', 'View in Portfolio', 'Ver no Portfólio')}
            </button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="space-y-3 pb-4 border-b border-bio-navy/10">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-bio-green/15 text-bio-greenDark text-xs font-black uppercase tracking-wider">
                  <Leaf className="w-3.5 h-3.5 text-bio-green" />
                  <span>
                    {tx(
                      'Base de Datos Tecnológica BHV • Convocatoria 2026-II',
                      'BHV Technology Database • 2026-II Cohort',
                      'Base de Dados Tecnológica BHV • Chamada 2026-II'
                    )}
                  </span>
                </div>
                <span className="text-xs font-bold text-bio-textMuted">
                  {tx(`Paso ${currentStep} de 5`, `Step ${currentStep} of 5`, `Passo ${currentStep} de 5`)}
                </span>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-bio-navy">
                  {targetStartup && !targetStartup.isNew
                    ? tx(
                        `Editar Ficha de ${targetStartup.name}`,
                        `Edit ${targetStartup.name} Profile`,
                        `Editar Ficha de ${targetStartup.name}`
                      )
                    : tx(
                        'Registrar Solución Tecnológica',
                        'Register Technological Solution',
                        'Registrar Solução Tecnológica'
                      )}
                </h2>
                {targetStartup && !targetStartup.isNew && (
                  <p className="text-xs text-bio-greenDark font-bold mt-1 flex items-center space-x-1.5">
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>
                      {tx(
                        'Se han pre-cargado los datos existentes de tu startup. Modifica o completa lo que consideres.',
                        'Your existing startup details have been pre-loaded. Edit or complete any fields as needed.',
                        'Os dados existentes da sua startup foram pré-carregados. Modifique ou complete o que considerar necessário.'
                      )}
                    </span>
                  </p>
                )}
              </div>

              {/* Notice Banner */}
              <div className="p-3.5 rounded-2xl bg-bio-cream/80 border border-bio-navy/10 text-bio-navy text-xs flex items-start space-x-2.5">
                <ShieldAlert className="w-4 h-4 text-bio-green flex-shrink-0 mt-0.5" />
                <p className="leading-snug text-bio-textMuted">
                  <strong>
                    {tx(
                      'Aviso de Propiedad Intelectual:',
                      'Intellectual Property Notice:',
                      'Aviso de Propriedade Intelectual:'
                    )}
                  </strong>{' '}
                  {tx(
                    'No incluyas información confidencial no protegida. Los datos ingresados se estructuran bajo el estándar de evaluación y madurez tecnológica de Biohub Venture.',
                    'Do not include unprotected confidential information. Entered data is structured under Biohub Venture’s technology maturity and evaluation standard.',
                    'Não inclua informações confidenciais desprotegidas. Os dados inseridos são estruturados sob o padrão de avaliação e maturidade tecnológica da Biohub Venture.'
                  )}
                </p>
              </div>
            </div>

            {/* Stepper Progress Bar */}
            <div className="grid grid-cols-5 gap-2 text-center text-[10px] font-bold text-bio-textMuted">
              <div className={`p-1.5 rounded-lg border ${currentStep === 1 ? 'bg-bio-green text-white border-bio-green' : 'bg-bio-cream'}`}>
                {tx('1. Contacto', '1. Contact', '1. Contato')}
              </div>
              <div className={`p-1.5 rounded-lg border ${currentStep === 2 ? 'bg-bio-green text-white border-bio-green' : 'bg-bio-cream'}`}>
                {tx('2. Tecnología', '2. Technology', '2. Tecnologia')}
              </div>
              <div className={`p-1.5 rounded-lg border ${currentStep === 3 ? 'bg-bio-green text-white border-bio-green' : 'bg-bio-cream'}`}>
                {tx('3. Impacto', '3. Impact', '3. Impacto')}
              </div>
              <div className={`p-1.5 rounded-lg border ${currentStep === 4 ? 'bg-bio-green text-white border-bio-green' : 'bg-bio-cream'}`}>
                {tx('4. TRL & IP', '4. TRL & IP', '4. TRL & PI')}
              </div>
              <div className={`p-1.5 rounded-lg border ${currentStep === 5 ? 'bg-bio-green text-white border-bio-green' : 'bg-bio-cream'}`}>
                {tx('5. Inversión', '5. Investment', '5. Investimento')}
              </div>
            </div>

            {/* Form Body By Step */}
            <div className="flex-1 space-y-4 text-xs">

              {/* STEP 1: CONTACT & OWNER INFO */}
              {currentStep === 1 && (
                <div className="space-y-4 animate-fade-in">
                  <h4 className="font-extrabold text-bio-navy text-sm">
                    {tx(
                      '1. Información del Propietario / Entidad Tecnológica',
                      '1. Owner / Technology Entity Information',
                      '1. Informações do Titular / Entidade Tecnológica'
                    )}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx(
                          'Nombre de la Startup / Entidad (Owner) *',
                          'Startup / Entity Name (Owner) *',
                          'Nome da Startup / Entidade (Titular) *'
                        )}
                      </label>
                      <input
                        type="text"
                        name="ownerName"
                        required
                        value={formData.ownerName}
                        onChange={handleChange}
                        placeholder={tx('Ej. CRYBS, BioSafe Me, ApiRobotics', 'e.g. CRYBS, BioSafe Me, ApiRobotics', 'Ex.: CRYBS, BioSafe Me, ApiRobotics')}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-bio-navy/15 focus:border-bio-green focus:outline-none bg-bio-paper/30 font-bold text-bio-navy"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx('Persona de Contacto / Founder *', 'Contact Person / Founder *', 'Pessoa de Contato / Fundador *')}
                      </label>
                      <input
                        type="text"
                        name="contactPerson"
                        required
                        value={formData.contactPerson}
                        onChange={handleChange}
                        placeholder={tx('Nombre y Apellidos', 'Full Name', 'Nome Completo')}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-bio-navy/15 focus:border-bio-green focus:outline-none bg-bio-paper/30 font-bold text-bio-navy"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx('Email de Contacto *', 'Contact Email *', 'E-mail de Contato *')}
                      </label>
                      <input
                        type="email"
                        name="contactEmail"
                        required
                        value={formData.contactEmail}
                        onChange={handleChange}
                        placeholder="founder@startup.com"
                        className="w-full px-3 py-2 rounded-xl border border-bio-navy/15 focus:border-bio-green focus:outline-none bg-bio-paper/30"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx('WhatsApp de Negocios *', 'Business WhatsApp *', 'WhatsApp Corporativo *')}
                      </label>
                      <input
                        type="text"
                        name="whatsapp"
                        required
                        value={formData.whatsapp}
                        onChange={handleChange}
                        placeholder="+51 999 999 999"
                        className="w-full px-3 py-2 rounded-xl border border-bio-navy/15 focus:border-bio-green focus:outline-none bg-bio-paper/30 font-bold text-bio-navy"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx('Sitio Web / URL', 'Website / URL', 'Site / URL')}
                      </label>
                      <input
                        type="url"
                        name="website"
                        value={formData.website}
                        onChange={handleChange}
                        placeholder="https://..."
                        className="w-full px-3 py-2 rounded-xl border border-bio-navy/15 focus:border-bio-green focus:outline-none bg-bio-paper/30"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: TECHNOLOGY FEATURES & TYPE */}
              {currentStep === 2 && (
                <div className="space-y-4 animate-fade-in">
                  <h4 className="font-extrabold text-bio-navy text-sm">
                    {tx(
                      '2. Características & Taxonomía de la Tecnología',
                      '2. Technology Characteristics & Taxonomy',
                      '2. Características & Taxonomia da Tecnologia'
                    )}
                  </h4>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Título de la Tecnología / Solución (Máx. 1000 caracteres) *',
                        'Technology / Solution Title (Max 1000 characters) *',
                        'Título da Tecnologia / Solução (Máx. 1000 caracteres) *'
                      )}
                    </label>
                    <input
                      type="text"
                      name="title"
                      required
                      value={formData.title}
                      onChange={handleChange}
                      placeholder={tx(
                        'Ej. Diagnóstico molecular rápido de dengue mediante amplificación isotérmica portátil',
                        'e.g. Rapid molecular dengue diagnosis via portable isothermal amplification',
                        'Ex.: Diagnóstico molecular rápido de dengue por amplificação isotérmica portátil'
                      )}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-bio-navy/15 focus:border-bio-green focus:outline-none bg-bio-paper/30 font-bold text-bio-navy"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Resumen Corto (Short Summary - Máx. 500 caracteres) *',
                        'Short Summary (Max 500 characters) *',
                        'Resumo Curto (Máx. 500 caracteres) *'
                      )}
                    </label>
                    <textarea
                      name="shortSummary"
                      required
                      rows={2}
                      value={formData.shortSummary}
                      onChange={handleChange}
                      placeholder={tx(
                        'Resumen ejecutivo de la solución para compradores, inversores y aliados...',
                        'Executive summary of the solution for buyers, investors, and partners...',
                        'Resumo executivo da solução para compradores, investidores e parceiros...'
                      )}
                      className="w-full px-3.5 py-2 rounded-xl border border-bio-navy/15 focus:border-bio-green focus:outline-none bg-bio-paper/30"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Descripción Detallada (Description - Máx. 4000 caracteres) *',
                        'Detailed Description (Max 4000 characters) *',
                        'Descrição Detalhada (Máx. 4000 caracteres) *'
                      )}
                    </label>
                    <textarea
                      name="description"
                      required
                      rows={3}
                      value={formData.description}
                      onChange={handleChange}
                      placeholder={tx(
                        'Detalles sobre el mecanismo biotecnológico, materias primas utilizadas, modo de acción y diferenciación...',
                        'Details about the biotechnological mechanism, raw materials used, mode of action, and differentiation...',
                        'Detalhes sobre o mecanismo biotecnológico, matérias-primas utilizadas, modo de ação e diferenciação...'
                      )}
                      className="w-full px-3.5 py-2 rounded-xl border border-bio-navy/15 focus:border-bio-green focus:outline-none bg-bio-paper/30"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1.5">
                      {tx(
                        'Tipo de Tecnología (Selecciona las que apliquen):',
                        'Technology Type (Select all that apply):',
                        'Tipo de Tecnologia (Selecione as que se aplicam):'
                      )}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {techTypeOptions.map((opt) => {
                        const active = formData.techTypes.includes(opt.value);
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => toggleArrayItem('techTypes', opt.value)}
                            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                              active
                                ? 'bg-bio-green text-white border-bio-green shadow-xs'
                                : 'bg-bio-cream border-bio-navy/15 text-bio-navy'
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5" />}
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: ENVIRONMENTAL BENEFITS & COUNTRIES */}
              {currentStep === 3 && (
                <div className="space-y-4 animate-fade-in">
                  <h4 className="font-extrabold text-bio-navy text-sm">
                    {tx(
                      '3. Beneficios Ambientales & Despliegue Geográfico',
                      '3. Environmental Benefits & Geographic Deployment',
                      '3. Benefícios Ambientais & Implantação Geográfica'
                    )}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx('Desarrollado en (País de origen) *', 'Developed in (Country of origin) *', 'Desenvolvido em (País de origem) *')}
                      </label>
                      <select
                        name="developedIn"
                        value={formData.developedIn}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-bio-navy/15 focus:border-bio-green focus:outline-none bg-bio-paper/30 font-bold text-bio-navy"
                      >
                        {countryOptions.map(c => (
                          <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-bio-navy mb-1">
                        {tx('Desplegado / Validado en *', 'Deployed / Validated in *', 'Implantado / Validado em *')}
                      </label>
                      <select
                        name="deployedIn"
                        value={formData.deployedIn}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-bio-navy/15 focus:border-bio-green focus:outline-none bg-bio-paper/30 font-bold text-bio-navy"
                      >
                        {deployedOptions.map(c => (
                          <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1.5">
                      {tx('Principales Beneficios Ambientales:', 'Key Environmental Benefits:', 'Principais Benefícios Ambientais:')}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {environmentalOptions.map((env) => {
                        const active = formData.benefits.includes(env.value);
                        return (
                          <button
                            key={env.value}
                            type="button"
                            onClick={() => toggleArrayItem('benefits', env.value)}
                            className={`p-2 rounded-xl border text-xs font-semibold text-left flex items-center justify-between transition-all ${
                              active
                                ? 'bg-bio-green/15 border-bio-green text-bio-greenDark font-bold'
                                : 'bg-bio-cream border-bio-navy/10 text-bio-textMuted'
                            }`}
                          >
                            <span>{env.label}</span>
                            {active && <Check className="w-3.5 h-3.5 text-bio-green" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx(
                        'Resumen Cuantitativo de Impacto (Máx. 400 caracteres) *',
                        'Quantitative Impact Summary (Max 400 characters) *',
                        'Resumo Quantitativo de Impacto (Máx. 400 caracteres) *'
                      )}
                    </label>
                    <textarea
                      name="summaryOfBenefits"
                      required
                      rows={2}
                      value={formData.summaryOfBenefits}
                      onChange={handleChange}
                      placeholder={tx(
                        'Ej. Reducción del 40% de emisiones de GEI, sustitución de 50 toneladas de plástico fósil...',
                        'e.g. 40% reduction in GHG emissions, replacing 50 tons of fossil plastic...',
                        'Ex.: Redução de 40% nas emissões de GEE, substituição de 50 toneladas de plástico fóssil...'
                      )}
                      className="w-full px-3.5 py-2 rounded-xl border border-bio-navy/15 focus:border-bio-green focus:outline-none bg-bio-paper/30 font-medium text-bio-navy"
                    />
                  </div>
                </div>
              )}

              {/* STEP 4: TRL & INTELLECTUAL PROPERTY */}
              {currentStep === 4 && (
                <div className="space-y-4 animate-fade-in">
                  <h4 className="font-extrabold text-bio-navy text-sm">
                    {tx(
                      '4. Nivel de Madurez Tecnológica (TRL) & Propiedad Intelectual',
                      '4. Technology Readiness Level (TRL) & Intellectual Property',
                      '4. Nível de Maturidade Tecnológica (TRL) & Propriedade Intelectual'
                    )}
                  </h4>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1.5">
                      {tx(
                        'Nivel de Madurez Tecnológica (TRL) *',
                        'Technology Readiness Level (TRL) *',
                        'Nível de Maturidade Tecnológica (TRL) *'
                      )}
                    </label>
                    <div className="space-y-2">
                      {trlOptions.map((opt) => {
                        const checked = formData.trlLevel.includes(opt.code) || formData.trlLevel === opt.value;
                        return (
                          <label
                            key={opt.value}
                            className={`p-3 rounded-xl border flex items-center space-x-3 cursor-pointer transition-all ${
                              checked
                                ? 'bg-bio-green/15 border-bio-green text-bio-navy font-bold'
                                : 'bg-white border-bio-navy/10 text-bio-textMuted hover:bg-bio-cream'
                            }`}
                          >
                            <input
                              type="radio"
                              name="trlLevel"
                              value={opt.value}
                              checked={checked}
                              onChange={handleChange}
                              className="text-bio-green focus:ring-bio-green"
                            />
                            <span className="text-xs">{opt.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1">
                      {tx('Estado de Propiedad Intelectual (IP) *', 'Intellectual Property (IP) Status *', 'Status de Propriedade Intelectual (PI) *')}
                    </label>
                    <select
                      name="ipStatus"
                      value={formData.ipStatus}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-bio-navy/15 focus:border-bio-green focus:outline-none bg-bio-paper/30 font-bold text-bio-navy"
                    >
                      {ipOptions.map(ip => (
                        <option key={ip.value} value={ip.value}>{ip.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* STEP 5: BUSINESS & INVESTMENT SOUGHT */}
              {currentStep === 5 && (
                <div className="space-y-4 animate-fade-in">
                  <h4 className="font-extrabold text-bio-navy text-sm">
                    {tx(
                      '5. Oportunidades de Negocio & Búsqueda de Inversión',
                      '5. Business Opportunities & Investment Sought',
                      '5. Oportunidades de Negócio & Busca de Investimento'
                    )}
                  </h4>

                  <div>
                    <label className="block font-bold text-bio-navy mb-1.5">
                      {tx('Tipo de Colaboración Buscada:', 'Collaboration Type Sought:', 'Tipo de Colaboração Buscada:')}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {collaborationOptions.map((cOpt) => {
                        const active = formData.collaborationTypes.includes(cOpt.value);
                        return (
                          <button
                            key={cOpt.value}
                            type="button"
                            onClick={() => toggleArrayItem('collaborationTypes', cOpt.value)}
                            className={`p-2.5 rounded-xl border text-xs font-semibold text-left flex items-center justify-between transition-all ${
                              active
                                ? 'bg-bio-green text-white border-bio-green shadow-xs'
                                : 'bg-bio-cream border-bio-navy/10 text-bio-navy'
                            }`}
                          >
                            <span>{cOpt.label}</span>
                            {active && <Check className="w-3.5 h-3.5" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-bio-cream border border-bio-navy/10 space-y-3">
                    <label className="block font-extrabold text-bio-navy">
                      {tx(
                        '¿La startup está buscando inversión de capital actualmente? *',
                        'Is the startup currently raising equity investment? *',
                        'A startup está buscando investimento de capital atualmente? *'
                      )}
                    </label>
                    <div className="flex items-center space-x-6">
                      <label className="flex items-center space-x-2 cursor-pointer font-bold text-bio-navy">
                        <input
                          type="radio"
                          name="investmentSought"
                          value="Yes"
                          checked={formData.investmentSought === 'Yes'}
                          onChange={handleChange}
                        />
                        <span>{tx('Sí, ronda abierta', 'Yes, open round', 'Sim, rodada aberta')}</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer font-bold text-bio-navy">
                        <input
                          type="radio"
                          name="investmentSought"
                          value="No"
                          checked={formData.investmentSought === 'No'}
                          onChange={handleChange}
                        />
                        <span>{tx('No por ahora', 'Not right now', 'Não por enquanto')}</span>
                      </label>
                    </div>

                    {formData.investmentSought === 'Yes' && (
                      <div className="pt-2">
                        <label className="block font-bold text-bio-navy mb-1">
                          {tx('Monto Objetivo / Ronda', 'Target Amount / Round', 'Valor-Alvo / Rodada')}
                        </label>
                        <input
                          type="text"
                          name="investmentAmount"
                          value={formData.investmentAmount}
                          onChange={handleChange}
                          placeholder={tx('Ej. USD $250,000 (SAFE / Pre-Seed)', 'e.g. USD $250,000 (SAFE / Pre-Seed)', 'Ex.: USD $250,000 (SAFE / Pre-Seed)')}
                          className="w-full px-3 py-2 rounded-xl border border-bio-navy/15 focus:border-bio-green focus:outline-none bg-white font-bold text-bio-navy"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>

            {/* Stepper Navigation Buttons */}
            <div className="pt-4 border-t border-bio-navy/10 flex items-center justify-between">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="px-4 py-2.5 rounded-xl border border-bio-navy/20 hover:bg-bio-cream text-bio-navy font-bold text-xs flex items-center space-x-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{tx('Anterior', 'Previous', 'Anterior')}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-xs font-bold text-bio-textMuted hover:text-bio-navy"
                >
                  {tx('Cancelar', 'Cancel', 'Cancelar')}
                </button>
              )}

              {currentStep < 5 ? (
                <button
                  type="button"
                  onClick={() => setCurrentStep(prev => prev + 1)}
                  className="px-6 py-2.5 rounded-xl bg-bio-navy hover:bg-bio-green text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-1 transition-colors"
                >
                  <span>{tx('Siguiente Paso', 'Next Step', 'Próximo Passo')}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSaving}
                  className="px-6 py-2.5 rounded-xl bg-bio-green hover:bg-bio-greenDark text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {isSaving
                      ? tx('Guardando...', 'Saving...', 'Salvando...')
                      : targetStartup && !targetStartup.isNew
                        ? tx('Guardar Cambios en mi Ficha', 'Save Changes to My Profile', 'Salvar Alterações na Minha Ficha')
                        : tx('Guardar en Base de Datos BHV', 'Save to BHV Database', 'Salvar na Base de Dados BHV')}
                  </span>
                </button>
              )}
            </div>
          </>
        )}

      </div>
    </div>
  );
}
