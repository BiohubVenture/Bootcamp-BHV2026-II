// Biohub Venture — Autonomous Monthly Blog Generator (Mode B: Ready-to-Merge Pull Request)
// 1. Discovers fresh LATAM bioeconomy signals from Google News RSS + OpenAlex scientific works.
// 2. Avoids duplicating existing slugs/titles in src/data/blogArticles.json.
// 3. Generates a trilingual (ES / EN / PT) practical founder guide using Gemini API (with resilient fallback).
// 4. Validates schema strictly, updates src/data/blogArticles.json, and writes PR metadata.

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const ARTICLES_PATH = path.join(ROOT_DIR, 'src', 'data', 'blogArticles.json');
const PR_SUMMARY_PATH = path.join(ROOT_DIR, '.blog-pr-summary.md');

const isDryRun = process.argv.includes('--dry-run');
const topicHint = (process.env.TOPIC_HINT || '').trim();
const geminiApiKey = (process.env.GEMINI_API_KEY || '').trim();
const geminiModel = (process.env.GEMINI_MODEL || 'gemini-2.5-flash').trim();

const ALLOWED_IMAGES = [
  '/image_igbm.png',
  '/image_biogenia.png',
  '/image_scale.png',
  '/hero_anime_biodome2.png',
  '/hero_anime_biodome3.png',
];

const MONTHLY_PILLARS = [
  {
    themeEs: 'Bioinsumos y Agricultura Regenerativa en Latinoamérica',
    themeEn: 'Bio-inputs and Regenerative Agriculture in Latin America',
    themePt: 'Bioinsumos e Agricultura Regenerativa na América Latina',
    newsQuery: 'bioinsumos agricultura regenerativa biotecnología Latinoamérica',
    openAlexQuery: 'biofertilizer regenerative agriculture Latin America',
    image: '/image_biogenia.png',
    ctaType: 'marketplace',
    entity: { ES: 'IGBM · BioGenia', EN: 'IGBM · BioGenia', PT: 'IGBM · BioGenia' },
    category: { ES: 'AgroBiotech & Suelos', EN: 'AgroBiotech & Soils', PT: 'AgroBiotech & Solos' },
  },
  {
    themeEs: 'Financiamiento No Dilutivo y Convocatorias CTI para Bio-Startups',
    themeEn: 'Non-Dilutive Grants and Innovation Funding for Bio-Startups',
    themePt: 'Fomento Não Reembolsável e Editais de Inovação para Bio-Startups',
    newsQuery: 'ProInnóvate CORFO biotecnología startups fondos innovación',
    openAlexQuery: 'biotechnology startups venture capital Latin America',
    image: '/image_scale.png',
    ctaType: 'apply',
    entity: { ES: 'Incubadora Scale', EN: 'Scale Incubator', PT: 'Incubadora Scale' },
    category: { ES: 'Capital & Grants', EN: 'Capital & Grants', PT: 'Capital & Subvenções' },
  },
  {
    themeEs: 'Biomateriales Circulares y Valorización de Residuos Agroindustriales',
    themeEn: 'Circular Biomaterials and Agro-Industrial Waste Valorization',
    themePt: 'Biomateriais Circulares e Valorização de Residuos Agroindustriais',
    newsQuery: 'biomateriales economía circular residuos agroindustriales Latinoamérica',
    openAlexQuery: 'mycelium biomaterials agro-industrial waste packaging',
    image: '/hero_anime_biodome2.png',
    ctaType: 'marketplace',
    entity: { ES: 'BioGenia Venture Studio', EN: 'BioGenia Venture Studio', PT: 'BioGenia Venture Studio' },
    category: { ES: 'Economía Circular', EN: 'Circular Bioeconomy', PT: 'Bioeconomia Circular' },
  },
  {
    themeEs: 'Trazabilidad, EUDR y Biocomercio Libre de Deforestación en la Amazonía',
    themeEn: 'Traceability, EUDR, and Deforestation-Free Bio-Trade in the Amazon',
    themePt: 'Rastreabilidade, EUDR e Biocomércio Livre de Desmatamento na Amazônia',
    newsQuery: 'bioeconomía amazónica trazabilidad EUDR cacao café',
    openAlexQuery: 'Amazon bioeconomy supply chain traceability biodiversity',
    image: '/hero_anime_biodome3.png',
    ctaType: 'srl',
    entity: { ES: 'Consorcio BHV', EN: 'BHV Consortium', PT: 'Consórcio BHV' },
    category: { ES: 'Trazabilidad & Regulación', EN: 'Traceability & Regulation', PT: 'Rastreabilidade & Regulação' },
  },
  {
    themeEs: 'Diagnóstico Molecular, Salud Tropical y Validación Preclínica en LATAM',
    themeEn: 'Molecular Diagnostics, Tropical Health, and Preclinical Validation in LATAM',
    themePt: 'Diagnóstico Molecular, Saúde Tropical e Validação Pré-Clínica na LATAM',
    newsQuery: 'biotecnología diagnóstico molecular dengue salud Latinoamérica',
    openAlexQuery: 'isothermal amplification tropical disease diagnostics Latin America',
    image: '/image_igbm.png',
    ctaType: 'srl',
    entity: { ES: 'Comité Científico IGBM', EN: 'IGBM Scientific Committee', PT: 'Comitê Científico IGBM' },
    category: { ES: 'Salud & Biotecnología', EN: 'Health & Biotech', PT: 'Saúde & Biotecnologia' },
  },
  {
    themeEs: 'IA Aplicada a Biología, eDNA y Créditos de Biodiversidad Verificables',
    themeEn: 'AI Applied to Biology, eDNA, and Verifiable Biodiversity Credits',
    themePt: 'IA Aplicada à Biologia, eDNA e Créditos de Biodiversidade Verificáveis',
    newsQuery: 'créditos de biodiversidad inteligencia artificial biotecnología Amazonía',
    openAlexQuery: 'environmental DNA biodiversity monitoring Amazon machine learning',
    image: '/image_igbm.png',
    ctaType: 'marketplace',
    entity: { ES: 'IGBM · Scale', EN: 'IGBM · Scale', PT: 'IGBM · Scale' },
    category: { ES: 'Bio-IA & Biodiversidad', EN: 'Bio-AI & Biodiversity', PT: 'Bio-IA & Biodiversidade' },
  },
];

