/**
 * AURUM NEWS - Controlador Principal Frontend (ES6+ Modular)
 * Gestiona estado global, i18n (ES/EN/FR), traducción integrada,
 * cuadrícula de 16 tarjetas, paginación, modal dual (Lectura + WebView)
 * y motor de narración por voz TTS (Estándar JPV Pro).
 */

(function initAurumApp() {
  const I18N = {
    es: {
      searchPlaceholder: 'Buscar noticias, mercados, tecnología...',
      filterCountry: 'País',
      countryAll: 'Todos los países',
      filterNewsLang: 'Idioma Noticias',
      langAll: 'Todos los idiomas',
      filterWithPhoto: 'Con Foto',
      editionLive: 'Edición Global',
      editionDemo: 'Modo Demo',
      catTop: 'Principales',
      catBusiness: 'Negocios',
      catTechnology: 'Tecnología',
      catScience: 'Ciencia',
      catHealth: 'Salud',
      catSports: 'Deportes',
      catEntertainment: 'Entretenimiento',
      catWorld: 'Mundo',
      breakingBadge: 'ÚLTIMA HORA',
      tickerDefault: 'Cargando titulares globales verificados...',
      demoBadge: 'MODO DEMOSTRACIÓN',
      demoBannerText:
        'Estás visualizando el catálogo editorial curado de respaldo. Configura NEWSDATA_API_KEY en tu archivo .env o en Vercel para recibir noticias en vivo.',
      refreshBtn: '↻ Actualizar edición',
      tabFullArticle: 'Noticia Completa',
      tabWebView: 'Vista Web (WebView)',
      goToSource: 'Ir a la fuente oficial ↗',
      closeBtn: 'Cerrar ✕',
      ttsTitle: 'Narración Editorial (TTS)',
      ttsReady: 'Listo',
      ttsSpeaking: 'Narrando...',
      ttsPaused: 'En pausa',
      ttsStopped: 'Detenido',
      ttsUnsupported: 'TTS no soportado en este navegador',
      ttsPlay: 'Escuchar',
      ttsPause: 'Pausar',
      ttsResume: 'Reanudar',
      ttsStop: 'Detener',
      keyTakeawaysTitle: 'Puntos Clave del Reportaje',
      shareNative: 'Compartir',
      copyLink: 'Copiar enlace',
      copiedLink: '¡Enlace copiado!',
      reloadWeb: '↻ Recargar',
      webviewBlockedTitle: 'El medio original protege su sitio contra incrustación (X-Frame-Options / CSP)',
      webviewBlockedDesc:
        'Por políticas de seguridad del portal externo no es posible renderizar la página dentro del visor embebido. Puedes leer el artículo completo en nuestro modo editorial o abrir el sitio oficial.',
      backToFullReader: '← Volver a Lectura Completa',
      authorKicker: 'AUTORÍA OFICIAL & ARQUITECTURA',
      authorBio:
        'Ingeniero en Sistemas y Computación (Universidad Dominicana O&M), con Postgrado en Ingeniería de Software y Maestría en Sistemas Mención Gerencial. Cuenta con más de 15 años de experiencia liderando soluciones tecnológicas, docencia universitaria en ciencia de datos y desarrollo Full Stack, y es creador del canal educativo @JuancitoDevV enfocado en Inteligencia Artificial, analítica avanzada e innovación (I+D+i).',
      ytCardTitle: 'Aprende Ingeniería, Datos e IA en @JuancitoDevV',
      ytCardSub: 'Tutoriales prácticos de Full Stack, APIs REST, SQL, Power BI y Agentes IA →',
      footerTagline: 'The Gold Standard in Global Journalism · Estándar JPV WCAG 2.2 AAA',
      backToTop: '↑ Volver al inicio',
      readMore: 'Leer más',
      minRead: 'min lectura',
      prevPage: '← Anterior',
      nextPage: 'Siguiente →',
      pageLabel: 'Página',
      showingArticles: (count, page, mode) =>
        `Mostrando ${count} noticias · Página ${page} · ${mode}`,
      modeLive: 'En vivo (NewsData.io)',
      modeCache: 'Servido desde caché (0 créditos)',
      modeDemo: 'Catálogo Editorial Demo',
      cacheHitText: (saved) => `Caché: HIT (${saved} créditos ahorrados)`,
      cacheNetText: (calls) => `Caché: Actualizada (${calls} req)`,
      cacheDemoText: 'Caché: Modo Demo Activo',
      noResults: 'No se encontraron noticias con los filtros actuales. Prueba otra categoría o búsqueda.',
      justNow: 'Hace unos segundos',
      minsAgo: (m) => `Hace ${m} min`,
      hoursAgo: (h) => `Hace ${h} h`,
      yesterday: 'Ayer',
      daysAgo: (d) => `Hace ${d} días`,
      takeawayFact: 'Hecho central',
      takeawayContext: 'Contexto editorial',
      takeawaySource: 'Fuente verificada',
      readingLangLabel: 'Lectura y Voz',
      originalLangLabel: 'Original',
      authorFallback: 'Redacción Editorial',
      wordsLabel: 'palabras',
      unknownSource: 'Medio Global',
      fallbackBodyNote:
        'El sitio de origen restringe la extracción automática completa. Se muestra el resumen editorial verificado; puedes consultar el reportaje íntegro en la fuente oficial.'
    },
    en: {
      searchPlaceholder: 'Search news, markets, technology...',
      filterCountry: 'Country',
      countryAll: 'All countries',
      filterNewsLang: 'News Language',
      langAll: 'All languages',
      filterWithPhoto: 'With Photo',
      editionLive: 'Global Edition',
      editionDemo: 'Demo Mode',
      catTop: 'Top Stories',
      catBusiness: 'Business',
      catTechnology: 'Technology',
      catScience: 'Science',
      catHealth: 'Health',
      catSports: 'Sports',
      catEntertainment: 'Entertainment',
      catWorld: 'World',
      breakingBadge: 'BREAKING NEWS',
      tickerDefault: 'Loading verified global headlines...',
      demoBadge: 'DEMO MODE',
      demoBannerText:
        'You are viewing the curated editorial fallback catalog. Set NEWSDATA_API_KEY in your .env file or Vercel settings to stream live news.',
      refreshBtn: '↻ Refresh edition',
      tabFullArticle: 'Full Article',
      tabWebView: 'Web View (WebView)',
      goToSource: 'Go to official source ↗',
      closeBtn: 'Close ✕',
      ttsTitle: 'Editorial Narration (TTS)',
      ttsReady: 'Ready',
      ttsSpeaking: 'Speaking...',
      ttsPaused: 'Paused',
      ttsStopped: 'Stopped',
      ttsUnsupported: 'TTS not supported in this browser',
      ttsPlay: 'Listen',
      ttsPause: 'Pause',
      ttsResume: 'Resume',
      ttsStop: 'Stop',
      keyTakeawaysTitle: 'Key Story Takeaways',
      shareNative: 'Share',
      copyLink: 'Copy link',
      copiedLink: 'Link copied!',
      reloadWeb: '↻ Reload',
      webviewBlockedTitle: 'The publisher blocks iframe embedding (X-Frame-Options / CSP)',
      webviewBlockedDesc:
        'Due to the external publisher’s security policy, this page cannot be rendered inside an embedded frame. Continue reading in our Full Article view or open the official source.',
      backToFullReader: '← Back to Full Article',
      authorKicker: 'OFFICIAL AUTHORSHIP & ARCHITECTURE',
      authorBio:
        'Systems & Computing Engineer (Universidad Dominicana O&M), holding a Postgraduate degree in Software Engineering and a Master’s in Information Systems Management. Over 15 years leading enterprise technology, university teaching in data science and Full Stack engineering, and creator of @JuancitoDevV focused on AI, analytics, and R&D+i.',
      ytCardTitle: 'Learn Engineering, Data & AI at @JuancitoDevV',
      ytCardSub: 'Hands-on tutorials on Full Stack, REST APIs, SQL, Power BI & AI Agents →',
      footerTagline: 'The Gold Standard in Global Journalism · JPV Standard WCAG 2.2 AAA',
      backToTop: '↑ Back to top',
      readMore: 'Read more',
      minRead: 'min read',
      prevPage: '← Previous',
      nextPage: 'Next →',
      pageLabel: 'Page',
      showingArticles: (count, page, mode) =>
        `Showing ${count} stories · Page ${page} · ${mode}`,
      modeLive: 'Live (NewsData.io)',
      modeCache: 'Served from cache (0 credits)',
      modeDemo: 'Curated Demo Catalog',
      cacheHitText: (saved) => `Cache: HIT (${saved} credits saved)`,
      cacheNetText: (calls) => `Cache: Updated (${calls} req)`,
      cacheDemoText: 'Cache: Demo Mode Active',
      noResults: 'No news stories matched your current filters. Try another category or search term.',
      justNow: 'Just now',
      minsAgo: (m) => `${m} min ago`,
      hoursAgo: (h) => `${h}h ago`,
      yesterday: 'Yesterday',
      daysAgo: (d) => `${d} days ago`,
      takeawayFact: 'Core fact',
      takeawayContext: 'Editorial context',
      takeawaySource: 'Verified source',
      readingLangLabel: 'Reading & Voice',
      originalLangLabel: 'Original',
      authorFallback: 'Editorial Desk',
      wordsLabel: 'words',
      unknownSource: 'Global Desk',
      fallbackBodyNote:
        'The origin publisher restricts automated extraction. The verified editorial summary is displayed; you can read the full piece at the official source.'
    },
    fr: {
      searchPlaceholder: 'Rechercher actualités, marchés, technologie...',
      filterCountry: 'Pays',
      countryAll: 'Tous les pays',
      filterNewsLang: 'Langue des articles',
      langAll: 'Toutes les langues',
      filterWithPhoto: 'Avec photo',
      editionLive: 'Édition Mondiale',
      editionDemo: 'Mode Démo',
      catTop: 'À la une',
      catBusiness: 'Économie',
      catTechnology: 'Technologie',
      catScience: 'Science',
      catHealth: 'Santé',
      catSports: 'Sports',
      catEntertainment: 'Culture',
      catWorld: 'Monde',
      breakingBadge: 'DERNIÈRE MINUTE',
      tickerDefault: 'Chargement des grands titres mondiaux vérifiés...',
      demoBadge: 'MODE DÉMONSTRATION',
      demoBannerText:
        'Vous consultez le catalogue éditorial de démonstration. Configurez NEWSDATA_API_KEY dans votre fichier .env ou sur Vercel pour les actualités en direct.',
      refreshBtn: '↻ Actualiser l’édition',
      tabFullArticle: 'Article Complet',
      tabWebView: 'Vue Web (WebView)',
      goToSource: 'Aller à la source officielle ↗',
      closeBtn: 'Fermer ✕',
      ttsTitle: 'Narration Éditoriale (TTS)',
      ttsReady: 'Prêt',
      ttsSpeaking: 'Lecture en cours...',
      ttsPaused: 'En pause',
      ttsStopped: 'Arrêté',
      ttsUnsupported: 'Synthèse vocale non prise en charge',
      ttsPlay: 'Écouter',
      ttsPause: 'Pause',
      ttsResume: 'Reprendre',
      ttsStop: 'Arrêter',
      keyTakeawaysTitle: 'Points Clés de l’Article',
      shareNative: 'Partager',
      copyLink: 'Copier le lien',
      copiedLink: 'Lien copié !',
      reloadWeb: '↻ Recharger',
      webviewBlockedTitle: 'Le site source bloque l’intégration en iframe (X-Frame-Options / CSP)',
      webviewBlockedDesc:
        'En raison des règles de sécurité de l’éditeur externe, cette page ne peut pas s’afficher dans le cadre intégré. Poursuivez la lecture ici ou ouvrez la source officielle.',
      backToFullReader: '← Retour à l’Article Complet',
      authorKicker: 'AUTEUR OFFICIEL & ARCHITECTURE',
      authorBio:
        'Ingénieur en Systèmes et Informatique (Universidad Dominicana O&M), titulaire d’un diplôme d’études supérieures en génie logiciel et d’un master en gestion des systèmes d’information. Plus de 15 ans d’expérience, enseignant universitaire et créateur de @JuancitoDevV dédié à l’IA, la data et l’innovation (R&D+i).',
      ytCardTitle: 'Apprenez l’Ingénierie, la Data et l’IA sur @JuancitoDevV',
      ytCardSub: 'Tutoriels pratiques Full Stack, APIs REST, SQL, Power BI et Agents IA →',
      footerTagline: 'The Gold Standard in Global Journalism · Standard JPV WCAG 2.2 AAA',
      backToTop: '↑ Haut de page',
      readMore: 'Lire la suite',
      minRead: 'min de lecture',
      prevPage: '← Précédent',
      nextPage: 'Suivant →',
      pageLabel: 'Page',
      showingArticles: (count, page, mode) =>
        `Affichage de ${count} articles · Page ${page} · ${mode}`,
      modeLive: 'En direct (NewsData.io)',
      modeCache: 'Servi depuis le cache (0 crédit)',
      modeDemo: 'Catalogue Démo',
      cacheHitText: (saved) => `Cache : HIT (${saved} crédits économisés)`,
      cacheNetText: (calls) => `Cache : Mise à jour (${calls} req)`,
      cacheDemoText: 'Cache : Mode Démo Actif',
      noResults: 'Aucun article trouvé avec ces filtres. Essayez une autre catégorie ou recherche.',
      justNow: 'À l’instant',
      minsAgo: (m) => `Il y a ${m} min`,
      hoursAgo: (h) => `Il y a ${h} h`,
      yesterday: 'Hier',
      daysAgo: (d) => `Il y a ${d} jours`,
      takeawayFact: 'Fait principal',
      takeawayContext: 'Contexte éditorial',
      takeawaySource: 'Source vérifiée',
      readingLangLabel: 'Lecture et Voix',
      originalLangLabel: 'Original',
      authorFallback: 'Rédaction Éditoriale',
      wordsLabel: 'mots',
      unknownSource: 'Presse Mondiale',
      fallbackBodyNote:
        'Le média d’origine restreint l’extraction automatique. Le résumé éditorial vérifié s’affiche ci-dessous ; consultez la source officielle pour l’intégralité.'
    }
  };

  const CATEGORY_KEYS = {
    top: 'catTop',
    business: 'catBusiness',
    technology: 'catTechnology',
    science: 'catScience',
    health: 'catHealth',
    sports: 'catSports',
    entertainment: 'catEntertainment',
    world: 'catWorld'
  };

  const cacheManager = new window.NewsCacheManager();
  const cardTranslationCache = new Map();

  const state = {
    uiLang: localStorage.getItem('aurum_ui_lang') || 'es',
    theme: localStorage.getItem('aurum_theme') || 'dark',
    filters: {
      category: 'top',
      q: '',
      country: 'all',
      language: 'all',
      image: true
    },
    currentPage: 1,
    articles: [],
    hasNextPage: false,
    demoMode: false,
    fromCache: false,
    activeArticle: null,
    activeArticleParagraphs: [],
    activeModalTab: 'reader',
    tts: {
      volume: 0.9,
      isSpeaking: false,
      isPaused: false,
      chunks: [],
      chunkIndex: 0,
      voices: []
    }
  };

  // Referencias DOM
  const els = {
    searchInput: document.getElementById('search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    countrySelect: document.getElementById('country-select'),
    newsLangSelect: document.getElementById('news-lang-select'),
    imageOnlyToggle: document.getElementById('image-only-toggle'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    themeIcon: document.getElementById('theme-icon'),
    hamburgerBtn: document.getElementById('hamburger-btn'),
    filtersDrawer: document.getElementById('filters-drawer'),
    categoriesBar: document.getElementById('categories-bar'),
    tickerTrack: document.getElementById('ticker-track'),
    cacheDot: document.getElementById('cache-dot'),
    cacheStatusText: document.getElementById('cache-status-text'),
    editionStatusText: document.getElementById('edition-status-text'),
    demoBanner: document.getElementById('demo-banner'),
    sectionTitle: document.getElementById('active-section-title'),
    resultsMeta: document.getElementById('results-meta'),
    refreshBtn: document.getElementById('refresh-news-btn'),
    statusAlert: document.getElementById('status-alert'),
    newsGrid: document.getElementById('news-grid'),
    paginationContainer: document.getElementById('pagination-container'),
    // Modal
    modal: document.getElementById('article-modal'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    tabBtnReader: document.getElementById('tab-btn-reader'),
    tabBtnWebview: document.getElementById('tab-btn-webview'),
    tabPanelReader: document.getElementById('tab-panel-reader'),
    tabPanelWebview: document.getElementById('tab-panel-webview'),
    modalOfficialLink: document.getElementById('modal-official-link'),
    modalBottomOfficialLink: document.getElementById('modal-bottom-official-link'),
    modalHeroImg: document.getElementById('modal-hero-img'),
    modalLangBadge: document.getElementById('modal-lang-badge'),
    modalMetaGrid: document.getElementById('modal-meta-grid'),
    modalTitle: document.getElementById('modal-title'),
    modalTakeawaysList: document.getElementById('modal-takeaways-list'),
    modalBodyLoading: document.getElementById('modal-body-loading'),
    modalBodyParagraphs: document.getElementById('modal-body-paragraphs'),
    shareWhatsapp: document.getElementById('share-whatsapp'),
    shareX: document.getElementById('share-x'),
    shareNativeBtn: document.getElementById('share-native-btn'),
    copyLinkBtn: document.getElementById('copy-link-btn'),
    // WebView
    webviewUrlLabel: document.getElementById('webview-url-label'),
    webviewReloadBtn: document.getElementById('webview-reload-btn'),
    webviewOfficialLink: document.getElementById('webview-official-link'),
    webviewCloseBtn: document.getElementById('webview-close-btn'),
    webviewIframe: document.getElementById('webview-iframe'),
    webviewBlockedCard: document.getElementById('webview-blocked-card'),
    webviewBackReaderBtn: document.getElementById('webview-back-reader-btn'),
    webviewBlockedSourceLink: document.getElementById('webview-blocked-source-link'),
    // TTS
    ttsWaveDot: document.getElementById('tts-wave-dot'),
    ttsStateText: document.getElementById('tts-state-text'),
    ttsLangNote: document.getElementById('tts-lang-note'),
    ttsPlayBtn: document.getElementById('tts-play-btn'),
    ttsPauseBtn: document.getElementById('tts-pause-btn'),
    ttsResumeBtn: document.getElementById('tts-resume-btn'),
    ttsStopBtn: document.getElementById('tts-stop-btn'),
    ttsVolDown: document.getElementById('tts-vol-down'),
    ttsVolUp: document.getElementById('tts-vol-up'),
    ttsVolSlider: document.getElementById('tts-vol-slider'),
    ttsVolIcon: document.getElementById('tts-vol-icon'),
    ttsVolBadge: document.getElementById('tts-vol-badge')
  };

  function dict() {
    return I18N[state.uiLang] || I18N.es;
  }

  function applyTheme(theme) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('aurum_theme', state.theme);
    els.themeIcon.textContent = state.theme === 'dark' ? '☀' : '☾';
  }

  function formatRelativeDate(dateInput) {
    const t = dict();
    if (!dateInput) return t.justNow;
    const parsed = new Date(dateInput);
    if (Number.isNaN(parsed.getTime())) return t.justNow;

    const diffSec = Math.max(0, Math.floor((Date.now() - parsed.getTime()) / 1000));
    if (diffSec < 60) return t.justNow;

    const diffMins = Math.floor(diffSec / 60);
    if (diffMins < 60) return t.minsAgo(diffMins);

    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return t.hoursAgo(diffHours);

    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return t.yesterday;
    return t.daysAgo(diffDays);
  }

  function formatFullDate(dateInput) {
    const localeMap = { es: 'es-ES', en: 'en-US', fr: 'fr-FR' };
    const parsed = dateInput ? new Date(dateInput) : new Date();
    if (Number.isNaN(parsed.getTime())) return '';
    return new Intl.DateTimeFormat(localeMap[state.uiLang] || 'es-ES', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(parsed);
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = String(text || '');
    return div.innerHTML;
  }

  function applyTranslations() {
    const t = dict();
    document.documentElement.lang = state.uiLang;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (t[key] && typeof t[key] === 'string') {
        node.textContent = t[key];
      }
    });

    els.searchInput.placeholder = t.searchPlaceholder;
    els.sectionTitle.textContent = t[CATEGORY_KEYS[state.filters.category]] || t.catTop;

    document.querySelectorAll('.lang-pill').forEach((btn) => {
      const isMatch = btn.dataset.uiLang === state.uiLang;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    updateTelemetryUI();
  }

  function updateTelemetryUI() {
    const t = dict();
    if (state.demoMode) {
      els.cacheDot.classList.remove('hit');
      els.cacheStatusText.textContent = t.cacheDemoText;
      els.editionStatusText.textContent = t.editionDemo;
      els.demoBanner.classList.remove('hidden');
    } else if (state.fromCache) {
      els.cacheDot.classList.add('hit');
      els.cacheStatusText.textContent = t.cacheHitText(cacheManager.metrics.creditsSaved);
      els.editionStatusText.textContent = t.editionLive;
      els.demoBanner.classList.add('hidden');
    } else {
      els.cacheDot.classList.remove('hit');
      els.cacheStatusText.textContent = t.cacheNetText(cacheManager.metrics.apiRequests);
      els.editionStatusText.textContent = t.editionLive;
      els.demoBanner.classList.add('hidden');
    }

    const modeLabel = state.demoMode
      ? t.modeDemo
      : state.fromCache
        ? t.modeCache
        : t.modeLive;
    els.resultsMeta.textContent = t.showingArticles(state.articles.length, state.currentPage, modeLabel);
  }

  function renderSkeletons() {
    const count = window.NewsCacheManager.PAGE_SIZE;
    els.newsGrid.innerHTML = Array.from({ length: count })
      .map(
        () => `
        <article class="skeleton-card" aria-hidden="true">
          <div class="skeleton-thumb"></div>
          <div class="skeleton-content">
            <div class="skeleton-line short"></div>
            <div class="skeleton-line title"></div>
            <div class="skeleton-line title"></div>
            <div class="skeleton-line"></div>
            <div class="skeleton-line short"></div>
          </div>
        </article>`
      )
      .join('');
  }

  function normalizeLangCode(lang) {
    if (!lang) return 'es';
    const lower = String(lang).toLowerCase();
    if (lower.startsWith('spanish') || lower === 'es') return 'es';
    if (lower.startsWith('english') || lower === 'en') return 'en';
    if (lower.startsWith('french') || lower === 'fr') return 'fr';
    return lower.slice(0, 2);
  }

  async function localizeArticleSummary(article, targetLang) {
    if (article.translations && article.translations[targetLang]) {
      const variant = article.translations[targetLang];
      return {
        ...article,
        title: variant.title,
        description: variant.description,
        content: variant.content,
        language: targetLang,
        translatedFrom: article.originalLanguage || 'es'
      };
    }

    const sourceCode = normalizeLangCode(article.originalLanguage || article.language);
    if (sourceCode === targetLang) {
      return article;
    }

    const cacheKey = `${article.article_id || article.link}::${targetLang}`;
    if (cardTranslationCache.has(cacheKey)) {
      const cached = cardTranslationCache.get(cacheKey);
      return {
        ...article,
        title: cached.title,
        description: cached.description,
        language: targetLang,
        translatedFrom: sourceCode
      };
    }

    try {
      const params = new URLSearchParams({
        translateOnly: '1',
        targetLang,
        sourceLang: sourceCode,
        title: article.title || '',
        description: article.description || ''
      });
      const resp = await fetch(`/api/article-full?${params.toString()}`);
      if (!resp.ok) return article;
      const data = await resp.json();
      if (data && data.title) {
        const result = { title: data.title, description: data.description || article.description };
        cardTranslationCache.set(cacheKey, result);
        return {
          ...article,
          title: result.title,
          description: result.description,
          language: targetLang,
          translatedFrom: sourceCode
        };
      }
    } catch {
      // Fallback silencioso al idioma original
    }
    return article;
  }

  function renderTicker() {
    const t = dict();
    if (!state.articles.length) {
      els.tickerTrack.textContent = t.tickerDefault;
      return;
    }
    const headlines = state.articles
      .slice(0, 5)
      .map((a) => `${a.source_name || t.unknownSource}: ${a.title}`)
      .join('   ◆   ');
    els.tickerTrack.textContent = headlines;
  }

  function handleNewsImageError(img) {
    const original = img.dataset.originalSrc || '';
    const fallback = img.dataset.fallbackSrc || 'assets/fallback-news.svg';
    if (original && /^https?:\/\//i.test(original) && img.dataset.proxyTried !== '1') {
      img.dataset.proxyTried = '1';
      img.src = `/api/image-proxy?url=${encodeURIComponent(original)}`;
      return;
    }
    if (img.dataset.fallbackTried !== '1') {
      img.dataset.fallbackTried = '1';
      img.src = fallback;
    }
  }

  function setModalHeroImage(url, fallbackUrl) {
    const fallback = fallbackUrl || 'assets/fallback-news.svg';
    els.modalHeroImg.dataset.originalSrc = url && /^https?:\/\//i.test(url) ? url : '';
    els.modalHeroImg.dataset.fallbackSrc = fallback;
    els.modalHeroImg.dataset.proxyTried = '0';
    els.modalHeroImg.dataset.fallbackTried = '0';
    els.modalHeroImg.referrerPolicy = 'no-referrer';
    els.modalHeroImg.onerror = () => handleNewsImageError(els.modalHeroImg);
    els.modalHeroImg.src = url || fallback;
  }

  function renderCards() {
    const t = dict();
    if (!state.articles.length) {
      els.newsGrid.innerHTML = '';
      els.statusAlert.textContent = t.noResults;
      els.statusAlert.classList.remove('hidden');
      return;
    }

    els.statusAlert.classList.add('hidden');
    els.newsGrid.innerHTML = state.articles
      .map((article, idx) => {
        const rawCat = Array.isArray(article.category) ? article.category[0] : article.category || 'top';
        const catLabel = t[CATEGORY_KEYS[rawCat]] || String(rawCat).toUpperCase();
        const sourceName = article.source_name || article.source_id || t.unknownSource;
        const summary = window.NewsCacheManager.truncateToWords(
          article.description || article.title || '',
          20
        );
        const fallbackImg = article.fallback_image || 'assets/fallback-news.svg';
        const imgUrl = article.image_url || fallbackImg;
        const wordsTotal = String(article.description || '').split(/\s+/).filter(Boolean).length;
        const estMinutes = Math.max(2, Math.ceil(wordsTotal / 45));

        return `
          <article class="news-card" data-article-index="${idx}">
            <div class="news-card-inner">
              <div class="card-media">
                <img
                  src="${escapeHtml(imgUrl)}"
                  data-original-src="${escapeHtml(article.image_url || '')}"
                  data-fallback-src="${escapeHtml(fallbackImg)}"
                  alt="${escapeHtml(article.title)}"
                  loading="lazy"
                  referrerpolicy="no-referrer"
                />
                <span class="card-category-tag">${escapeHtml(catLabel)}</span>
              </div>
              <div class="card-body">
                <div class="card-meta-row">
                  <span class="card-source-badge" title="${escapeHtml(sourceName)}">${escapeHtml(sourceName)}</span>
                  <span class="card-date-text">${escapeHtml(formatRelativeDate(article.pubDate))}</span>
                </div>
                <h2 class="card-title">${escapeHtml(article.title)}</h2>
                <p class="card-summary">${escapeHtml(summary)}</p>
                <div class="card-footer">
                  <span class="card-read-time">⏱ ${estMinutes} ${escapeHtml(t.minRead)}</span>
                  <button type="button" class="btn-aurum-card" data-open-index="${idx}">
                    ${escapeHtml(t.readMore)} →
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderPagination() {
    const t = dict();
    const pagesToShow = Math.max(state.currentPage + (state.hasNextPage ? 1 : 0), 1);
    const buttons = [];

    buttons.push(
      `<button type="button" class="pagination-btn" data-page="${state.currentPage - 1}" ${
        state.currentPage <= 1 ? 'disabled' : ''
      }>${escapeHtml(t.prevPage)}</button>`
    );

    const startPage = Math.max(1, state.currentPage - 2);
    const endPage = Math.max(pagesToShow, startPage);

    for (let p = startPage; p <= endPage; p += 1) {
      buttons.push(
        `<button type="button" class="pagination-btn ${
          p === state.currentPage ? 'active' : ''
        }" data-page="${p}" aria-current="${p === state.currentPage ? 'page' : 'false'}">${p}</button>`
      );
    }

    buttons.push(
      `<button type="button" class="pagination-btn" data-page="${state.currentPage + 1}" ${
        !state.hasNextPage ? 'disabled' : ''
      }>${escapeHtml(t.nextPage)}</button>`
    );

    els.paginationContainer.innerHTML = buttons.join('');
  }

  async function loadNews(page = 1, forceRefresh = false) {
    state.currentPage = Math.max(1, page);
    els.statusAlert.classList.add('hidden');
    renderSkeletons();

    const result = await cacheManager.fetchPage(
      state.filters,
      state.currentPage,
      state.uiLang,
      forceRefresh
    );

    state.demoMode = result.demoMode;
    state.fromCache = result.fromCache;
    state.hasNextPage = result.hasNextPage;

    // Localizar tarjetas al idioma de UI activo cuando difiera del artículo
    const localized = await Promise.all(
      result.items.map((item) => localizeArticleSummary(item, state.uiLang))
    );
    state.articles = localized;

    if (result.errorMessage && !result.demoMode && result.items.length === 0) {
      els.statusAlert.textContent = result.errorMessage;
      els.statusAlert.classList.remove('hidden');
    }

    updateTelemetryUI();
    renderTicker();
    renderCards();
    renderPagination();
  }

  /* ==========================================================================
     MODAL DUAL & EXTRACTOR DE ARTÍCULO COMPLETO
     ========================================================================== */

  function switchModalTab(tabName) {
    state.activeModalTab = tabName;
    const isReader = tabName === 'reader';

    els.tabBtnReader.classList.toggle('active', isReader);
    els.tabBtnReader.setAttribute('aria-selected', String(isReader));
    els.tabBtnWebview.classList.toggle('active', !isReader);
    els.tabBtnWebview.setAttribute('aria-selected', String(!isReader));

    els.tabPanelReader.classList.toggle('active', isReader);
    els.tabPanelWebview.classList.toggle('active', !isReader);

    if (!isReader) {
      stopSpeech();
      loadWebViewFrame();
    }
  }

  function loadWebViewFrame() {
    if (!state.activeArticle) return;
    const targetUrl = state.activeArticle.link || 'https://newsdata.io/';
    els.webviewUrlLabel.textContent = targetUrl;
    els.webviewBlockedCard.classList.add('hidden');

    if (state.activeArticle._frameBlocked) {
      els.webviewIframe.src = 'about:blank';
      els.webviewBlockedCard.classList.remove('hidden');
      return;
    }

    els.webviewIframe.src = targetUrl;
  }

  function renderModalMetadata(article, wordCount, readingMinutes) {
    const t = dict();
    const origLang = normalizeLangCode(article.originalLanguage || article.language).toUpperCase();
    const readLang = state.uiLang.toUpperCase();
    const sourceName = article.source_name || article.source_id || t.unknownSource;
    const authorName =
      Array.isArray(article.creator) && article.creator.length
        ? article.creator[0]
        : article.creator || article.author || t.authorFallback;
    const rawCat = Array.isArray(article.category) ? article.category[0] : article.category || 'top';
    const catLabel = t[CATEGORY_KEYS[rawCat]] || rawCat;

    const chips = [
      `📰 ${sourceName}`,
      `✍ ${authorName}`,
      `📅 ${formatFullDate(article.pubDate)}`,
      `🏷 ${catLabel}`,
      `📖 ${wordCount} ${t.wordsLabel} · ${readingMinutes} ${t.minRead}`,
      `🌐 ${t.originalLangLabel}: ${origLang} → ${t.readingLangLabel}: ${readLang}`
    ];

    els.modalMetaGrid.innerHTML = chips
      .map((chip) => `<span class="reader-meta-chip">${escapeHtml(chip)}</span>`)
      .join('');

    els.modalLangBadge.textContent =
      origLang !== readLang ? `${origLang} → ${readLang}` : readLang;
    els.ttsLangNote.textContent = `${t.readingLangLabel}: ${readLang}`;
  }

  function renderTakeaways(article, paragraphs) {
    const t = dict();
    const sourceName = article.source_name || article.source_id || t.unknownSource;
    const firstFact = paragraphs[0] || article.description || article.title;
    const secondContext = paragraphs[1] || article.description || article.title;

    els.modalTakeawaysList.innerHTML = `
      <li><strong>${escapeHtml(t.takeawayFact)}:</strong> ${escapeHtml(
        window.NewsCacheManager.truncateToWords(firstFact, 28)
      )}</li>
      <li><strong>${escapeHtml(t.takeawayContext)}:</strong> ${escapeHtml(
        window.NewsCacheManager.truncateToWords(secondContext, 28)
      )}</li>
      <li><strong>${escapeHtml(t.takeawaySource)}:</strong> ${escapeHtml(sourceName)} (${escapeHtml(
        formatRelativeDate(article.pubDate)
      )})</li>
    `;
  }

  function renderModalParagraphs(paragraphs) {
    els.modalBodyParagraphs.innerHTML = paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join('');
  }

  async function openArticleModal(index) {
    const baseArticle = state.articles[index];
    if (!baseArticle) return;

    stopSpeech();
    state.activeArticle = { ...baseArticle, _frameBlocked: false };
    const officialUrl = baseArticle.link || 'https://newsdata.io/';

    // Configurar enlaces oficiales y botones de difusión
    els.modalOfficialLink.href = officialUrl;
    els.modalBottomOfficialLink.href = officialUrl;
    els.webviewOfficialLink.href = officialUrl;
    els.webviewBlockedSourceLink.href = officialUrl;
    els.webviewUrlLabel.textContent = officialUrl;
    els.webviewIframe.src = 'about:blank';

    const shareText = encodeURIComponent(`${baseArticle.title} — AURUM NEWS`);
    const shareUrl = encodeURIComponent(officialUrl);
    els.shareWhatsapp.href = `https://wa.me/?text=${shareText}%20${shareUrl}`;
    els.shareX.href = `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`;

    setModalHeroImage(baseArticle.image_url, baseArticle.fallback_image);
    els.modalHeroImg.alt = baseArticle.title;

    els.modalTitle.textContent = baseArticle.title;
    switchModalTab('reader');
    els.modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // Si es artículo demo con párrafos curados
    if (baseArticle.isDemo && Array.isArray(baseArticle.content)) {
      const variant = baseArticle.translations?.[state.uiLang];
      const paragraphs = variant?.content || baseArticle.content;
      const wordCount = paragraphs.join(' ').split(/\s+/).filter(Boolean).length;
      const readMins = Math.max(1, Math.ceil(wordCount / 200));

      state.activeArticleParagraphs = paragraphs;
      els.modalBodyLoading.classList.add('hidden');
      renderModalMetadata(baseArticle, wordCount, readMins);
      renderTakeaways(baseArticle, paragraphs);
      renderModalParagraphs(paragraphs);
      return;
    }

    // Extraer contenido completo desde el servidor (/api/article-full)
    els.modalBodyLoading.classList.remove('hidden');
    els.modalBodyParagraphs.innerHTML = '';

    let extracted = null;
    try {
      const params = new URLSearchParams({
        url: officialUrl,
        targetLang: state.uiLang,
        sourceLang: normalizeLangCode(baseArticle.originalLanguage || baseArticle.language)
      });
      const resp = await fetch(`/api/article-full?${params.toString()}`);
      if (resp.ok) {
        extracted = await resp.json();
      }
    } catch {
      extracted = null;
    }

    els.modalBodyLoading.classList.add('hidden');

    if (extracted && extracted.frameBlocked) {
      state.activeArticle._frameBlocked = true;
    }
    if (
      extracted &&
      extracted.image &&
      (!baseArticle.image_url || els.modalHeroImg.dataset.fallbackTried === '1')
    ) {
      setModalHeroImage(extracted.image, baseArticle.fallback_image);
    }

    let paragraphs = [];
    if (extracted && Array.isArray(extracted.paragraphs) && extracted.paragraphs.length > 0) {
      paragraphs = extracted.paragraphs;
      if (extracted.title) {
        els.modalTitle.textContent = extracted.title;
      }
      if (extracted.author && !baseArticle.creator) {
        state.activeArticle.author = extracted.author;
      }
    } else {
      const fallbackText = baseArticle.content || baseArticle.description || baseArticle.title;
      paragraphs = [fallbackText, dict().fallbackBodyNote].filter(Boolean);
    }

    const wordCount = paragraphs.join(' ').split(/\s+/).filter(Boolean).length;
    const readMins = Math.max(1, Math.ceil(wordCount / 200));

    state.activeArticleParagraphs = paragraphs;
    renderModalMetadata(state.activeArticle, wordCount, readMins);
    renderTakeaways(state.activeArticle, paragraphs);
    renderModalParagraphs(paragraphs);
  }

  function closeArticleModal() {
    stopSpeech();
    els.modal.classList.add('hidden');
    els.webviewIframe.src = 'about:blank';
    document.body.style.overflow = '';
    state.activeArticle = null;
    state.activeArticleParagraphs = [];
  }

  /* ==========================================================================
     MOTOR DE NARRACIÓN POR VOZ (TTS - WEB SPEECH API - ESTÁNDAR JPV PRO)
     ========================================================================== */

  function refreshVoices() {
    if (!('speechSynthesis' in window)) return;
    state.tts.voices = window.speechSynthesis.getVoices() || [];
  }

  function pickVoiceForLang(langCode) {
    const voices = state.tts.voices.length ? state.tts.voices : window.speechSynthesis.getVoices() || [];
    const targetPrefix = langCode === 'en' ? 'en' : langCode === 'fr' ? 'fr' : 'es';
    const preferredLocales =
      targetPrefix === 'es'
        ? ['es-es', 'es-mx', 'es-us', 'es']
        : targetPrefix === 'en'
          ? ['en-us', 'en-gb', 'en']
          : ['fr-fr', 'fr-ca', 'fr'];

    for (const loc of preferredLocales) {
      const found = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(loc));
      if (found) return found;
    }
    return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(targetPrefix)) || null;
  }

  function buildSpeechChunks(text) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    const sentences = clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [clean];
    const chunks = [];
    let buffer = '';

    for (const sentence of sentences) {
      if ((buffer + ' ' + sentence).trim().length > 210 && buffer) {
        chunks.push(buffer.trim());
        buffer = sentence;
      } else {
        buffer = `${buffer} ${sentence}`;
      }
    }
    if (buffer.trim()) chunks.push(buffer.trim());
    return chunks;
  }

  function updateTtsControlsUI(statusKey) {
    const t = dict();
    els.ttsStateText.textContent = t[statusKey] || t.ttsReady;
    els.ttsWaveDot.classList.toggle('speaking', state.tts.isSpeaking && !state.tts.isPaused);

    els.ttsPlayBtn.disabled = state.tts.isSpeaking && !state.tts.isPaused;
    els.ttsPauseBtn.disabled = !state.tts.isSpeaking || state.tts.isPaused;
    els.ttsResumeBtn.disabled = !state.tts.isPaused;
    els.ttsStopBtn.disabled = !state.tts.isSpeaking && !state.tts.isPaused;
  }

  function speakNextChunk() {
    if (!state.tts.isSpeaking || state.tts.isPaused) return;
    if (state.tts.chunkIndex >= state.tts.chunks.length) {
      stopSpeech('ttsReady');
      return;
    }

    const utterance = new SpeechSynthesisUtterance(state.tts.chunks[state.tts.chunkIndex]);
    const langTagMap = { es: 'es-ES', en: 'en-US', fr: 'fr-FR' };
    utterance.lang = langTagMap[state.uiLang] || 'es-ES';

    const selectedVoice = pickVoiceForLang(state.uiLang);
    if (selectedVoice) {
      utterance.voice = selectedVoice;
      utterance.lang = selectedVoice.lang;
    }

    utterance.volume = state.tts.volume;
    utterance.rate = 1.0;

    utterance.onend = () => {
      if (!state.tts.isSpeaking || state.tts.isPaused) return;
      state.tts.chunkIndex += 1;
      speakNextChunk();
    };

    utterance.onerror = () => {
      stopSpeech('ttsStopped');
    };

    window.speechSynthesis.speak(utterance);
  }

  function startSpeech() {
    if (!('speechSynthesis' in window)) {
      els.ttsStateText.textContent = dict().ttsUnsupported;
      return;
    }
    if (!state.activeArticle) return;

    window.speechSynthesis.cancel();
    const fullText = [els.modalTitle.textContent, ...state.activeArticleParagraphs].join('. ');
    state.tts.chunks = buildSpeechChunks(fullText);
    state.tts.chunkIndex = 0;
    state.tts.isSpeaking = true;
    state.tts.isPaused = false;

    updateTtsControlsUI('ttsSpeaking');
    speakNextChunk();
  }

  function pauseSpeech() {
    if (!('speechSynthesis' in window) || !state.tts.isSpeaking) return;
    window.speechSynthesis.pause();
    state.tts.isPaused = true;
    updateTtsControlsUI('ttsPaused');
  }

  function resumeSpeech() {
    if (!('speechSynthesis' in window) || !state.tts.isPaused) return;
    window.speechSynthesis.resume();
    state.tts.isPaused = false;
    updateTtsControlsUI('ttsSpeaking');
  }

  function stopSpeech(statusKey = 'ttsReady') {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    state.tts.isSpeaking = false;
    state.tts.isPaused = false;
    state.tts.chunkIndex = 0;
    updateTtsControlsUI(statusKey);
  }

  function setTtsVolume(percent) {
    const clamped = Math.max(0, Math.min(100, Number(percent) || 0));
    state.tts.volume = clamped / 100;
    els.ttsVolSlider.value = String(clamped);
    els.ttsVolBadge.textContent = `${clamped}%`;
    els.ttsVolIcon.textContent = clamped === 0 ? '🔇' : clamped < 45 ? '🔉' : '🔊';
  }

  /* ==========================================================================
     EVENT LISTENERS
     ========================================================================== */

  function bindEvents() {
    let searchTimer = null;

    els.searchInput.addEventListener('input', () => {
      const val = els.searchInput.value;
      els.clearSearchBtn.classList.toggle('hidden', val.length === 0);
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.filters.q = val.trim();
        loadNews(1);
      }, 400);
    });

    els.clearSearchBtn.addEventListener('click', () => {
      els.searchInput.value = '';
      els.clearSearchBtn.classList.add('hidden');
      state.filters.q = '';
      loadNews(1);
    });

    els.countrySelect.addEventListener('change', () => {
      state.filters.country = els.countrySelect.value;
      loadNews(1);
    });

    els.newsLangSelect.addEventListener('change', () => {
      state.filters.language = els.newsLangSelect.value;
      loadNews(1);
    });

    els.imageOnlyToggle.addEventListener('change', () => {
      state.filters.image = els.imageOnlyToggle.checked;
      loadNews(1);
    });

    els.themeToggleBtn.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    els.hamburgerBtn.addEventListener('click', () => {
      const isOpen = els.filtersDrawer.classList.toggle('open');
      els.hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    document.querySelectorAll('.lang-pill').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const nextLang = btn.dataset.uiLang;
        if (!nextLang || nextLang === state.uiLang) return;

        stopSpeech();
        state.uiLang = nextLang;
        localStorage.setItem('aurum_ui_lang', nextLang);
        applyTranslations();

        // Re-localizar noticias visibles (y recargar modal si está abierto)
        const activeIndex = state.activeArticle
          ? state.articles.findIndex(
              (a) =>
                (a.article_id || a.link) ===
                (state.activeArticle.article_id || state.activeArticle.link)
            )
          : -1;

        await loadNews(state.currentPage);
        if (activeIndex >= 0 && !els.modal.classList.contains('hidden')) {
          openArticleModal(activeIndex);
        }
      });
    });

    els.categoriesBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.category-chip');
      if (!btn) return;
      document.querySelectorAll('.category-chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      state.filters.category = btn.dataset.category || 'top';
      applyTranslations();
      loadNews(1);
    });

    els.refreshBtn.addEventListener('click', () => {
      loadNews(state.currentPage, true);
    });

    els.newsGrid.addEventListener(
      'error',
      (e) => {
        const img = e.target;
        if (!img || img.tagName !== 'IMG') return;
        handleNewsImageError(img);
      },
      true
    );

    els.newsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-index]');
      if (btn) {
        openArticleModal(Number(btn.dataset.openIndex));
        return;
      }
      const card = e.target.closest('.news-card');
      if (card) {
        openArticleModal(Number(card.dataset.articleIndex));
      }
    });

    els.paginationContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-page]');
      if (!btn || btn.disabled) return;
      const targetPage = Number(btn.dataset.page);
      if (targetPage >= 1) {
        loadNews(targetPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    // Modal & Tabs
    els.modalCloseBtn.addEventListener('click', closeArticleModal);
    els.webviewCloseBtn.addEventListener('click', closeArticleModal);
    els.modal.addEventListener('click', (e) => {
      if (e.target === els.modal) closeArticleModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.modal.classList.contains('hidden')) {
        closeArticleModal();
      }
    });

    els.tabBtnReader.addEventListener('click', () => switchModalTab('reader'));
    els.tabBtnWebview.addEventListener('click', () => switchModalTab('webview'));
    els.webviewBackReaderBtn.addEventListener('click', () => switchModalTab('reader'));
    els.webviewReloadBtn.addEventListener('click', loadWebViewFrame);

    // Compartir y copiar enlace
    els.shareNativeBtn.addEventListener('click', async () => {
      if (!state.activeArticle) return;
      if (navigator.share) {
        try {
          await navigator.share({
            title: els.modalTitle.textContent,
            url: state.activeArticle.link
          });
        } catch {
          // Usuario canceló compartir
        }
      } else {
        els.copyLinkBtn.click();
      }
    });

    els.copyLinkBtn.addEventListener('click', async () => {
      if (!state.activeArticle) return;
      const originalText = dict().copyLink;
      try {
        await navigator.clipboard.writeText(state.activeArticle.link || window.location.href);
        els.copyLinkBtn.textContent = dict().copiedLink;
        setTimeout(() => {
          els.copyLinkBtn.textContent = originalText;
        }, 1800);
      } catch {
        // Ignorar si clipboard no está disponible
      }
    });

    // TTS Controls
    els.ttsPlayBtn.addEventListener('click', startSpeech);
    els.ttsPauseBtn.addEventListener('click', pauseSpeech);
    els.ttsResumeBtn.addEventListener('click', resumeSpeech);
    els.ttsStopBtn.addEventListener('click', () => stopSpeech('ttsStopped'));

    els.ttsVolSlider.addEventListener('input', (e) => setTtsVolume(e.target.value));
    els.ttsVolDown.addEventListener('click', () =>
      setTtsVolume(Number(els.ttsVolSlider.value) - 10)
    );
    els.ttsVolUp.addEventListener('click', () =>
      setTtsVolume(Number(els.ttsVolSlider.value) + 10)
    );

    if ('speechSynthesis' in window) {
      refreshVoices();
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  // Arranque
  applyTheme(state.theme);
  setTtsVolume(90);
  applyTranslations();
  bindEvents();
  loadNews(1);
})();
