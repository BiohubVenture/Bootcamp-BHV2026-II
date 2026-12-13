import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TOP_STARTUPS, localizeStartup } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';
import {
  Search, MapPin, ExternalLink, Star,
  ShieldCheck, Leaf, MessageCircle,
  RefreshCw, SlidersHorizontal, Edit3, Rocket
} from 'lucide-react';
import StartupModal from '../components/StartupModal';
import StartupLoginModal from '../components/StartupLoginModal';
import SubmitTechnologyModal from '../components/SubmitTechnologyModal';
import StartupPortal from '../components/StartupPortal';
import { getStartupsDatabase } from '../services/dbService';
import { getSession, getFounderProfile, signOut, onAuthStateChange } from '../services/authService';
import { isSupabaseEnabled } from '../lib/supabase';

const COUNTRY_MATCHERS = {
  'Perú': ['perú', 'peru'],
  'Colombia': ['colombia', 'colômbia'],
  'Ecuador': ['ecuador', 'equador'],
  'El Salvador': ['el salvador'],
  'Venezuela': ['venezuela'],
};

const CATEGORY_MATCHERS = {
  'HealthTech & Farma': ['healthtech', 'salud', 'health', 'saúde'],
  'FoodTech': ['foodtech', 'biodiversidad & ingredientes', 'biodiversity & native', 'biodiversidade & ingredientes'],
  'Agritech': ['agritech', 'agroindustria', 'agribusiness', 'agroindústria'],
  'Biomateriales': ['biomateriales', 'biomaterials', 'biomateriais'],
  'Bioplásticos': ['bioplásticos', 'bioplastics', 'bioplástico'],
  'IoT': ['iot', 'bioinformática', 'bioinformatics', 'sensores', 'sensors'],
};

