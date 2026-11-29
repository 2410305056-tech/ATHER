# AETHER OS — Gym Command Center

React (Vite) gym training app: 7-day split tracker, protein/water logging, REST timer, plate calculator, consistency matrix with 7-day trend, and **KRONOS AI** (Gemini-powered coach that can add food, exercises, and tasks by command).

Full-stack: this frontend talks to the **aether-backend** (Express + Supabase Postgres) for auth, cross-device vault sync, and the KRONOS AI proxy. Works offline against localStorage when the backend is unreachable.

## Stack

- React 18 + Vite, Tailwind CSS (Inter / JetBrains Mono)
- Backend: `aether-backend` repo — deploy on Render (Blueprint included there)
- Database: Supabase Postgres (`aether_users`, `aether_vaults`, `aether_ai_logs`)

## Run locally

```bash
npm install
npm run dev        # http://localhost:5174
```

Backend (separate repo):

```bash
npm install && npm run db:migrate && npm start   # :4001
```

The frontend defaults its API to `http://localhost:4001` (or `VITE_API_URL` / `localStorage.aether_api_url` to override).

## Deploy

- **Frontend (Vercel):** import this repo → framework auto-detects Vite → deploy.
- **Backend (Render):** Blueprint deploy of the `aether-backend` repo; fill `DATABASE_URL` and `GEMINI_API_KEY` when prompted.

## KRONOS AI

KRONOS calls the backend's `/api/ai/chat` proxy — the Gemini key lives server-side only. Model: `gemini-flash-lite-latest` (stable alias, never breaks on model retirement). Personal-key and offline fallback engines are built in.

## Structure

```
├── index.html              # Vite entry
├── src/
│   ├── main.jsx            # React root
│   ├── App.jsx             # the app (state, vault sync, views)
│   ├── brand.jsx           # logos + icon set
│   └── index.css           # Tailwind + base styles
├── public/                 # manifest.json, favicon
└── vercel.json             # deploy config (SPA rewrites, cache, headers)
```
