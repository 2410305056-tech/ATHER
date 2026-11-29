<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:00F0FF,50:0077FF,100:8A2BE2&height=220&section=header&text=AETHER%20OS&fontSize=72&fontColor=ffffff&fontAlignY=32&desc=PRIVATE%20AI%20COMMAND%20LAYER%20FOR%20DAILY%20DISCIPLINE&descSize=16&descAlignY=52&descColor=00F0FF&animation=fadeIn" width="100%"/>

<!-- 3D BADGES -->
[![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite_5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind_3-0B1120?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com)
[![Node](https://img.shields.io/badge/Node_Express-023620?style=for-the-badge&logo=nodedotjs&logoColor=339933)](https://nodejs.org)
[![PostgreSQL](https://img.shields.io/badge/Supabase_PostgreSQL-0B1120?style=for-the-badge&logo=supabase&logoColor=3ECF8E)](https://supabase.com)
[![Gemini](https://img.shields.io/badge/Gemini_2.5_Flash-1C1C3A?style=for-the-badge&logo=google&logoColor=8E75B2)](https://ai.google.dev)

<a href="https://ather-eta-eight.vercel.app"><img src="https://img.shields.io/badge/🚀_LIVE_APP-ather--eta--eight.vercel.app-00F0FF?style=for-the-badge&labelColor=0B1120" alt="Live App"/></a>
<a href="https://aether-os-api.onrender.com/api/health"><img src="https://img.shields.io/badge/⚙️_API-aether--os--api.onrender.com-8A2BE2?style=for-the-badge&labelColor=0B1120" alt="API"/></a>

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%"/>

</div>

<!-- 3D TECH ICONS -->
<div align="center">
<a href="https://skillicons.dev">
  <img src="https://skillicons.dev/icons?i=react,vite,tailwind,nodejs,express,postgres,supabase,vercel,git,github&perline=10" alt="Tech Stack"/>
</a>
</div>

---

## ⚡ WHAT IS AETHER OS?

<div align="center">

> ### 🧬 *A private, AI-powered operating system for the body and mind.*
> **One isolated vault per athlete. One AI that executes. Zero leakage.**

</div>

AETHER OS fuses **training, nutrition, focus and recovery** into a single dark-terminal command
layer. Every rep you log builds an automatic **Progress Engine** — volume charts, PR radar and a
bodyweight trend — while **KRONOS AI** watches the data and *performs actions on your vault* when
you ask, not just talk about them.

The whole instance is **locked to one owner** — anyone else is rejected at the auth layer before a
session ever exists.

---

## 🔐 GOOGLE AUTHENTICATION — THE FULL FLOW

```
        ╔═══════════════════════════════════════════════════╗
        ║          🔴  G O O G L E   A U T H                ║
        ╚═══════════════════════════════════════════════════╝

   👤 USER CLICKS "CONTINUE WITH GOOGLE"
          │
          ▼
   🪪 Google Identity Services (GIS) → account chooser
      client: 1066587627293-...apps.googleusercontent.com
          │
          ▼
   🎫 Google signs an ID TOKEN (JWT, 1-hour TTL)
          │
          ▼
   📡 POST /api/auth/google-id  { credential }
          │
          ▼
   ✅ Backend verifies token with Google tokeninfo endpoint
          │
          ▼
   ┌─────────────────────────────────────┐
   │  🔒 ALLOWLIST GATE (server-side)    │
   │  email ∈ ALLOWED_GOOGLE_EMAILS ?    │
   └──────────┬───────────────┬──────────┘
          NO  │               │  YES
              ▼               ▼
   🚫 403 Forbidden    👤 upsert aether_users
   "Access restricted.      (auto-links Google login
    Private instance."       to an existing email vault)
                              │
                              ▼
                      🎟️ JWT issued (24h)
                              │
                              ▼
                      📥 GET /api/vault → OS hydrates → ⚡ LIVE
```

### 🛡️ 7 LAYERS OF DEFENSE

| # | Layer | Mechanism |
|:-:|---|---|
| 1️⃣ | **Instance lock** | Allowlist enforced *server-side* — blocked accounts never receive a session (`403`) |
| 2️⃣ | **Token verification** | Every Google ID token validated against Google's `tokeninfo` endpoint |
| 3️⃣ | **Password vaulting** | bcrypt-hashed passwords for private email accounts |
| 4️⃣ | **Session control** | Signed JWTs (24 h) required on all protected routes |
| 5️⃣ | **Brute-force wall** | 20 auth requests / 15 min per IP → `429 Too Many Requests` |
| 6️⃣ | **Origin lock** | Strict CORS — your origins + `*.vercel.app` only |
| 7️⃣ | **Secret isolation** | Gemini key lives **only** in backend env — the browser never sees it |

---

## 🧩 MODULE MATRIX

<table>
<tr>
<td width="50%" valign="top">

### 🏋️ TRAINING ENGINE
| | |
|---|---|
| 📅 Weekly split | Per-day exercise plan |
| 📊 Volume tracking | Every set logs `weight × reps` |
| 🚫 Smart filtering | Warm-ups & running days excluded |
| 🏆 PR radar | New heaviest set auto-detected + dated |
| 🗣️ PR announcement | KRONOS celebrates your records |
| ➕ Custom exercises | Add / delete — name, muscle, sets |

</td>
<td width="50%" valign="top">

### 🤖 KRONOS AI
| | |
|---|---|
| 🧠 Brain | Gemini 2.5 Flash (lowest latency) |
| 🪙 Efficiency | ~65 input / ≤200 output tokens |
| 💬 Memory | Last ~6 turns of conversation |
| 🛟 Fallback | Deterministic offline engine |
| ⚡ Weekly report | One-click AI analysis of your week |
| 🔧 Executes | 6 vault actions — see below |

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📈 PROGRESS ENGINE
| | |
|---|---|
| 📊 7-day volume | Bars by muscle group |
| 🏆 PR list | Every record with its date |
| ⚖️ Bodyweight | Quick LOG + 10-point trend chart |
| 📄 Weekly report | AI analysis of training + fuel |

</td>
<td width="50%" valign="top">

### ⚙️ SYSTEM
| | |
|---|---|
| 🔄 Offline mode | Service worker cache, syncs on return |
| 🛡️ Armor vault | Corrupt cache discarded & reset safely |
| 🖥️ Error overlay | Full stack on screen — never a black screen |
| 📱 PWA | Installable manifest + favicon |

</td>
</tr>
</table>

### 🎮 KRONOS ACTIONS — IT EXECUTES, NOT JUST CHATS

| Action | Effect on your vault |
|---|---|
| `ADD_FOOD` | Logs a food item to the fuel stack |
| `ADD_TASK` | Adds a task to the day |
| `ADD_EXERCISE` | Adds an exercise (name / muscle / sets) to the selected day |
| `COMPLETE_TASK` | Fuzzy-matches the title and marks it done |
| `SET_WATER` | Sets your daily water target |
| `LOG_WEIGHT` | Records bodyweight + updates your profile |

---

## 🏗️ ARCHITECTURE — ALL LAYERS

```
┌───────────────────────────────┐        ┌───────────────────────────────┐
│   🖥️ FRONTEND · Vercel        │ HTTPS  │   ⚙️ BACKEND · Render         │
│   React 18 · Vite · Tailwind  │───────▶│   Node · Express              │
│                               │  JWT   │                               │
│   • Vault UI (all modules)    │        │   /api/auth/*  + allowlist 🔒 │
│   • KRONOS chat + actions     │        │   /api/vault   GET · PUT      │
│   • Progress Engine           │        │   /api/ai/chat KRONOS 🤖      │
│   • Service worker (offline)  │        │   rate limiter · strict CORS  │
└───────────────────────────────┘        └──────────────┬────────────────┘
                                                        │ pg Pool
                                         ┌──────────────▼────────────────┐
                                         │   🗄️ DATABASE · Supabase      │
                                         │   aether_users   accounts     │
                                         │   aether_vaults  JSONB vaults │
                                         │   aether_ai_logs KRONOS log   │
                                         └───────────────────────────────┘
                                                        ⤴
                                         ┌───────────────────────────────┐
                                         │   🔴 GOOGLE (external)        │
                                         │   tokeninfo · Gemini 2.5      │
                                         └───────────────────────────────┘
```

**Data flow:** Google signs in on the client → ID token to `/api/auth/google-id` → backend
verifies + allowlists + upserts → JWT returned → vault hydrates from `GET /api/vault` → every save
goes to `PUT /api/vault` and mirrors to a local cache for instant, offline-friendly renders.

---

## 📡 API REFERENCE

| Method | Endpoint | Auth | Description |
|:---:|---|:-:|---|
| `GET` | `/api/health` | — | Liveness probe |
| `POST` | `/api/auth/register` | — | Create private email vault |
| `POST` | `/api/auth/login` | — | Email + password sign-in |
| `POST` | `/api/auth/google` | — | Google ID-token sign-in |
| `POST` | `/api/auth/google-id` | — | GIS credential sign-in (verified + allowlisted) |
| `GET` | `/api/vault` | 🎟️ JWT | Fetch the caller's vault |
| `PUT` | `/api/vault` | 🎟️ JWT | Replace the caller's vault (JSONB) |
| `POST` | `/api/ai/chat` | 🎟️ JWT | KRONOS: `{ q, ctx, history[] }` → `{ reply }` + action |

> Protected routes require `Authorization: Bearer <jwt>`

---

## 🗄️ DATABASE SCHEMA

| Table | Contents |
|---|---|
| `aether_users` | id · name · email · password_hash · provider · weight_kg · created_at |
| `aether_vaults` | user_id *(unique)* · data **JSONB** · auto-touch trigger |
| `aether_ai_logs` | user_id · prompt · reply · timestamps |

🔒 Vault queries are **always scoped to the JWT's user id** — no cross-account read path exists.

---

## 🔧 ENVIRONMENT VARIABLES

<table>
<tr><th>⚠️ Backend — Render</th><th>🖥️ Frontend — Vercel</th></tr>
<tr><td valign="top">

| Key | Purpose |
|---|---|
| `DATABASE_URL` | Supabase pooler (port 6543) |
| `JWT_SECRET` | Session token signing |
| `GEMINI_API_KEY` | KRONOS brain |
| `GEMINI_MODEL` | `gemini-2.5-flash` |
| `GOOGLE_CLIENT_ID` | OAuth 2.0 client |
| `ALLOWED_GOOGLE_EMAILS` | Owner whitelist |
| `CORS_ORIGINS` | Allowed origins |
| `PORT` | Render sets this |

</td><td valign="top">

| Key | Purpose |
|---|---|
| `VITE_GOOGLE_CLIENT_ID` | *(optional)* overrides built-in client ID |

<br>

**Everything else is baked in.**
No frontend secrets — by design.

</td></tr>
</table>

---

## 🚀 RUN IT YOURSELF

```bash
# ⚙️ BACKEND — port 4001
git clone https://github.com/2410305056-tech/ATHER-BACKEND.git
cd ATHER-BACKEND && npm install
# create .env with the variables above
node scripts/migrate.js      # create tables
node server.js

# 🖥️ FRONTEND — port 5174
git clone https://github.com/2410305056-tech/ATHER.git
cd ATHER && npm install
npx vite --port 5174
```

<details>
<summary>🌍 <b>Deployment map</b> (click to expand)</summary>

| Layer | Host | Behavior |
|---|---|---|
| Frontend | **Vercel** | Auto-deploys on push to `main` · SPA rewrite via `vercel.json` |
| Backend | **Render** | Blueprint-managed (`render.yaml`) · auto-deploys on push |
| Database | **Supabase** | Postgres + JSONB · pooler connection |

> 💡 **Free-tier tip:** ping `/api/health` with UptimeRobot so Render never sleeps.

</details>

---

## 📁 PROJECT STRUCTURE

```
ATHER/
├── index.html              # Vite entry + GIS script
├── vercel.json             # SPA rewrites
├── public/
│   ├── manifest.json       # PWA manifest
│   ├── sw.js               # offline service worker
│   └── favicon.svg
└── src/
    ├── App.jsx             # the OS: vault · training · KRONOS · progress
    ├── brand.jsx           # brand identity tokens
    ├── ErrorBoundary.jsx   # on-screen error overlay
    ├── main.jsx            # bootstrap + SW registration
    └── index.css           # Tailwind layers
```

---

<div align="center">

<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%"/>

### 🔴 ONE INSTANCE · ONE OWNER · ZERO LEAKAGE

<a href="https://ather-eta-eight.vercel.app"><img src="https://img.shields.io/badge/ENTER%20AETHER%20OS-🚀-00F0FF?style=for-the-badge&labelColor=0B1120" alt="Enter AETHER OS"/></a>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:8A2BE2,50:0077FF,100:00F0FF&height=120&section=footer&text=BUILT%20WITH%20DISCIPLINE%20·%20POWERED%20BY%20KRONOS&fontSize=18&fontColor=ffffff&fontAlignY=65&animation=fadeIn" width="100%"/>

</div>
