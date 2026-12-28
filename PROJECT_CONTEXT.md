# Shawarma Daddy project context

Working-tree handoff for the Next.js migration, 28 December 2026. This document describes the source available locally, including uncommitted edits. The branch is `nextjs-migration` and tracks `origin/nextjs-migration`. Verify deployment separately before treating a local change as live.

## Product and brand

Shawarma Daddy is a customer-facing restaurant website for menu discovery, brand storytelling, outlet information, franchise enquiries and complaints. Its canonical domain is `https://shawarmadaddy.in`. Brand copy describes a business that grew from a 300-square-foot kiosk to multiple outlets. It connects Chef Marwan’s 150-year-old Syrian family recipe with Kerala masala. The business supplied the history, central kitchen practices and quality control details used on the site.

The About Us page covers the family story, spice research spanning Spain, Turkey, Syria, Lebanon and China, and sanitation procedures overseen by the quality control team. Our Kitchen covers preparation. Keep those two pages distinct. The cropped About Us portrait uses a generic chef description because the name on the pictured uniform differs from the name in the story.

## Runtime and architecture

The project uses JavaScript, JSX, Next.js App Router, React 19 and modular CSS. The lockfile records the installed versions. The migration replaced the original Vite entry point, React Router and catch-all HTML rewrite. Next.js generates HTML for each public page at build time. Internal links use Next.js client navigation. Browser interactions live in client components, including the mobile menu, review carousel, gallery dialog, forms, wheel scrolling and hero playback.

The main data flow is a local content module feeding a page component, which Next.js renders through the shared layout. Only the demo forms have a submission function. Express, pg, Helmet, express-rate-limit and qrcode appear in package dependencies. The current application uses local data modules for its menu and outlets. There is no implemented database, ordering integration, admin dashboard or authenticated account flow.

## Routes and responsibilities

| URL | Implementation | Customer experience |
| --- | --- | --- |
| `/` | `src/app/page.jsx` | Video hero, chef introduction, brand story, Maria and Shami specials, review carousel and Instagram section. The underlined Learn more link opens Our Kitchen. |
| `/about` | `src/app/about/page.jsx` | From Syria to Kerala, brand growth, chef portrait, spice research, food safety and a chef quote. Links to the menu and kitchen. |
| `/menu` | `src/components/Menu.jsx` | Categorised menu with INR prices, descriptions, dietary or popularity tags and an Order Now link to Locations. Includes menu structured data. |
| `/process` | `src/components/Process.jsx` | Navigation label **Our Kitchen**. Unnumbered sections cover the family recipe, cold storage, marination, central kitchen, in-house sauce and serving. The YouTube section is commented out pending the real video. |
| `/gallery` | `src/components/Gallery.jsx` | Responsive photo grid and enlarged native dialog with previous, next and keyboard navigation. |
| `/locations` | `src/components/Locations.jsx` | Outlet cards with maps, phone links and hours. Currently uses sample outlets. |
| `/franchise` and `/complaints` | `src/components/Forms.jsx` | Two distinct forms share layout, fields, validation and submission states. |
| `/sitemap.xml` and `/robots.txt` | `src/app/sitemap.js`, `src/app/robots.js` | Generated search discovery endpoints. |
| Missing route or render error | `src/app/not-found.jsx`, `src/app/error.jsx` | Branded missing-page view and retry UI. |

Each named route has a corresponding `src/app/<segment>/page.jsx` file. The home route uses `src/app/page.jsx`. The shared `src/app/layout.jsx` loads global styling, navigation, fonts and footer links. `src/components/Navbar.jsx` handles the sticky header, mobile menu and home hero scroll state.

## Content editing map

