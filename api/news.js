/**
 * AURUM NEWS - Serverless Function & Express Handler: /api/news
 * Proxy seguro hacia NewsData.io (/api/1/latest) y NewsAPI.org (/v2/top-headlines y /v2/everything)
 * con detección automática de proveedor según la clave configurada, caché en memoria (15 min),
 * soporte Edge Cache para Vercel y manejo robusto de errores HTTP.
 */

const NEWSDATA_BASE_URL = 'https://newsdata.io/api/1/latest';
const NEWSAPI_TOP_URL = 'https://newsapi.org/v2/top-headlines';
const NEWSAPI_EVERYTHING_URL = 'https://newsapi.org/v2/everything';
const CACHE_TTL_MS = 15 * 60 * 1000;
const MAX_CACHE_ENTRIES = 200;
const REQUEST_TIMEOUT_MS = 12000;

const memoryCache = new Map();

const ERROR_MESSAGES = {
  es: {
    401: 'La clave API del proveedor de noticias no es válida o ha expirado. Verifica NEWSDATA_API_KEY.',
    403: 'Acceso denegado por el proveedor de noticias. Revisa los permisos de tu plan o tu API Key.',
    422: 'Parámetros de búsqueda o filtros no válidos para el proveedor de noticias.',
    429: 'Se alcanzó el límite de peticiones del proveedor de noticias. Activando respaldo editorial.',
    500: 'Error interno al comunicarse con el servidor de noticias.',
    504: 'Tiempo de espera agotado al consultar el proveedor de noticias. Intenta nuevamente.'
  },
  en: {
    401: 'Your news provider API key is invalid or expired. Please check NEWSDATA_API_KEY.',
    403: 'Access denied by the news provider. Verify your plan permissions or API key.',
    422: 'Invalid search or filter parameters sent to the news provider.',
    429: 'News provider rate limit reached. Switching to curated editorial fallback.',
    500: 'Internal server error while communicating with the news provider.',
    504: 'Upstream request to the news provider timed out. Please try again.'
  },
  fr: {
    401: 'Votre clé API du fournisseur de presse est invalide ou expirée. Vérifiez NEWSDATA_API_KEY.',
    403: 'Accès refusé par le fournisseur de presse. Vérifiez les permissions de votre forfait ou clé API.',
    422: 'Paramètres de recherche ou filtres invalides pour le fournisseur de presse.',
    429: 'Quota de requêtes du fournisseur de presse atteint. Basculement vers le catalogue éditorial.',
    500: 'Erreur interne lors de la communication avec le fournisseur de presse.',
    504: 'Délai d’attente dépassé lors de la requête vers le fournisseur de presse. Veuillez réessayer.'
  }
};

const NEWSAPI_COUNTRY_NAMES = {
  es: 'España',
  mx: 'México',
  co: 'Colombia',
  ar: 'Argentina',
  us: 'United States'
};

const NEWSAPI_CATEGORY_KEYWORDS = {
  es: {
    top: 'actualidad OR noticias OR mundo',
    business: 'economía OR negocios OR finanzas OR mercados',
    technology: 'tecnología OR "inteligencia artificial" OR software',
    science: 'ciencia OR espacio OR investigación',
    health: 'salud OR medicina',
    sports: 'deportes OR fútbol',
    entertainment: 'entretenimiento OR cine OR música',
    world: 'internacional OR geopolítica OR mundo'
  },
  fr: {
    top: 'actualités OR monde',
    business: 'économie OR finance OR marchés',
    technology: 'technologie OR "intelligence artificielle"',
    science: 'science OR espace OR recherche',
    health: 'santé OR médecine',
    sports: 'sport OR football',
    entertainment: 'culture OR cinéma OR musique',
    world: 'international OR géopolitique OR monde'
  },
  en: {
    top: 'news OR world OR global',
    business: 'business OR economy OR markets OR finance',
    technology: 'technology OR AI OR software',
    science: 'science OR space OR research',
    health: 'health OR medicine',
    sports: 'sports OR football',
    entertainment: 'entertainment OR cinema OR music',
    world: 'world OR international OR geopolitics'
  }
};

function sendJson(res, statusCode, payload) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    return res.status(statusCode).json(payload);
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function isValidApiKey(apiKey) {
  if (!apiKey || typeof apiKey !== 'string') return false;
  const trimmed = apiKey.trim();
  return trimmed.length > 8 && trimmed !== 'tu_clave_aqui' && trimmed !== 'your_api_key_here';
}

