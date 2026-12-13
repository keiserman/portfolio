# Kevin Eiserman — Portfolio

My portfolio site, for my work as a Webflow developer for agencies.

**Live:** [keiserman.com](https://www.keiserman.com/)

## Stack

- [Astro 5](https://astro.build/): static site generator
- [Tailwind CSS 3](https://tailwindcss.com/): styling
- [Sanity](https://www.sanity.io/): headless CMS for projects and testimonials
- [GSAP](https://gsap.com/) + [SplitType](https://github.com/lukePeavey/SplitType): scroll animations
- [Swiper](https://swiperjs.com/): sliders
- [Alpine.js](https://alpinejs.dev/): pricing calculator
- [astro-icon](https://www.astroicon.dev/) with [Lucide](https://lucide.dev/) icons
- Hosted on [Vercel](https://vercel.com/)

## Getting started

```bash
npm install
cp .env.example .env   # then fill in your Sanity project ID
npm run dev
```

The dev server runs at http://localhost:4321.

### Environment variables

| Variable                   | Description                          |
| -------------------------- | ------------------------------------ |
| `PUBLIC_SANITY_PROJECT_ID` | Sanity project ID                    |
| `PUBLIC_SANITY_DATASET`    | Sanity dataset (default: `production`) |

The same variables need to be set in the Vercel project settings.

## Scripts

| Command           | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the local dev server          |
| `npm run build`   | Build the site to `dist/`           |
| `npm run preview` | Preview the production build        |
| `npm run generate:images` | Regenerate the touch icon, PNG favicon and OG image |

## Project structure

```
src/
  components/         Shared UI (Navbar, Footer, Button, sliders…)
    sections/         Page sections (hero, work, services, process…)
  layouts/            MainLayout (head, meta, nav, footer)
  lib/sanity.ts       Sanity client and image URL helper
  pages/              Routes: / and /pricing
  styles/global.css   Global styles and font faces
sanity/schemas/       Sanity schemas (project, testimonial)
scripts/              Sanity seed script and image generator
public/               Fonts, favicon, OG image, robots.txt
```

## Content (Sanity)

Projects and testimonials are managed in Sanity and fetched at build time.
The schemas live in `sanity/schemas/`, and the Studio is configured in
`sanity.config.ts`.

The seed script writes to the dataset and needs a write token:

```bash
SANITY_TOKEN=your-token node scripts/seed-testimonials.mjs
```

Never commit a token to the repo.

## Favicon, OG image and sitemap

`public/favicon.svg` is the source icon. `scripts/generate-images.mjs` builds
`apple-touch-icon.png`, `favicon-32.png` and the 1200×630 `og-image.png` from it,
drawing text with the site's own fonts. Edit the script and run
`npm run generate:images` after changing the logo or headline.

The sitemap is generated at build time by `@astrojs/sitemap` from the `site`
URL in `astro.config.mjs`.

## Deployment

Pushes to `main` deploy to production on Vercel. Content changes in Sanity
show up on the site only after a rebuild, so trigger a redeploy (or set up a
Sanity webhook to a Vercel deploy hook).