| File | Contents and conventions |
| --- | --- |
| `src/content.js` | Navigation shared by header and footer, home-page reviews, Instagram entries, classic dishes and the special house recipe feature. |
| `src/menu.js` | Menu categories, notes and items. Prices may be numbers or strings for multiple sizes. Tags are spicy, veg and best. Preserve price variants when editing. |
| `src/locations.js` | Outlet names, address lines, phone numbers, hours and image choices. The complaint form also uses these names for its outlet selector. |
| `src/process.js` | Kitchen sections and their photos, cutouts or icons. Holds the sample YouTube URL and embed conversion helper. Rendering the video also requires enabling its section in Process.jsx. |
| `src/seo.js` | Public origin, route titles, descriptions, preview images, indexing flags, sitemap paths and organization data. |
| `src/api.js` | Demo submission function used by both forms. |

## Forms and customer data

The franchise form asks for contact details, preferred city, budget, background, property availability and optional additional details. The complaint form asks for name, phone, optional email, outlet, visit date, complaint type, optional order number and a description.

The shared form collects browser FormData and calls `submitForm(kind, data)`. The current handler logs the submitted values to the browser console and generates an SD-prefixed reference locally. The confirmation screen does not establish delivery to the business. Before accepting real enquiries, replace the demo handler with a receiving service, remove the personal-data console log and test both success and failure paths.

## Styles, interaction and media

- `src/styles.css` imports shared styles from `src/styles/` and page styles from `src/styles/pages/`. Properties are formatted one per line. Shared files cover base rules, layout, navigation, footer and common buttons.
- The site uses red, yellow, cream and dark backgrounds, local Norwester display lettering, and Montserrat and Poppins through Google Fonts. Page content has a 250 ms entrance transition that respects reduced-motion preferences.
- `src/components/useWheelScroll.js` handles eased wheel movement. `HeroVideo.jsx` handles video playback and reduced motion. `Reviews.jsx` controls horizontal carousel movement.
- `public/hero.mp4` is the homepage background video, about 23.8 MB. Imported photography and branding live in `src/assets/`. Next.js Image handles responsive versions where used.
- Key WebP photographs include `about-chef.webp` for the cropped About Us portrait, `chef-marwan.webp` for the transparent homepage cutout, `legacy-chef.webp` for the kitchen history and `special-sauce.webp` for the signature sauce. Other assets include `stand.webp`, `maria.webp`, `shami.webp`, the logo, wordmark and local font. Original PNG and JPEG sources were retained.

## Search and sharing

Each content page uses `pageMetadata(path)`. Canonical URLs, Open Graph and Twitter cards derive from the route registry. The homepage emits Organization JSON-LD. The menu emits Menu, MenuSection and MenuItem data and INR offers for single numeric prices. Public paths feed the sitemap. Robots allows crawling and points to the sitemap.

`SITE_URL` can override the default domain at build time. Vercel preview builds set page metadata to noindex when `VERCEL_ENV=preview`. Locations has its own noindex flag while sample details remain and is omitted from the sitemap. To enable local discovery, replace the outlet data first, then remove the flag and rebuild. A new route needs a page file and a metadata registry entry to follow the current pattern.

## Development and deployment

From the repository root, install the lockfile dependencies with `npm ci`. Start development with `npm run dev`. For a production check, run `npm run build`, then `npm start`. `npm run preview` also starts the previously built application. The default local URL is `http://localhost:3000`. Build output goes to `.next/`. The package has no dedicated lint or test script.

On Vercel use the Next.js preset and its default output settings. Remove legacy Vite or dist overrides. The intended migration workflow is to review the migration branch and its preview before merging into main. Check `git status --short --branch` before committing because local assets and page changes can exist outside the remote branch. Repository-specific agent instructions are in `AGENTS.md`.

## Current launch checks

1. Replace the sample outlet addresses, phone numbers and opening hours. Order Now currently routes visitors to Locations.
2. Replace sample reviews and Instagram entries with genuine business content. Verify the actual ordering destination and official video before enabling either integration.
3. Connect both forms to the business workflow. A privacy policy page has been discussed and is absent from the current route tree.
4. Check direct loads and internal navigation for all eight pages in a production preview. On mobile, check header fit, the chef section boundary, gallery controls, form labels and scrolling.
5. Check images, video playback, missing-route handling, canonical URLs, sitemap and robots output on the deployed domain. Previous local production builds succeeded. Live deployment status and search indexing require separate verification.