function detectProvider(apiKey) {
  const explicit = String(process.env.NEWS_PROVIDER || '').trim().toLowerCase();
  if (explicit === 'newsapi' || explicit === 'newsdata') return explicit;
  const trimmed = String(apiKey || '').trim();
  if (/^pub_/i.test(trimmed)) return 'newsdata';
  if (/^[a-f0-9]{32}$/i.test(trimmed)) return 'newsapi';
  return 'newsdata';
}

function getLocalizedError(statusCode, uiLang = 'es') {
  const lang = ERROR_MESSAGES[uiLang] ? uiLang : 'es';
  return ERROR_MESSAGES[lang][statusCode] || ERROR_MESSAGES[lang][500];
}

function getCachedEntry(cacheKey) {
  const entry = memoryCache.get(cacheKey);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    memoryCache.delete(cacheKey);
    return null;
  }
  return entry.data;
}

function setCachedEntry(cacheKey, data) {
  if (memoryCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey) memoryCache.delete(oldestKey);
  }
  memoryCache.set(cacheKey, { timestamp: Date.now(), data });
}

function buildNewsDataParams(query = {}) {
  const params = new URLSearchParams();
  const allowedCategories = new Set([
    'top',
    'business',
    'technology',
    'science',
    'health',
    'sports',
    'entertainment',
    'world'
  ]);

  if (query.category && allowedCategories.has(String(query.category).toLowerCase())) {
    params.set('category', String(query.category).toLowerCase());
  }
  if (query.q && String(query.q).trim()) {
    params.set('q', String(query.q).trim().slice(0, 120));
  }
  if (query.country && query.country !== 'all') {
    params.set('country', String(query.country).toLowerCase());
  }
  if (query.language && query.language !== 'all') {
    params.set('language', String(query.language).toLowerCase());
  }
  if (query.image === '1' || query.image === 'true') {
    params.set('image', '1');
  }
  if (query.page && String(query.page).trim()) {
    params.set('page', String(query.page).trim());
  }

  return params;
}

function buildNewsApiRequest(query = {}, uiLang = 'es', forceEverything = false) {
  const requestedCat = String(query.category || 'top').toLowerCase();
  const qText = query.q ? String(query.q).trim().slice(0, 120) : '';
  const country = query.country && query.country !== 'all' ? String(query.country).toLowerCase() : '';
  const language = query.language && query.language !== 'all' ? String(query.language).toLowerCase() : '';
  const pageNum = Math.max(1, parseInt(query.page, 10) || 1);
  const pageSize = 30;

  const topCategories = new Set([
    'business',
    'entertainment',
    'general',
    'health',
    'science',
    'sports',
    'technology'
  ]);

  const useEverything =
    forceEverything ||
    Boolean(qText) ||
    requestedCat === 'world' ||
    language === 'es' ||
    language === 'fr' ||
    ['es', 'mx', 'co', 'ar'].includes(country);

  const params = new URLSearchParams();
  params.set('pageSize', String(pageSize));
  params.set('page', String(pageNum));

  if (!useEverything) {
    const mappedCat = topCategories.has(requestedCat) ? requestedCat : 'general';
    params.set('category', mappedCat);
    if (country === 'us') {
      params.set('country', 'us');
    }
    return {
      url: NEWSAPI_TOP_URL,
      params,
      inferredLang: 'en',
      requestedCat,
      pageNum,
      pageSize,
      isTopHeadlines: true
    };
  }

  const countryIsSpanish = ['es', 'mx', 'co', 'ar'].includes(country);
  const effLang = language || (countryIsSpanish ? 'es' : uiLang === 'fr' ? 'fr' : 'en');
  const langDict = NEWSAPI_CATEGORY_KEYWORDS[effLang] || NEWSAPI_CATEGORY_KEYWORDS.en;
  const catKeywords = langDict[requestedCat] || langDict.top;
  const countryName = NEWSAPI_COUNTRY_NAMES[country] || '';

  let finalQuery = qText;
  if (!finalQuery) {
    finalQuery = countryName ? `(${catKeywords}) AND "${countryName}"` : catKeywords;
  } else if (countryName) {
    finalQuery = `${finalQuery} AND "${countryName}"`;
  }

  params.set('q', finalQuery);
  params.set('searchIn', 'title,description');
  params.set('sortBy', 'publishedAt');
  if (language) {
    params.set('language', language);
  } else if (countryIsSpanish) {
    params.set('language', 'es');
  }

  return {
    url: NEWSAPI_EVERYTHING_URL,
    params,
    inferredLang: language || (countryIsSpanish ? 'es' : 'en'),
    requestedCat,
    pageNum,
    pageSize,
    isTopHeadlines: false
  };
}

function sanitizeImageUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (!['http:', 'https:'].includes(parsed.protocol)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

async function fetchOgImage(articleUrl) {
  if (!articleUrl) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const resp = await fetch(articleUrl, {
      method: 'GET',
      redirect: 'follow',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8'
      },
      signal: controller.signal
    });
    clearTimeout(timer);
    if (!resp.ok) return null;
    const html = (await resp.text()).slice(0, 50000);
    const match =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i) ||
      html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']twitter:image["']/i);
    return match && match[1] ? sanitizeImageUrl(match[1]) : null;
  } catch {
    clearTimeout(timer);
    return null;
  }
}

async function enrichMissingImages(articles) {
  if (!Array.isArray(articles) || articles.length === 0) return articles;
  const missing = articles.filter((a) => !sanitizeImageUrl(a.image_url) && a.link).slice(0, 6);
  if (missing.length === 0) return articles;

  await Promise.all(
    missing.map(async (article) => {
      const ogImg = await fetchOgImage(article.link);
      if (ogImg) {
        article.image_url = ogImg;
      }
    })
  );
  return articles;
}

function normalizeNewsApiArticles(articles, requestedCat, inferredLang, requireImage) {
  if (!Array.isArray(articles)) return [];
  const normalized = [];

  for (const item of articles) {
    if (!item || !item.title || item.title === '[Removed]' || !item.url) continue;
    const cleanImg = sanitizeImageUrl(item.urlToImage);
    if (requireImage && !cleanImg) continue;

    normalized.push({
      article_id: item.url,
      title: item.title,
      description: item.description || item.content || '',
      content: item.content || item.description || '',
      link: item.url,
      image_url: cleanImg,
      pubDate: item.publishedAt || new Date().toISOString(),
      source_id: item.source?.id || null,
      source_name: item.source?.name || 'Global Desk',
      creator: item.author ? [item.author] : null,
      category: [requestedCat || 'top'],
      language: inferredLang || 'en'
    });
  }

  return normalized;
}

async function fetchJsonWithTimeout(url, headers = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'User-Agent': 'AurumNewsEditorial/1.0',
        ...headers
      },
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    let payload = null;
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }
    return { response, payload };
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}

async function handleNewsApiProvider(query, apiKey, uiLang) {
  const requireImage = query.image === '1' || query.image === 'true';
  let reqInfo = buildNewsApiRequest(query, uiLang, false);
  reqInfo.params.set('apiKey', apiKey.trim());

  let { response, payload } = await fetchJsonWithTimeout(
    `${reqInfo.url}?${reqInfo.params.toString()}`
  );

  // Si top-headlines devuelve 0 resultados válidos, reintentar con /v2/everything
  if (
    response.ok &&
    payload?.status === 'ok' &&
    reqInfo.isTopHeadlines &&
    normalizeNewsApiArticles(payload.articles, reqInfo.requestedCat, reqInfo.inferredLang, requireImage).length === 0
  ) {
    reqInfo = buildNewsApiRequest(query, uiLang, true);
    reqInfo.params.set('apiKey', apiKey.trim());
    ({ response, payload } = await fetchJsonWithTimeout(`${reqInfo.url}?${reqInfo.params.toString()}`));
  }

  if (!response.ok || (payload && payload.status === 'error')) {
    const mappedStatus =
      response.status === 401
        ? 401
        : response.status === 403
          ? 403
          : response.status === 429 || payload?.code === 'rateLimited'
            ? 429
            : response.status >= 500
              ? 500
              : 422;

    return {
      ok: false,
      status: mappedStatus,
      upstreamMessage: payload?.message || null
    };
  }

  const results = normalizeNewsApiArticles(
    payload?.articles,
    reqInfo.requestedCat,
    reqInfo.inferredLang,
    requireImage
  );

  if (!requireImage) {
    await enrichMissingImages(results);
  }

  const totalResults = Number(payload?.totalResults) || results.length;
  const maxAccessible = Math.min(totalResults, 100);
  const hasMore = reqInfo.pageNum * reqInfo.pageSize < maxAccessible && results.length > 0;

  return {
    ok: true,
    data: {
      status: 'success',
      provider: 'newsapi',
      demo: false,
      cached: false,
      totalResults,
      results,
      nextPage: hasMore ? String(reqInfo.pageNum + 1) : null
    }
  };
}

