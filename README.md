# Shawarma Daddy

This site uses the Next.js App Router. Run `npm ci` to install dependencies and `npm run dev` for local development.

Run `npm run build` followed by `npm start` to preview the production site. The default address is http://localhost:3000.

## Deployment

Use the Next.js framework preset and its default output directory. Clear any old Vite build or `dist` overrides.

The canonical domain is https://shawarmadaddy.in. To change it, set `SITE_URL` before building.

## Content and search

- Edit route metadata, social images and indexing rules in `src/seo.js`. The sitemap and robots file are generated at build time.
- Replace sample outlets in `src/locations.js` before removing the locations page's `noIndex` flag.
- Replace sample reviews in `src/content.js`. The forms in `src/api.js` still use a demo handler.
- Page content lives under `src/app` and `src/components`. Shared CSS and page styles are under `src/styles`.

## Instagram feed

Set up [Instagram API with Instagram Login](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login) in a Meta app. Have the owner authorize the Shawarma Daddy Business or Creator account with `instagram_business_basic`.

Put the numeric Instagram user ID from that authorization and the long-lived user token in your local `.env.local` and your production host's private environment settings. Set these before building.

```dotenv
INSTAGRAM_USER_ID=
INSTAGRAM_ACCESS_TOKEN=
```

Home and About fetch and cache up to six posts on the Next.js server. If the feed is unavailable, they show any fallback posts from `src/content.js` and the Instagram profile link. Refresh the long-lived token before it expires and update the host secret if the token changes. Live refresh requires a Next.js runtime with revalidation or an equivalent backend, such as a Pages Function for a static export.
