import React, { useState, useEffect, useRef } from 'react';
import { getLocalizedData } from '../data/mockData';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { Award, Rocket, Globe, Building2, DollarSign, Users, Sparkles } from 'lucide-react';

const iconMap = {
  Award,
  Rocket,
  Globe,
  Building2,
  DollarSign,
  Users
};

// Crisp animated numeric counter (no digit clipping, full screen-reader accessibility)
function RouletteCounter({ value }) {
  const [displayValue, setDisplayValue] = useState(value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    const numericMatch = value.match(/[\d,]+/);
    if (!numericMatch) {
      setDisplayValue(value);
      return;
    }

    const rawNumStr = numericMatch[0];
    const target = parseInt(rawNumStr.replace(/,/g, ''), 10);
    const hasComma = rawNumStr.includes(',');
    const prefix = value.slice(0, numericMatch.index);
    const suffix = value.slice(numericMatch.index + rawNumStr.length);

    const duration = 1200;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      const formatted = hasComma ? current.toLocaleString('en-US') : String(current);
      setDisplayValue(`${prefix}${formatted}${suffix}`);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [hasAnimated, value]);

  return (
    <div
      ref={ref}
      aria-label={value}
      className="inline-flex items-center justify-center font-mono font-black leading-tight tracking-tight tabular-nums"
    >
      <span aria-hidden="true">{displayValue}</span>
    </div>
  );
}

export default function MetricsSection({ currentLang }) {
  const { lang, tx } = useLanguage();
  const activeLang = currentLang || lang;
  const t = TRANSLATIONS[activeLang] || TRANSLATIONS.ES;
  const { METRICS } = getLocalizedData(activeLang);

  const translatedLabels = [
    t.metrics.m1,
    t.metrics.m2,
    t.metrics.m3,
    t.metrics.m4,
    t.metrics.m5,
    t.metrics.m6
  ];

  return (
    <section className="py-14 bg-white border-y border-bio-navy/10 relative z-20 overflow-hidden">
      
      {/* Background Subtle Bio Ambient Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-28 bg-bio-green/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        
        {/* Section Badge */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-bio-cream border border-bio-navy/10 text-bio-navy text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-bio-green" />
            <span>{tx('Métricas de Impacto BHV', 'BHV Impact Metrics', 'Métricas de Impacto BHV')}</span>
          </div>
        </div>

        {/* 6 Metric Cards Grid (STRICT EQUAL HEIGHT H-FULL - SLOW DRAMATIC ROULETTE COUNTER) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 items-stretch">
          {METRICS.map((metric, idx) => {
            const IconComp = iconMap[metric.icon] || Rocket;
            const displayVal = metric.value;

            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between items-center text-center p-6 rounded-3xl bg-white border border-bio-navy/12 hover:border-bio-green hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 min-h-[210px] w-full"
              >
                {/* Vector Icon Container */}
                <div className="w-12 h-12 rounded-2xl bg-bio-cream border border-bio-navy/8 flex items-center justify-center text-bio-navy mb-2 group-hover:scale-110 group-hover:bg-bio-green group-hover:text-white transition-all duration-300 shadow-2xs flex-shrink-0">
                  <IconComp className="w-6 h-6" />
                </div>

                {/* 🎰 Slow Roulette Tumbler Counter Display */}
                <div className="text-2xl sm:text-3xl font-black text-bio-navy tracking-tight group-hover:text-bio-green transition-colors my-auto py-1">
                  <RouletteCounter value={displayVal} />
                </div>

                {/* Metric Label & Sublabel Container with Fixed Equal Height */}
                <div className="w-full pt-2 flex flex-col justify-end min-h-[50px]">
                  <span className="text-xs font-extrabold text-bio-navy leading-snug block">
                    {metric.label || translatedLabels[idx]}
                  </span>
                  
                  {metric.sublabel ? (
                    <span className="inline-block mx-auto text-[10px] text-bio-green font-black uppercase mt-1.5 tracking-wider bg-bio-green/10 px-2 py-0.5 rounded-full border border-bio-green/20">
                      {metric.sublabel}
                    </span>
                  ) : (
                    <span className="inline-block text-[10px] text-bio-textMuted font-semibold mt-1 opacity-80">
                      {tx('Verificado BHV', 'BHV Verified', 'Verificado BHV')}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
