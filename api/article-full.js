/**
 * AURUM NEWS - Serverless Function & Express Handler: /api/article-full
 * Extractor editorial server-side (limpieza de scripts/estilos/anuncios,
 * extracción de párrafos y autor) con traducción automática cacheada (ES/EN/FR).
 */

const net = require('node:net');

const CACHE_TTL_MS = 15 * 60 * 1000;
const MAX_CACHE_ENTRIES = 180;
const FETCH_TIMEOUT_MS = 10000;
const TRANSLATE_TIMEOUT_MS = 6000;

const articleCache = new Map();
const translationCache = new Map();

function sendJson(res, statusCode, payload) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    return res.status(statusCode).json(payload);
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function getFromCache(cache, key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

function saveToCache(cache, key, data) {
  if (cache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = cache.keys().next().value;
    if (oldestKey) cache.delete(oldestKey);
  }
  cache.set(key, { timestamp: Date.now(), data });
}

function isPrivateOrBlockedHost(hostname) {
  if (!hostname) return true;
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal') ||
    lower === '0.0.0.0' ||
    lower === '::1'
  ) {
    return true;
  }

  const ipType = net.isIP(lower);
  if (ipType === 4) {
    const parts = lower.split('.').map(Number);
    if (parts[0] === 10 || parts[0] === 127 || parts[0] === 0) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
  }
  if (ipType === 6) {
    if (lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80')) {
      return true;
    }
  }
  return false;
}

function validateExternalUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (!['http:', 'https:'].includes(parsed.protocol)) return null;
    if (isPrivateOrBlockedHost(parsed.hostname)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function decodeHtmlEntities(str) {
  if (!str) return '';
  const named = {
    '&nbsp;': ' ',
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&apos;': "'",
    '&ndash;': '–',
    '&mdash;': '—',
    '&laquo;': '«',
    '&raquo;': '»',
    '&hellip;': '...',
    '&aacute;': 'á',
    '&eacute;': 'é',
    '&iacute;': 'í',
    '&oacute;': 'ó',
    '&uacute;': 'ú',
    '&ntilde;': 'ñ',
    '&Aacute;': 'Á',
    '&Eacute;': 'É',
    '&Iacute;': 'Í',
    '&Oacute;': 'Ó',
    '&Uacute;': 'Ú',
    '&Ntilde;': 'Ñ'
  };
  return str
    .replace(/&[a-zA-Z]+;/g, (match) => named[match] || match)
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(html) {
  return decodeHtmlEntities(String(html || '').replace(/<[^>]*>/g, ' '));
}

function extractMetaContent(html, attrName, attrValues) {
  for (const val of attrValues) {
    const escaped = val.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex1 = new RegExp(
      `<meta[^>]+${attrName}=["']${escaped}["'][^>]+content=["']([^"']+)["'][^>]*>`,
      'i'
    );
    const regex2 = new RegExp(
      `<meta[^>]+content=["']([^"']+)["'][^>]+${attrName}=["']${escaped}["'][^>]*>`,
      'i'
    );
    const m = html.match(regex1) || html.match(regex2);
    if (m && m[1]) return decodeHtmlEntities(m[1]);
  }
  return '';
}

function extractAuthor(html) {
  const metaAuthor =
    extractMetaContent(html, 'name', ['author', 'byl', 'sailthru.author', 'parsely-author']) ||
    extractMetaContent(html, 'property', ['article:author', 'og:article:author']);
  if (metaAuthor && !metaAuthor.startsWith('http')) return metaAuthor;

  const jsonLdMatch = html.match(/"author"\s*:\s*\{[^}]*"name"\s*:\s*"([^"]+)"/i);
  if (jsonLdMatch && jsonLdMatch[1]) return decodeHtmlEntities(jsonLdMatch[1]);

  const bylineMatch = html.match(
    /<(?:span|a|p|div)[^>]+(?:class|id)=["'][^"']*(?:author|byline)[^"']*["'][^>]*>([\s\S]{2,80}?)<\/(?:span|a|p|div)>/i
  );
  if (bylineMatch && bylineMatch[1]) {
    const clean = stripTags(bylineMatch[1]);
    if (clean.length >= 3 && clean.length <= 70) return clean;
  }

  return '';
}

function extractEditorialHtml(rawHtml) {
  // Eliminar comentarios y bloques no editoriales
  let cleaned = String(rawHtml || '')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|svg|iframe|form|nav|footer|aside|button)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ');

  // Priorizar contenedor <article> o <main> si contiene suficiente texto
  const articleMatch = cleaned.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i);
  if (articleMatch && articleMatch[1].length > 500) {
    return articleMatch[1];
  }
  const mainMatch = cleaned.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (mainMatch && mainMatch[1].length > 500) {
    return mainMatch[1];
  }
  return cleaned;
}