const decodeXml = (value = '') =>
  value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();

const extractTag = (xml, name) =>
  decodeXml(xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)<\\/${name}>`, 'i'))?.[1] || '');

async function fetchNewsSignals(query) {
  try {
    const endpoint = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=es-419&gl=PE&ceid=PE:es-419`;
    const res = await fetch(endpoint, { headers: { 'User-Agent': 'BioHubVenture-EditorialBot/1.0' } });
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)]
      .slice(0, 5)
      .map((m) => {
        const item = m[1];
        const sourceMatch = item.match(/<source[^>]*>([\s\S]*?)<\/source>/i);
        return {
          kind: 'news',
          title: extractTag(item, 'title'),
          url: extractTag(item, 'link'),
          source: decodeXml(sourceMatch?.[1] || 'Google News LATAM'),
          date: extractTag(item, 'pubDate'),
        };
      })
      .filter((x) => x.title && x.url);
  } catch (err) {
    console.warn('News RSS fetch warning:', err.message);
    return [];
  }
}

async function fetchOpenAlexSignals(query) {
  try {
    const endpoint = `https://api.openalex.org/works?search=${encodeURIComponent(query)}&sort=publication_date:desc&per-page=4`;
    const res = await fetch(endpoint, {
      headers: { 'User-Agent': 'BioHubVenture-EditorialBot/1.0 (mailto:info@biohubventure.com)' },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return (json.results || [])
      .map((w) => ({
        kind: 'paper',
        title: w.display_name || w.title,
        url: w.doi || w.id,
        source: w.primary_location?.source?.display_name || 'OpenAlex Scientific Literature',
        date: w.publication_date,
      }))
      .filter((x) => x.title && x.url);
  } catch (err) {
    console.warn('OpenAlex fetch warning:', err.message);
    return [];
  }
}

function slugify(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function formatMonthLabel(dateObj, lang) {
  const locale = lang === 'EN' ? 'en-US' : lang === 'PT' ? 'pt-BR' : 'es-PE';
  const raw = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(dateObj);
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

async function generateWithGemini({ pillar, signals, existingSlugs, existingTitles, now }) {
  const prompt = `You are the editorial lead of Biohub Venture (a Latin American biotech & Amazonian bioeconomy venture builder formed by IGBM, BioGenia, and Scale Incubator).

Generate ONE high-value, minimalist, practical founder guide in 3 languages (ES, EN, PT) for the month of ${formatMonthLabel(now, 'EN')}.

Focus theme: ${topicHint || pillar.themeEs}

Recent real-world signals discovered today (use the most relevant one as concrete context and cite it in sourceName / sourceUrl):
${JSON.stringify(signals.slice(0, 6), null, 2)}

Existing article slugs (DO NOT reuse any of these slugs or repeat these exact topics):
${JSON.stringify(existingSlugs)}
Existing titles:
${JSON.stringify(existingTitles)}

Return ONLY valid JSON with this exact structure:
{
  "slug": "kebab-case-unique-slug-max-60-chars",
  "image": "${pillar.image}",
  "ctaType": "${pillar.ctaType}",
  "sourceName": "Name of the cited source/journal/institution",
  "sourceUrl": "https://...",
  "ES": {
    "category": "${pillar.category.ES}",
    "title": "Clear actionable title in Spanish (max 95 chars)",
    "excerpt": "1-2 sentence practical summary in Spanish (max 210 chars)",
    "author": "Equipo Editorial & Científico BHV",
    "entity": "${pillar.entity.ES}",
    "readTime": "5 min",
    "date": "${formatMonthLabel(now, 'ES')}",
    "sections": [
      { "heading": "1. ...", "body": "Practical paragraph (60-95 words) tailored to LATAM founders, regulations (SENASA/INVIMA/ANVISA/INDECOPI/Nagoya), or B2B pilots." },
      { "heading": "2. ...", "body": "Practical paragraph (60-95 words)." },
      { "heading": "3. ...", "body": "Practical paragraph (60-95 words)." }
    ],
    "takeaways": ["Actionable bullet 1", "Actionable bullet 2", "Actionable bullet 3"]
  },
  "EN": {
    "category": "${pillar.category.EN}",
    "title": "Natural English translation of title",
    "excerpt": "Natural English summary",
    "author": "BHV Editorial & Scientific Team",
    "entity": "${pillar.entity.EN}",
    "readTime": "5 min",
    "date": "${formatMonthLabel(now, 'EN')}",
    "sections": [
      { "heading": "1. ...", "body": "..." },
      { "heading": "2. ...", "body": "..." },
      { "heading": "3. ...", "body": "..." }
    ],
    "takeaways": ["...", "...", "..."]
  },
  "PT": {
    "category": "${pillar.category.PT}",
    "title": "Natural Brazilian Portuguese translation of title",
    "excerpt": "Natural Brazilian Portuguese summary",
    "author": "Equipe Editorial & Científica BHV",
    "entity": "${pillar.entity.PT}",
    "readTime": "5 min",
    "date": "${formatMonthLabel(now, 'PT')}",
    "sections": [
      { "heading": "1. ...", "body": "..." },
      { "heading": "2. ...", "body": "..." },
      { "heading": "3. ...", "body": "..." }
    ],
    "takeaways": ["...", "...", "..."]
  }
}`;

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${geminiApiKey}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.55,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API HTTP ${res.status}: ${errText.slice(0, 240)}`);
  }

  const data = await res.json();
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) throw new Error('Empty response from Gemini API');
  return JSON.parse(rawText);
}

function buildFallbackDraft({ pillar, signals, now, yearMonth }) {
  const topSignal = signals[0] || {
    title: pillar.themeEs,
    source: 'Observatorio Biohub Venture LATAM',
    url: 'https://www.gob.pe/proinnovate',
  };

  const baseSlug = slugify(`${topicHint || pillar.themeEs}-${yearMonth}`);

  return {
    slug: baseSlug,
    image: pillar.image,
    ctaType: pillar.ctaType,
    sourceName: topSignal.source,
    sourceUrl: topSignal.url,
    ES: {
      category: pillar.category.ES,
      title: `${topicHint || pillar.themeEs}: claves prácticas para founders (${formatMonthLabel(now, 'ES')})`,
      excerpt: `Análisis mensual del ecosistema sobre ${ (topicHint || pillar.themeEs).toLowerCase() } y cómo estructurar pilotos, validación técnica y tracción comercial en Latinoamérica.`,
      author: 'Equipo Editorial & Científico BHV',
      entity: pillar.entity.ES,
      readTime: '5 min',
      date: formatMonthLabel(now, 'ES'),
      sections: [
        {
          heading: '1. Señal actual del mercado y la ciencia en la región',
          body: `El seguimiento mensual de tendencias destaca "${topSignal.title}" (${topSignal.source}) como una señal relevante para emprendedores científicos. En Latinoamérica, traducir avances de laboratorio en soluciones adoptables exige alinear desde temprano la evidencia experimental con necesidades operativas concretas de productores e industrias.`,
        },
        {
          heading: '2. Ruta regulatoria y validación en entorno relevante',
          body: 'Antes de comprometer capital en escalamiento industrial, valida reproducibilidad técnica junto a laboratorios aliados y verifica los requisitos regulatorios aplicables en tu mercado objetivo (SENASA, DIGESA, INVIMA, ANVISA o cumplimiento del Protocolo de Nagoya cuando intervienen recursos biológicos nativos).',
        },
        {
          heading: '3. Cómo convertir esta oportunidad en tracción B2B o inversión',
          body: 'Documenta métricas cuantificables de ahorro, productividad o reducción de impacto ambiental en una Ficha Tecnológica estandarizada. Esto facilita acuerdos de piloto co-financiado con corporativos y fortalece tu posición ante convocatorias CTI y rondas Pre-Seed.',
        },
      ],
      takeaways: [
        'Conecta tu validación de laboratorio con un indicador económico directo para el cliente B2B.',
        'Anticípate a los permisos sanitarios y de biodiversidad desde TRL 4.',
        'Mantén actualizada tu ficha en el Marketplace BHV para captar pilotos corporativos.',
      ],
    },
    EN: {
      category: pillar.category.EN,
      title: `${topicHint || pillar.themeEn}: practical takeaways for founders (${formatMonthLabel(now, 'EN')})`,
      excerpt: `Monthly ecosystem brief on ${(topicHint || pillar.themeEn).toLowerCase()} and how to structure pilots, technical validation, and commercial traction across Latin America.`,
      author: 'BHV Editorial & Scientific Team',
      entity: pillar.entity.EN,
      readTime: '5 min',
      date: formatMonthLabel(now, 'EN'),
      sections: [
        {
          heading: '1. Current market and scientific signal across the region',
          body: `This month's ecosystem monitoring highlights "${topSignal.title}" (${topSignal.source}) as an actionable signal for science founders. Across Latin America, turning bench breakthroughs into adoptable solutions requires aligning experimental evidence early with concrete industrial workflows.`,
        },
        {
          heading: '2. Regulatory pathway and relevant-environment validation',
          body: 'Before committing capital to industrial scale-up, validate technical reproducibility alongside partner laboratories and map applicable regulatory requirements in your target market (SENASA, DIGESA, INVIMA, ANVISA, or Nagoya Protocol compliance when working with native genetic resources).',
        },
        {
          heading: '3. Turning this opportunity into B2B traction or funding',
          body: 'Document quantifiable cost-saving, yield, or environmental metrics in a standardized Technology Sheet. Clear metrics accelerate co-funded corporate pilots and strengthen applications for non-dilutive grants and Pre-Seed rounds.',
        },
      ],
      takeaways: [
        'Tie laboratory validation directly to an economic KPI for your B2B buyer.',
        'Map sanitary and biodiversity access permits starting at TRL 4.',
        'Keep your BHV Marketplace technology profile updated for corporate matchmaking.',
      ],
    },
    PT: {
      category: pillar.category.PT,
      title: `${topicHint || pillar.themePt}: chaves práticas para fundadores (${formatMonthLabel(now, 'PT')})`,
      excerpt: `Análise mensal do ecossistema sobre ${(topicHint || pillar.themePt).toLowerCase()} e como estruturar pilotos, validação técnica e tração comercial na América Latina.`,
      author: 'Equipe Editorial & Científica BHV',
      entity: pillar.entity.PT,
      readTime: '5 min',
      date: formatMonthLabel(now, 'PT'),
      sections: [
        {
          heading: '1. Sinal atual do mercado e da ciência na região',
          body: `O monitoramento mensal de tendências destaca "${topSignal.title}" (${topSignal.source}) como um sinal relevante para empreendedores científicos. Na América Latina, transformar avanços de bancada em soluções adotáveis exige alinhar cedo a evidência experimental às demandas operacionais da indústria.`,
        },
        {
          heading: '2. Rota regulatória e validação em ambiente relevante',
          body: 'Antes de comprometer capital em escala industrial, valide a reprodutibilidade técnica com laboratórios parceiros e verifique os requisitos regulatórios do mercado-alvo (ANVISA, MAPA, SENASA, INVIMA ou conformidade com SisGen / Protocolo de Nagoya para biodiversidade nativa).',
        },
        {
          heading: '3. Como converter essa oportunidade em tração B2B ou investimento',
          body: 'Documente métricas quantificáveis de economia, produtividade ou impacto ambiental em uma Ficha Tecnológica padronizada. Isso acelera pilotos cofinanciados com corporações e fortalece candidaturas a editais de fomento e rodadas Pre-Seed.',
        },
      ],
      takeaways: [
        'Conecte sua validação laboratorial a um indicador econômico direto para o cliente B2B.',
        'Antecipe registros sanitários e de acesso ao patrimônio genético a partir do TRL 4.',
        'Mantenha sua ficha atualizada no Marketplace BHV para atrair pilotos corporativos.',
      ],
    },
  };
}

