# Kevin Eiserman — Portfolio

My portfolio site, for my work as a Webflow developer for agencies.

**Live:** [keiserman.com](https://www.keiserman.com/)

## Stack

- [Astro 5](https://astro.build/): static site generator
- [Tailwind CSS 3](https://tailwindcss.com/): styling
- [GSAP](https://gsap.com/) + [SplitType](https://github.com/lukePeavey/SplitType): scroll animations
- [Swiper](https://swiperjs.com/): sliders
- [Alpine.js](https://alpinejs.dev/): pricing calculator
- [astro-icon](https://www.astroicon.dev/) with [Lucide](https://lucide.dev/) icons
- Hosted on [Vercel](https://vercel.com/)

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:4321. No environment variables are needed.

## Scripts

| Command                   | Description                                         |
| ------------------------- | --------------------------------------------------- |
| `npm run dev`             | Start the local dev server                          |
| `npm run build`           | Build the site to `dist/`                           |
| `npm run preview`         | Preview the production build                        |
| `npm run generate:images` | Regenerate the touch icon, PNG favicon and OG image |

## Project structure

```
src/
  assets/projects/    Project cover images (optimized at build time)
  components/         Shared UI (Navbar, Footer, Button, sliders…)
    sections/         Page sections (hero, work, services, process…)
  data/               Projects and testimonials
  layouts/            MainLayout (head, meta, nav, footer)
  pages/              Routes: / and /pricing
  styles/global.css   Global styles and font faces
scripts/              Image generator for the favicon and OG image
public/               Fonts, favicon, OG image, robots.txt
```

## Editing content

Projects and testimonials live in `src/data/`.

**Add a project:** put a 16:9 cover image (2880×1620 works well) in
`src/assets/projects/`, import it at the top of `src/data/projects.ts`, and
add an entry to the `projects` array. The array order is the display order in
both the hero slider and the work section. Astro resizes and converts the
images to WebP at build time.

**Add a testimonial:** add an entry to the array in `src/data/testimonials.ts`.

## Favicon, OG image and sitemap

`public/favicon.svg` is the source icon. `scripts/generate-images.mjs` builds
`apple-touch-icon.png`, `favicon-32.png` and the 1200×630 `og-image.png` from it,
drawing text with the site's own fonts. Edit the script and run
`npm run generate:images` after changing the logo or headline.

The sitemap is generated at build time by `@astrojs/sitemap` from the `site`
URL in `astro.config.mjs`.

## Deployment

Pushes to `main` deploy to production on Vercel.
