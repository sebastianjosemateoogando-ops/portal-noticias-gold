/**
 * AURUM NEWS - Servidor Local Express
 * Sirve el frontend estático desde public/ y reutiliza los handlers serverless
 * /api/news, /api/health y /api/article-full manteniendo paridad con Vercel.
 */

require('dotenv').config();

const path = require('node:path');
const express = require('express');
const newsHandler = require('./api/news');
const articleFullHandler = require('./api/article-full');
const imageProxyHandler = require('./api/image-proxy');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// Seguridad básica y parsing JSON
app.disable('x-powered-by');
app.use(express.json());

// Servir archivos estáticos desde public/
app.use(express.static(PUBLIC_DIR));

// Endpoints API (idénticos a los de Vercel Serverless)
app.get('/api/health', (req, res) => {
  req.query.health = '1';
  return newsHandler(req, res);
});

app.get('/api/news', newsHandler);
app.get('/api/article-full', articleFullHandler);
app.get('/api/image-proxy', imageProxyHandler);

// Fallback hacia index.html para la raíz o rutas del frontend
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ status: 'error', message: 'Endpoint no encontrado.' });
  }
  return res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, () => {
  const hasKey =
    Boolean(process.env.NEWSDATA_API_KEY) &&
    process.env.NEWSDATA_API_KEY.trim() !== 'tu_clave_aqui';

  console.log('====================================================================');
  console.log('  AURUM NEWS - The Gold Standard in Global Journalism');
  console.log(`  Servidor activo en: http://localhost:${PORT}`);
  console.log(`  Health check:       http://localhost:${PORT}/api/health`);
  console.log(
    `  Modo operativo:     ${
      hasKey
        ? 'PRODUCCIÓN LOCAL (NewsData.io API Key detectada)'
        : 'MODO DEMOSTRACIÓN (Sin NEWSDATA_API_KEY en .env)'
    }`
  );
  console.log('====================================================================');
});
