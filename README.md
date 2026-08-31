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
| Forms     | [Formspark](https://formspark.io) + [Botpoison](https://botpoison.io) spam protection |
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

## Contact Form

The homepage contact form submits to **Formspark** via client-side fetch. Spam protection is handled by **Botpoison** before each submission.

- Form markup: `src/components/Contact.astro`
- Submit logic: `src/scripts/contact-form.ts`

To point at a different Formspark endpoint, update the form `action` URL in `Contact.astro`. Botpoison keys live in `contact-form.ts`.

## Deployment

The site is deployed to **Cloudflare Pages**. Connect the repo in the Cloudflare dashboard and use:

- **Build command:** `npm run build`
- **Output directory:** `dist`