export default function StartupsPage() {
  const navigate = useNavigate();
  const { lang, tx } = useLanguage();

  const [startupsList, setStartupsList] = useState(TOP_STARTUPS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTrlGroup, setSelectedTrlGroup] = useState('All');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [favorites, setFavorites] = useState({});

  // Modals & Auth State
  const [selectedStartup, setSelectedStartup] = useState(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [editingStartup, setEditingStartup] = useState(null);
  const [userSession, setUserSession] = useState(null);
  const [unlinkedUser, setUnlinkedUser] = useState(null);

  // Load database & resolve auth session
  useEffect(() => {
    loadStartups();

    const syncSupabaseSession = async (session) => {
      if (!session?.user) return;
      const profile = await getFounderProfile(session.user.id);
      if (profile?.startup_id && profile?.startups) {
        const resolvedSession = {
          email: session.user.email,
          name: profile.full_name || session.user.user_metadata?.full_name || 'Founder',
          avatarUrl: session.user.user_metadata?.avatar_url,
          startupId: profile.startup_id,
          startupName: profile.startups.name,
          verified: true,
          role: 'alumni',
        };
        setUserSession(resolvedSession);
        setUnlinkedUser(null);
        setEditingStartup(profile.startups);
        setIsLoginModalOpen(false);
        localStorage.setItem('bhv_startup_user', JSON.stringify(resolvedSession));
        navigate('/portal-startup');
      } else {
        setUnlinkedUser({ email: session.user.email, id: session.user.id });
        setIsLoginModalOpen(true);
      }
    };

    if (isSupabaseEnabled) {
      getSession().then(({ session }) => {
        if (session) syncSupabaseSession(session);
      });
      const unsubscribe = onAuthStateChange((session) => {
        if (session) syncSupabaseSession(session);
      });
      return () => unsubscribe();
    }

    const savedUser = localStorage.getItem('bhv_startup_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        if (parsed.role === 'publisher' || (parsed.role === 'alumni' && parsed.startupId)) {
          setUserSession(parsed);
          if (parsed.startupId) {
            const match = TOP_STARTUPS.find(s => s.id === parsed.startupId);
            if (match) setEditingStartup(match);
          }
        } else {
          localStorage.removeItem('bhv_startup_user');
        }
      } catch (e) {}
    }
  }, []);

  const loadStartups = async () => {
    const list = await getStartupsDatabase();
    setStartupsList(list);
  };

  const handleLogout = async () => {
    if (isSupabaseEnabled) await signOut();
    localStorage.removeItem('bhv_startup_user');
    setUserSession(null);
    setUnlinkedUser(null);
    setEditingStartup(null);
    setIsPortalOpen(false);
  };

  const handleEditStartupDirect = (startup, e) => {
    if (e) e.stopPropagation();
    const rawMatch = startupsList.find(s => s.id === startup?.id) || startup;
    setEditingStartup(rawMatch);
    if (!userSession) {
      setIsLoginModalOpen(true);
    } else {
      setIsSubmitModalOpen(true);
    }
  };

  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getTrlNumber = (srlString) => {
    if (!srlString) return 5;
    const match = srlString.match(/(?:SRL|TRL)\s*(\d+)/i);
    return match ? parseInt(match[1]) : 5;
  };

  const localizeItem = (s) => (typeof localizeStartup === 'function' ? localizeStartup(s, lang) : s);

  // Localize all startups for display across ES / EN / PT
  const localizedStartups = startupsList.map(s => localizeItem(s));

  const countryOptions = [
    { key: 'All', label: tx('Todos los países', 'All countries', 'Todos os países') },
    { key: 'Perú', label: tx('Perú', 'Peru', 'Peru') },
    { key: 'Colombia', label: tx('Colombia', 'Colombia', 'Colômbia') },
    { key: 'Ecuador', label: tx('Ecuador', 'Ecuador', 'Equador') },
    { key: 'El Salvador', label: tx('El Salvador', 'El Salvador', 'El Salvador') },
    { key: 'Venezuela', label: tx('Venezuela', 'Venezuela', 'Venezuela') },
  ];

  const categoryOptions = [
    { key: 'All', label: tx('Todos los sectores', 'All sectors', 'Todos os setores') },
    { key: 'HealthTech & Farma', label: tx('HealthTech & Farma', 'HealthTech & Pharma', 'HealthTech & Farma') },
    { key: 'FoodTech', label: tx('FoodTech', 'FoodTech', 'FoodTech') },
    { key: 'Agritech', label: tx('Agritech', 'AgriTech', 'AgriTech') },
    { key: 'Biomateriales', label: tx('Biomateriales', 'Biomaterials', 'Biomateriais') },
    { key: 'Bioplásticos', label: tx('Bioplásticos', 'Bioplastics', 'Bioplásticos') },
    { key: 'IoT', label: tx('IoT', 'IoT', 'IoT') },
  ];

  const trlOptions = [
    { key: 'All', label: tx('Cualquier nivel', 'Any level', 'Qualquer nível') },
    { key: 'TRL 1-4', label: 'SRL / TRL 1-4' },
    { key: 'TRL 5-6', label: 'SRL / TRL 5-6' },
    { key: 'TRL 7-8', label: 'SRL / TRL 7-8' },
    { key: 'TRL 9', label: 'SRL / TRL 9' },
  ];

  // Filter startups cleanly across canonical & localized values
  const filteredStartups = localizedStartups.filter((s, index) => {
    const raw = startupsList[index] || s;

    // Country
    if (selectedCountry !== 'All') {
      const allowedCountries = COUNTRY_MATCHERS[selectedCountry] || [selectedCountry.toLowerCase()];
      const locCountry = (s.country || '').toLowerCase();
      const rawCountry = (raw.country || '').toLowerCase();
      const countryMatch = allowedCountries.some(
        token => locCountry === token || rawCountry === token
      );
      if (!countryMatch) return false;
    }

    // Category
    if (selectedCategory !== 'All') {
      const allowedCategories = CATEGORY_MATCHERS[selectedCategory] || [selectedCategory.toLowerCase()];
      const locCat = (s.category || '').toLowerCase();
      const rawCat = (raw.category || '').toLowerCase();
      const catMatch = allowedCategories.some(
        token => locCat.includes(token) || rawCat.includes(token)
      );
      if (!catMatch) return false;
    }

    // TRL Group
    const trlNum = getTrlNumber(s.srlLevel || raw.srlLevel);
    if (selectedTrlGroup === 'TRL 1-4' && trlNum > 4) return false;
    if (selectedTrlGroup === 'TRL 5-6' && (trlNum < 5 || trlNum > 6)) return false;
    if (selectedTrlGroup === 'TRL 7-8' && (trlNum < 7 || trlNum > 8)) return false;
    if (selectedTrlGroup === 'TRL 9' && trlNum < 9) return false;

    // Search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const fields = [
        s.name, s.tagline, s.description, s.country, s.category,
        raw.name, raw.tagline, raw.description, raw.country, raw.category,
        ...(s.founders || []),
        ...(raw.founders || []),
      ];
      const hasMatch = fields.some(val => val?.toLowerCase().includes(q));
      if (!hasMatch) return false;
    }

    return true;
  });

  const resetFilters = () => {
    setSelectedCountry('All');
    setSelectedCategory('All');
    setSelectedTrlGroup('All');
    setSearchQuery('');
  };

  const investorWhatsappMessage = encodeURIComponent(
    tx(
      'Hola equipo de Biohub Venture, represento a un fondo/inversor y deseo conectar con las startups del Portafolio y Demo Days.',
      'Hello Biohub Venture team, I represent a fund/investor and would like to connect with the Portfolio and Demo Day startups.',
      'Olá equipe da Biohub Venture, represento um fundo/investidor e desejo me conectar com as startups do Portfólio e Demo Days.'
    )
  );

  const activeModalStartup = selectedStartup
    ? localizeItem(startupsList.find(s => s.id === selectedStartup.id) || selectedStartup)
    : null;

  const activePortalStartup = localizeItem(
    editingStartup || (userSession ? TOP_STARTUPS.find(s => s.id === userSession.startupId) : TOP_STARTUPS[0])
  );

  return (
    <div className="py-12 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* ======================================================== */}
        {/* 1. HEADER LIMPIO (PORTAFOLIO BHV)                        */}
        {/* ======================================================== */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-gray-200">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-bio-green/15 text-bio-greenDark text-xs font-black uppercase tracking-wider">
              <Leaf className="w-3.5 h-3.5 text-bio-green" />
              <span>
                {tx(
                  'Base de Datos Tecnológica BHV • Casos de Éxito',
                  'BHV Technology Database • Success Stories',
                  'Base de Dados Tecnológica BHV • Casos de Sucesso'
                )}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-bio-navy tracking-tight">
              {tx(
                'Portafolio: Startups de Impacto',
                'Portfolio: Impact Startups',
                'Portfólio: Startups de Impacto'
              )}
            </h1>
            <p className="text-xs sm:text-sm text-gray-500">
              {tx(
                'Catálogo de tecnologías sostenibles y bioeconomía aceleradas por Biohub Venture en LATAM.',
                'Catalog of sustainable technologies and bioeconomy ventures accelerated by Biohub Venture across LATAM.',
                'Catálogo de tecnologias sustentáveis e bioeconomia aceleradas pela Biohub Venture na América Latina.'
              )}
            </p>
          </div>

          {/* User Auth & Submission Action Buttons (Clean Integrated Toolbar) */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">

            {/* 1. Portal / Acceso Startup (Redirige a sección completa /portal-startup) */}
            {userSession ? (
              <div className="flex items-center space-x-2 bg-white px-3.5 py-2 rounded-xl border border-bio-navy/20 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <button
                  onClick={() => navigate('/portal-startup')}
                  className="text-xs font-extrabold text-bio-navy hover:text-bio-green transition-colors cursor-pointer flex items-center space-x-1.5"
                  title={tx(
                    'Ir a la sección de inscripción de ficha tecnológica',
                    'Go to technology sheet registration section',
                    'Ir para a seção de inscrição de ficha tecnológica'
                  )}
                >
                  <span className="max-w-[150px] truncate">
                    {userSession.startupName || tx('Inscribir Tecnología', 'Register Technology', 'Inscrever Tecnologia')}
                  </span>
                  <span className="text-[9px] bg-bio-green/15 text-bio-greenDark px-1.5 py-0.5 rounded font-mono font-black">
                    {tx('FICHA', 'SHEET', 'FICHA')}
                  </span>
                </button>
                <button
                  onClick={handleLogout}
                  className="text-[11px] text-gray-400 hover:text-red-500 ml-1 cursor-pointer"
                  title={tx('Cerrar sesión', 'Sign out', 'Encerrar sessão')}
                >
                  ✕
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-bio-navy hover:bg-bio-navyDark text-white text-xs font-extrabold transition-all shadow-sm flex items-center space-x-1.5 cursor-pointer whitespace-nowrap"
                title={tx(
                  'Acceder al portal interno de la startup',
                  'Access the internal startup portal',
                  'Acessar o portal interno da startup'
                )}
              >
                <ShieldCheck className="w-4 h-4 text-bio-neon" />
                <span>{tx('Portal Startup', 'Startup Portal', 'Portal Startup')}</span>
              </button>
            )}

            {/* 2. Onboarding Público de Postulación 2027-I (Sin Login) */}
            <button
              type="button"
              onClick={() => setIsOnboardingOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-bio-green/10 hover:bg-bio-green text-bio-greenDark hover:text-white border border-bio-green/30 text-xs font-extrabold transition-all shadow-2xs flex items-center space-x-1.5 cursor-pointer whitespace-nowrap"
              title={tx(
                'Conocer la ruta de admisión y postular a la Cohorte 2027-I',
                'Explore the admission track and apply to Cohort 2027-I',
                'Conhecer a rota de admissão e candidatar-se à Coorte 2027-I'
              )}
            >
              <Rocket className="w-4 h-4" />
              <span>{tx('Onboarding 2027-I', 'Onboarding 2027-I', 'Onboarding 2027-I')}</span>
            </button>

            {/* 3. Investor Gateway WhatsApp Button */}
            <a
              href={`https://wa.me/51925836543?text=${investorWhatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-white hover:bg-gray-50 border border-gray-300 text-bio-navy text-xs font-extrabold transition-all shadow-xs flex items-center space-x-1.5 cursor-pointer whitespace-nowrap"
              title={tx(
                'Conectar con el equipo de inversión por WhatsApp',
                'Connect with the investment team via WhatsApp',
                'Conectar com a equipe de investimento via WhatsApp'
              )}
            >
              <MessageCircle className="w-4 h-4 text-bio-green" />
              <span>{tx('Investor Gateway', 'Investor Gateway', 'Investor Gateway')}</span>
            </a>

          </div>
        </div>

        {/* ======================================================== */}
        {/* 2. BARRA DE BÚSQUEDA CENTRAL                              */}
        {/* ======================================================== */}
        <div className="bg-white p-3.5 rounded-2xl border border-gray-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-3">

          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={tx(
                'Buscar en el Portafolio de Tecnologías BHV (Ej. dengue, bacteriófagos, polinización, micelio)...',
                'Search the BHV Technology Portfolio (e.g. dengue, bacteriophages, pollination, mycelium)...',
                'Buscar no Portfólio de Tecnologias BHV (Ex.: dengue, bacteriófagos, polinização, micélio)...'
              )}
              className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:border-bio-green text-gray-800 bg-gray-50/50"
            />
          </div>

          <div className="flex items-center space-x-2 w-full md:w-auto">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all flex items-center space-x-1.5 ${
                sidebarOpen
                  ? 'bg-bio-green/10 text-bio-greenDark border-bio-green/30'
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{tx('Filtros', 'Filters', 'Filtros')} {sidebarOpen ? '<<' : '>>'}</span>
            </button>

            <button
              onClick={resetFilters}
              title={tx('Restablecer filtros', 'Reset filters', 'Redefinir filtros')}
              className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:text-bio-green bg-white hover:bg-gray-50"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* ======================================================== */}
        {/* 3. LAYOUT PRINCIPAL: SIDEBAR + LISTADO HORIZONTAL         */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT SIDEBAR FILTERS */}
          {sidebarOpen && (
            <aside className="lg:col-span-3 bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-6 animate-fade-in">

              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <span className="text-xs font-black uppercase tracking-wider text-gray-700">
                  {tx('Filtros de Búsqueda', 'Search Filters', 'Filtros de Busca')}
                </span>
                <button
                  onClick={resetFilters}
                  className="text-[11px] font-bold text-bio-green hover:underline"
                >
                  {tx('Reset all', 'Reset all', 'Limpar tudo')}
                </button>
              </div>

              {/* Source Filter */}
              <div className="space-y-2 text-xs">
                <span className="font-extrabold text-gray-800 block text-[11px] uppercase">
                  {tx('Base de Datos', 'Database', 'Base de Dados')}
                </span>
                <label className="flex items-center space-x-2 text-gray-600 cursor-pointer font-medium">
                  <input type="checkbox" checked readOnly className="text-bio-green rounded" />
                  <span>
                    {tx('Startups Verificadas BHV', 'BHV Verified Startups', 'Startups Verificadas BHV')} ({startupsList.length})
                  </span>
                </label>
                <label className="flex items-center space-x-2 text-gray-400 cursor-not-allowed">
                  <input type="checkbox" disabled className="rounded" />
                  <span>{tx('Patentes Registradas', 'Registered Patents', 'Patentes Registradas')}</span>
                </label>
              </div>

              {/* Country / Developed in */}
              <div className="space-y-2 text-xs pt-3 border-t border-gray-100">
                <span className="font-extrabold text-gray-800 block text-[11px] uppercase">
                  {tx('País de Origen', 'Country of Origin', 'País de Origem')}
                </span>
                {countryOptions.map((c) => (
                  <button
                    key={c.key}
                    onClick={() => setSelectedCountry(c.key)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
                      selectedCountry === c.key
                        ? 'bg-bio-green/10 text-bio-greenDark font-bold'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span>{c.label}</span>
                    {selectedCountry === c.key && <span className="w-1.5 h-1.5 rounded-full bg-bio-green" />}
                  </button>
                ))}
              </div>

              {/* Sector / Category */}
              <div className="space-y-2 text-xs pt-3 border-t border-gray-100">
                <span className="font-extrabold text-gray-800 block text-[11px] uppercase">
                  {tx('Sector Tecnológico', 'Technology Sector', 'Setor Tecnológico')}
                </span>
                {categoryOptions.map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
                      selectedCategory === cat.key
                        ? 'bg-bio-green/10 text-bio-greenDark font-bold'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span>{cat.label}</span>
                    {selectedCategory === cat.key && <span className="w-1.5 h-1.5 rounded-full bg-bio-green" />}
                  </button>
                ))}
              </div>

              {/* TRL / SRL Level */}
              <div className="space-y-2 text-xs pt-3 border-t border-gray-100">
                <span className="font-extrabold text-gray-800 block text-[11px] uppercase">
                  {tx('Nivel de Madurez (SRL / TRL)', 'Maturity Level (SRL / TRL)', 'Nível de Maturidade (SRL / TRL)')}
                </span>
                {trlOptions.map((lvl) => (
                  <button
                    key={lvl.key}
                    onClick={() => setSelectedTrlGroup(lvl.key)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
                      selectedTrlGroup === lvl.key
                        ? 'bg-bio-green/10 text-bio-greenDark font-bold'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span>{lvl.label}</span>
                    {selectedTrlGroup === lvl.key && <span className="w-1.5 h-1.5 rounded-full bg-bio-green" />}
                  </button>
                ))}
              </div>

            </aside>
          )}

          {/* MAIN RESULTS FEED */}
          <main className={`${sidebarOpen ? 'lg:col-span-9' : 'lg:col-span-12'} space-y-4`}>

            {/* Top Results Count Bar */}
            <div className="flex items-center justify-between text-xs text-gray-500 pb-2">
              <span>
                {tx('Mostrando', 'Showing', 'Mostrando')} <strong>{filteredStartups.length}</strong>{' '}
                {tx('de', 'of', 'de')} {startupsList.length}{' '}
                {tx('tecnologías validadas', 'validated technologies', 'tecnologias validadas')}
              </span>
              <span className="text-[11px] font-mono">
                {tx(
                  'Portafolio Tecnológico Biohub Venture',
                  'Biohub Venture Technology Portfolio',
                  'Portfólio Tecnológico Biohub Venture'
                )}
              </span>
            </div>

            {/* List of Clean Horizontal Cards */}
            <div className="space-y-4">
              {filteredStartups.map((startup) => {
                const trl = getTrlNumber(startup.srlLevel);
                const isFav = !!favorites[startup.id];

                return (
                  <div
                    key={startup.id}
                    onClick={() => setSelectedStartup(startup)}
                    className="p-5 rounded-2xl bg-white border border-gray-200 hover:border-bio-green hover:shadow-md transition-all duration-200 cursor-pointer group flex flex-col md:flex-row gap-5"
                  >
                    {/* Left Thumbnail Image */}
                    <div className="w-full md:w-56 h-48 md:h-48 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0 relative">
                      <img
                        src={startup.image}
                        alt={startup.name}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80';
                        }}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-white text-[10px] font-black">
                        {startup.rank}
                      </span>
                    </div>

                    {/* Center Info Block */}
                    <div className="flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        {/* Category Breadcrumb */}
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-bio-green block">
                            {tx('BIOTECNOLOGÍA & IMPACTO', 'BIOTECHNOLOGY & IMPACT', 'BIOTECNOLOGIA & IMPACTO')} {'>'} {startup.category}
                          </span>
                          <button
                            onClick={(e) => handleEditStartupDirect(startup, e)}
                            className="text-[10px] font-bold text-bio-green hover:text-bio-greenDark flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            title={tx(
                              '¿Eres el founder? Clic para editar',
                              'Are you the founder? Click to edit',
                              'É o fundador? Clique para editar'
                            )}
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>{tx('Editar Ficha', 'Edit Sheet', 'Editar Ficha')}</span>
                          </button>
                        </div>

                        {/* Title */}
                        <h3 className="text-base font-extrabold text-bio-navy group-hover:text-bio-green transition-colors leading-snug">
                          {startup.name} — {startup.tagline}
                        </h3>

                        {/* Description */}
                        <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                          {startup.description}
                        </p>
                      </div>

                      {/* SRL / TRL Progress Line Visual */}
                      <div className="pt-2 border-t border-gray-100">
                        <div className="flex items-center justify-between text-[10px] text-gray-400 mb-1 font-mono">
                          <span>SRL 1-2</span>
                          <span>SRL 3-4</span>
                          <span>SRL 5-6</span>
                          <span>SRL 7</span>
                          <span>SRL 8-9</span>
                        </div>

                        {/* Visual Dot Track */}
                        <div className="relative flex items-center justify-between">
                          <div className="absolute left-0 right-0 h-0.5 bg-gray-200 z-0" />
                          {[2, 4, 6, 7, 9].map((lvl, idx) => {
                            const isAchieved = trl >= lvl;

                            return (
                              <div
                                key={idx}
                                className={`w-3.5 h-3.5 rounded-full z-10 border-2 transition-all flex items-center justify-center ${
                                  isAchieved
                                    ? 'bg-bio-green border-white shadow-xs'
                                    : 'bg-gray-300 border-white'
                                }`}
                                title={`${tx('Nivel TRL', 'TRL Level', 'Nível TRL')} ${lvl}`}
                              />
                            );
                          })}
                        </div>
                        <span className="text-[10px] font-bold text-gray-700 mt-1 block">
                          {tx('Madurez:', 'Maturity:', 'Maturidade:')}{' '}
                          <strong className="text-bio-greenDark">{startup.srlLevel}</strong>
                        </span>
                      </div>
                    </div>

                    {/* Right Metadata Block (Owner, Country, Deal) */}
                    <div className="w-full md:w-56 pl-0 md:pl-5 border-t md:border-t-0 md:border-l border-gray-100 flex flex-col justify-between space-y-3 flex-shrink-0 pt-3 md:pt-0">

                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-gray-400">
                          ID: #{typeof startup.id === 'number' ? 1000 + startup.id : String(startup.id).slice(-4)}
                        </span>
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={(e) => toggleFavorite(startup.id, e)}
                            className={`p-1.5 rounded-lg border transition-colors ${
                              isFav
                                ? 'bg-amber-50 text-amber-500 border-amber-200'
                                : 'text-gray-400 hover:text-gray-600 border-gray-200'
                            }`}
                          >
                            <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-amber-500' : ''}`} />
                          </button>
                          <span className="p-1.5 rounded-lg border border-gray-200 text-gray-400 group-hover:text-bio-green">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1 text-xs">
                        <div>
                          <span className="text-[10px] text-gray-400 block font-medium">
                            {tx('Owner:', 'Owner:', 'Titular:')}
                          </span>
                          <span className="font-bold text-gray-800 text-[11px]">
                            {startup.founders?.[0] || tx('Equipo Fundador', 'Founding Team', 'Equipe Fundadora')}
                          </span>
                        </div>

                        <div>
                          <span className="text-[10px] text-gray-400 block font-medium">
                            {tx('Desarrollado en:', 'Developed in:', 'Desenvolvido em:')}
                          </span>
                          <span className="font-bold text-gray-800 text-[11px] flex items-center space-x-1">
                            <MapPin className="w-3 h-3 text-bio-green" />
                            <span>{startup.country}</span>
                          </span>
                        </div>

                        <div>
                          <span className="text-[10px] text-gray-400 block font-medium">
                            {tx('Inversión / Etapa:', 'Investment / Stage:', 'Investimento / Estágio:')}
                          </span>
                          <span className="font-extrabold text-bio-greenDark text-[11px]">{startup.stage}</span>
                        </div>
                      </div>

                      <button
                        onClick={(e) => { e.stopPropagation(); setSelectedStartup(startup); }}
                        className="w-full py-1.5 rounded-xl bg-gray-50 hover:bg-bio-green text-gray-700 hover:text-white font-extrabold text-[11px] transition-colors border border-gray-200"
                      >
                        {tx('Ver Ficha Técnica →', 'View Tech Sheet →', 'Ver Ficha Técnica →')}
                      </button>

                    </div>

                  </div>
                );
              })}
            </div>

            {/* Empty State */}
            {filteredStartups.length === 0 && (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 space-y-3">
                <p className="text-sm text-gray-500">
                  {tx(
                    'No se encontraron tecnologías que coincidan con los filtros aplicados.',
                    'No technologies matched the applied filters.',
                    'Nenhuma tecnologia encontrada com os filtros aplicados.'
                  )}
                </p>
                <button
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-xl bg-bio-green text-white font-bold text-xs"
                >
                  {tx('Restablecer filtros', 'Reset filters', 'Redefinir filtros')}
                </button>
              </div>
            )}

          </main>

        </div>

      </div>

      {/* Startup Details Modal */}
      {activeModalStartup && (
        <StartupModal
          startup={activeModalStartup}
          onClose={() => setSelectedStartup(null)}
          onEditRequested={() => {
            const startup = activeModalStartup;
            setSelectedStartup(null);
            handleEditStartupDirect(startup);
          }}
        />
      )}

      {/* Startup Founder Login Modal (Solo Alumni / Admitidas) */}
      <StartupLoginModal
        isOpen={isLoginModalOpen}
        preSelectedStartup={editingStartup}
        unlinkedUser={unlinkedUser}
        onSignOut={handleLogout}
        onClose={() => setIsLoginModalOpen(false)}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
        onLoginSuccess={(session, startupObj) => {
          setUserSession(session);
          setEditingStartup(startupObj);
          navigate('/portal-startup');
        }}
      />

      {/* Startup Founder Private Portal (Alumni) */}
      <StartupPortal
        isOpen={isPortalOpen}
        onClose={() => setIsPortalOpen(false)}
        startup={activePortalStartup}
        userSession={userSession}
        onUpdateStartup={(updated) => {
          setEditingStartup(updated);
          loadStartups();
        }}
      />

      {/* Public Applicant Onboarding Portal (Sin Login) */}
      <StartupPortal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        startup={{
          name: tx('Mi Proyecto / Startup Biotecnológica', 'My Biotech Project / Startup', 'Meu Projeto / Startup Biotecnológica'),
          country: tx('Perú', 'Peru', 'Peru'),
          isApplicant: true,
        }}
        userSession={{
          role: 'applicant',
          name: tx('Postulante 2027-I', 'Applicant 2027-I', 'Candidato 2027-I'),
          startupName: tx('Mi Proyecto / Startup Biotecnológica', 'My Biotech Project / Startup', 'Meu Projeto / Startup Biotecnológica'),
          verified: false,
        }}
      />

      {/* Submit / Edit Technology Modal */}
      <SubmitTechnologyModal
        isOpen={isSubmitModalOpen}
        onClose={() => {
          setIsSubmitModalOpen(false);
        }}
        userSession={userSession}
        targetStartup={editingStartup ? localizeItem(editingStartup) : null}
        onTechnologyAdded={() => {
          loadStartups();
        }}
      />

    </div>
  );
}
