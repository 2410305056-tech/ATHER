# AETHER OS — Gym Command Center

Single-file gym training app: 7-day split tracker, protein/water logging, REST timer, plate calculator, and **KRONOS AI** (Gemini-powered coach that can add food, exercises, and tasks by command).

Built with React 18 + Tailwind (CDN), no build step required.

## Run locally

```bash
node serve.js        # http://localhost:8080
```

or any static server:

```bash
npx serve .
```

## Deploy to Vercel

1. Push this repo to GitHub (already done: `2410305056-tech/ATHER`).
2. Go to [vercel.com/new](https://vercel.com/new) and import the `ATHER` repo.
3. Framework preset: **Other** (Vercel auto-detects static). No build command, no output directory — defaults are correct.
4. Click **Deploy**. Done — you get a `*.vercel.app` URL.

## KRONOS AI setup

KRONOS uses the Google Gemini API. Paste your API key in the app's KRONOS settings panel — it is saved per-user in your browser vault. If no key is set, the offline deterministic fallback engine handles commands.

Get a free key: [Google AI Studio](https://aistudio.google.com/apikey)

> ⚠️ The model used is `gemini-flash-lite-latest` — a stable alias that always points to Google's newest fast model, so it never breaks on model retirement.

## Structure

```
├── index.html      # the entire app (React + Tailwind, single file)
├── serve.js        # zero-dependency local dev server
├── vercel.json     # Vercel config (security headers, cache policy)
└── README.md
```
