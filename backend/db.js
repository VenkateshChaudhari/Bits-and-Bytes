import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

// Enable relaxed SSL only when explicitly requested (e.g., public proxy / external Postgres).
// Railway internal URLs (postgres.railway.internal) do not require SSL.
function getSslConfig() {
  const flag = process.env.DATABASE_SSL?.trim().toLowerCase();
  if (flag === 'true') {
    return { rejectUnauthorized: false };
  }
  if (flag === 'false') {
    return false;
  }
  return undefined;
}

const poolConfig = {
  connectionString: process.env.DATABASE_URL,
};

const ssl = getSslConfig();
if (ssl !== undefined) {
  poolConfig.ssl = ssl;
}

// Single shared PostgreSQL connection pool configured via DATABASE_URL
const pool = new Pool(poolConfig);

// Log unexpected idle-client errors so they are visible during development
pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL pool error:', err.message);
});

export default pool;
