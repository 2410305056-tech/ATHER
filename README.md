# ⚡ AETHER OS

> **A private, AI-powered command layer for daily discipline — training, fuel, focus and recovery in one isolated vault.**

**Live app →** [ather-eta-eight.vercel.app](https://ather-eta-eight.vercel.app)
**API →** [aether-os-api.onrender.com](https://aether-os-api.onrender.com)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Node](https://img.shields.io/badge/Node-Express-339933?logo=node.js&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-336791?logo=postgresql&logoColor=white)
![Gemini](https://img.shields.io/badge/AI-Gemini_2.5_Flash-8E75B2?logo=google&logoColor=white)

---

## 📖 What is AETHER OS?

AETHER OS is a **single-tenant, private productivity + fitness OS**. Every athlete gets a strictly
isolated vault — their workouts, nutrition stack, water intake, bodyweight trend, tasks and
consistency matrix — guarded by Google Authentication or a private email/password login.

At the center sits **KRONOS AI**: a Gemini-powered coach that doesn't just chat — it **executes**.
Ask it to log your food, complete a task, add an exercise to a training day, set your water target
or record your bodyweight, and it performs the action on your vault directly. It remembers your
last few messages, so follow-ups like *"and add protein to that"* work naturally.

The instance is **access-locked**: only whitelisted Google accounts can get in. Anyone else is
rejected at the auth layer with `403 — Access restricted. This AETHER instance is private.`

---

## ✨ Features

### 🔐 Identity & Security
| Feature | Detail |
|---|---|
| Google Sign-In | Google Identity Services (One Tap / button) with server-side token verification |
| Private email vault | Classic email + password registration with bcrypt hashing |
| Account linking | Google login automatically links to an existing email account (email upsert) |
| Email allowlist gate | `ALLOWED_GOOGLE_EMAILS` — non-whitelisted accounts are blocked on **all** auth routes |
| JWT sessions | Signed tokens (24 h expiry), verified on every protected request |
| Rate limiting | 20 auth requests / 15 min per IP → `429 Too Many Requests` |
| Strict CORS | Only known origins + `*.vercel.app` previews may call the API |

### 🏋️ Training Engine
- **Weekly split planner** — 6:30 PM gym sessions, per-day exercises with sets
- **Set logging with volume tracking** — every completed set records `weight × reps`
  (warm-ups and running days excluded)
- **Automatic PR detection** — new heaviest set on any exercise is detected, stored with date,
  and announced by KRONOS
- **Custom exercises** — add your own (name / muscle group / sets) or delete existing ones
- **Consistency matrix** — streaks and completion history

### 🤖 KRONOS AI (Gemini 2.5 Flash)
Chosen for **lowest latency and best token efficiency** (~65 compressed input tokens, ≤ 200 max
output tokens per request), with a deterministic offline fallback engine if the API key is absent.

| Action | What KRONOS does |
|---|---|
| `ADD_FOOD` | Logs a food item to the fuel stack |
| `ADD_TASK` | Adds a task to the day |
| `ADD_EXERCISE` | Adds an exercise (name / muscle / sets) to the selected training day |
| `COMPLETE_TASK` | Fuzzy-matches a task title and marks it done |
| `SET_WATER` | Sets the daily water target |
| `LOG_WEIGHT` | Records bodyweight and updates the athlete profile |

- **Conversation memory** — the last ~6 turns are sent as history, so multi-step requests keep context
- **Weekly report** — one click asks KRONOS to analyze your week of training, fuel and habits

### 📈 Progress Engine
- **7-day volume by muscle group** — bar visualization of training load
- **PR list** — every personal record with the date it was set
- **Bodyweight trend** — quick LOG input + 10-point sparkline chart
- **Weekly report generator** — AI analysis of the whole week

### ⚙️ System
- **Offline-first** — a service worker caches assets; the app opens without internet and syncs when back online
- **Armored vault hydration** — corrupt/incompatible cached vault data is discarded and reset safely
- **Error boundary + on-screen overlay** — any runtime fault displays its full stack instead of a black screen
- **PWA manifest** — installable

---

## 🏗️ Architecture

```
┌─────────────────────────────┐         ┌──────────────────────────────┐
│  FRONTEND (Vercel)          │  HTTPS  │  BACKEND (Render)            │
│  React 18 + Vite + Tailwind │ ──────► │  Node + Express              │
│                             │  JWT    │                              │
│  • Vault UI (all modules)   │         │  • /api/auth/*  (+ allowlist)│
│  • KRONOS chat              │         │  • /api/vault   (GET / PUT)  │
│  • Progress Engine          │         │  • /api/ai/chat (Gemini)     │
│  • Service worker (offline) │         │  • Rate limiter + CORS       │
└─────────────────────────────┘         └──────────────┬───────────────┘
                                                       │ pg Pool
                                        ┌──────────────▼───────────────┐
                                        │  DATABASE (Supabase)         │
                                        │  PostgreSQL                  │
                                        │  • aether_users              │
                                        │  • aether_vaults (JSONB)     │
                                        │  • aether_ai_logs            │
                                        └──────────────────────────────┘
```

**Data flow:** Google signs in on the client → frontend sends the ID token to
`POST /api/auth/google-id` → backend verifies it with Google's `tokeninfo` endpoint → checks the
email allowlist → upserts the user → returns a JWT → the frontend stores the session and hydrates
the vault from `GET /api/vault` → every save goes to `PUT /api/vault` (and mirrors to a local cache
for instant, offline-friendly renders).

---

## 📁 Repository Layout

This repo holds the **frontend**. The backend lives at
[2410305056-tech/ATHER-BACKEND](https://github.com/2410305056-tech/ATHER-BACKEND).

```
ATHER/
├── index.html            # Vite entry + Google Identity Services script
├── vercel.json           # SPA rewrites (all routes → index.html)
├── public/
│   ├── manifest.json     # PWA manifest
│   ├── sw.js             # Service worker (asset cache + offline shell)
│   └── favicon.svg
└── src/
    ├── App.jsx           # The entire OS: vault, training, KRONOS, progress
    ├── brand.jsx         # Brand tokens / identity
    ├── ErrorBoundary.jsx # Full-stack on-screen error overlay
    ├── main.jsx          # React bootstrap + SW registration (prod only)
    └── index.css         # Tailwind layers
```

---

## 🚀 API Reference

Base URL: `https://aether-os-api.onrender.com`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/health` | — | Liveness probe |
| `POST` | `/api/auth/register` | — | Create private email vault (name, email, password) |
| `POST` | `/api/auth/login` | — | Email + password sign-in |
| `POST` | `/api/auth/google` | — | Google ID-token sign-in |
| `POST` | `/api/auth/google-id` | — | Google credential (GIS) sign-in; verifies token + allowlist |
| `GET` | `/api/vault` | JWT | Fetch the caller's vault |
| `PUT` | `/api/vault` | JWT | Replace the caller's vault (JSONB, auto-touched) |
| `POST` | `/api/ai/chat` | JWT | KRONOS: `{ q, ctx, history[] }` → `{ reply }` (reply may embed an `ACTION:{...}` directive) |

Auth header on protected routes: `Authorization: Bearer <jwt>`

---

## 🔧 Environment Variables

### Backend (Render)

| Key | Purpose | Example |
|---|---|---|
| `DATABASE_URL` | Supabase Postgres connection string (pooler, port 6543) | `postgresql://postgres.<ref>:<pw>@...pooler.supabase.com:6543/postgres` |
| `JWT_SECRET` | Long random string used to sign session tokens | *(generated)* |
| `GEMINI_API_KEY` | Google AI Studio key for KRONOS | `AQ.Ab8...` |
| `GEMINI_MODEL` | Model id | `gemini-2.5-flash` |
| `GOOGLE_CLIENT_ID` | OAuth 2.0 Web client ID | `1066587627293-...apps.googleusercontent.com` |
| `ALLOWED_GOOGLE_EMAILS` | Comma-separated whitelist — instance is **private** to these | `yashsiwatch@gmail.com` |
| `CORS_ORIGINS` | Comma-separated allowed origins (`*.vercel.app` always allowed) | `http://localhost:5174,...` |
| `PORT` | Server port (Render sets this) | `4001` |

### Frontend (Vercel)

| Key | Purpose |
|---|---|
| `VITE_GOOGLE_CLIENT_ID` | *(optional)* Overrides the built-in Google client ID |

---

## 🖥️ Run Locally

**Backend** (port 4001):
```bash
git clone https://github.com/2410305056-tech/ATHER-BACKEND.git
cd ATHER-BACKEND
npm install
# create .env with the variables from the table above
node scripts/migrate.js   # create tables
node server.js
```

**Frontend** (port 5174):
```bash
git clone https://github.com/2410305056-tech/ATHER.git
cd ATHER
npm install
npx vite --port 5174
```

> For local Google sign-in, add `http://localhost:5174` to the OAuth client's
> **Authorized JavaScript origins** in Google Cloud Console.

**Production build:**
```bash
npm run build   # → dist/
```

---

## ☁️ Deployment

| Layer | Host | Notes |
|---|---|---|
| Frontend | **Vercel** | Auto-deploys on every push to `main`; SPA rewrite via `vercel.json` |
| Backend | **Render** | Blueprint-managed Node service (`render.yaml`), auto-deploys on push |
| Database | **Supabase** | Postgres + JSONB vaults; connection via pooler |

**Free-tier tip:** Render spins down after ~15 min idle. Add an UptimeRobot ping on
`/api/health` to keep it warm.

---

## 🛡️ Security Model

1. **Instance privacy** — the allowlist is enforced server-side, not in the UI: a blocked account
   receives `403` before a session is ever issued.
2. **No secrets in the client** — the Gemini key lives only in the backend env; the browser never
   sees it.
3. **Per-account isolation** — every vault query is scoped to the JWT's user id; there is no
   cross-account read path.
4. **Brute-force resistance** — bcrypt password hashing + per-IP auth rate limiting.
5. **Verified Google tokens** — the ID token is validated against Google's tokeninfo endpoint with
   the configured client ID, not trusted from the client.

---

## 🧰 Tech Stack

- **Frontend:** React 18, Vite 5, Tailwind CSS 3, Google Identity Services, Service Worker API
- **Backend:** Node.js, Express, `pg`, `jsonwebtoken`, `bcrypt`, Google Gemini REST API
- **Database:** Supabase PostgreSQL (JSONB vaults with auto-touch trigger)
- **Hosting:** Vercel (frontend) · Render (backend)

---

*Built with discipline. Powered by KRONOS.*
