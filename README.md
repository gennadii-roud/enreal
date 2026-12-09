# enreal.studio

Static Astro site with Svelte components, served by a Cloudflare Worker. Same setup as the etats project.

## Develop

```sh
npm install
npm run dev        # Astro dev server
npm run check      # astro check + svelte-check
npm run build      # static build into ./dist
npm run preview    # build, then run the Worker locally with wrangler (needed to test /api/contact)
```

## How it fits together

- `src/pages/*.astro`: one file per page. The service pages share `src/layouts/ServicePage.astro`.
- `src/layouts/Layout.astro`: `<head>`, canonical URL, Open Graph tags and JSON-LD for every page.
- `src/lib/seo/schema.ts`: structured data (business, website, services, price list, FAQ).
- `src/lib/data/*`: content: portfolio cases, packages and prices, FAQ answers, navigation and contacts.
- `worker/index.ts`: the Worker. It handles `POST /api/contact` (sends the form through Resend) and serves everything else from `./dist`.
- `src/pages/llms.txt.ts`, `robots.txt.ts`, the sitemap integration and `/og/*.jpg` share images are generated at build time.

Keep facts consistent with `src/lib/data/packagesData.js`: delivery times, prices and "travel included" are repeated in `src/lib/data/faq.js` and `llms.txt`.

## Media

- Videos are H.264 MP4 with no audio. Each video needs a poster at `static/videos/posters/<same path>.webp`, which is shown before the video loads.
- Images get width and height at build time, plus 640w and 960w WebP copies (see `integrations/responsiveImages.mjs`).
- The font is subset to Latin and weights 400-700 (`static/fonts/googlesansflex-latin.woff2`).

## Deploy

Cloudflare Workers (`wrangler.toml`). The contact form needs one secret:

```sh
npx wrangler secret put RESEND_API_KEY
```
