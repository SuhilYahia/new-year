# 09 — Deployment Guide (Vercel)

## Local Verification Commands
```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run test
npm run build
npm run preview
```

## Deploying to Vercel
Do **not** deploy publicly until the project owner approves. When ready:

### Option A — Vercel CLI
1. Install or run via `npx vercel`.
2. Authenticate: `npx vercel login`.
3. Preview deployment first: `npx vercel`.
4. After reviewing on mobile & desktop, promote to production: `npx vercel --prod`.

### Option B — Git Repository Import
1. Push this repository to a private GitHub / GitLab / Bitbucket repo.
2. Open Vercel Dashboard → **Add New Project** → import the repository.
3. Settings are auto-detected from `vercel.json`:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy and copy the resulting single HTTPS link to share personally.

## Security & Privacy Headers
`vercel.json` configures:
- `X-Robots-Tag: noindex, nofollow, noarchive`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: no-referrer`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
- Strict `Content-Security-Policy` allowing only self-hosted assets, inline styles for Tailwind/Motion, and `data:`/`blob:` for Canvas PNG export.

> **Important Privacy Note:** Adding `noindex` and `nofollow` prevents search engines from intentionally indexing the link, **but it does not make a publicly deployed URL private**. Anyone who obtains the exact HTTPS URL can open the page. If stricter privacy is desired, enable Vercel Deployment Protection (password protection) or keep the URL shared exclusively in private messages.
