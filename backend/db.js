require('dotenv').config();
const { Pool } = require('pg');

// Supabase pooler (transaction mode) — ssl required, no rejectUnauthorized
const connectionString = process.env.DATABASE_URL;

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false },
  max: 5,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
});

module.exports = pool;
