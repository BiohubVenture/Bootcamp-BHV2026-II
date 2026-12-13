import React from 'react';
import HeroSection from '../components/HeroSection';
import MetricsSection from '../components/MetricsSection';
import ConsortiumSection from '../components/ConsortiumSection';
import InsideBHVSection from '../components/InsideBHVSection';
import ServicesSection from '../components/ServicesSection';
import RfsSection from '../components/RfsSection';
import StartupsSection from '../components/StartupsSection';
import BootcampTimeline from '../components/BootcampTimeline';
import TestimonialsSection from '../components/TestimonialsSection';
import NextCohortBanner from '../components/NextCohortBanner';
import AbstractBioGraphics from '../components/AbstractBioGraphics';
import { useLanguage } from '../context/LanguageContext';

export default function HomePage({ onOpenApply, onOpenSrl, currentLang }) {
  const { lang } = useLanguage();
  const activeLang = currentLang || lang;

  return (
    <div className="relative space-y-0">
      
      {/* Clean & Balanced Abstract Vector Art Composition */}
      <AbstractBioGraphics />

      {/* Main Home Sections */}
      <div className="relative z-10 space-y-0">
        <HeroSection 
          onOpenApply={onOpenApply} 
          onOpenSrl={onOpenSrl}
          currentLang={activeLang}
        />
        <MetricsSection currentLang={activeLang} />
        <ConsortiumSection currentLang={activeLang} />
        <InsideBHVSection onOpenApply={onOpenApply} currentLang={activeLang} />
        <ServicesSection currentLang={activeLang} />
        <RfsSection onOpenApply={onOpenApply} currentLang={activeLang} />
        <StartupsSection currentLang={activeLang} />
        <BootcampTimeline onOpenApply={onOpenApply} currentLang={activeLang} />
        <TestimonialsSection currentLang={activeLang} />
        <NextCohortBanner onOpenApply={onOpenApply} currentLang={activeLang} />
      </div>

    </div>
  );
}
