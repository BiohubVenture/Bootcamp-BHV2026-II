import React, { useState } from 'react';
import { Send, Linkedin, Twitter, Instagram, Youtube, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { saveNewsletter } from '../services/submissionService';
import bhvLogo from '../assets/logoBHV.png';

export default function Footer({ currentLang }) {
  const { lang, tx } = useLanguage();
  const activeLang = currentLang || lang;
  const t = TRANSLATIONS[activeLang] || TRANSLATIONS.ES;
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (email) {
      await saveNewsletter(email);
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setEmail('');
    }
  };

  return (
    <footer id="footer" className="bg-bio-navyDeep text-white pt-16 pb-12 border-t border-bio-green/20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand & Consortium Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <Link to="/" aria-label={tx('Biohub Venture — Inicio', 'Biohub Venture — Home', 'Biohub Venture — Início')}>
                <img 
                  src={bhvLogo} 
                  alt={tx('Logotipo de Biohub Venture', 'Biohub Venture Logo', 'Logotipo da Biohub Venture')}
                  className="h-12 w-auto object-contain bg-white/95 rounded-xl px-2.5 py-1.5 shadow-sm"
                />
              </Link>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>

            {/* Consortium Members Badges */}
            <div className="pt-2">
              <p className="text-[11px] font-extrabold uppercase text-gray-400 mb-2">{t.footer.consortiumTitle}</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1 rounded bg-bio-biogenia/20 text-bio-biogenia font-bold border border-bio-biogenia/30">BioGenia</span>
                <span className="px-2.5 py-1 rounded bg-bio-igbm/20 text-bio-igbm font-bold border border-bio-igbm/30">IGBM</span>
                <span className="px-2.5 py-1 rounded bg-bio-scale/20 text-bio-scale font-bold border border-bio-scale/30">
                  {tx('Scale Incubadora', 'Scale Incubator', 'Incubadora Scale')}
                </span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a href="https://www.linkedin.com/company/biohubventure" target="_blank" rel="noopener noreferrer" aria-label={tx('LinkedIn de Biohub Venture', 'Biohub Venture on LinkedIn', 'LinkedIn da Biohub Venture')} className="w-8 h-8 rounded-full bg-white/10 hover:bg-bio-neon hover:text-bio-navyDark flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://twitter.com/biohubventure" target="_blank" rel="noopener noreferrer" aria-label={tx('Twitter / X de Biohub Venture', 'Biohub Venture on X (Twitter)', 'Twitter / X da Biohub Venture')} className="w-8 h-8 rounded-full bg-white/10 hover:bg-bio-neon hover:text-bio-navyDark flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/biohubventure" target="_blank" rel="noopener noreferrer" aria-label={tx('Instagram de Biohub Venture', 'Biohub Venture on Instagram', 'Instagram da Biohub Venture')} className="w-8 h-8 rounded-full bg-white/10 hover:bg-bio-neon hover:text-bio-navyDark flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.youtube.com/@biohubventure" target="_blank" rel="noopener noreferrer" aria-label={tx('YouTube de Biohub Venture', 'Biohub Venture on YouTube', 'YouTube da Biohub Venture')} className="w-8 h-8 rounded-full bg-white/10 hover:bg-bio-neon hover:text-bio-navyDark flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav Links Column 1: Programa */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold text-bio-neon uppercase tracking-wider">{t.footer.p1}</h4>
            <ul className="space-y-2 text-xs text-gray-400 font-medium">
              <li><Link to="/rfs" className="hover:text-white transition-colors">{tx('RFS (10 Desafíos)', 'RFS (10 Challenges)', 'RFS (10 Desafios)')}</Link></li>
              <li><Link to="/bootcamp" className="hover:text-white transition-colors">{tx('Bootcamp (8 Semanas)', 'Bootcamp (8 Weeks)', 'Bootcamp (8 Semanas)')}</Link></li>
              <li><Link to="/apply" className="hover:text-white transition-colors">{tx('Lista de Espera 2027-I', '2027-I Waitlist', 'Lista de Espera 2027-I')}</Link></li>
              <li><Link to="/startups" className="hover:text-white transition-colors">{tx('Startups Aceleradas', 'Accelerated Startups', 'Startups Aceleradas')}</Link></li>
              <li><Link to="/servicios" className="hover:text-white transition-colors">{tx('Nuestros Servicios', 'Our Services', 'Nossos Serviços')}</Link></li>
            </ul>
          </div>

          {/* Nav Links Column 2: Recursos */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold text-bio-neon uppercase tracking-wider">{t.footer.p2}</h4>
            <ul className="space-y-2 text-xs text-gray-400 font-medium">
              <li><Link to="/blog" className="hover:text-white transition-colors">{tx('Blog & Noticias', 'Blog & News', 'Blog e Notícias')}</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">{tx('Eventos & Webinars', 'Events & Webinars', 'Eventos e Webinars')}</Link></li>
              <li><Link to="/consorcio" className="hover:text-white transition-colors">{tx('Ecosistema LATAM', 'LATAM Ecosystem', 'Ecossistema LATAM')}</Link></li>
            </ul>
          </div>

          {/* Nav Links Column 3: Sobre BHV */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold text-bio-neon uppercase tracking-wider">{t.footer.p3}</h4>
            <ul className="space-y-2 text-xs text-gray-400 font-medium">
              <li><Link to="/consorcio" className="hover:text-white transition-colors">{tx('Quiénes somos', 'Who We Are', 'Quem Somos')}</Link></li>
              <li><Link to="/consorcio" className="hover:text-white transition-colors">{tx('Aliados Fundadores', 'Founding Partners', 'Parceiros Fundadores')}</Link></li>
              <li><Link to="/apply" className="hover:text-white transition-colors">{tx('Contacto & Lista de Espera', 'Contact & Waitlist', 'Contato e Lista de Espera')}</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold text-bio-neon uppercase tracking-wider">{t.footer.newsletterTitle}</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              {t.footer.newsletterDesc}
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2 pt-1">
              <div className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={tx('Tu email...', 'Your email...', 'Seu e-mail...')}
                  aria-label={tx('Correo electrónico para newsletter', 'Email address for newsletter', 'E-mail para newsletter')}
                  required
                  className="w-full px-3 py-2 text-xs rounded-l-lg bg-white/10 text-white placeholder-gray-400 border border-white/10 focus:outline-none focus:border-bio-neon"
                />
                <button
                  type="submit"
                  aria-label={tx('Suscribirse al newsletter', 'Subscribe to newsletter', 'Inscrever-se na newsletter')}
                  title={tx('Suscribirse', 'Subscribe', 'Inscrever-se')}
                  className="px-3 py-2 bg-bio-green hover:bg-bio-neon hover:text-bio-navyDark text-white rounded-r-lg font-bold transition-colors flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

              {subscribed && (
                <div className="flex items-center space-x-1.5 text-[11px] text-bio-neon">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{t.footer.subSuccess}</span>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Rights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 space-y-3 sm:space-y-0">
          <div>
            {t.footer.rights}
          </div>
          <div className="flex space-x-6">
            <Link to="/privacidad" className="hover:text-white transition-colors">{t.footer.privacy}</Link>
            <Link to="/terminos" className="hover:text-white transition-colors">{t.footer.terms}</Link>
            <a href="mailto:info@biohubventure.com" className="hover:text-white transition-colors">{t.footer.grievance}</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