function extractParagraphs(rawHtml) {
  const scopeHtml = extractEditorialHtml(rawHtml);
  const boilerPattern =
    /(cookie|consent|privacy policy|política de privacidad|aceptar todas|subscribe|suscr[íi]bete|all rights reserved|todos los derechos reservados|publicidad|advertisement|javascript|iniciar sesión|sign in|read more:|leer también)/i;

  const paragraphs = [];
  const seen = new Set();
  const pRegex = /<p\b([^>]*)>([\s\S]*?)<\/p>/gi;
  let match;

  while ((match = pRegex.exec(scopeHtml)) !== null) {
    const attrs = match[1] || '';
    if (/(cookie|banner|consent|ad-|promo|newsletter|footer|menu|nav)/i.test(attrs)) {
      continue;
    }
    const text = stripTags(match[2]);
    if (text.length < 45) continue;
    if (boilerPattern.test(text) && text.length < 180) continue;

    const fingerprint = text.slice(0, 80).toLowerCase();
    if (seen.has(fingerprint)) continue;
    seen.add(fingerprint);
    paragraphs.push(text);

    if (paragraphs.length >= 24) break;
  }

  return paragraphs;
}

async function translateText(text, targetLang, sourceLang = 'auto') {
  const clean = String(text || '').trim();
  if (!clean || !['es', 'en', 'fr'].includes(targetLang)) return clean;

  const normalizedSource = sourceLang && ['es', 'en', 'fr'].includes(sourceLang.slice(0, 2).toLowerCase())
    ? sourceLang.slice(0, 2).toLowerCase()
    : 'auto';

  if (normalizedSource === targetLang) return clean;

  const cacheKey = `${normalizedSource}:${targetLang}:${clean.slice(0, 120)}:${clean.length}`;
  const cached = getFromCache(translationCache, cacheKey);
  if (cached) return cached;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TRANSLATE_TIMEOUT_MS);

  try {
    const params = new URLSearchParams({
      client: 'gtx',
      sl: normalizedSource,
      tl: targetLang,
      dt: 't',
      q: clean.slice(0, 4500)
    });

    const response = await fetch(`https://translate.googleapis.com/translate_a/single?${params.toString()}`, {
      method: 'GET',
      headers: { 'User-Agent': 'AurumNewsTranslator/1.0' },
      signal: controller.signal
    });
    clearTimeout(timer);

    if (!response.ok) return clean;
    const data = await response.json();
    if (!Array.isArray(data) || !Array.isArray(data[0])) return clean;

    const translated = data[0].map((segment) => (segment && segment[0] ? segment[0] : '')).join('').trim();
    if (!translated) return clean;

    saveToCache(translationCache, cacheKey, translated);
    return translated;
  } catch {
    clearTimeout(timer);
    return clean;
  }
}

async function translateParagraphList(paragraphs, targetLang, sourceLang) {
  if (!Array.isArray(paragraphs) || paragraphs.length === 0) return [];
  if (!['es', 'en', 'fr'].includes(targetLang)) return paragraphs;

  const delimiter = '\n[[AURUM_BREAK]]\n';
  const joined = paragraphs.join(delimiter);

  // Si es corto, traducir en una sola llamada para mantener coherencia editorial
  if (joined.length <= 4200) {
    const translatedJoined = await translateText(joined, targetLang, sourceLang);
    const parts = translatedJoined.split(/\n*\[\[AURUM_BREAK\]\]\n*/i).map((p) => p.trim()).filter(Boolean);
    if (parts.length === paragraphs.length) return parts;
  }

  // Fallback por lotes pequeños
  const results = [];
  for (const p of paragraphs.slice(0, 14)) {
    results.push(await translateText(p, targetLang, sourceLang));
  }
  return results;
}

