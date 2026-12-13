# Lucrezia link in bio

Production: https://lucry.online (routes `/hi`, `/here`, `/policy`; `/` redirects to `/hi`).

Static Astro site on Vercel. Every push to `main` deploys to production.

- Bio link: `/hi` → `/here`. `/hi` only asks to open `/here` in the phone's browser (`public/bridge.js`): inside Instagram it shows the open-in-browser card, in any other browser it goes straight to `/here`.
- `/here` shows the photo and the button. For now the button leads to a harmless video (test); on request it switches to `https://bouncy.ai/LucyBorlini`.
- The footer links to `/policy`, a privacy page that names no company or service (`src/components/NeutralPrivacy.astro`, language switch in `public/policy-lang.js`).
- Name, handle, photo and texts: `config/site.config.json`. Photo: `public/lucrezia.jpg` (900×1125).
- Serve the same pages and links to every visitor. No bot or reviewer filtering.
- The CSP in `vercel.json` allows only scripts from the site itself, so nothing is inlined (`assetsInlineLimit: 0`).

Tests: `npm test`.
