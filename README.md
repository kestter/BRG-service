# BRG Service website

Bilingual (Georgian / English) company website built with React and Vite.

```bash
npm install
npm run dev       # local development
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint
```

`dist/` is a static site and can be served by any static host. The build writes an HTML file for every route, so direct links work without rewrite rules.

## Where things live

| What | Where |
| --- | --- |
| Email, phone, address, hours, WhatsApp, social links | `src/config/site.js` |
| Page texts | `src/content/ka.js`, `src/content/en.js` |
| Projects | `src/content/projects/*.json` |
| Blog articles | `src/content/posts/*.json` |
| Photos | `src/assets/photos/*.jpg` |
| Gallery videos | `public/videos/` |
| Colors, type sizes, spacing | `src/styles/tokens.css` |

## Replacing photos

Overwrite the `.jpg` in `src/assets/photos` and keep the file name. Use originals about 2000px wide; the build creates the smaller WebP versions. `public/og-image.jpg` (1200 × 630) is the picture shown when a link is shared.

All current photos are temporary placeholders from Unsplash and Pexels, and `apartment-tour.mp4` is a clip generated from one of them.

## Adding a project or an article

1. Put the photos in `src/assets/photos`.
2. Copy an existing JSON file in `src/content/projects` or `src/content/posts`. The new file name becomes the page address.
3. Edit the texts. Photos are referenced by file name without `.jpg`.

Project fields: `status` is `completed` or `ongoing`; `area` is a number in m² (`null` shows a dash); each gallery item has a `phase` of `before`, `progress` or `result`, plus an optional `video` path. Lists, pages and the sitemap update on the next build.

## Contact form, CRM and analytics

Copy `.env.example` to `.env`:

- `VITE_CONTACT_ENDPOINT` receives the form as a JSON POST (`name`, `phone`, `email`, `message`). Use a form service now or an Odoo webhook later. While it is empty, the form opens the visitor's email app with the message filled in. All delivery code is in `src/config/inquiry.js`.
- `VITE_GA_ID` turns on Google Analytics 4. Form submissions are tracked as `generate_lead`.
