require('dotenv').config();
const pool = require('../db');

async function main() {
  const checks = [];
  const tables = await pool.query(
    "select table_name from information_schema.tables where table_name in ('aether_users','aether_vaults','aether_ai_logs')"
  );
  checks.push(['tables', tables.rowCount === 3 ? 'ok' : `MISSING (${tables.rowCount}/3)`]);

  for (const t of ['aether_users', 'aether_vaults', 'aether_ai_logs']) {
    const { rows } = await pool.query(`select count(*)::int as n from ${t}`);
    checks.push([t, `${rows[0].n} rows`]);
  }

  const trig = await pool.query(
    "select 1 from pg_trigger where tgname = 'aether_vaults_touch'"
  );
  checks.push(['vault touch trigger', trig.rowCount ? 'ok' : 'MISSING']);

  let fail = false;
  for (const [k, v] of checks) {
    const bad = typeof v === 'string' && v.includes('MISSING');
    if (bad) fail = true;
    console.log(`${bad ? '✗' : '✓'} ${k}: ${v}`);
  }
  await pool.end();
  process.exit(fail ? 1 : 0);
}

main().catch((e) => { console.error('Verify failed:', e.message); process.exit(1); });