async function articleFullHandler(req, res) {
  const query = req.query || {};
  const targetLang = ['es', 'en', 'fr'].includes(query.targetLang) ? query.targetLang : '';
  const sourceLang = query.sourceLang ? String(query.sourceLang).toLowerCase() : 'auto';

  // Modo translateOnly para traducir titular y resumen cuando el idioma UI difiere del artículo
  if (query.translateOnly === '1') {
    const title = String(query.title || '').slice(0, 400);
    const description = String(query.description || '').slice(0, 1200);

    if (!targetLang) {
      return sendJson(res, 200, { status: 'ok', title, description, translated: false });
    }

    const [translatedTitle, translatedDesc] = await Promise.all([
      translateText(title, targetLang, sourceLang),
      translateText(description, targetLang, sourceLang)
    ]);

    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=300');
    return sendJson(res, 200, {
      status: 'ok',
      title: translatedTitle,
      description: translatedDesc,
      targetLanguage: targetLang,
      translated: true
    });
  }

  const validUrl = validateExternalUrl(query.url);
  if (!validUrl) {
    res.setHeader('Cache-Control', 'no-store');
    return sendJson(res, 400, {
      status: 'error',
      message: 'Parámetro url inválido o no permitido.'
    });
  }

  const cacheKey = `${validUrl}::${targetLang || 'orig'}`;
  const cachedArticle = getFromCache(articleCache, cacheKey);
  if (cachedArticle) {
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=300');
    return sendJson(res, 200, { ...cachedArticle, cached: true });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(validUrl, {
      method: 'GET',
      redirect: 'follow',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'es-ES,es;q=0.9,en;q=0.8,fr;q=0.7'
      },
      signal: controller.signal
    });
    clearTimeout(timer);

    const xfo = (response.headers.get('x-frame-options') || '').toLowerCase();
    const csp = (response.headers.get('content-security-policy') || '').toLowerCase();
    const frameBlocked =
      Boolean(xfo.includes('deny') || xfo.includes('sameorigin')) ||
      /frame-ancestors\s+[^;]*(?:'none'|'self')/i.test(csp);

    if (!response.ok) {
      res.setHeader('Cache-Control', 'no-store');
      return sendJson(res, 200, {
        status: 'partial',
        url: validUrl,
        paragraphs: [],
        blockedBySource: true,
        frameBlocked: true,
        httpStatus: response.status
      });
    }

    const html = await response.text();
    let title =
      extractMetaContent(html, 'property', ['og:title']) ||
      extractMetaContent(html, 'name', ['twitter:title']) ||
      '';
    if (!title) {
      const titleTag = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      if (titleTag) title = stripTags(titleTag[1]);
    }

    let description =
      extractMetaContent(html, 'property', ['og:description']) ||
      extractMetaContent(html, 'name', ['description', 'twitter:description']) ||
      '';

    const image =
      extractMetaContent(html, 'property', ['og:image']) ||
      extractMetaContent(html, 'name', ['twitter:image']) ||
      '';

    const author = extractAuthor(html);
    let paragraphs = extractParagraphs(html);

    let translated = false;
    const normalizedSource = sourceLang.slice(0, 2);
    if (targetLang && targetLang !== normalizedSource) {
      const [tTitle, tDesc, tParagraphs] = await Promise.all([
        title ? translateText(title, targetLang, sourceLang) : '',
        description ? translateText(description, targetLang, sourceLang) : '',
        paragraphs.length ? translateParagraphList(paragraphs, targetLang, sourceLang) : []
      ]);

      if (tTitle) title = tTitle;
      if (tDesc) description = tDesc;
      if (Array.isArray(tParagraphs) && tParagraphs.length) paragraphs = tParagraphs;
      translated = true;
    }

    const combinedWords = paragraphs.join(' ').trim().split(/\s+/).filter(Boolean).length;
    const readingTimeMinutes = Math.max(1, Math.ceil(combinedWords / 200));

    const resultPayload = {
      status: 'ok',
      url: validUrl,
      title,
      description,
      author,
      image,
      paragraphs,
      wordCount: combinedWords,
      readingTimeMinutes,
      sourceLanguage: normalizedSource || 'auto',
      targetLanguage: targetLang || normalizedSource || 'auto',
      translated,
      frameBlocked,
      cached: false
    };

    saveToCache(articleCache, cacheKey, resultPayload);
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=300');
    return sendJson(res, 200, resultPayload);
  } catch (error) {
    clearTimeout(timer);
    res.setHeader('Cache-Control', 'no-store');
    return sendJson(res, 200, {
      status: 'partial',
      url: validUrl,
      paragraphs: [],
      blockedBySource: true,
      error: error?.name === 'AbortError' ? 'timeout' : 'fetch_failed'
    });
  }
}

module.exports = articleFullHandler;
