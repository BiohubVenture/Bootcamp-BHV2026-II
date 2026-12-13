import React, { useState, useEffect, useMemo } from 'react';
import { getLocalizedData } from '../data/mockData';
import {
  Handshake,
  PlusCircle,
  ArrowRight,
  Building2,
  EyeOff,
  MapPin,
  Info
} from 'lucide-react';
import { Link } from 'react-router-dom';
import RfsModal from './RfsModal';
import RfsChallengeCard from './RfsChallengeCard';
import SubmitCorporateNeedModal from './SubmitCorporateNeedModal';
import CorporateNeedDetailModal from './CorporateNeedDetailModal';
import { getCorporateNeedsDatabase, getLocalizedCorporateNeeds } from '../services/dbService';
import { useLanguage } from '../context/LanguageContext';

export default function RfsSection({ onOpenApply }) {
  const { lang, tx } = useLanguage();
  
  // 'rfs' | 'corporate'
  const [activeTab, setActiveTab] = useState('rfs');
  const [selectedRfs, setSelectedRfs] = useState(null);
  
  // Modales
  const [corporateModalOpen, setCorporateModalOpen] = useState(false);
  const [selectedCorporateNeed, setSelectedCorporateNeed] = useState(null);
  const [corporateNeeds, setCorporateNeeds] = useState([]);

  useEffect(() => {
    getCorporateNeedsDatabase().then(data => {
      setCorporateNeeds(data || []);
    });
  }, []);

  const handleCorporateCreated = (newEntry) => {
    setCorporateNeeds(prev => [newEntry, ...prev]);
    setActiveTab('corporate');
  };

  const localizedRfsItems = useMemo(() => getLocalizedData(lang).RFS_ITEMS, [lang]);
  const localizedCorporateNeeds = useMemo(
    () => getLocalizedCorporateNeeds(corporateNeeds, lang),
    [corporateNeeds, lang]
  );

  // Mostrar exactamente 3 de cada modo
  const displayedRfs = localizedRfsItems.slice(0, 3);
  const displayedCorporate = localizedCorporateNeeds.slice(0, 3);

  const activeRfsItem = selectedRfs
    ? localizedRfsItems.find(item => item.id === selectedRfs.id) || selectedRfs
    : null;

  const activeCorporateNeedItem = selectedCorporateNeed
    ? localizedCorporateNeeds.find(item => item.id === selectedCorporateNeed.id) || selectedCorporateNeed
    : null;

  const formatCollabShort = (c) => {
    if (c === 'codesarrollo') return tx('🔬 Co-Desarrollo', '🔬 Co-Development', '🔬 Co-Desenvolvimento');
    if (c === 'piloto') return tx('🌱 Piloto', '🌱 Pilot', '🌱 Piloto');
    if (c === 'licencia') return tx('📜 Licencia', '📜 License', '📜 Licença');
    if (c === 'transferencia') return tx('🔄 Transferencia', '🔄 Tech Transfer', '🔄 Transferência');
    if (c === 'venture_client') return '💼 Venture Client';
    return c;
  };

  return (
    <section id="rfs" className="py-16 bg-bio-cream border-b border-bio-navy/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* ════════════════════════════════════════════════════════════════
            BANNER HERO: Innovación Abierta (Limpio y sin saturación)
           ════════════════════════════════════════════════════════════════ */}
        <div className="bg-gradient-to-r from-bio-navy via-bio-navyDark to-bio-navyDeep text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-bio-green/30 relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-80 h-80 bg-bio-green/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6">
            
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="px-3.5 py-1 rounded-full bg-bio-neon/20 border border-bio-neon/30 text-bio-neon text-xs font-mono font-black uppercase tracking-wider flex items-center gap-1.5">
                <Handshake className="w-3.5 h-3.5" />
                {tx('Innovación Abierta', 'Open Innovation', 'Inovação Aberta')}
              </span>

              {/* Botón de acción contextual según el modo */}
              {activeTab === 'rfs' ? (
                <button
                  type="button"
                  onClick={onOpenApply}
                  className="px-5 py-2.5 rounded-xl bg-bio-neon text-bio-navyDark font-black text-xs uppercase tracking-wider hover:bg-white transition-all shadow-md flex items-center gap-1.5"
                >
                  <span>{tx('Postular Solución', 'Submit Solution', 'Submeter Solução')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setCorporateModalOpen(true)}
                  className="px-5 py-2.5 rounded-xl bg-bio-neon text-bio-navyDark font-black text-xs uppercase tracking-wider hover:bg-white transition-all shadow-md flex items-center gap-1.5"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>{tx('Proponer Reto de tu Empresa', 'Submit Corporate Challenge', 'Propor Desafio da sua Empresa')}</span>
                </button>
              )}
            </div>

            <div className="max-w-3xl space-y-3">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {tx(
                  'Innovación Abierta: Conectamos los retos de la industria con la ciencia abierta',
                  'Open Innovation: Connecting industry challenges with open science',
                  'Inovação Aberta: Conectamos os desafios da indústria com a ciência aberta'
                )}
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed">
                {tx(
                  'Descubre los desafíos prioritarios de la Amazonía para crear bionegocios o incorpora las demandas tecnológicas de tu empresa para co-desarrollar soluciones de alto impacto.',
                  'Discover priority Amazonian challenges to build bio-ventures, or submit your company’s technology needs to co-develop high-impact solutions.',
                  'Descubra os desafios prioritários da Amazônia para criar bionegócios ou incorpore as demandas tecnológicas da sua empresa para codesenvolver soluções de alto impacto.'
                )}
              </p>
            </div>

            {/* Segmented Switcher Minimalista */}
            <div className="pt-2">
              <div className="inline-flex p-1.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
                <button
                  type="button"
                  onClick={() => setActiveTab('rfs')}
                  className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                    activeTab === 'rfs'
                      ? 'bg-bio-green text-white shadow-md'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <span>{tx('🌿 Desafíos de la Amazonía', '🌿 Amazonian Challenges', '🌿 Desafios da Amazônia')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('corporate')}
                  className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 ${
                    activeTab === 'corporate'
                      ? 'bg-bio-neon text-bio-navyDark shadow-md'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <span>{tx('🏢 Retos de Empresas', '🏢 Corporate Challenges', '🏢 Desafios Empresariais')}</span>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            CARDS GRID: 3 DESTACADOS POR MODO
           ════════════════════════════════════════════════════════════════ */}
        {activeTab === 'rfs' ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayedRfs.map((rfs) => (
                <RfsChallengeCard
                  key={rfs.id}
                  rfs={rfs}
                  onSelect={setSelectedRfs}
                />
              ))}
            </div>

            {/* Enlace al Catálogo Completo */}
            <div className="text-center pt-2">
              <Link
                to="/rfs"
                className="inline-flex items-center justify-center px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-wider text-bio-navy bg-white border-2 border-bio-navy/15 hover:border-bio-green hover:bg-bio-green hover:text-white shadow-sm transition-all group"
              >
                <span>{tx('Ver los 10 Desafíos Esenciales de la Amazonía', 'View All 10 Essential Amazonian Challenges', 'Ver os 10 Desafios Essenciais da Amazônia')}</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayedCorporate.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl overflow-hidden border border-bio-navy/10 shadow-sm hover:shadow-xl hover:border-bio-green/40 transition-all duration-300 flex flex-col justify-between group text-left"
                >
                  <div>
                    {/* Cover Image */}
                    <div className="relative h-48 w-full overflow-hidden bg-bio-navy">
                      <img
                        src={item.image || 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80'}
                        alt={item.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-bio-navyDark/90 via-bio-navyDark/20 to-transparent" />

                      {/* Floating Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                        {item.isAnonymous ? (
                          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-bio-navy/90 backdrop-blur-md text-bio-neon border border-bio-neon/30 flex items-center gap-1.5 shadow-sm">
                            <EyeOff className="w-3.5 h-3.5 text-bio-green" />
                            {tx('Demanda Confidencial', 'Confidential Challenge', 'Demanda Confidencial')}
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-bio-green/90 backdrop-blur-md text-white border border-bio-green/30 flex items-center gap-1.5 shadow-sm">
                            <Building2 className="w-3.5 h-3.5" />
                            {item.companyName}
                          </span>
                        )}

                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/90 backdrop-blur-md text-bio-navy shadow-sm">
                          {item.category.split('&')[0]}
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                        <span className="text-[11px] font-bold bg-bio-navy/80 backdrop-blur-sm px-2 py-0.5 rounded-lg flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-bio-neon" />
                          {item.country}
                        </span>
                        <span className="text-[11px] font-extrabold bg-bio-green/90 backdrop-blur-sm px-2 py-0.5 rounded-lg">
                          💰 {item.estimatedBudget}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 space-y-3">
                      <h3 className="text-base font-extrabold text-bio-navy leading-snug group-hover:text-bio-green transition-colors line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="text-xs text-bio-textMuted leading-relaxed line-clamp-3">
                        {item.description}
                      </p>

                      {/* Collaboration Tags */}
                      {item.collaborationTypes && item.collaborationTypes.length > 0 && (
                        <div className="pt-1 flex flex-wrap gap-1">
                          {item.collaborationTypes.slice(0, 2).map(c => (
                            <span key={c} className="px-2 py-0.5 rounded-md bg-bio-paper text-bio-navy text-[10px] font-bold border border-bio-navy/10">
                              {formatCollabShort(c)}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="p-6 pt-0">
                    <div className="pt-3 border-t border-bio-navy/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedCorporateNeed(item)}
                        className="px-3 py-2 rounded-xl text-xs font-bold text-bio-navy hover:bg-bio-cream border border-bio-navy/15 transition-colors flex items-center gap-1"
                      >
                        <Info className="w-3.5 h-3.5 text-bio-green" />
                        <span>{tx('Ficha', 'Brief', 'Ficha')}</span>
                      </button>

                      <button
                        type="button"
                        onClick={onOpenApply}
                        className="inline-flex items-center px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-white bg-bio-green hover:bg-bio-greenDark shadow-md transition-all"
                      >
                        <span>{tx('Conectar', 'Connect', 'Conectar')}</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Enlace al Catálogo Completo */}
            <div className="text-center pt-2">
              <Link
                to="/rfs"
                className="inline-flex items-center justify-center px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-wider text-white bg-bio-navy hover:bg-bio-navyDark shadow-sm transition-all group"
              >
                <span>
                  {tx(
                    'Explorar toda la Base de Datos de Necesidades Tecnológicas',
                    'Explore the Full Technology Needs Database',
                    'Explorar toda a Base de Dados de Necessidades Tecnológicas'
                  )}
                </span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform text-bio-neon" />
              </Link>
            </div>
          </div>
        )}

        {/* ════════════════════════════════════════════════════════════════
            MODALES
           ════════════════════════════════════════════════════════════════ */}
        {activeRfsItem && (
          <RfsModal
            rfs={activeRfsItem}
            items={localizedRfsItems}
            onSelect={setSelectedRfs}
            onClose={() => setSelectedRfs(null)}
            onApply={() => {
              setSelectedRfs(null);
              onOpenApply();
            }}
          />
        )}

        <SubmitCorporateNeedModal
          isOpen={corporateModalOpen}
          onClose={() => setCorporateModalOpen(false)}
          onSuccess={handleCorporateCreated}
        />

        {activeCorporateNeedItem && (
          <CorporateNeedDetailModal
            need={activeCorporateNeedItem}
            onClose={() => setSelectedCorporateNeed(null)}
            onApplyMatchmaking={() => {
              setSelectedCorporateNeed(null);
              onOpenApply();
            }}
          />
        )}

      </div>
    </section>
  );
}
