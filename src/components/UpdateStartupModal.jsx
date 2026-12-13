import React, { useState } from 'react';
import { X, CheckCircle2, Sparkles, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function UpdateStartupModal({ isOpen, onClose }) {
  const { tx } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    startupName: '',
    country: 'Perú',
    category: 'FoodTech & Bioinsumos',
    founderName: '',
    email: '',
    whatsapp: '',
    website: '',
    linkedin: '',
    pitch: '',
    achievements: '',
    stage: 'Pre-Seed',
    capitalRaised: '',
    needs: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bio-navyDeep/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6 shadow-2xl border border-bio-navy/10 relative">

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label={tx('Cerrar', 'Close', 'Fechar')}
          className="absolute top-6 right-6 p-2 rounded-full bg-bio-cream hover:bg-bio-navy/10 text-bio-navy transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-5">
            <div className="w-16 h-16 bg-bio-green/20 text-bio-green rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-bio-navy">
                {tx('¡Información Recibida con Éxito!', 'Information Received Successfully!', 'Informações Recebidas com Sucesso!')}
              </h3>
              <p className="text-xs sm:text-sm text-bio-textMuted max-w-md mx-auto">
                {tx('Los datos de ', 'The details for ', 'Os dados de ')}
                <strong>{formData.startupName || tx('tu startup', 'your startup', 'sua startup')}</strong>
                {tx(
                  ' han sido registrados para su validación y actualización en el Portafolio oficial de Biohub Venture.',
                  ' have been recorded for validation and update in the official Biohub Venture Portfolio.',
                  ' foram registrados para validação e atualização no Portfólio oficial da Biohub Venture.'
                )}
              </p>
            </div>
            <button
              onClick={() => { setSubmitted(false); onClose(); }}
              className="px-6 py-2.5 rounded-xl bg-bio-navy text-white font-extrabold text-xs uppercase tracking-wider hover:bg-bio-green transition-colors"
            >
              {tx('Volver al Portafolio', 'Back to Portfolio', 'Voltar ao Portfólio')}
            </button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-bio-green/15 text-bio-greenDark text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-bio-green" />
                <span>{tx('Actualización de Ficha de Startup', 'Startup Profile Update', 'Atualização de Ficha da Startup')}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-bio-navy">
                {tx('Actualizar Datos en el Portafolio BHV', 'Update Data in the BHV Portfolio', 'Atualizar Dados no Portfólio BHV')}
              </h3>
              <p className="text-xs text-bio-textMuted leading-relaxed">
                {tx(
                  'Completa este formulario para actualizar el logo, pitch, fotografías reales, logros recientes, redes sociales y datos de contacto de tu startup en nuestra plataforma.',
                  'Complete this form to update your startup’s logo, pitch, real photos, recent achievements, social networks, and contact details on our platform.',
                  'Preencha este formulário para atualizar o logotipo, pitch, fotografias reais, conquistas recentes, redes sociais e dados de contato da sua startup em nossa plataforma.'
                )}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">

              {/* Row 1: Name & Country */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-bio-navy mb-1">
                    {tx('Nombre de la Startup *', 'Startup Name *', 'Nome da Startup *')}
                  </label>
                  <input
                    type="text"
                    name="startupName"
                    required
                    value={formData.startupName}
                    onChange={handleChange}
                    placeholder={tx('Ej. CRYBS, BioSafe Me, MIZETA...', 'e.g. CRYBS, BioSafe Me, MIZETA...', 'Ex.: CRYBS, BioSafe Me, MIZETA...')}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-bio-paper/30 text-bio-navy"
                  />
                </div>
                <div>
                  <label className="block font-bold text-bio-navy mb-1">
                    {tx('País de Origen *', 'Country of Origin *', 'País de Origem *')}
                  </label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-bio-paper/30 text-bio-navy"
                  >
                    <option value="Perú">{tx('Perú 🇵🇪', 'Peru 🇵🇪', 'Peru 🇵🇪')}</option>
                    <option value="Colombia">{tx('Colombia 🇨🇴', 'Colombia 🇨🇴', 'Colômbia 🇨🇴')}</option>
                    <option value="Ecuador">{tx('Ecuador 🇪🇨', 'Ecuador 🇪🇨', 'Equador 🇪🇨')}</option>
                    <option value="El Salvador">{tx('El Salvador 🇸🇻', 'El Salvador 🇸🇻', 'El Salvador 🇸🇻')}</option>
                    <option value="Venezuela">{tx('Venezuela 🇻🇪', 'Venezuela 🇻🇪', 'Venezuela 🇻🇪')}</option>
                    <option value="Otro LATAM">{tx('Otro país LATAM 🌎', 'Other LATAM Country 🌎', 'Outro país LATAM 🌎')}</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Category & Stage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-bio-navy mb-1">
                    {tx('Vertical / Sector Bio *', 'Vertical / Bio Sector *', 'Vertical / Setor Bio *')}
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-bio-paper/30 text-bio-navy"
                  >
                    <option value="FoodTech & Bioinsumos">{tx('FoodTech & Bioinsumos', 'FoodTech & Bio-inputs', 'FoodTech & Bioinsumos')}</option>
                    <option value="HealthTech & Farma">{tx('HealthTech & Diagnóstico', 'HealthTech & Diagnostics', 'HealthTech & Diagnóstico')}</option>
                    <option value="Agritech & IA">{tx('AgriTech & IA', 'AgriTech & AI', 'AgriTech & IA')}</option>
                    <option value="Biomateriales">{tx('Biomateriales & Micelio', 'Biomaterials & Mycelium', 'Biomateriais & Micélio')}</option>
                    <option value="Bioplásticos">{tx('Bioplásticos & Polímeros', 'Bioplastics & Polymers', 'Bioplásticos & Polímeros')}</option>
                    <option value="IoT & Monitoreo">{tx('IoT & Bioacústica', 'IoT & Bioacoustics', 'IoT & Bioacústica')}</option>
                    <option value="Climate FinTech">Climate FinTech</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-bio-navy mb-1">
                    {tx('Etapa de Inversión', 'Investment Stage', 'Estágio de Investimento')}
                  </label>
                  <select
                    name="stage"
                    value={formData.stage}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-bio-paper/30 text-bio-navy"
                  >
                    <option value="Ideación / Validación MVP">{tx('Ideación / Validación MVP', 'Ideation / MVP Validation', 'Ideação / Validação MVP')}</option>
                    <option value="Pre-Seed">{tx('Pre-Seed (Levantando)', 'Pre-Seed (Raising)', 'Pre-Seed (Captando)')}</option>
                    <option value="Seed Round">Seed Round</option>
                    <option value="En Mercado / Scaling">{tx('En Mercado / Scaling', 'In Market / Scaling', 'No Mercado / Scaling')}</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Founder Name & Contact Email/WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-bio-navy mb-1">
                    {tx('Founder / Contacto *', 'Founder / Contact *', 'Fundador / Contato *')}
                  </label>
                  <input
                    type="text"
                    name="founderName"
                    required
                    value={formData.founderName}
                    onChange={handleChange}
                    placeholder={tx('Tu nombre completo', 'Your full name', 'Seu nome completo')}
                    className="w-full px-3 py-2 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-bio-paper/30 text-bio-navy"
                  />
                </div>
                <div>
                  <label className="block font-bold text-bio-navy mb-1">
                    {tx('Email de Contacto *', 'Contact Email *', 'E-mail de Contato *')}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={tx('contacto@startup.com', 'contact@startup.com', 'contato@startup.com')}
                    className="w-full px-3 py-2 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-bio-paper/30 text-bio-navy"
                  />
                </div>
                <div>
                  <label className="block font-bold text-bio-navy mb-1">
                    {tx('WhatsApp (con código) *', 'WhatsApp (with country code) *', 'WhatsApp (com código do país) *')}
                  </label>
                  <input
                    type="text"
                    name="whatsapp"
                    required
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="+51 999 999 999"
                    className="w-full px-3 py-2 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-bio-paper/30 text-bio-navy"
                  />
                </div>
              </div>

              {/* Row 4: Web & Social Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-bio-navy mb-1">
                    {tx('Sitio Web / One-Pager URL', 'Website / One-Pager URL', 'Site / One-Pager URL')}
                  </label>
                  <input
                    type="url"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-bio-paper/30 text-bio-navy"
                  />
                </div>
                <div>
                  <label className="block font-bold text-bio-navy mb-1">
                    {tx('Perfil LinkedIn / Instagram', 'LinkedIn / Instagram Profile', 'Perfil LinkedIn / Instagram')}
                  </label>
                  <input
                    type="text"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/company/..."
                    className="w-full px-3 py-2 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-bio-paper/30 text-bio-navy"
                  />
                </div>
              </div>

              {/* Row 5: New Pitch 2026-II */}
              <div>
                <label className="block font-bold text-bio-navy mb-1">
                  {tx(
                    'Nuevo Pitch / Propuesta de Valor (1-2 párrafos) *',
                    'New Pitch / Value Proposition (1-2 paragraphs) *',
                    'Novo Pitch / Proposta de Valor (1-2 parágrafos) *'
                  )}
                </label>
                <textarea
                  name="pitch"
                  required
                  rows={3}
                  value={formData.pitch}
                  onChange={handleChange}
                  placeholder={tx(
                    'Describe la solución tecnológica, el problema amazónico que resuelven y la evidencia científica que los respalda...',
                    'Describe the technological solution, the Amazonian challenge addressed, and the scientific evidence backing it...',
                    'Descreva a solução tecnológica, o desafio amazônico que resolvem e a evidência científica que a respalda...'
                  )}
                  className="w-full px-3.5 py-2 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-bio-paper/30 text-bio-navy"
                />
              </div>

              {/* Row 6: Main Achievements & Metrics */}
              <div>
                <label className="block font-bold text-bio-navy mb-1">
                  {tx('Principales Logros & Métricas de Impacto', 'Key Achievements & Impact Metrics', 'Principais Conquistas & Métricas de Impacto')}
                </label>
                <textarea
                  name="achievements"
                  rows={2}
                  value={formData.achievements}
                  onChange={handleChange}
                  placeholder={tx(
                    'Ej. Validación en laboratorio IGBM, 1,200 ha monitoreadas, patente en trámite, ventas retail...',
                    'e.g. Validation in IGBM laboratory, 1,200 ha monitored, patent pending, retail sales...',
                    'Ex.: Validação no laboratório IGBM, 1.200 ha monitorados, patente em andamento, vendas no varejo...'
                  )}
                  className="w-full px-3.5 py-2 rounded-xl border border-bio-navy/15 focus:outline-none focus:border-bio-green bg-bio-paper/30 text-bio-navy"
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-3 border-t border-bio-navy/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-xs font-bold text-bio-textMuted hover:text-bio-navy"
                >
                  {tx('Cancelar', 'Cancel', 'Cancelar')}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-bio-green text-white font-extrabold text-xs uppercase tracking-wider hover:bg-bio-greenDark transition-colors flex items-center space-x-2 shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{tx('Enviar Actualización', 'Submit Update', 'Enviar Atualização')}</span>
                </button>
              </div>

            </form>
          </>
        )}

      </div>
    </div>
  );
}
