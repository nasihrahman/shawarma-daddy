# Shawarma Daddy

This site uses the Next.js App Router. Run `npm ci` to install dependencies and `npm run dev` for local development.

Run `npm run build` followed by `npm start` to preview the production site. The default address is http://localhost:3000.

## Deployment

Use the Next.js framework preset and its default output directory. Clear any old Vite build or `dist` overrides.

The canonical domain is https://shawarmadaddy.in. To change it, set `SITE_URL` before building.

## Content and search

- Edit route metadata, social images and indexing rules in `src/seo.js`. The sitemap and robots file are generated at build time.
- Edit outlet addresses, photos and daily hours in `src/locations.js`. Use 24-hour integers for `opens` and `closes` (0 is midnight). Rebuild to refresh the outlet pages, restaurant metadata and sitemap.
- The forms in `src/api.js` still use a demo handler.
- Page content lives under `src/app` and `src/components`. Shared CSS and page styles are under `src/styles`.

## Instagram feed

Set up [Instagram API with Instagram Login](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login) in a Meta app. Have the owner authorize the Shawarma Daddy Business or Creator account with `instagram_business_basic`.

Put the numeric Instagram user ID from that authorization and the long-lived user token in your local `.env.local` and your production host's private environment settings. Set these before building.

```dotenv
INSTAGRAM_USER_ID=
INSTAGRAM_ACCESS_TOKEN=
```

Home and About fetch and cache up to six posts on the Next.js server. If the feed is unavailable, they show any fallback posts from `src/content.js` and the Instagram profile link. Refresh the long-lived token before it expires and update the host secret if the token changes. Live refresh requires a Next.js runtime with revalidation or an equivalent backend, such as a Pages Function for a static export.

## Google reviews for one outlet

1. Choose a verified outlet that Shawarma Daddy owns or manages. Ask the Business Profile owner or manager to request [Business Profile API access](https://developers.google.com/my-business/content/prereqs) for their Google Cloud project. After approval, enable Google My Business API for the v4 reviews endpoint and enable My Business Account Management API and My Business Business Information API for looking up the IDs.
2. Set up [OAuth consent and a Web application client](https://developers.google.com/my-business/content/implement-oauth). For a one-time authorization through [Google OAuth 2.0 Playground](https://developers.google.com/oauthplayground/), register `https://developers.google.com/oauthplayground` as an authorized redirect URI. In Playground settings choose **Use your own OAuth credentials**, keep **Access type** set to **Offline**, authorize `https://www.googleapis.com/auth/business.manage` as the account owner or manager, and exchange the code. Store the refresh token privately. An external consent screen in Testing typically gives a refresh token that expires after seven days. Complete the applicable production publishing and verification steps before generating the VPS token.
3. With the authorized access token, use Playground's request step to send a GET to `https://mybusinessaccountmanagement.googleapis.com/v1/accounts`. Use the ID from the account that manages the outlet. Then send a GET to `https://mybusinessbusinessinformation.googleapis.com/v1/accounts/ACCOUNT_ID/locations?readMask=name,title,storefrontAddress`. Match the address to the outlet and use the number from `locations/LOCATION_ID`.
4. Configure the variables below in your private `.env.local` or VPS environment. Set the outlet name to the matching name in `src/locations.js` so the carousel label and Google Maps link match the ID. Rebuild and restart the app.

```dotenv
GOOGLE_REVIEWS_OUTLET=Kakkanad
GOOGLE_BUSINESS_ACCOUNT_ID=
GOOGLE_BUSINESS_LOCATION_ID=
GOOGLE_BUSINESS_CLIENT_ID=
GOOGLE_BUSINESS_CLIENT_SECRET=
GOOGLE_BUSINESS_REFRESH_TOKEN=
```

The homepage calls Google's [reviews list endpoint](https://developers.google.com/my-business/reference/rest/v4/accounts.locations.reviews/list) with `orderBy=rating desc` and displays up to five written reviews rated four or five stars. The section links to the full listing on Google Maps, including when credentials are missing or Google is unavailable. The site refreshes the access token as needed and fetches review content at request time.
