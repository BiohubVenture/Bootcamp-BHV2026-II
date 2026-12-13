import React, { useState, useMemo } from 'react';
import { getLocalizedData } from '../data/mockData';
import { TRANSLATIONS } from '../data/translations';
import { 
  Users, DollarSign, Building2, BookOpen, ShieldCheck, Rocket, 
  CheckCircle2, ChevronRight, Sparkles, ArrowRight, ExternalLink, 
  Bot, Wallet
} from 'lucide-react';
import ServiceModal from '../components/ServiceModal';
import { useLanguage } from '../context/LanguageContext';

const iconMap = {
  mentorship: Users,
  capital: DollarSign,
  corporate: Building2,
  education: BookOpen,
  blockchain: ShieldCheck,
  preacceleration: Rocket
};

export default function ServicesPage() {
  const { lang, tx } = useLanguage();
  const t = TRANSLATIONS[lang] || TRANSLATIONS.ES;
  const [selectedServiceId, setSelectedServiceId] = useState(null);

  const services = useMemo(() => getLocalizedData(lang).SERVICES, [lang]);
  const activeService = selectedServiceId
    ? services.find(s => s.id === selectedServiceId) || null
    : null;

  const ravenText = {
    badge: tx(
      'ALIANZA ESTRATÉGICA • EL CRM DE LA NUEVA ECONOMÍA',
      'STRATEGIC ALLIANCE • THE NEW ECONOMY CRM',
      'ALIANÇA ESTRATÉGICA • O CRM DA NOVA ECONOMIA'
    ),
    partnerSuite: tx(
      'Suite de Aceleración Partner',
      'Partner Acceleration Suite',
      'Suite de Aceleração Partner'
    ),
    title: tx(
      'Conecta tu startup con incubadoras y audita tu avance con IA',
      'Connect your startup with incubators & audit your progress with AI',
      'Conecte sua startup com incubadoras e audite seu progresso com IA'
    ),
    desc: tx(
      'En alianza con Raven Launch, descubre en 5 minutos en qué etapa de madurez está tu startup (TRL/CRL), audita tus entregables 24/7 con agentes inteligentes y monitorea tu runway financiero con Wallyfit.',
      'Through our strategic partnership with Raven Launch, assess your maturity level (TRL/CRL) in 5 minutes, access 24/7 AI mentor auditing for technical milestones, and track financial runway with Wallyfit.',
      'Em parceria com a Raven Launch, descubra o nível de maturidade da sua startup (TRL/CRL) em 5 minutos, acesse auditoria de mentores de IA 24/7 e monitore seu runway financeiro com Wallyfit.'
    ),
    feature1Title: tx('Diagnóstico Instantáneo TRL/CRL', 'Instant TRL/CRL Assessment', 'Diagnóstico Instantâneo TRL/CRL'),
    feature1Desc: tx(
      'Descubre tu nivel en 5 min. Gratis, anónimo y sin registro previo.',
      'Evaluate your technology readiness in 5 min. Free, anonymous, and no signup needed.',
      'Avalie a maturidade da sua startup em 5 min. Grátis, anônimo e sem registro prévio.'
    ),
    feature2Title: tx('Validación con Mentoría IA', 'AI Mentorship & Validation', 'Mentoria & Validação com IA'),
    feature2Desc: tx(
      'Agentes inteligentes auditan tus entregables y modelo de negocio 24/7 con feedback inmediato.',
      'Smart AI agents audit technical milestones and business models with immediate feedback.',
      'Agentes inteligentes auditam seus marcos e modelo de negócio 24/7 com feedback imediato.'
    ),
    feature3Title: tx('Finanzas & Fondeo con Wallyfit', 'Runway & Funding with Wallyfit', 'Runway & Finanças com Wallyfit'),
    feature3Desc: tx(
      'Monitorea burn rate, salud de runway y accede a pasarelas de fondeo especializadas.',
      'Track burn rate, runway health, and access dedicated startup funding gateways.',
      'Monitore burn rate, saúde financeira e acesse pasarelas de financiamento.'
    ),
    ctaAssessment: tx(
      'Hacer mi Diagnóstico en Raven (5 min)',
      'Take Free Assessment on Raven (5 min)',
      'Fazer Diagnóstico Gratuito no Raven (5 min)'
    ),
    ctaExplore: tx('Conocer la Suite de Raven', 'Explore Raven Suite', 'Conhecer a Suite Raven'),
    tagline: tx(
      '● Gratis y sin registro previo   ● Auditoría IA 24/7   ● Matchmaking con Incubadoras UBI',
      '● Free & No signup required   ● 24/7 AI Milestone Audit   ● UBI Global Incubator Alignment',
      '● Grátis e sem registro   ● Auditoria IA 24/7   ● Alinhamento com Incubadoras UBI'
    )
  };

  return (
    <div className="py-12 bg-bio-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="px-3.5 py-1.5 rounded-full bg-bio-green/15 text-bio-greenDark text-xs font-black uppercase tracking-wider">
            {t.serviciosSection.badge}
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-bio-navy">
            {t.serviciosSection.title}
          </h1>
          <p className="text-bio-textMuted text-base sm:text-lg">
            {t.serviciosSection.subtitle}
          </p>
        </div>

        {/* Services 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service) => {
            const IconComp = iconMap[service.id] || Rocket;
            return (
              <div
                key={service.id}
                className="retro-card p-6 flex flex-col justify-between border-t-4 border-t-bio-green hover:border-t-bio-neon transition-all duration-300 group bg-white"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-bio-cream border border-bio-navy/10 flex items-center justify-center text-bio-green group-hover:bg-bio-green group-hover:text-white transition-colors">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-black text-bio-navy/20 font-mono">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-bio-navy mb-2 group-hover:text-bio-green transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs text-bio-textMuted leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>

                  <div className="space-y-2 mb-6 pt-3 border-t border-bio-navy/5">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs text-bio-textDark font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-bio-green flex-shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedServiceId(service.id)}
                  className="w-full py-2.5 px-4 rounded-lg bg-bio-cream hover:bg-bio-neon/20 text-bio-navy font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors border border-bio-navy/10 cursor-pointer"
                >
                  <span>{t.serviciosSection.viewDetails}</span>
                  <ChevronRight className="w-4 h-4 text-bio-green" />
                </button>
              </div>
            );
          })}
        </div>

        {/* ========================================================================= */}
        {/* 🌟 RAVEN LAUNCH BANNER — PERFECTLY ALIGNED WITH BHV VISUAL IDENTITY        */}
        {/* ========================================================================= */}
        <div className="relative rounded-3xl bg-white text-bio-navy p-8 sm:p-12 shadow-xl border-2 border-bio-navy/10 hover:border-bio-green/40 transition-all duration-300 overflow-hidden mb-8">
          
          {/* Subtle Eco-Tech Decorative Background Accents */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-bio-green/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-bio-neon/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-8">
            
            {/* Top Brand Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-bio-navy/10 pb-6">
              
              <div className="flex items-center space-x-3.5">
                {/* Stylized Raven Isotype Badge matching BHV Style */}
                <div className="w-12 h-12 rounded-2xl bg-bio-navy text-bio-neon flex items-center justify-center p-2.5 shadow-md border border-bio-green/30 flex-shrink-0">
                  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
                    <path d="M50 10 L75 35 L60 55 L78 70 L50 90 L38 65 L22 45 Z" fill="url(#ravenBhvGrad)" stroke="#7ACD42" strokeWidth="3" strokeLinejoin="round" />
                    <circle cx="48" cy="38" r="4.5" fill="#FFFFFF" />
                    <defs>
                      <linearGradient id="ravenBhvGrad" x1="20" y1="10" x2="80" y2="90" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#2D9B4C" />
                        <stop offset="0.5" stopColor="#5BB8D6" />
                        <stop offset="1" stopColor="#6B4DD6" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-mono font-black uppercase tracking-wider text-bio-greenDark bg-bio-green/15 px-2.5 py-0.5 rounded-md border border-bio-green/30">
                      {ravenText.badge}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 mt-0.5">
                    <span className="text-xl font-extrabold text-bio-navy tracking-tight">Raven CRM</span>
                    <span className="text-xs text-bio-textMuted font-bold">• ravenlaunch.com</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 bg-bio-cream px-3.5 py-1.5 rounded-xl border border-bio-navy/10 text-xs font-mono font-bold text-bio-navy self-start sm:self-auto">
                <span className="w-2 h-2 rounded-full bg-bio-green animate-pulse" />
                <span>{ravenText.partnerSuite}</span>
              </div>

            </div>

            {/* Main Headline & Description */}
            <div className="space-y-3 max-w-3xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-bio-navy tracking-tight leading-tight">
                {ravenText.title}
              </h2>
              <p className="text-sm sm:text-base text-bio-textMuted leading-relaxed font-medium">
                {ravenText.desc}
              </p>
            </div>

            {/* 3 Raven Feature Pillars (Aligned with BHV Service Cards) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              <div className="p-5 rounded-2xl bg-bio-cream/60 border border-bio-navy/10 space-y-2 hover:border-bio-green/40 hover:bg-white transition-all">
                <div className="w-10 h-10 rounded-xl bg-bio-green/15 text-bio-green flex items-center justify-center font-bold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-extrabold text-bio-navy">{ravenText.feature1Title}</h4>
                <p className="text-xs text-bio-textMuted leading-relaxed">{ravenText.feature1Desc}</p>
              </div>

              <div className="p-5 rounded-2xl bg-bio-cream/60 border border-bio-navy/10 space-y-2 hover:border-bio-green/40 hover:bg-white transition-all">
                <div className="w-10 h-10 rounded-xl bg-bio-navy/10 text-bio-navy flex items-center justify-center font-bold">
                  <Bot className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-extrabold text-bio-navy">{ravenText.feature2Title}</h4>
                <p className="text-xs text-bio-textMuted leading-relaxed">{ravenText.feature2Desc}</p>
              </div>

              <div className="p-5 rounded-2xl bg-bio-cream/60 border border-bio-navy/10 space-y-2 hover:border-bio-green/40 hover:bg-white transition-all">
                <div className="w-10 h-10 rounded-xl bg-bio-green/15 text-bio-greenDark flex items-center justify-center font-bold">
                  <Wallet className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-extrabold text-bio-navy">{ravenText.feature3Title}</h4>
                <p className="text-xs text-bio-textMuted leading-relaxed">{ravenText.feature3Desc}</p>
              </div>

            </div>

            {/* CTAs & External Links */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-bio-navy/10">
              
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://www.ravenlaunch.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-bio-green hover:bg-bio-greenDark text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-bio-neon" />
                  <span>{ravenText.ctaAssessment}</span>
                  <ExternalLink className="w-4 h-4 ml-1 opacity-80" />
                </a>

                <a
                  href="https://www.ravenlaunch.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-xl bg-bio-paper hover:bg-bio-navy/5 text-bio-navy font-bold text-xs uppercase tracking-wider transition-colors border border-bio-navy/15 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>{ravenText.ctaExplore}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="text-xs text-bio-textMuted font-mono font-medium sm:text-right">
                {ravenText.tagline}
              </div>

            </div>

          </div>

        </div>

      </div>

      {activeService && (
        <ServiceModal
          service={activeService}
          onClose={() => setSelectedServiceId(null)}
        />
      )}
    </div>
  );
}
