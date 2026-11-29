<div align="center">

<img src="https://capsule-render.vercel.app/api?type=venom&color=0:00F0FF,50:0077FF,100:8A2BE2&height=180&section=header&text=AETHER%20OS&fontSize=68&fontColor=ffffff&fontAlignY=38&desc=PRIVATE%20AI%20COMMAND%20LAYER%20·%204K%20NEON%20EDITION&descSize=14&descAlignY=55&descColor=00F0FF&animation=twinkling" width="100%"/>

[![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite_5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Node](https://img.shields.io/badge/Node_Express-023620?style=for-the-badge&logo=nodedotjs&logoColor=339933)](https://nodejs.org)
[![Supabase](https://img.shields.io/badge/PostgreSQL-0B1120?style=for-the-badge&logo=supabase&logoColor=3ECF8E)](https://supabase.com)
[![Gemini](https://img.shields.io/badge/Gemini_Flash-1C1C3A?style=for-the-badge&logo=google&logoColor=8E75B2)](https://ai.google.dev)

<a href="https://skillicons.dev">
  <img src="https://skillicons.dev/icons?i=react,vite,tailwind,nodejs,express,postgres,supabase,vercel&perline=8" alt="3D Tech Stack"/>
</a>

[![🚀 LIVE](https://img.shields.io/badge/ENTER-AETHER_OS-00F0FF?style=for-the-badge&labelColor=0B1120)](https://ather-eta-eight.vercel.app)

</div>

---

## ⚡ STACK

| Layer | Tech | Host |
|:---:|---|:---:|
| 🖥️ Frontend | React 18 · Vite 5 · Tailwind 3 · PWA | **Vercel** |
| ⚙️ Backend | Node · Express · JWT · bcrypt | **Render** |
| 🗄️ Database | PostgreSQL · JSONB vaults | **Supabase** |
| 🤖 AI | Gemini 2.5 Flash + offline fallback | **Google** |

## ✨ MODULES

| Module | Powers |
|:---:|---|
| 🏋️ **Training** | Weekly split · set logging · volume tracking · auto PR detection |
| 🤖 **KRONOS** | AI coach that *executes*: `ADD_FOOD` · `ADD_TASK` · `ADD_EXERCISE` · `COMPLETE_TASK` · `SET_WATER` · `LOG_WEIGHT` · 6-message memory |
| 📈 **Progress** | 7-day volume bars · PR radar · bodyweight trend · ⚡ weekly AI report |
| 🔒 **Vault** | Strict per-account isolation · offline service worker · armored hydration · on-screen error overlay |

## 📁 STRUCTURE — FULL-STACK MONOREPO

```
ATHER/
├── index.html · vercel.json · public/     # frontend (PWA + service worker)
├── src/                                   # React OS: vault · KRONOS · progress
└── backend/                               # Node/Express API
    ├── server.js · db.js · render.yaml
    └── scripts/ (schema.sql · migrate.js · verify.js)
```

## 🚀 RUN IT

```bash
# ⚙️ Backend — port 4001
cd backend && npm install
cp .env.example .env        # fill DATABASE_URL, JWT_SECRET, GEMINI_API_KEY,
node scripts/migrate.js     #   GOOGLE_CLIENT_ID, ALLOWED_GOOGLE_EMAILS
node server.js

# 🖥️ Frontend — port 5174
npm install && npx vite --port 5174
```

## 🔐 AUTH — ONE OWNER ONLY

| Step | What happens |
|:---:|---|
| 1️⃣ | Google Identity Services → ID token |
| 2️⃣ | Backend verifies with Google `tokeninfo` ✅ |
| 3️⃣ | 🔒 **Allowlist gate** — only `yashsiwatch@gmail.com` passes (`403` for everyone else) |
| 4️⃣ | JWT issued (24 h) → vault hydrates → OS live |

| 🛡️ Extra Armor | |
|---|---|
| Rate limit | 20 auth / 15 min per IP → `429` |
| Passwords | bcrypt hashed |
| Secrets | Gemini key never leaves backend |
| CORS | Locked origins + `*.vercel.app` |

## 📡 API

| Method | Endpoint | Auth |
|:---:|---|:-:|
| `GET` | `/api/health` | — |
| `POST` | `/api/auth/register` · `/login` · `/google` · `/google-id` | — 🔒gated |
| `GET` / `PUT` | `/api/vault` | JWT |
| `POST` | `/api/ai/chat` | JWT |

---

<div align="center">

```
███████╗ █████╗ ███████╗██╗  ██╗███████╗██████╗
██╔════╝██╔══██╗██╔════╝██║  ██║██╔════╝██╔══██╗
█████╗  ███████║███████╗███████║█████╗  ██████╔╝
██╔══╝  ██╔══██║╚════██║██╔══██║██╔══╝  ██╔══██╗
███████╗██║  ██║███████║██║  ██║███████╗██║  ██║
╚══════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝
```

**ONE INSTANCE · ONE OWNER · ZERO LEAKAGE**

<a href="https://ather-eta-eight.vercel.app"><img src="https://img.shields.io/badge/🚀_ENTER-AETHER_OS-00F0FF?style=for-the-badge&labelColor=0B1120"/></a>

<img src="https://capsule-render.vercel.app/api?type=venom&color=0:8A2BE2,50:0077FF,100:00F0FF&height=100&section=footer&text=BUILT%20WITH%20DISCIPLINE%20·%20POWERED%20BY%20KRONOS&fontSize=14&fontColor=ffffff&animation=twinkling" width="100%"/>

</div>
