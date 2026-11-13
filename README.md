# 25KSTUDIO.ONLINE

The 25KSTUDIOS marketing site: services, the product constellation, case studies,
waitlist and contact flows, and an AI assistant.

This replaces the Google AI Studio template README that shipped with the first commit.

## What is on the site

- **Services** — performance marketing and digital growth, and premium website design
  and build, each with deliverables and a conversion path.
- **The Brain** — an interactive map of the product family: LifeOS (available),
  BusinessOS (coming soon) and HeartOS as the core engine behind them.
- **Case studies and project modals** — work samples with supporting graphics.
- **Digital products** — entry points into the storefront.
- **Waitlist, contact and feedback** — captured server-side, with transactional email.
- **AI chat widget** — answers visitor questions through the Gemini API.

## Stack

| Layer | Choice |
|---|---|
| Frontend | React 19, Vite 6, TypeScript, Tailwind v4, Framer Motion, lucide-react |
| Server | Express (`server.ts`, bundled to `dist/server.cjs`) |
| AI | Google Gemini via `@google/genai` |
| Email | Nodemailer (SMTP) |
| Graphics | Custom canvas/SVG hero and section visuals |

## Local development

```bash
npm install
cp .env.example .env     # add your Gemini key and mail credentials
npm run dev              # site + API on the local port
npm run lint             # tsc --noEmit
```

## Build and run

```bash
npm run build            # vite build + esbuild server bundle
npm run start            # serve the built app
npm run clean            # remove dist/ and the old server.js
```

## Environment

See [`.env.example`](./.env.example) for the full list. `GEMINI_API_KEY` powers the
AI chat widget; mail credentials power the contact and waitlist notifications.

**Never** prefix a server-side secret with `VITE_` — Vite inlines those into the
client bundle and they become public.

## Deployment

Static output goes to `dist/`; the Express server must run alongside it for the AI
assistant and the form endpoints.

## Notes for future changes

- `public/intro.mp4` is ~5.4 MB and committed to git. Move it to object storage or a
  CDN before this repository grows further.
- Both `bun.lock` and `package-lock.json` are present. Pick one package manager and
  delete the other lockfile so installs are reproducible.

## License

Proprietary — all rights reserved.
