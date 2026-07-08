# Monish Rohira — Portfolio

Nite Riot–inspired portfolio for an AI Product Manager. Next.js 15 (App Router), React 19, Tailwind CSS v4.

## Local development

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (default `http://localhost:3000`).

## Production build

```bash
npm run typecheck
npm run build
npm start
```

## Deploy on Vercel

This app is configured for **standard Vercel Next.js deployment** (not static export):

- The homepage is a static client bundle (`/`).
- `/api/contact` and `/api/projects` run as serverless functions.
- Project screenshots live under `public/projects/` and are served at `/projects/...` (relative paths, no localhost URLs).
- Contact form posts to `/api/contact` (relative fetch). On Vercel, messages are written to `/tmp` (ephemeral). For persistent inbox delivery, wire a provider (Resend, Formspree, etc.) later.

**Vercel settings:** Framework Preset = Next.js, Build Command = `npm run build`, Output = default, Install = `npm install`.

## Content

Update projects, journal entries, and experience in `lib/projects.ts`.

## API

- `GET /api/projects` — optional `?kind=side|venture`
- `POST /api/contact` — JSON `{ name, email, message, company? }`
