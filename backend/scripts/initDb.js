import fs from 'node:fs/promises';
import pool from '../db.js';

async function initDb() {
  if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is not set. Aborting schema initialization.');
    process.exit(1);
  }

  try {
    const schemaUrl = new URL('../schema.sql', import.meta.url);
    const sql = await fs.readFile(schemaUrl, 'utf8');
    await pool.query(sql);
    console.log('Database schema initialized successfully.');
  } catch (err) {
    console.error('Failed to initialize database schema:', err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

initDb();
