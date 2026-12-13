import React, { useEffect, useState } from 'react';
import { Check, ExternalLink, Lock, RefreshCw, ShieldAlert, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getReviewQueue, reviewMention } from '../services/mentionsService';
import { signInWithGoogle } from '../services/authService';
import { useLanguage } from '../context/LanguageContext';

const ADMIN_EMAILS = (import.meta.env.VITE_ADMIN_EMAILS || '')
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export default function MentionsReviewPage({ authUser }) {
  const { tx } = useLanguage();
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');

  const userEmail = authUser?.email?.toLowerCase() || '';
  const isAuthorized = Boolean(
    authUser && (ADMIN_EMAILS.length === 0 || ADMIN_EMAILS.includes(userEmail))
  );

  const load = async () => {
    if (!isAuthorized) return;
    const result = await getReviewQueue();
    setItems(result.data);
    setError(result.error || '');
  };

  useEffect(() => {
    if (isAuthorized) {
      load();
    }
  }, [isAuthorized]);

  const decide = async (id, status) => {
    if (!isAuthorized) return;
    setBusyId(id);
    const result = await reviewMention(id, status);
    setBusyId('');
    if (result.error) return setError(result.error);
    load();
  };

  const formatType = (type) => {
    if (type === 'testimonial') return tx('Testimonio', 'Testimonial', 'Depoimento');
    if (type === 'news') return tx('Noticia', 'News', 'Notícia');
    if (type === 'award') return tx('Premio', 'Award', 'Prêmio');
    if (type === 'mention') return tx('Mención', 'Mention', 'Menção');
    return type;
  };

  const formatStatus = (status) => {
    if (status === 'published') return tx('Publicado', 'Published', 'Publicado');
    if (status === 'rejected') return tx('Rechazado', 'Rejected', 'Rejeitado');
    if (status === 'pending') return tx('Pendiente', 'Pending', 'Pendente');
    return status;
  };

  if (!authUser) {
    return (
      <section className="py-20 bg-bio-cream min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-bio-navy/10 shadow-xl p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-bio-navy/10 text-bio-navy flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold text-bio-navy">
              {tx('Acceso Restringido', 'Restricted Access', 'Acesso Restrito')}
            </h1>
            <p className="text-xs sm:text-sm text-bio-textMuted leading-relaxed">
              {tx(
                'Este panel de moderación es de uso exclusivo para administradores de Biohub Venture. Inicia sesión con tu cuenta autorizada para continuar.',
                'This moderation panel is exclusively for Biohub Venture administrators. Sign in with your authorized account to continue.',
                'Este painel de moderação é de uso exclusivo para administradores da Biohub Venture. Faça login com sua conta autorizada para continuar.'
              )}
            </p>
          </div>
          <div className="flex flex-col gap-3 pt-2">
            <button
              type="button"
              onClick={() => signInWithGoogle()}
              className="w-full py-3 px-4 rounded-xl bg-bio-green hover:bg-bio-greenDark text-white font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              {tx('Iniciar sesión con Google', 'Sign in with Google', 'Entrar com Google')}
            </button>
            <Link
              to="/"
              className="w-full py-2.5 px-4 rounded-xl bg-bio-cream hover:bg-bio-paper text-bio-navy font-bold text-xs transition-colors"
            >
              {tx('Volver al inicio', 'Back to home', 'Voltar ao início')}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (!isAuthorized) {
    return (
      <section className="py-20 bg-bio-cream min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-red-200 shadow-xl p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold text-bio-navy">
              {tx('Permisos insuficientes', 'Insufficient permissions', 'Permissões insuficientes')}
            </h1>
            <p className="text-xs sm:text-sm text-bio-textMuted leading-relaxed">
              {tx('La cuenta ', 'The account ', 'A conta ')}
              <strong>{authUser.email}</strong>
              {tx(
                ' no tiene permisos de moderación asignados.',
                ' does not have moderation permissions assigned.',
                ' não possui permissões de moderação atribuídas.'
              )}
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-bio-navy text-white font-bold text-xs"
          >
            {tx('Volver al inicio', 'Back to home', 'Voltar ao início')}
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-14 bg-bio-cream min-h-[70vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-bio-green">
              {tx('Uso interno', 'Internal use', 'Uso interno')} · {authUser.email}
            </span>
            <h1 className="text-3xl font-extrabold text-bio-navy">
              {tx('Revisión de menciones', 'Mentions review', 'Revisão de menções')}
            </h1>
          </div>
          <button onClick={load} className="inline-flex items-center gap-2 text-sm font-bold text-bio-green cursor-pointer">
            <RefreshCw className="w-4 h-4" /> {tx('Actualizar', 'Refresh', 'Atualizar')}
          </button>
        </div>
        {error && <p className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        <p className="mb-6 text-sm text-bio-textMuted">
          {tx(
            'Solo los registros publicados aparecen en la web. Comprueba contexto, atribución y enlace original antes de aprobar.',
            'Only published records appear on the website. Verify context, attribution, and original link before approving.',
            'Apenas os registros publicados aparecem no site. Verifique contexto, atribuição e link original antes de aprovar.'
          )}
        </p>
        <div className="space-y-4">
          {items.map((item) => (
            <article key={item.id} className="rounded-xl border border-bio-navy/10 bg-white p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-bio-green">
                    {formatType(item.mention_type)} · {formatStatus(item.status)}
                  </p>
                  <h2 className="mt-1 font-extrabold text-bio-navy">{item.title || item.source_name}</h2>
                  <p className="mt-2 text-sm italic text-bio-textDark">“{item.quote || item.summary}”</p>
                  <p className="mt-2 text-xs text-bio-textMuted">{item.author_name || item.source_name} · {item.platform}</p>
                  {item.source_url && (
                    <a href={item.source_url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-bio-green">
                      {tx('Abrir evidencia', 'Open evidence', 'Abrir evidência')} <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <div className="flex gap-2 shrink-0">
                  {item.status !== 'published' && (
                    <button disabled={busyId === item.id} onClick={() => decide(item.id, 'published')} className="inline-flex h-9 items-center gap-1 rounded-lg bg-bio-green px-3 text-xs font-bold text-white disabled:opacity-50 cursor-pointer">
                      <Check className="w-4 h-4" /> {tx('Aprobar', 'Approve', 'Aprovar')}
                    </button>
                  )}
                  {item.status !== 'rejected' && (
                    <button disabled={busyId === item.id} onClick={() => decide(item.id, 'rejected')} className="inline-flex h-9 items-center gap-1 rounded-lg border border-red-200 px-3 text-xs font-bold text-red-700 disabled:opacity-50 cursor-pointer">
                      <X className="w-4 h-4" /> {tx('Rechazar', 'Reject', 'Rejeitar')}
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
