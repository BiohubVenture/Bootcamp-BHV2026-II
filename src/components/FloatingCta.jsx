import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingCta({ currentLang }) {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { lang } = useLanguage();
  const activeLang = currentLang || lang;
  const t = TRANSLATIONS[activeLang] || TRANSLATIONS.ES;

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const distanceFromBottom = docHeight - (scrollY + winHeight);

      // Show after scrolling past hero, but hide near footer so it never overlaps legal links or bottom nav buttons
      setVisible(scrollY > 420 && distanceFromBottom > 260);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [location.pathname]);

  // Don't show on /apply, /bootcamp (prevents overlapping week nav), or admin routes
  if (!visible || ['/apply', '/bootcamp', '/admin/menciones'].includes(location.pathname)) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <button
        type="button"
        onClick={() => navigate('/apply')}
        aria-label={t.floatingCta}
        className="flex items-center space-x-2 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-bio-green hover:bg-bio-greenDark text-white font-extrabold text-[11px] sm:text-xs uppercase tracking-wider shadow-2xl hover:shadow-neon-glow transform hover:-translate-y-0.5 transition-all duration-300 border-2 border-white/80 cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-bio-neon animate-pulse flex-shrink-0" />
        <span>{t.floatingCta}</span>
        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-0.5 flex-shrink-0" />
      </button>
    </div>
  );
}
