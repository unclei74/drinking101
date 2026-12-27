# Drinking 101 (Vite + React + Cloudflare Workers)

This project is a simple SPA styled to match the provided screenshot, with a pencil-drawn bar background and the headline/body text:

**Headline:** Drink Better, Not Just More.  
**Body:** Welcome to your new home for “liquid intelligence.” … (as on the homepage)

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to Cloudflare Workers (Wrangler)

1) Login (once):

```bash
npx wrangler login
```

2) Build and deploy:

```bash
npm run build
npm run deploy
```

The Worker in `src/index.ts` serves static assets from `./dist` via `env.ASSETS.fetch(request)`.
If an asset is not found (404) and the URL path has no file extension, it falls back to `/index.html` (SPA routing).

## Cloudflare Pages (optional)

- Build command: `npm run build`
- Output directory: `dist`

## SEO

- `index.html` includes a meta description
- `public/robots.txt` + `public/sitemap.xml` included
- Semantic headings (`h1`, `h2`) used across pages
