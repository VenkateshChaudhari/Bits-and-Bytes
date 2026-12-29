import fs from 'node:fs/promises';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './db.js';
import quotesRouter from './routes/quotes.js';
import applicationsRouter from './routes/applications.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST || '0.0.0.0';

// Trust the first reverse proxy hop (required on Railway so express-rate-limit uses real client IPs)
app.set('trust proxy', 1);

// Normalize CLIENT_URL (supports comma-separated origins and strips trailing slashes)
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

// Allow requests only from the configured frontend origin(s)
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow server-to-server requests (e.g., Railway health checks, curl) with no Origin header
      if (!origin || allowedOrigins.includes(origin.replace(/\/+$/, ''))) {
        return callback(null, true);
      }
      console.warn(`Blocked CORS origin: ${origin} (allowed: ${allowedOrigins.join(', ')})`);
      return callback(null, false);
    },
  })
);

// Parse JSON request bodies with a sensible 100kb limit
app.use(express.json({ limit: '100kb' }));

// Health check confirming both Express and PostgreSQL are reachable
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.status(200).json({
      status: 'ok',
      database: 'connected',
    });
  } catch (err) {
    console.error('Health check failed:', err.message);
    return res.status(500).json({
      status: 'error',
      database: 'disconnected',
      error: 'Unable to reach the database.',
    });
  }
});

// Mount form API routes
app.use('/api/quotes', quotesRouter);
app.use('/api/applications', applicationsRouter);

// Centralized 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

// Centralized 500 error handler (also handles malformed JSON payloads cleanly)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON payload.' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request payload is too large (max 100kb).' });
  }
  console.error('Server error:', err);
  return res.status(500).json({ error: 'An unexpected server error occurred.' });
});

async function ensureSchema() {
  if (!process.env.DATABASE_URL) {
    console.warn('Warning: DATABASE_URL is not set; skipping schema initialization.');
    return;
  }
  try {
    const schemaUrl = new URL('./schema.sql', import.meta.url);
    const sql = await fs.readFile(schemaUrl, 'utf8');
    await pool.query(sql);
    console.log('Database schema verified/initialized.');
  } catch (err) {
    console.error('Failed to initialize database schema:', err.message);
  }
}

await ensureSchema();

const server = app.listen(PORT, HOST, () => {
  console.log(`Bits and Bytes API running on http://${HOST}:${PORT}`);
  console.log(`Allowed CORS origins: ${allowedOrigins.join(', ')}`);
});

// Graceful shutdown for Railway redeploys
function shutdown(signal) {
  console.log(`${signal} received, shutting down gracefully...`);
  server.close(async () => {
    try {
      await pool.end();
    } catch (err) {
      console.error('Error closing PostgreSQL pool:', err.message);
    }
    process.exit(0);
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
