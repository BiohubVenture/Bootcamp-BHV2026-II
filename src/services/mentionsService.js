import { isSupabaseEnabled, supabase } from '../lib/supabase';
import { getLocalizedData } from '../data/mockData';
import { getInitialMentions } from '../data/initialMentions';

const PUBLIC_FIELDS = 'id,source_url,source_name,platform,author_name,author_role,title,quote,summary,mention_type,related_entities,occurred_at,published_at';

const buildFallbackMentions = (lang = 'ES') => {
  const initialMentions = getInitialMentions(lang);
  if (initialMentions.length) return initialMentions;

  const testimonials = getLocalizedData(lang).TESTIMONIALS;
  return testimonials.map((item, index) => ({
    id: `fallback-${index}`,
    quote: item.quote,
    author_name: item.name,
    author_role: item.role,
    source_name: item.company,
    mention_type: 'testimonial',
    related_entities: [item.company],
    source_url: null,
    isFallback: true,
  }));
};

const overlayMentionTranslations = (rows, lang = 'ES') => {
  if (!Array.isArray(rows) || !rows.length || lang === 'ES') return rows;
  const localizedInitial = getInitialMentions(lang);
  const byId = new Map(localizedInitial.map((m) => [String(m.id), m]));

  return rows.map((row) => {
    const match = byId.get(String(row.id));
    if (!match) return row;
    return {
      ...row,
      ...(match.title !== undefined ? { title: match.title } : {}),
      ...(match.summary !== undefined ? { summary: match.summary } : {}),
      ...(match.quote !== undefined ? { quote: match.quote } : {}),
      ...(match.author_role !== undefined ? { author_role: match.author_role } : {}),
    };
  });
};

export const getPublishedMentions = async ({ limit, lang = 'ES' } = {}) => {
  const fallbackMentions = buildFallbackMentions(lang);
  const sliceIfNeeded = (items) => (limit ? items.slice(0, limit) : items);

  if (!isSupabaseEnabled) return sliceIfNeeded(fallbackMentions);

  const query = supabase
    .from('media_mentions')
    .select(PUBLIC_FIELDS)
    .eq('status', 'published')
    .order('published_at', { ascending: false });

  if (limit) query.limit(limit);
  const { data, error } = await query;
  if (error) {
    console.warn('Published mentions fetch failed:', error.message);
    return sliceIfNeeded(fallbackMentions);
  }
  return data?.length ? overlayMentionTranslations(data, lang) : sliceIfNeeded(fallbackMentions);
};

export const getReviewQueue = async () => {
  if (!isSupabaseEnabled) return { data: [], error: 'Supabase no está configurado.' };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { data: [], error: 'Sesión no autenticada.' };
  const { data, error } = await supabase
    .from('media_mentions')
    .select('*')
    .order('created_at', { ascending: false });
  return { data: data || [], error: error?.message || null };
};

export const reviewMention = async (id, status, moderationNote = '') => {
  if (!isSupabaseEnabled) return { error: 'Supabase no está configurado.' };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Acceso denegado: inicia sesión como administrador.' };
  const reviewedAt = new Date().toISOString();
  const payload = {
    status,
    moderation_note: moderationNote || null,
    reviewed_at: reviewedAt,
    updated_at: reviewedAt,
    reviewed_by: user.id,
    ...(status === 'published' ? { published_at: reviewedAt } : {}),
  };
  const { data, error } = await supabase
    .from('media_mentions')
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  return { data, error: error?.message || null };
};
