# AURUM NEWS — The Gold Standard in Global Journalism

Portal de noticias de estética **Gold Editorial**, construido con **Node.js / Express** para ejecución local, **Vercel Serverless Functions** para producción y **Vanilla JS ES6+ Modular** en el frontend, integrado de forma segura con la API de **NewsData.io**, caché inteligente de 15 minutos, paginación de 16 tarjetas simétricas, internacionalización (`ES` / `EN` / `FR`) y narración por voz (Web Speech API - Estándar JPV Pro).

- **Autoría Oficial:** Ing. Juancito Peña Vizcaíno (Data Analyst, Full Stack Dev & I+D+i)
- **Carpeta del proyecto:** `portal-noticias-gold`

---

## Tabla de Contenidos

1. [Resumen de Pasos Realizados en la Construcción](#1-resumen-de-pasos-realizados-en-la-construcción)
2. [Enlaces Oficiales de Instalación y Referencia](#2-enlaces-oficiales-de-instalación-y-referencia)
3. [Requisitos Previos e Instalación Paso a Paso](#3-requisitos-previos-e-instalación-paso-a-paso)
4. [Configuración y Variables de Entorno](#4-configuración-y-variables-de-entorno)
5. [Arquitectura y Estructura de Archivos](#5-arquitectura-y-estructura-de-archivos)
6. [Documentación de API y Endpoints](#6-documentación-de-api-y-endpoints)
7. [Características Técnicas del Frontend y UX](#7-características-técnicas-del-frontend-y-ux)
8. [Pruebas y Verificación de Funcionamiento](#8-pruebas-y-verificación-de-funcionamiento)
9. [Subir a GitHub y Desplegar en Vercel](#9-subir-a-github-y-desplegar-en-vercel)

---

## 1. Resumen de Pasos Realizados en la Construcción

Durante la creación completa del proyecto se ejecutaron los siguientes pasos técnicos de forma ordenada:

1. **Preparación del entorno y herramientas**:
   - Se verificó la disponibilidad de **Node.js LTS**, **npm** y **Git** en Windows.
   - Se creó el proyecto en `portal-noticias-gold/` con `package.json` (`express` y `dotenv`), `.gitignore` (protegiendo `.env` y `node_modules/`), `.env.example`, `.env` local y el lanzador Windows `INICIAR_PORTAL_NOTICIAS.bat`.
2. **Diseño del Backend Híbrido (Express + Vercel Serverless)**:
   - Se implementó `server.js` para servir `public/`, exponer `/api/health`, actuar como proxy seguro `/api/news` hacia NewsData.io (`/api/1/latest`) ocultando `NEWSDATA_API_KEY`, cachear respuestas en RAM con TTL de 15 minutos y exponer `/api/article-full` para extraer contenido editorial limpio y traducirlo al vuelo cuando el idioma de lectura difiera.
   - Se crearon las funciones serverless equivalentes en `api/news.js` y `api/article-full.js` con cabeceras Edge Cache (`s-maxage=600` y `s-maxage=900`) y las reglas de enrutamiento en `vercel.json`.
3. **Creación de Identidad Visual Vectorial (SVGs)**:
   - Se diseñaron `public/assets/favicon.svg`, `public/assets/logo.svg` y `public/assets/fallback-news.svg` en paleta Gold Editorial (`#D4AF37`, `#F5C518`, `#0B0D10`).
4. **Construcción del Sistema de Diseño Gold Editorial (`public/css/styles.css`)**:
   - Se implementó Modo Oscuro predeterminado (`#0B0D10`, `#14181F`, `#1A1F29`) y Modo Claro (`#F4F6F9`, `#FFFFFF`) con cumplimiento WCAG 2.2 AAA y diseño responsive desde `320px` hasta 4K.
   - Se diseñaron las tarjetas simétricas (`PAGE_SIZE = 16`) con bordes dorados animados, imagen `16:10`, título truncado de forma uniforme, resumen de 20 palabras y pie de card anclado al fondo (`margin-top: auto`).
5. **Lógica Modular Frontend (`public/js/`)**:
   - `mockData.js`: catálogo curado completo en las 8 categorías (`top`, `business`, `technology`, `science`, `health`, `sports`, `entertainment`, `world`) con variantes en `es`, `en` y `fr` para Modo Demostración o fallback ante cuota `429`.
   - `cacheManager.js`: clase `NewsCacheManager` con algoritmo de acumulación continua mediante `nextPage` (hasta 5 intentos para reunir 16 noticias únicas), deduplicación por `article_id`/`link`, caché RAM + `sessionStorage` (TTL 15 min) y `truncateToWords(text, 20)`.
   - `app.js`: controlador de interfaz, búsqueda con debounce de 400ms, filtros reactivos, internacionalización completa (`ES`, `EN`, `FR`), modal dual (*Noticia Completa* + *Vista Web*), consola de voz TTS (Estándar JPV Pro) y sección de autoría JPV.
6. **Validación técnica**:
   - Se validó la sintaxis de todos los archivos JS (`node --check`), la instalación de dependencias (`npm install`) y la respuesta HTTP de los endpoints locales (`/api/health`, `/api/news`, `/api/article-full`, `/`).

---

## 2. Enlaces Oficiales de Instalación y Referencia

| Herramienta / Servicio | Enlace Oficial | Propósito |
| :--- | :--- | :--- |
| **NewsData.io (Inicio)** | https://newsdata.io/ | Proveedor de noticias globales en tiempo real |
| **NewsData.io (Dashboard / API Key)** | https://newsdata.io/dashboard | Registro y obtención de `NEWSDATA_API_KEY` |
| **Node.js (LTS)** | https://nodejs.org/ | Entorno de ejecución JavaScript del servidor |
| **Express.js** | https://expressjs.com/ | Framework web para el servidor local y proxy |
| **Git** | https://git-scm.com/ | Control de versiones local |
| **GitHub** | https://github.com/ | Repositorio remoto del código fuente |
| **Vercel** | https://vercel.com/ | Hosting y Serverless Functions en producción |
| **Documentación de Vercel** | https://vercel.com/docs | Referencia oficial de despliegue y variables |

---

## 3. Requisitos Previos e Instalación Paso a Paso

### 3.1. Verificar herramientas instaladas

Abre una terminal (CMD, PowerShell o la terminal integrada de Visual Studio Code) y comprueba las versiones:

```bash
node -v
npm -v
git --version
```

Si alguno no aparece, descárgalo desde los enlaces oficiales de la sección 2 (recomendado **Node.js LTS >= 18**).

### 3.2. Instalar dependencias del proyecto

Sitúate dentro de la carpeta `portal-noticias-gold` y ejecuta:

```bash
npm install
```

> **Tip Windows PowerShell:** Si PowerShell bloquea `npm.ps1` por política de ejecución, usa `npm.cmd install` o ejecuta desde **CMD**.

*(Si inicias un proyecto desde cero manualmente: `npm init -y` y luego `npm install express dotenv`).*

### 3.3. Configurar `.env`

Crea o edita el archivo `.env` en la raíz de `portal-noticias-gold` usando `.env.example` como base:

```env
NEWSDATA_API_KEY=tu_clave_real_de_newsdata
PORT=3000
```

> **Nota:** Si modificas `NEWSDATA_API_KEY` o `PORT` mientras el servidor está corriendo, guarda el archivo y reinicia el servidor para aplicar los cambios. Si dejas `tu_clave_aqui` o vacío, la aplicación operará automáticamente en **Modo Demostración** con el catálogo local `mockData.js`.

### 3.4. Arrancar el servidor local

- **Opción A (Terminal):**
  ```bash
  node server.js
  ```
- **Opción B (npm):**
  ```bash
  npm start
  ```
- **Opción C (Windows 1-clic):** Haz doble clic en `INICIAR_PORTAL_NOTICIAS.bat`.

Abre en tu navegador: `http://localhost:3000`.

---

## 4. Configuración y Variables de Entorno

| Variable | Obligatoria | Valor por defecto | Descripción |
| :--- | :--- | :--- | :--- |
| `NEWSDATA_API_KEY` | Sí (para noticias en vivo) | `tu_clave_aqui` (activa Modo Demo) | Clave secreta obtenida en [NewsData.io Dashboard](https://newsdata.io/dashboard). Se lee exclusivamente en backend (`server.js` y `api/news.js`). |
| `PORT` | No | `3000` | Puerto HTTP utilizado por `server.js` en entorno local. |

### Seguridad de credenciales

- `.env` y `node_modules/` están incluidos en `.gitignore`.
- `.env.example` **solo** contiene marcadores de ejemplo sin secretos reales.
- Nunca expongas `NEWSDATA_API_KEY` en `public/` ni la subas a GitHub.

---

## 5. Arquitectura y Estructura de Archivos

```text
portal-noticias-gold/
├── .env                        # Variables locales privadas (NEWSDATA_API_KEY, PORT)
├── .env.example                # Plantilla pública sin secretos
├── .gitignore                  # Protege .env y node_modules
├── INICIAR_PORTAL_NOTICIAS.bat # Script 1-clic para arrancar en Windows
├── package.json                # Dependencias (express, dotenv) y scripts
├── README.md                   # Documentación técnica completa
├── server.js                   # Servidor Express, proxy /api/news y extractor /api/article-full
├── vercel.json                 # Configuración de despliegue y rewrites para Vercel
├── api/
│   ├── news.js                 # Vercel Serverless Function: Proxy NewsData.io + /api/health
│   └── article-full.js         # Vercel Serverless Function: Extractor HTML + traducción
└── public/
    ├── index.html              # Frontend semántico, modal dual, i18n y footer JPV
    ├── assets/
    │   ├── favicon.svg         # Favicon monograma dorado
    │   ├── logo.svg            # Emblema institucional AURUM NEWS
    │   └── fallback-news.svg   # Imagen vectorial de respaldo
    ├── css/
    │   └── styles.css          # Design System Gold Editorial, bordes animados, cards y TTS
    └── js/
        ├── app.js              # Controlador principal, DOM, i18n (ES/EN/FR) y motor TTS
        ├── cacheManager.js     # Gestor de caché (TTL 15 min) y paginador de 16 noticias
        └── mockData.js         # Catálogo curado multilenguaje para modo demostración
```

---

## 6. Documentación de API y Endpoints

### 6.1. API Externa Consumida (Proxy Server-Side)

- **Proveedor:** NewsData.io
- **Endpoint Upstream:** `https://newsdata.io/api/1/latest`
- **Autenticación:** Parámetro `apikey` inyectado en el servidor desde `process.env.NEWSDATA_API_KEY`.
- **Límite del plan gratuito:** Máximo 10 artículos por petición paginados mediante cursor `nextPage` (el frontend acumula automáticamente hasta completar `16` tarjetas por página).

---

### 6.2. `GET /api/health`

Verifica que el backend está activo y si la `NEWSDATA_API_KEY` está configurada.

*(En Vercel se resuelve mediante rewrite hacia `/api/news?health=1`).*

**Ejemplo de respuesta (`200 OK`):**

```json
{
  "status": "ok",
  "service": "AURUM NEWS API",
  "apiKeyConfigured": false,
  "demoMode": true,
  "environment": "local-express",
  "timestamp": "2026-11-30T15:50:00.000Z"
}
```

---

### 6.3. `GET /api/news`

Proxy seguro hacia `https://newsdata.io/api/1/latest` con caché en memoria (local: 15 min TTL; Vercel: `Cache-Control: s-maxage=600, stale-while-revalidate=300`).

**Query Params soportados:**

| Parámetro | Tipo | Ejemplo | Descripción |
| :--- | :--- | :--- | :--- |
| `category` | string | `top`, `business`, `technology`, `science`, `health`, `sports`, `entertainment`, `world` | Categoría editorial |
| `q` | string | `inteligencia artificial` | Búsqueda por palabra clave |
| `country` | string | `es`, `mx`, `us`, `co`, `ar`, `all` | Código ISO de país (`all` omite el filtro) |
| `language` | string | `es`, `en`, `fr`, `all` | Idioma de las noticias (`all` omite el filtro) |
| `image` | string | `1` | Filtra noticias con imagen (`1` = solo con foto) |
| `page` | string | `173298...` | Cursor `nextPage` devuelto por NewsData.io |

**Códigos de respuesta manejados:**

| HTTP Status | Significado | Comportamiento |
| :--- | :--- | :--- |
| `200` | Éxito o Modo Demo | Devuelve `{ status: "success", results: [...], nextPage, cached }` o `{ status: "demo", demo: true, results: [] }` si no hay API Key |
| `401` / `403` | API Key inválida o no autorizada | JSON con mensaje amigable de credencial inválida |
| `422` | Parámetros inválidos | JSON indicando ajuste en filtros/consulta |
| `429` | Cuota diaria/por minuto agotada | JSON con aviso de límite; el frontend activa fallback automático a `mockData.js` |
| `500` / `504` | Error interno o timeout upstream | JSON descriptivo controlado sin tumbar el servidor |

---

### 6.4. `GET /api/article-full`

Extrae en el servidor el contenido editorial completo de la URL original de una noticia, eliminando scripts, estilos, anuncios y banners, y opcionalmente traduce titular, descripción y párrafos al idioma de lectura seleccionado (`es`, `en`, `fr`).

*(En Vercel incluye `Cache-Control: s-maxage=900, stale-while-revalidate=300`).*

**Query Params soportados:**

| Parámetro | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `url` | string (URL http/https) | Sí (salvo `translateOnly=1`) | URL del artículo original a extraer |
| `targetLang` | `es` \| `en` \| `fr` | No | Idioma destino deseado en pantalla y TTS |
| `sourceLang` | string | No | Idioma origen del artículo |
| `translateOnly` | `1` | No | Traduce `title` y `description` enviadas por query sin hacer scraping |
| `title` / `description` | string | No | Textos base usados junto a `translateOnly=1` |

**Ejemplo de respuesta (`200 OK`):**

```json
{
  "status": "ok",
  "url": "https://ejemplo.com/articulo",
  "title": "Titular de la noticia",
  "author": "Redacción Económica",
  "image": "https://ejemplo.com/imagen.jpg",
  "paragraphs": [
    "Primer párrafo editorial limpio...",
    "Segundo párrafo con contexto completo..."
  ],
  "wordCount": 340,
  "readingTimeMinutes": 2,
  "sourceLanguage": "en",
  "targetLanguage": "es",
  "translated": true
}
```

---

## 7. Características Técnicas del Frontend y UX

- **Estética Gold Editorial & Accesibilidad WCAG 2.2 AAA:**
  - Paleta metálica (`#D4AF37`, `#F5C518`, `#B8860B`), Modo Oscuro predeterminado (`#0B0D10`, `#14181F`, `#1A1F29`) y Modo Claro (`#F4F6F9`, `#FFFFFF`) con persistencia en `localStorage` (`aurum_theme`).
  - Tipografías: `Cinzel`, `Playfair Display`, `Montserrat` y `JetBrains Mono`.
- **Tarjetas Simétricas (`PAGE_SIZE = 16`):**
  - Grid responsive (`repeat(auto-fill, minmax(min(100%, 300px), 1fr))`), borde dorado animado sutil, imagen `16:10` con fallback a `assets/fallback-news.svg`, resumen estricto de máximo 20 palabras (`NewsCacheManager.truncateToWords`) y footer anclado al piso (`margin-top: auto`).
- **Caché y Acumulación (`NewsCacheManager`):**
  - `Map` en RAM + `sessionStorage` con `CACHE_TTL_MS = 15 * 60 * 1000`.
  - Acumula hasta 16 artículos únicos por página realizando un máximo de 5 peticiones sucesivas con `nextPage`.
- **Internacionalización (`ES`, `EN`, `FR`) + Motor TTS (Web Speech API - Estándar JPV Pro):**
  - Cambio instantáneo de toda la UI, categorías, fechas relativas y lectura de artículos entre Español Castellano, Inglés y Francés.
  - Narrador por voz con selección automática de voz acorde al idioma activo, fragmentación natural por oraciones, ecualizador `.audio-wave-dot` y consola táctil de volumen (`[-]` / slider / `[+]`).
- **Modal Dual:**
  - Pestaña *Noticia Completa* (hero, metadatos, Key Takeaways, cuerpo completo, TTS, compartir por WhatsApp / X / WebShare / Copiar enlace) y pestaña *Vista Web (WebView)* con `iframe` sandboxed y pantalla de cortesía ante bloqueos `X-Frame-Options` / CSP.
- **Autoría Oficial JPV:** Sección completa con biografía del Ing. Juancito Peña Vizcaíno, avatar oficial, badges de rol, stack Devicon, tarjeta Neo-Brutalista de YouTube (`@JuancitoDevV`) y footer institucional con retorno al inicio.

---

## 8. Pruebas y Verificación de Funcionamiento

1. **Verificación de endpoints en navegador o PowerShell:**
   - `http://localhost:3000/api/health` -> debe devolver JSON con `"status": "ok"`.
   - `http://localhost:3000/api/news?category=top` -> debe devolver noticias reales (con API Key) o `"status": "demo"` (sin API Key).
2. **Revisión visual y funcional en `http://localhost:3000`:**
   - Comprobar **16 tarjetas por página**, bordes animados dorados, párrafos legibles y botones inferiores ("Leer más") alineados al mismo nivel en toda la cuadrícula.
   - Probar paginación y cambio entre categorías verificando en el ticker que las visitas repetidas usan la caché (`0` créditos consumidos).
   - Alternar entre `ES`, `EN` y `FR` y comprobar la actualización de la UI, textos de noticias y narración por voz (TTS).
   - Abrir el modal, probar *Noticia Completa*, *Vista Web (WebView)*, el botón *"Ir a la fuente oficial"* alineado y el cierre mediante botón `Cerrar`, clic fuera del modal y tecla `ESC`.
   - Verificar responsive en escritorio y móvil (`320px` sin scroll horizontal).

---

## 9. Subir a GitHub y Desplegar en Vercel

### 9.1. Subir el código a GitHub

1. Confirma que `.env` y `node_modules/` están listados en `.gitignore`.
2. Crea un repositorio vacío en [GitHub](https://github.com/) (por ejemplo `portal-noticias-gold`).
3. Ejecuta en la terminal dentro de `portal-noticias-gold`:

```bash
git init
git add .
git commit -m "feat: portal AURUM NEWS inicial"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/portal-noticias-gold.git
git push -u origin main
```

### 9.2. Desplegar en Vercel

1. Inicia sesión en [Vercel](https://vercel.com/) con tu cuenta de GitHub.
2. Haz clic en **Add New... -> Project** y selecciona tu repositorio `portal-noticias-gold`.
3. En **Environment Variables**, añade:
   - **Name / Key:** `NEWSDATA_API_KEY`
   - **Value:** tu API Key real de [NewsData.io Dashboard](https://newsdata.io/dashboard)
4. Haz clic en **Deploy**.
5. Si actualizas o cambias tu `NEWSDATA_API_KEY` en el futuro: ve a **Settings -> Environment Variables**, edita el valor, guarda y ejecuta **Deployments -> Redeploy**.
