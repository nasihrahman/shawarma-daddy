# Shawarma Daddy

This site uses the Next.js App Router. Run `npm ci` to install dependencies and `npm run dev` for local development.

Run `npm run build` followed by `npm start` to preview the production site. The default address is http://localhost:3000.

## Deployment

Use the Next.js framework preset and its default output directory. Clear any old Vite build or `dist` overrides.

The canonical domain is https://shawarmadaddy.in. To change it, set `SITE_URL` before building.

## Content and search

- Edit route metadata, social images and indexing rules in `src/seo.js`. The sitemap and robots file are generated at build time.
- Replace sample outlets in `src/locations.js` before removing the locations page's `noIndex` flag.
- Replace sample reviews and Instagram posts in `src/content.js`. The forms in `src/api.js` still use a demo handler.
- Page content lives under `src/app` and `src/components`. Shared CSS and page styles are under `src/styles`.