function validateAndNormalizeDraft(draft, existingSlugs, pillar, yearMonth) {
  let slug = slugify(draft.slug || `${pillar.themeEs}-${yearMonth}`);
  if (!slug || existingSlugs.includes(slug)) {
    slug = `${slug || 'guia-bhv'}-${yearMonth}`;
  }

  const image = ALLOWED_IMAGES.includes(draft.image) ? draft.image : pillar.image;
  const ctaType = ['marketplace', 'srl', 'apply'].includes(draft.ctaType) ? draft.ctaType : pillar.ctaType;

  const result = {};
  for (const lang of ['ES', 'EN', 'PT']) {
    const entry = draft[lang];
    if (!entry || !entry.title || !entry.excerpt || !Array.isArray(entry.sections) || entry.sections.length < 2) {
      throw new Error(`Invalid generated article structure for language ${lang}`);
    }
    result[lang] = {
      slug,
      type: 'guide',
      category: String(entry.category || pillar.category[lang]).trim(),
      title: String(entry.title).trim(),
      excerpt: String(entry.excerpt).trim(),
      author: String(entry.author || 'Biohub Venture').trim(),
      entity: String(entry.entity || pillar.entity[lang]).trim(),
      readTime: String(entry.readTime || '5 min').trim(),
      date: String(entry.date || yearMonth).trim(),
      image,
      featured: true,
      ctaType,
      ...(draft.sourceName ? { sourceName: String(draft.sourceName).trim() } : {}),
      ...(draft.sourceUrl ? { sourceUrl: String(draft.sourceUrl).trim() } : {}),
      sections: entry.sections.map((s) => ({
        heading: String(s.heading || '').trim(),
        body: String(s.body || '').trim(),
      })),
      takeaways: Array.isArray(entry.takeaways)
        ? entry.takeaways.map((t) => String(t).trim()).filter(Boolean)
        : [],
    };
  }
  return { slug, normalized: result };
}

