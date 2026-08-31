# BSIS Website

Marketing site for [BSIS Zrt.](https://bsis.hu) — an IT services company. Built as a static, server-first Astro site with minimal client-side JavaScript.

## Tech Stack


| Layer     | Technology                                                   |
| --------- | ------------------------------------------------------------ |
| Framework | [Astro](https://astro.build) 7                               |
| Language  | TypeScript                                                   |
| Styling   | [Tailwind CSS](https://tailwindcss.com) v4                   |
| Runtime   | Node.js ≥ 22.12                                              |
| Assets    | [Cloudflare R2](https://developers.cloudflare.com/r2/) CDN   |
| Hosting   | [Cloudflare Pages](https://developers.cloudflare.com/pages/) |


## Getting Started

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output → ./dist/
npm run preview  # preview production build locally
```

## Project Structure

```text
src/
├── components/   # Reusable Astro components
├── layouts/      # Page layouts
├── pages/        # File-based routes
├── scripts/      # Client-side JS (modular, per feature)
├── lib/          # Shared utilities (e.g. asset URLs)
└── data/         # Static content
```

Image assets are served from R2. Use `asset()` from `src/lib/assets.ts` — do not hardcode CDN URLs in components.

## Deployment

The site is deployed to **Cloudflare Pages**. Connect the repo in the Cloudflare dashboard and use:

- **Build command:** `npm run build`
- **Output directory:** `dist`