async function handleNewsDataProvider(query, apiKey) {
  const upstreamParams = buildNewsDataParams(query);
  upstreamParams.set('apikey', apiKey.trim());
  const targetUrl = `${NEWSDATA_BASE_URL}?${upstreamParams.toString()}`;

  const { response, payload } = await fetchJsonWithTimeout(targetUrl);

  if (!response.ok || (payload && payload.status === 'error')) {
    const mappedStatus = [401, 403, 422, 429].includes(response.status)
      ? response.status
      : response.status >= 500
        ? 500
        : 422;

    return {
      ok: false,
      status: mappedStatus,
      upstreamMessage: payload?.results?.message || payload?.message || null
    };
  }

  const results = Array.isArray(payload?.results) ? payload.results : [];
  const requireImage = query.image === '1' || query.image === 'true';
  if (!requireImage) {
    await enrichMissingImages(results);
  }

  return {
    ok: true,
    data: {
      status: 'success',
      provider: 'newsdata',
      demo: false,
      cached: false,
      totalResults: payload?.totalResults ?? results.length,
      results,
      nextPage: payload?.nextPage || null
    }
  };
}

async function newsHandler(req, res) {
  const query = req.query || {};
  const apiKey = process.env.NEWSDATA_API_KEY || process.env.NEWSAPI_KEY;
  const keyConfigured = isValidApiKey(apiKey);
  const provider = keyConfigured ? detectProvider(apiKey) : 'demo';
  const uiLang = ['es', 'en', 'fr'].includes(query.uiLang) ? query.uiLang : 'es';

  // Soporte para /api/health (y rewrite en Vercel /api/news?health=1)
  if (query.health === '1' || req.path === '/api/health') {
    res.setHeader('Cache-Control', 'no-store');
    return sendJson(res, 200, {
      status: 'ok',
      service: 'AURUM NEWS API',
      apiKeyConfigured: keyConfigured,
      provider,
      demoMode: !keyConfigured,
      environment: process.env.VERCEL ? 'vercel-serverless' : 'local-express',
      timestamp: new Date().toISOString()
    });
  }

  if (!keyConfigured) {
    res.setHeader('Cache-Control', 'no-store');
    return sendJson(res, 200, {
      status: 'demo',
      demo: true,
      message:
        uiLang === 'en'
          ? 'NEWSDATA_API_KEY is not configured. Running in Demo Mode.'
          : uiLang === 'fr'
            ? 'NEWSDATA_API_KEY non configurée. Fonctionnement en Mode Démonstration.'
            : 'NEWSDATA_API_KEY no configurada. Operando en Modo Demostración.',
      results: [],
      nextPage: null
    });
  }

  const cacheParams = buildNewsDataParams(query);
  const cacheKey = `${provider}:${uiLang}:${cacheParams.toString() || 'default'}`;
  const cached = getCachedEntry(cacheKey);

  if (cached) {
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300');
    return sendJson(res, 200, {
      ...cached,
      cached: true
    });
  }

  try {
    const result =
      provider === 'newsapi'
        ? await handleNewsApiProvider(query, apiKey, uiLang)
        : await handleNewsDataProvider(query, apiKey);

    if (!result.ok) {
      res.setHeader('Cache-Control', 'no-store');
      return sendJson(res, result.status, {
        status: 'error',
        code: result.status,
        message: getLocalizedError(result.status, uiLang),
        upstreamMessage: result.upstreamMessage
      });
    }

    setCachedEntry(cacheKey, result.data);
    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300');
    return sendJson(res, 200, result.data);
  } catch (error) {
    const isTimeout = error?.name === 'AbortError';
    const statusCode = isTimeout ? 504 : 500;
    res.setHeader('Cache-Control', 'no-store');
    return sendJson(res, statusCode, {
      status: 'error',
      code: statusCode,
      message: getLocalizedError(statusCode, uiLang)
    });
  }
}

module.exports = newsHandler;
