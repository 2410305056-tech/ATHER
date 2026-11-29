require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 4001;
const JWT_SECRET = process.env.JWT_SECRET || 'dev-insecure-change-me';
const GEMINI_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-flash-lite-latest';

const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:8080')
  .split(',').map((s) => s.trim()).filter(Boolean);

app.use(cors({
  origin(origin, cb) {
    if (!origin || allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) return cb(null, true);
    cb(new Error('Not allowed by CORS'));
  },
}));
app.use(express.json({ limit: '2mb' })); // vault payloads can be large

// ---------- helpers ----------
const uidForEmail = (email) =>
  `usr_${crypto.createHash('sha256').update(email).digest('base64url').slice(0, 16)}`;

const signToken = (u) =>
  jwt.sign({ uid: u.uid, email: u.email, displayName: u.display_name }, JWT_SECRET, { expiresIn: '30d' });

function auth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Missing token' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

const publicUser = (u) => ({ uid: u.uid, email: u.email, displayName: u.display_name });

// Simple in-memory rate limiter for auth routes: 20 attempts / 15 min / IP
const authHits = new Map();
function rateLimitAuth(req, res, next) {
  const ip = req.ip || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const entry = authHits.get(ip);
  if (!entry || now > entry.reset) {
    authHits.set(ip, { count: 1, reset: now + windowMs });
    return next();
  }
  entry.count += 1;
  if (entry.count > 20) {
    return res.status(429).json({ error: 'Too many attempts. Try again in 15 minutes.' });
  }
  next();
}
setInterval(() => {
  const now = Date.now();
  for (const [ip, e] of authHits) if (now > e.reset) authHits.delete(ip);
}, 10 * 60 * 1000).unref();

// Access control: when ALLOWED_GOOGLE_EMAILS is set (comma-separated), ONLY those
// accounts may authenticate — every other account gets 403. Unset = open (dev).
const allowedEmails = () =>
  (process.env.ALLOWED_GOOGLE_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);

function gateEmail(email, res) {
  const allowed = allowedEmails();
  if (allowed.length && !allowed.includes(String(email).toLowerCase())) {
    res.status(403).json({ error: 'Access restricted. This AETHER instance is private.' });
    return false;
  }
  return true;
}

// ---------- health ----------
app.get('/api/health', (req, res) => res.json({ ok: true, service: 'aether-os-backend', time: new Date().toISOString() }));

