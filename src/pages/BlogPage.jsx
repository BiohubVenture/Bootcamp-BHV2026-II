import React, { useEffect, useState, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Search, ExternalLink, Quote,
  BarChart3, FileDown, Sparkles, Clock, BookOpen,
  Award, Users, MapPin, Trophy, Star
} from 'lucide-react';
import ARTICLES_BY_LANG from '../data/blogArticles.json';
import { getPublishedMentions } from '../services/mentionsService';
import { useLanguage } from '../context/LanguageContext';

const FALLBACK_IMAGE = '/hero_anime_biodome2.png';

export default function BlogPage({ onOpenSrl, onOpenApply }) {
  const { lang, tx } = useLanguage();
  const { slug } = useParams();
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'guide' | 'case' | 'press'
  const [searchQuery, setSearchQuery] = useState('');
  const [mentions, setMentions] = useState([]);

  const articles = useMemo(() => ARTICLES_BY_LANG[lang] || ARTICLES_BY_LANG.ES, [lang]);

  useEffect(() => {
    getPublishedMentions({ limit: 6, lang }).then(setMentions);
  }, [lang]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const handleImgError = (e) => {
    if (e.currentTarget.src !== window.location.origin + FALLBACK_IMAGE) {
      e.currentTarget.src = FALLBACK_IMAGE;
    }
  };

  // ─────────────────────────────────────────────────────────────────────────────
  // VISTA DE LECTURA MINIMALISTA (/blog/:slug)
  // ─────────────────────────────────────────────────────────────────────────────
  const activeArticle = slug ? articles.find((a) => a.slug === slug) : null;

  if (slug && !activeArticle) {
    return (
      <div className="min-h-[65vh] bg-bio-cream py-20 px-4 flex items-center justify-center">
        <div className="max-w-md text-center space-y-4">
          <h1 className="text-2xl font-extrabold text-bio-navy">
            {tx('Publicación no encontrada', 'Publication not found', 'Publicação não encontrada')}
          </h1>
          <p className="text-xs sm:text-sm text-bio-textMuted">
            {tx(
              'El artículo que buscas no existe o fue movido.',
              'The article you are looking for does not exist or has been moved.',
              'O artigo que você procura não existe ou foi movido.'
            )}
          </p>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="px-5 py-2.5 rounded-xl bg-bio-navy text-white text-xs font-extrabold cursor-pointer"
          >
            {tx('Volver a Recursos', 'Back to Resources', 'Voltar para Recursos')}
          </button>
        </div>
      </div>
    );
  }

  if (activeArticle) {
    const related = articles.filter((a) => a.slug !== activeArticle.slug).slice(0, 2);

    return (
      <article className="bg-bio-cream min-h-screen py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-bio-textMuted hover:text-bio-navy transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{tx('Volver a Recursos', 'Back to Resources', 'Voltar para Recursos')}</span>
          </button>

          {/* Portada editorial con imagen y titular integrado */}
          <header className="relative rounded-3xl overflow-hidden bg-bio-navyDeep text-white shadow-xl border border-bio-navy/15">
            <div className="relative h-72 sm:h-96">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                onError={handleImgError}
                className="w-full h-full object-cover object-[center_20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bio-navyDark via-bio-navyDark/75 to-bio-navyDark/20" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-3 py-1 rounded-full bg-bio-green text-white font-extrabold shadow-sm">
                    {activeArticle.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-xs text-gray-100 flex items-center space-x-1 font-medium">
                    <Clock className="w-3.5 h-3.5 text-bio-neon" />
                    <span>{activeArticle.readTime} {tx('de lectura', 'read', 'de leitura')}</span>
                  </span>
                  {activeArticle.date && (
                    <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-xs text-gray-100 font-medium">
                      {activeArticle.date}
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight max-w-2xl">
                  {activeArticle.title}
                </h1>

                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed max-w-2xl">
                  {activeArticle.excerpt}
                </p>

                <div className="pt-1 flex items-center space-x-2 text-[11px] text-bio-neon font-bold">
                  <span>{activeArticle.author}</span>
                  <span>·</span>
                  <span className="text-gray-300 font-medium">{activeArticle.entity}</span>
                </div>
              </div>
            </div>
          </header>

          {/* Elemento gráfico: Tira de cifras clave */}
          {activeArticle.highlights?.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {activeArticle.highlights.map((item, idx) => {
                const Icons = [Users, Award, Clock, MapPin];
                const Icon = Icons[idx % Icons.length];
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-bio-navy/10 p-4 shadow-2xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xl sm:text-2xl font-extrabold text-bio-navy">{item.value}</span>
                      <div className="w-8 h-8 rounded-xl bg-bio-green/10 text-bio-green flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-[11px] font-bold text-bio-textMuted leading-tight">{item.label}</p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Elemento gráfico: Podio visual (Top 3 + Mención Honrosa) */}
          {activeArticle.podium?.length > 0 && (
            <div className="bg-white rounded-3xl border border-bio-navy/10 p-6 sm:p-8 space-y-4 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-black uppercase tracking-wider text-bio-greenDark">
                  {tx('Podio Oficial & Reconocimientos', 'Official Podium & Honors', 'Pódio Oficial & Reconhecimentos')}
                </span>
                <Trophy className="w-4 h-4 text-amber-500" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {activeArticle.podium.map((p, idx) => {
                  const isHonor = p.isHonor;
                  const pct = Math.min(100, Math.max(0, Number(p.score) || 0));
                  return (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl border space-y-2.5 ${
                        isHonor
                          ? 'bg-amber-50/70 border-amber-200'
                          : idx === 0
                            ? 'bg-bio-green/10 border-bio-green/40'
                            : 'bg-bio-cream/60 border-bio-navy/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          isHonor
                            ? 'bg-amber-500 text-white'
                            : idx === 0
                              ? 'bg-bio-green text-white'
                              : 'bg-bio-navy text-white'
                        }`}>
                          {isHonor && <Star className="w-3 h-3" />}
                          <span>{p.badge}</span>
                        </span>
                        <span className="text-sm font-extrabold font-mono text-bio-navy">{p.score} / 100</span>
                      </div>

                      <div>
                        <h3 className="text-sm sm:text-base font-extrabold text-bio-navy">{p.name}</h3>
                        <p className="text-[11px] text-bio-textMuted">{p.note}</p>
                      </div>

                      <div className="w-full h-2 rounded-full bg-white/90 border border-bio-navy/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${isHonor ? 'bg-amber-500' : 'bg-bio-green'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Cuerpo del artículo */}
          <div className="bg-white rounded-3xl border border-bio-navy/10 p-6 sm:p-10 space-y-7">
            {activeArticle.sections.map((sec, idx) => (
              <section key={idx} className="space-y-2.5">
                <h2 className="text-base sm:text-lg font-extrabold text-bio-navy">
                  {sec.heading}
                </h2>
                <p className="text-xs sm:text-sm text-bio-textDark/90 leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}

            {/* Cita destacada opcional */}
            {activeArticle.quote?.text && (
              <blockquote className="p-5 sm:p-6 rounded-2xl bg-bio-cream/70 border-l-4 border-bio-green space-y-2.5 relative">
                <Quote className="w-5 h-5 text-bio-green/50" />
                <p className="text-xs sm:text-sm text-bio-navy italic leading-relaxed">
                  “{activeArticle.quote.text}”
                </p>
                <footer className="text-xs font-bold text-bio-greenDark">
                  — {activeArticle.quote.author}
                  {activeArticle.quote.role ? ` · ${activeArticle.quote.role}` : ''}
                </footer>
              </blockquote>
            )}

            {/* Tabla de resultados opcional */}
            {activeArticle.table?.headers && activeArticle.table?.rows && (
              <div className="space-y-2.5">
                {activeArticle.table.title && (
                  <h3 className="text-xs font-mono font-black uppercase tracking-wider text-bio-greenDark">
                    {activeArticle.table.title}
                  </h3>
                )}
                <div className="overflow-x-auto rounded-2xl border border-bio-navy/10">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-bio-cream/90 text-bio-navy font-extrabold border-b border-bio-navy/10">
                      <tr>
                        {activeArticle.table.headers.map((h, i) => (
                          <th key={i} className="px-4 py-3 whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-bio-navy/5">
                      {activeArticle.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx < 3 ? 'bg-bio-green/5 font-semibold text-bio-navy' : 'text-bio-textDark'}>
                          {row.map((cell, cIdx) => {
                            const numeric = cIdx === 2 && !Number.isNaN(Number(cell)) ? Number(cell) : null;
                            return (
                              <td key={cIdx} className="px-4 py-2.5">
                                {numeric !== null ? (
                                  <div className="flex items-center space-x-2">
                                    <span className="font-mono font-extrabold w-9">{cell}</span>
                                    <div className="w-16 h-1.5 rounded-full bg-gray-200 overflow-hidden hidden sm:block">
                                      <div
                                        className={`h-full rounded-full ${rIdx < 3 ? 'bg-bio-green' : 'bg-bio-navy/50'}`}
                                        style={{ width: `${Math.min(100, numeric)}%` }}
                                      />
                                    </div>
                                  </div>
                                ) : (
                                  cell
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Galería de fotos opcional */}
            {activeArticle.gallery?.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-mono font-black uppercase tracking-wider text-bio-greenDark">
                  {tx('Galería del evento', 'Event Gallery', 'Galeria do evento')}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeArticle.gallery.map((photo, pIdx) => (
                    <figure key={pIdx} className="rounded-2xl overflow-hidden border border-bio-navy/10 bg-bio-paper">
                      <img
                        src={photo.src}
                        alt={photo.caption || activeArticle.title}
                        onError={handleImgError}
                        className="w-full h-48 object-cover object-[center_20%]"
                      />
                      {photo.caption && (
                        <figcaption className="px-3.5 py-2 text-[11px] text-bio-textMuted bg-white border-t border-bio-navy/5">
                          {photo.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {/* Puntos clave */}
            {activeArticle.takeaways?.length > 0 && (
              <div className="p-5 rounded-2xl bg-bio-cream/80 border border-bio-navy/10 space-y-2.5">
                <span className="text-[11px] font-mono font-black uppercase text-bio-greenDark tracking-wider block">
                  {tx('Puntos clave para aplicar hoy', 'Key takeaways to apply today', 'Pontos-chave para aplicar hoje')}
                </span>
                <ul className="space-y-2 text-xs sm:text-sm text-bio-navy font-medium">
                  {activeArticle.takeaways.map((item, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-bio-green mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Fuente de referencia opcional (para artículos mensuales basados en noticias o papers) */}
            {activeArticle.sourceUrl && (
              <div className="text-xs text-bio-textMuted flex flex-wrap items-center gap-1.5">
                <span className="font-semibold">
                  {tx('Fuente de referencia:', 'Reference source:', 'Fonte de referência:')}
                </span>
                <a
                  href={activeArticle.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-bio-green hover:underline inline-flex items-center space-x-1"
                >
                  <span>{activeArticle.sourceName || activeArticle.sourceUrl}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}

            {/* Acción contextual según el tema */}
            <div className="pt-4 border-t border-bio-navy/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs">
                <span className="font-extrabold text-bio-navy block">{activeArticle.author}</span>
                <span className="text-bio-textMuted">{activeArticle.entity}</span>
              </div>

              {activeArticle.ctaType === 'srl' && onOpenSrl ? (
                <button
                  type="button"
                  onClick={onOpenSrl}
                  className="px-5 py-2.5 rounded-xl bg-bio-green hover:bg-bio-greenDark text-white text-xs font-extrabold inline-flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>{tx('Evaluar mi Madurez SRL', 'Assess My SRL Maturity', 'Avaliar Minha Maturidade SRL')}</span>
                </button>
              ) : activeArticle.ctaType === 'apply' && onOpenApply ? (
                <button
                  type="button"
                  onClick={onOpenApply}
                  className="px-5 py-2.5 rounded-xl bg-bio-green hover:bg-bio-greenDark text-white text-xs font-extrabold inline-flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-bio-neon" />
                  <span>{tx('Unirme a Lista de Espera 2027-I', 'Join Waitlist 2027-I', 'Entrar na Lista de Espera 2027-I')}</span>
                </button>
              ) : (
                <Link
                  to="/startups"
                  className="px-5 py-2.5 rounded-xl bg-bio-navy hover:bg-bio-navyDark text-white text-xs font-extrabold inline-flex items-center space-x-1.5 transition-colors"
                >
                  <span>{tx('Explorar Marketplace de Startups', 'Explore Startup Marketplace', 'Explorar Marketplace de Startups')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* Siguientes lecturas minimalistas */}
          <div className="pt-4 space-y-3">
            <h3 className="text-xs font-mono font-black uppercase tracking-wider text-bio-textMuted">
              {tx('Continuar leyendo', 'Continue reading', 'Continuar lendo')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/${item.slug}`}
                  className="p-5 rounded-2xl bg-white border border-bio-navy/10 hover:border-bio-green transition-all space-y-1.5 group"
                >
                  <span className="text-[11px] font-bold text-bio-greenDark">{item.category}</span>
                  <h4 className="text-sm font-extrabold text-bio-navy group-hover:text-bio-green transition-colors leading-snug">
                    {item.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // VISTA PRINCIPAL MINIMALISTA (/blog)
  // ─────────────────────────────────────────────────────────────────────────────
  const query = searchQuery.trim().toLowerCase();

  const filteredArticles = articles.filter((a) => {
    if (activeFilter === 'guide' && a.type !== 'guide') return false;
    if (activeFilter === 'case' && a.type !== 'case') return false;
    if (activeFilter === 'press') return false;
    if (!query) return true;
    return (
      a.title.toLowerCase().includes(query) ||
      a.excerpt.toLowerCase().includes(query) ||
      a.category.toLowerCase().includes(query)
    );
  });

  const filteredMentions = mentions.filter((m) => {
    if (!query) return true;
    const text = `${m.title || ''} ${m.quote || ''} ${m.summary || ''} ${m.author_name || ''} ${m.source_name || ''}`.toLowerCase();
    return text.includes(query);
  });

  const featuredArticle =
    (activeFilter === 'all' || activeFilter === 'guide') && !query
      ? filteredArticles.find((a) => a.featured) || filteredArticles[0]
      : null;

  const gridArticles = featuredArticle
    ? filteredArticles.filter((a) => a.slug !== featuredArticle.slug)
    : filteredArticles;

  return (
    <div className="bg-bio-cream min-h-screen py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* 1. Header minimalista */}
        <header className="max-w-2xl space-y-3">
          <span className="inline-block text-[11px] font-mono font-black uppercase tracking-widest text-bio-greenDark">
            {tx('Recursos & Conocimiento BHV', 'BHV Resources & Insights', 'Recursos & Conhecimento BHV')}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-bio-navy tracking-tight">
            {tx(
              'Guías para escalar ciencia en Latinoamérica',
              'Guides to scale deep science in Latin America',
              'Guias para escalar ciência na América Latina'
            )}
          </h1>
          <p className="text-sm sm:text-base text-bio-textMuted leading-relaxed">
            {tx(
              'Criterios prácticos sobre propiedad intelectual, validación tecnológica, inversión y casos reales de nuestro ecosistema.',
              'Practical frameworks on intellectual property, technology validation, fundraising, and real case studies from our ecosystem.',
              'Critérios práticos sobre propriedade intelectual, validação tecnológica, investimento e casos reais do nosso ecossistema.'
            )}
          </p>
        </header>

        {/* 2. Barra limpia de filtros + búsqueda */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-bio-navy/10">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: tx('Todo', 'All', 'Tudo') },
              { id: 'guide', label: tx('Guías Prácticas', 'Practical Guides', 'Guias Práticos') },
              { id: 'case', label: tx('Casos del Portafolio', 'Portfolio Cases', 'Casos do Portfólio') },
              { id: 'press', label: tx('Prensa & Voces', 'Press & Voices', 'Imprensa & Vozes') },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-bio-navy text-white'
                    : 'text-bio-textMuted hover:text-bio-navy hover:bg-white/70'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-60">
            <Search className="w-3.5 h-3.5 text-bio-textMuted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={tx('Buscar tema...', 'Search topic...', 'Buscar tema...')}
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl bg-white border border-bio-navy/10 focus:outline-none focus:border-bio-green text-bio-navy"
            />
          </div>
        </div>

        {/* 3. Guía destacada (limpia y espaciosa) */}
        {featuredArticle && (
          <Link
            to={`/blog/${featuredArticle.slug}`}
            className="group grid grid-cols-1 md:grid-cols-12 bg-white rounded-3xl border border-bio-navy/10 hover:border-bio-green/60 overflow-hidden shadow-xs hover:shadow-md transition-all"
          >
            <div className="md:col-span-6 h-56 md:h-auto bg-bio-paper overflow-hidden">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                onError={handleImgError}
                className="w-full h-full object-cover object-[center_20%] group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>

            <div className="md:col-span-6 p-6 sm:p-9 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-xs text-bio-textMuted font-semibold">
                  <span className="text-bio-greenDark font-extrabold">{featuredArticle.category}</span>
                  <span>·</span>
                  <span>{featuredArticle.readTime}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-bio-navy leading-snug group-hover:text-bio-green transition-colors">
                  {featuredArticle.title}
                </h2>
                <p className="text-xs sm:text-sm text-bio-textMuted leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="pt-3 border-t border-bio-navy/5 flex items-center justify-between text-xs">
                <span className="font-bold text-bio-navy">{featuredArticle.entity}</span>
                <span className="font-extrabold text-bio-green inline-flex items-center space-x-1">
                  <span>{tx('Leer guía', 'Read guide', 'Ler guia')}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* 4. Grilla minimalista de artículos y casos */}
        {activeFilter !== 'press' && gridArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gridArticles.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="group bg-white rounded-3xl border border-bio-navy/10 hover:border-bio-green/60 overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-md transition-all"
              >
                <div>
                  <div className="h-44 bg-bio-paper overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      onError={handleImgError}
                      className="w-full h-full object-cover object-[center_20%] group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center space-x-2 text-[11px] text-bio-textMuted font-semibold">
                      <span className="text-bio-greenDark font-extrabold">{item.category}</span>
                      <span>·</span>
                      <span>{item.readTime}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-bio-navy leading-snug group-hover:text-bio-green transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-bio-textMuted leading-relaxed line-clamp-2">
                      {item.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-bio-navy/5 flex items-center justify-between text-xs">
                  <span className="text-bio-textMuted font-medium">{item.entity}</span>
                  <span className="font-extrabold text-bio-navy group-hover:text-bio-green inline-flex items-center space-x-1 transition-colors">
                    <span>{tx('Leer', 'Read', 'Ler')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* 5. Voces & Prensa del Ecosistema */}
        {(activeFilter === 'all' || activeFilter === 'press') && filteredMentions.length > 0 && (
          <section className="space-y-5 pt-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-bio-navy">
                  {tx('Prensa y voces del ecosistema', 'Press and ecosystem voices', 'Imprensa e vozes do ecossistema')}
                </h2>
                <p className="text-xs text-bio-textMuted">
                  {tx(
                    'Menciones verificadas de founders, aliados y medios.',
                    'Verified mentions from founders, partners, and media.',
                    'Menções verificadas de fundadores, parceiros e mídia.'
                  )}
                </p>
              </div>
              <Link
                to="/menciones"
                className="text-xs font-extrabold text-bio-greenDark hover:text-bio-green inline-flex items-center space-x-1"
              >
                <span>{tx('Ver todas', 'View all', 'Ver todas')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {(activeFilter === 'press' ? filteredMentions : filteredMentions.slice(0, 3)).map((m) => {
                const text = m.quote || m.summary || m.title || '';
                return (
                  <div
                    key={m.id}
                    className="bg-white rounded-2xl border border-bio-navy/10 p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <Quote className="w-4 h-4 text-bio-green/60" />
                      <p className="text-xs text-bio-textDark leading-relaxed line-clamp-4">
                        “{text}”
                      </p>
                    </div>

                    <div className="pt-3 border-t border-bio-navy/5 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-xs font-extrabold text-bio-navy block truncate">
                          {m.author_name || m.source_name}
                        </span>
                        <span className="text-[11px] text-bio-textMuted block truncate">
                          {m.author_role || m.source_name}
                        </span>
                      </div>
                      {m.source_url && (
                        <a
                          href={m.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-bold text-bio-green hover:underline inline-flex items-center space-x-0.5 flex-shrink-0"
                        >
                          <span>{tx('Fuente', 'Source', 'Fonte')}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Estado vacío de búsqueda */}
        {query && filteredArticles.length === 0 && (activeFilter !== 'press' || filteredMentions.length === 0) && (
          <div className="bg-white rounded-3xl border border-bio-navy/10 p-10 text-center space-y-3">
            <p className="text-sm text-bio-textMuted">
              {tx(
                `No encontramos resultados para “${searchQuery}”.`,
                `No results found for “${searchQuery}”.`,
                `Não encontramos resultados para “${searchQuery}”.`
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('all');
              }}
              className="px-4 py-2 rounded-xl bg-bio-navy text-white text-xs font-extrabold cursor-pointer"
            >
              {tx('Limpiar filtro', 'Clear filter', 'Limpar filtro')}
            </button>
          </div>
        )}

        {/* 6. Barra minimalista de Herramientas Rápidas */}
        <section className="bg-white rounded-3xl border border-bio-navy/10 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1 max-w-md">
            <span className="text-[10px] font-mono font-black uppercase tracking-wider text-bio-greenDark">
              {tx('Herramientas directas', 'Quick tools', 'Ferramentas diretas')}
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-bio-navy">
              {tx(
                'Pasa de la lectura a la acción con tu startup',
                'Move from reading to action with your startup',
                'Passe da leitura à ação com sua startup'
              )}
            </h3>
            <p className="text-xs text-bio-textMuted">
              {tx(
                'Mide tu nivel de madurez, revisa las bases del programa o registra tu tecnología.',
                'Assess your maturity level, review program guidelines, or register your technology.',
                'Meça seu nível de maturidade, revise o edital do programa ou registre sua tecnologia.'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenSrl && (
              <button
                type="button"
                onClick={onOpenSrl}
                className="px-4 py-2.5 rounded-xl bg-bio-cream hover:bg-bio-paper text-bio-navy border border-bio-navy/10 text-xs font-extrabold inline-flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <BarChart3 className="w-3.5 h-3.5 text-bio-green" />
                <span>{tx('Evaluar SRL', 'Assess SRL', 'Avaliar SRL')}</span>
              </button>
            )}

            <a
              href="/Bases_Oficiales_BioHubVenture_2026II.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-bio-cream hover:bg-bio-paper text-bio-navy border border-bio-navy/10 text-xs font-extrabold inline-flex items-center space-x-1.5 transition-colors"
            >
              <FileDown className="w-3.5 h-3.5 text-bio-green" />
              <span>{tx('Bases de Referencia', 'Reference Guidelines', 'Edital de Referência')}</span>
            </a>

            <Link
              to="/apply"
              className="px-4 py-2.5 rounded-xl bg-bio-green hover:bg-bio-greenDark text-white text-xs font-extrabold inline-flex items-center space-x-1.5 transition-colors shadow-2xs"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{tx('Lista de Espera 2027-I', 'Waitlist 2027-I', 'Lista de Espera 2027-I')}</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