async function main() {
  const now = new Date();
  const yearMonth = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;

  const rawJson = await fs.readFile(ARTICLES_PATH, 'utf8');
  const currentDb = JSON.parse(rawJson);

  const existingSlugs = (currentDb.ES || []).map((a) => a.slug);
  const existingTitles = (currentDb.ES || []).map((a) => a.title);

  // Rotate monthly pillar deterministically by month + existing count
  const pillarIndex = (now.getUTCMonth() + existingSlugs.length) % MONTHLY_PILLARS.length;
  const pillar = MONTHLY_PILLARS[pillarIndex];

  const [newsSignals, paperSignals] = await Promise.all([
    fetchNewsSignals(topicHint || pillar.newsQuery),
    fetchOpenAlexSignals(topicHint || pillar.openAlexQuery),
  ]);
  const signals = [...newsSignals.slice(0, 3), ...paperSignals.slice(0, 3)];

  let rawDraft;
  let generationMode = 'fallback-editorial';

  if (geminiApiKey) {
    try {
      rawDraft = await generateWithGemini({ pillar, signals, existingSlugs, existingTitles, now });
      generationMode = `gemini-ai (${geminiModel})`;
    } catch (err) {
      console.warn('Gemini generation failed, using structured editorial fallback:', err.message);
      rawDraft = buildFallbackDraft({ pillar, signals, now, yearMonth });
    }
  } else {
    rawDraft = buildFallbackDraft({ pillar, signals, now, yearMonth });
  }

  const { slug, normalized } = validateAndNormalizeDraft(rawDraft, existingSlugs, pillar, yearMonth);

  const updatedDb = {};
  for (const lang of ['ES', 'EN', 'PT']) {
    const previous = (currentDb[lang] || []).map((item) => {
      const copy = { ...item };
      delete copy.featured;
      return copy;
    });
    updatedDb[lang] = [normalized[lang], ...previous];
  }

  const prSummary = `## 🌿 Propuesta Mensual de Artículo para el Blog BHV (${yearMonth})

Este Pull Request fue generado automáticamente detectando señales recientes de bioeconomía y ciencia aplicada en Latinoamérica. **Solo necesitas revisarlo y hacer clic en "Merge pull request"** para publicarlo en vivo en los 3 idiomas (\`ES\`, \`EN\`, \`PT\`).

### 📄 Resumen del Artículo Generado
- **Slug / URL:** \`/blog/${slug}\`
- **Pilar del mes:** ${pillar.themeEs}
- **Modo de redacción:** \`${generationMode}\`
- **Título (ES):** ${normalized.ES.title}
- **Título (EN):** ${normalized.EN.title}
- **Título (PT):** ${normalized.PT.title}
${normalized.ES.sourceUrl ? `- **Fuente detectada:** [${normalized.ES.sourceName || 'Enlace'}](${normalized.ES.sourceUrl})` : ''}

### 🔎 Extracto (ES)
> ${normalized.ES.excerpt}

${!geminiApiKey ? '> 💡 **Tip opcional:** Agrega el secret `GEMINI_API_KEY` (gratuito en Google AI Studio) en *Settings → Secrets and variables → Actions* de este repositorio para activar redacción profunda con Gemini AI en los próximos meses.\n' : ''}
### ✅ Qué ocurre al darle Merge
1. El artículo pasa automáticamente a ser la **Guía Destacada** en \`/blog\` en Español, Inglés y Portugués.
2. Tu plataforma de despliegue actualizará la web automáticamente sin tocar código.
`;

  if (isDryRun) {
    console.log(
      JSON.stringify(
        {
          dryRun: true,
          yearMonth,
          generationMode,
          signalsFound: signals.length,
          slug,
          titles: {
            ES: normalized.ES.title,
            EN: normalized.EN.title,
            PT: normalized.PT.title,
          },
        },
        null,
        2
      )
    );
    return;
  }

  await fs.writeFile(ARTICLES_PATH, JSON.stringify(updatedDb, null, 2) + '\n', 'utf8');
  await fs.writeFile(PR_SUMMARY_PATH, prSummary, 'utf8');

  if (process.env.GITHUB_OUTPUT) {
    const lines = [
      `slug=${slug}`,
      `year_month=${yearMonth}`,
      `title_es=${normalized.ES.title.replace(/[\r\n]+/g, ' ')}`,
      `generation_mode=${generationMode}`,
    ];
    await fs.appendFile(process.env.GITHUB_OUTPUT, lines.join('\n') + '\n', 'utf8');
  }

  console.log(JSON.stringify({ ok: true, slug, yearMonth, generationMode, signalsFound: signals.length }));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
