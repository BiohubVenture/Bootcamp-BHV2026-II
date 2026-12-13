import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, Compass, Rocket, ArrowLeft, Leaf, ShieldAlert } from 'lucide-react';

export default function NotFoundPage({ currentLang = 'ES' }) {
  const navigate = useNavigate();

  const isEn = currentLang === 'EN';
  const isPt = currentLang === 'PT';

  const t = {
    badge: isEn ? 'Error 404 • Page Not Found' : isPt ? 'Erro 404 • Página não encontrada' : 'Error 404 • Página no encontrada',
    title: isEn ? 'Lost in the Amazonian canopy?' : isPt ? 'Perdido na copa da Amazônia?' : '¿Te perdiste en la selva amazónica?',
    desc: isEn 
      ? 'The page or technology link you are looking for does not exist, has been moved, or the URL was mistyped.'
      : isPt 
      ? 'A página ou link de tecnologia que você procura não existe, foi movido ou o endereço foi digitado incorretamente.'
      : 'La página o enlace tecnológico que buscas no existe, fue reubicado o la dirección fue escrita incorrectamente.',
    backHome: isEn ? 'Back to Home' : isPt ? 'Voltar ao Início' : 'Volver al Inicio',
    exploreRfs: isEn ? 'Explore Amazonian Challenges' : isPt ? 'Explorar Desafios Amazônicos' : 'Explorar 10 Desafíos Amazónicos',
    viewBootcamp: isEn ? 'Bootcamp Cohort 2026-II' : isPt ? 'Bootcamp Coorte 2026-II' : 'Convocatoria Bootcamp 2026-II',
    goBack: isEn ? 'Go back' : isPt ? 'Voltar' : 'Regresar a la página anterior'
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-bio-cream relative overflow-hidden">
      
      {/* Background Vector Circles */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-bio-green/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-bio-neon/15 blur-3xl pointer-events-none" />

      <div className="max-w-2xl w-full text-center relative z-10 space-y-6 bg-white p-8 sm:p-12 rounded-3xl border border-bio-navy/10 shadow-xl">
        
        {/* 404 Badge */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-bio-green/15 border border-bio-green/30 text-bio-greenDark text-xs font-black uppercase tracking-wider">
          <Leaf className="w-4 h-4 text-bio-green animate-pulse" />
          <span>{t.badge}</span>
        </div>

        {/* 404 Large Code */}
        <div className="text-6xl sm:text-8xl font-black font-mono text-bio-navy tracking-tight">
          4<span className="text-bio-green">0</span>4
        </div>

        {/* Headline & Description */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-bio-navy">
            {t.title}
          </h1>
          <p className="text-sm text-bio-textMuted max-w-md mx-auto leading-relaxed">
            {t.desc}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-bio-green hover:bg-bio-greenDark text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            <Home className="w-4 h-4 mr-2" />
            <span>{t.backHome}</span>
          </Link>

          <Link
            to="/rfs"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-bio-navy hover:bg-bio-navyDark text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
          >
            <Compass className="w-4 h-4 mr-2 text-bio-neon" />
            <span>{t.exploreRfs}</span>
          </Link>
        </div>

        <div className="pt-2">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center text-xs font-bold text-bio-navy/70 hover:text-bio-navy hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            <span>{t.goBack}</span>
          </button>
        </div>

      </div>

    </div>
  );
}
