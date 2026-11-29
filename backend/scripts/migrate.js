require('dotenv').config();
const pool = require('../db');
const fs = require('fs');
const path = require('path');

async function main() {
  const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  await pool.query(sql);
  console.log('Migration applied: aether_users, aether_vaults, aether_ai_logs');
  const { rows } = await pool.query(
    "select table_name from information_schema.tables where table_name like 'aether_%' order by 1"
  );
  console.log('Tables now:', rows.map((r) => r.table_name).join(', '));
  await pool.end();
}

main().catch((e) => { console.error('Migration failed:', e.message); process.exit(1); });
