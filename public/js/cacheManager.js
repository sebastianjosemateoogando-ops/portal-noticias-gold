/**
 * AURUM NEWS - Gestor de Caché y Paginación Inteligente (NewsCacheManager)
 * - Resuelve el límite de 10 artículos por petición en NewsData.io mediante
 *   acumulación continua con cursor nextPage (máximo 5 intentos) para servir 16 noticias/página.
 * - Deduplica por article_id o link.
 * - Almacena en RAM (Map) y sessionStorage con TTL de 15 minutos.
 */

(function attachAurumCacheManager(globalScope) {
  const PAGE_SIZE = 16;
  const CACHE_TTL_MS = 15 * 60 * 1000;
  const MAX_FETCH_ATTEMPTS = 5;
  const STORAGE_PREFIX = 'aurum_cache_v1_';

  class NewsCacheManager {
    constructor() {
      this.ramStreams = new Map();
      this.metrics = {
        lastSource: 'init',
        cacheHits: 0,
        apiRequests: 0,
        creditsSaved: 0
      };
    }

    static truncateToWords(text, maxWords = 20) {
      const clean = String(text || '').replace(/\s+/g, ' ').trim();
      if (!clean) return '';
      const words = clean.split(' ');
      if (words.length <= maxWords) return clean;
      return `${words.slice(0, maxWords).join(' ')}...`;
    }

    buildStreamKey(filters = {}) {
      return [
        filters.category || 'top',
        (filters.q || '').trim().toLowerCase(),
        filters.country || 'all',
        filters.language || 'all',
        filters.image ? '1' : '0'
      ].join('|');
    }

    getStoredStream(streamKey) {
      const now = Date.now();
      const ramEntry = this.ramStreams.get(streamKey);
      if (ramEntry && now - ramEntry.timestamp <= CACHE_TTL_MS) {
        return ramEntry;
      }

      try {
        const raw = sessionStorage.getItem(STORAGE_PREFIX + streamKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && now - parsed.timestamp <= CACHE_TTL_MS) {
            this.ramStreams.set(streamKey, parsed);
            return parsed;
          }
          sessionStorage.removeItem(STORAGE_PREFIX + streamKey);
        }
      } catch {
        // Ignorar errores de cuota de sessionStorage
      }

      return null;
    }

    saveStream(streamKey, streamData) {
      const record = {
        ...streamData,
        timestamp: Date.now()
      };
      this.ramStreams.set(streamKey, record);
      try {
        sessionStorage.setItem(STORAGE_PREFIX + streamKey, JSON.stringify(record));
      } catch {
        // Ignorar si sessionStorage está lleno
      }
    }

    clearStream(filters = {}) {
      const streamKey = this.buildStreamKey(filters);
      this.ramStreams.delete(streamKey);
      try {
        sessionStorage.removeItem(STORAGE_PREFIX + streamKey);
      } catch {
        // noop
      }
    }

    deduplicateAppend(existingList, incomingList) {
      const seen = new Set(
        existingList.map((item) => item.article_id || item.link || item.title)
      );
      const merged = [...existingList];

      for (const article of incomingList) {
        const uniqueKey = article.article_id || article.link || article.title;
        if (!uniqueKey || seen.has(uniqueKey)) continue;
        seen.add(uniqueKey);
        merged.push(article);
      }
      return merged;
    }

    async fetchPage(filters = {}, pageNumber = 1, uiLang = 'es', forceRefresh = false) {
      const streamKey = this.buildStreamKey(filters);
      if (forceRefresh) {
        this.clearStream(filters);
      }

      let stream = this.getStoredStream(streamKey);
      const neededCount = pageNumber * PAGE_SIZE;

      // Si ya tenemos suficientes artículos en caché dentro del TTL -> 0 peticiones API
      if (stream && (stream.items.length >= neededCount || stream.exhausted)) {
        const start = (pageNumber - 1) * PAGE_SIZE;
        const pageItems = stream.items.slice(start, start + PAGE_SIZE);
        this.metrics.lastSource = 'cache';
        this.metrics.cacheHits += 1;
        this.metrics.creditsSaved += 1;

        return {
          items: pageItems,
          page: pageNumber,
          pageSize: PAGE_SIZE,
          totalBuffered: stream.items.length,
          hasNextPage: stream.items.length > start + PAGE_SIZE || !stream.exhausted,
          fromCache: true,
          demoMode: Boolean(stream.demoMode),
          rateLimited: false,
          errorMessage: null
        };
      }

      if (!stream) {
        stream = {
          items: [],
          nextPage: null,
          exhausted: false,
          demoMode: false,
          timestamp: Date.now()
        };
      }

      let attempts = 0;
      let rateLimited = false;
      let errorMessage = null;

      while (
        stream.items.length < neededCount &&
        !stream.exhausted &&
        attempts < MAX_FETCH_ATTEMPTS
      ) {
        attempts += 1;
        const params = new URLSearchParams();
        params.set('category', filters.category || 'top');
        if (filters.q) params.set('q', filters.q);
        if (filters.country && filters.country !== 'all') params.set('country', filters.country);
        if (filters.language && filters.language !== 'all') params.set('language', filters.language);
        if (filters.image) params.set('image', '1');
        if (stream.nextPage) params.set('page', stream.nextPage);
        params.set('uiLang', uiLang);

        this.metrics.apiRequests += 1;

        try {
          const response = await fetch(`/api/news?${params.toString()}`);
          const payload = await response.json();

          if (payload && payload.demo) {
            stream.demoMode = true;
            stream.exhausted = true;
            break;
          }

          if (!response.ok || payload?.status === 'error') {
            if (response.status === 429) {
              rateLimited = true;
            }
            errorMessage = payload?.message || `HTTP ${response.status}`;
            stream.exhausted = true;
            break;
          }

          const incoming = Array.isArray(payload.results) ? payload.results : [];
          stream.items = this.deduplicateAppend(stream.items, incoming);
          stream.nextPage = payload.nextPage || null;

          if (!stream.nextPage || incoming.length === 0) {
            stream.exhausted = true;
          }
        } catch (err) {
          errorMessage = err?.message || 'Network error';
          stream.exhausted = true;
          break;
        }
      }

      // Modo demostración o fallback automático ante cuota 429
      if ((stream.demoMode || (rateLimited && stream.items.length === 0)) && globalScope.AURUM_MOCK_DATA) {
        const demoItems = globalScope.AURUM_MOCK_DATA.getDemoArticles(filters, uiLang);
        const start = (pageNumber - 1) * PAGE_SIZE;
        const slice = demoItems.slice(start, start + PAGE_SIZE);
        this.metrics.lastSource = rateLimited ? 'fallback' : 'demo';

        return {
          items: slice,
          page: pageNumber,
          pageSize: PAGE_SIZE,
          totalBuffered: demoItems.length,
          hasNextPage: demoItems.length > start + PAGE_SIZE,
          fromCache: false,
          demoMode: true,
          rateLimited,
          errorMessage
        };
      }

      if (stream.items.length > 0) {
        this.saveStream(streamKey, stream);
      }

      const start = (pageNumber - 1) * PAGE_SIZE;
      const pageItems = stream.items.slice(start, start + PAGE_SIZE);
      this.metrics.lastSource = 'network';

      return {
        items: pageItems,
        page: pageNumber,
        pageSize: PAGE_SIZE,
        totalBuffered: stream.items.length,
        hasNextPage: stream.items.length > start + PAGE_SIZE || !stream.exhausted,
        fromCache: false,
        demoMode: false,
        rateLimited,
        errorMessage
      };
    }
  }

  NewsCacheManager.PAGE_SIZE = PAGE_SIZE;
  NewsCacheManager.CACHE_TTL_MS = CACHE_TTL_MS;
  globalScope.NewsCacheManager = NewsCacheManager;
})(window);
