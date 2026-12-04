# shot.fodylabs.com

Landing page for the **FodyShot** cross-platform screenshot tool, built on **Astro** (same stack as linklasso.fodylabs.com and chat.fodylabs.com).

## Structure

- `src/pages/index.astro` — landing page (hero, features, how it works, pricing, FAQ).
- `src/pages/privacy.astro` — privacy policy (the URL referenced in the app / app store).
- `src/pages/terms.astro` — terms of service.
- `src/components/SiteMenu.astro` / `SiteHead.astro` — the shared header menu (theme + 7 languages), vendored from the fodylabs sites.
- `src/lib/ui/*.ts` — shared menu / priority-nav / autohide (vendored).
- `src/styles/global.css` — FodyShot palette (`--accent: #D63B1F`) + landing styles.
- `public/i18n.js` — client-side i18n (7 languages: en, de, es, fr, it, ru, uk).
- `store/` — FodyShot legal + store materials (listing copy, privacy policy, terms, permissions form).

## Commands

```bash
npm install
npm run dev       # local dev server (hot reload)
npm run build     # static build → dist/
npm run preview   # preview the build
```

## Deploy

Static site on Cloudflare Pages (`shot.fodylabs.com`). GitHub Actions (`.github/workflows/deploy.yml`) runs `npm run build` → `dist/` and `wrangler pages deploy` on every push to `main`.

Required in the GitHub repo settings:

- **Secrets** — `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.

The Cloudflare Pages project name is hardcoded in the workflow as `shot`.

## Before publishing

- Replace the placeholder `href="#"` on the **Download** / **Buy Pro** buttons with the real download link and the real payment checkout link (Paddle / Lemon Squeezy).
- Add a real `og-image.png` (and optionally `favicon.png` / `favicon-32.png`) to `public/`; the site currently ships a single `favicon.svg`.
- Add real screenshots if you want a dedicated screenshots section (currently the hero uses a CSS mockup only).
- Set the Pro price in `index.astro` + `public/i18n.js` if it differs from `$29`.