// ---------- auth ----------
app.post('/api/auth/register', rateLimitAuth, async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    const displayName = String(req.body.displayName || '').trim() || email.split('@')[0] || 'Athlete';
    if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Enter a valid email.' });
    if (!gateEmail(email, res)) return;
    if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters.' });

    const exists = await pool.query('select 1 from aether_users where email = $1', [email]);
    if (exists.rowCount) return res.status(409).json({ error: 'Account already exists. Switch to Sign In.' });

    const uid = uidForEmail(email);
    const hash = await bcrypt.hash(password, 10);
    const { rows: [user] } = await pool.query(
      `insert into aether_users (uid, email, display_name, password_hash, provider, last_login_at)
       values ($1, $2, $3, $4, 'password', now()) returning *`,
      [uid, email, displayName, hash]
    );
    await pool.query('insert into aether_vaults (uid) values ($1) on conflict (uid) do nothing', [uid]);
    res.status(201).json({ token: signToken(user), user: publicUser(user) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/auth/login', rateLimitAuth, async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    if (!gateEmail(email, res)) return;
    const { rows: [user] } = await pool.query('select * from aether_users where email = $1', [email]);
    if (!user || !user.password_hash) return res.status(401).json({ error: 'No account found for this email. Create one first.' });
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: 'Incorrect password. Access denied.' });
    await pool.query('update aether_users set last_login_at = now() where uid = $1', [user.uid]);
    res.json({ token: signToken(user), user: publicUser(user) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// "Continue with Google" — the frontend does client-side only auth today; this
// upserts a matching server account so the vault still syncs.
app.post('/api/auth/google', rateLimitAuth, async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const displayName = String(req.body.displayName || '').trim() || email.split('@')[0] || 'Athlete';
    if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Valid email required.' });
    if (!gateEmail(email, res)) return;

    const { rows: [user] } = await pool.query(
      `insert into aether_users (uid, email, display_name, provider, last_login_at)
       values ($1, $2, $3, 'google', now())
       on conflict (email) do update set last_login_at = now(), display_name = excluded.display_name
       returning *`,
      [uidForEmail(email), email, displayName]
    );
    await pool.query('insert into aether_vaults (uid) values ($1) on conflict (uid) do nothing', [user.uid]);
    res.json({ token: signToken(user), user: publicUser(user) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Real Google Sign-In: verify the GIS ID token with Google, then upsert the account.
app.post('/api/auth/google-id', rateLimitAuth, async (req, res) => {
  try {
    const credential = String(req.body.credential || '');
    if (!credential) return res.status(400).json({ error: 'Missing Google credential.' });
    if (!process.env.GOOGLE_CLIENT_ID) return res.status(503).json({ error: 'Google Sign-In not configured on server.' });

    const infoResp = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
    const info = await infoResp.json();
    if (!infoResp.ok) return res.status(401).json({ error: 'Invalid Google token.' });
    if (info.aud !== process.env.GOOGLE_CLIENT_ID) return res.status(401).json({ error: 'Google token was issued for a different app.' });
    if (info.email_verified !== 'true' && info.email_verified !== true) return res.status(401).json({ error: 'Google email not verified.' });

    const email = String(info.email).toLowerCase();
    const displayName = String(info.name || email.split('@')[0]);
    const picture = String(info.picture || '');
    if (!gateEmail(email, res)) return;

    const { rows: [user] } = await pool.query(
      `insert into aether_users (uid, email, display_name, provider, last_login_at)
       values ($1, $2, $3, 'google', now())
       on conflict (email) do update set last_login_at = now(), display_name = excluded.display_name
       returning *`,
      [uidForEmail(email), email, displayName]
    );
    await pool.query('insert into aether_vaults (uid) values ($1) on conflict (uid) do nothing', [user.uid]);
    res.json({ token: signToken(user), user: { ...publicUser(user), picture } });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ---------- vault ----------
app.get('/api/vault', auth, async (req, res) => {
  try {
    const { rows: [v] } = await pool.query('select vault, updated_at from aether_vaults where uid = $1', [req.user.uid]);
    res.json({ vault: v?.vault || null, updatedAt: v?.updated_at || null });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/vault', auth, async (req, res) => {
  try {
    const vault = req.body;
    if (!vault || typeof vault !== 'object' || Array.isArray(vault)) {
      return res.status(400).json({ error: 'Vault payload must be a JSON object.' });
    }
    const { rows } = await pool.query(
      `insert into aether_vaults (uid, vault, updated_at) values ($1, $2::jsonb, now())
       on conflict (uid) do update set vault = $2::jsonb, updated_at = now()
       returning updated_at`,
      [req.user.uid, JSON.stringify(vault)]
    );
    res.json({ ok: true, updatedAt: rows[0].updated_at });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ---------- KRONOS AI proxy (server holds the Gemini key) ----------
const SYSTEM_PROMPT = 'You are KRONOS AI inside AETHER OS. Reply in <=3 crisp bullets (<60 words). If asked to add food/exercise/task, end with ACTION:{"type":"ADD_FOOD","name":"...","amount":"...","protein":18} or ADD_EXERCISE or ADD_TASK.';

app.post('/api/ai/chat', auth, async (req, res) => {
  const question = String(req.body.q || '').slice(0, 2000);
  const state = String(req.body.ctx || '').slice(0, 2000);
  const history = Array.isArray(req.body.history)
    ? req.body.history.slice(-8).map((m) => ({
        role: m?.role === 'model' ? 'model' : 'user',
        text: String(m?.text || '').slice(0, 1000),
      })).filter((m) => m.text)
    : [];
  if (!question) return res.status(400).json({ error: 'Empty question.' });
  if (!GEMINI_KEY) return res.status(503).json({ error: 'AI not configured on server.' });

  try {
    const contents = [
      ...history.map((m) => ({ parts: [{ text: m.text }] })),
      { parts: [{ text: `${SYSTEM_PROMPT}\nSTATE:${state}\nUSER:${question}` }] },
    ];
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(GEMINI_KEY)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents,
          generationConfig: { maxOutputTokens: 200, temperature: 0.35 },
        }),
      }
    );
    const data = await r.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!r.ok || !reply) return res.status(502).json({ error: 'AI upstream error', detail: data?.error?.message || 'empty reply' });

    pool.query('insert into aether_ai_logs (uid, question, reply) values ($1, $2, $3)', [req.user.uid, question, reply]).catch(() => {});
    res.json({ reply });
  } catch (e) {
    res.status(502).json({ error: 'AI upstream error', detail: e.message });
  }
});

// ---------- shutdown ----------
const server = app.listen(PORT, () => console.log(`AETHER OS backend on :${PORT}`));
for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => {
    server.close(async () => { await pool.end().catch(() => {}); process.exit(0); });
    setTimeout(() => process.exit(0), 5000).unref();
  });
}
