# Kevin Eiserman — Portfolio

My portfolio site, for my work as a Webflow developer for agencies.

**Live:** [keiserman.com](https://www.keiserman.com/)

## Stack

- [Astro 7](https://astro.build/): static site generator
- [Lumos for Astro](https://lumosframework.com/docs/): components, tokens and
  utility classes in plain CSS
- [Swiper](https://swiperjs.com/): hero, work and testimonial sliders
- [Lucide](https://lucide.dev/) icons, copied into `src/assets/icons/`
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
| `npm run check`           | Type-check the project                              |
| `npm run build`           | Build the site to `dist/`                           |
| `npm run preview`         | Preview the production build                        |
| `npm run generate:images` | Regenerate the touch icon, PNG favicon and OG image |

## Project structure

```
src/
  assets/             Fonts, icons, logo and project cover images
  components/         Lumos components, grouped by role (wrapper, typography, item…)
    content/          Site-specific blocks: sliders (ProjectThumbSlider,
                      ProjectSlider, TestimonialSlider, SliderControls),
                      cards, DotGrid, PricingCalculator
  data/               Projects and testimonials
  layouts/            BaseLayout (head, nav, footer)
  pages/              Routes: /, /pricing, /404, /robots.txt
  styles/             base.css (tokens, themes), patterns.css, utilities.css
  utils/slider.ts     Wires Swiper to SliderControls' arrows and dots
  consts.ts           Site name, description, URL and contact email
scripts/              Image generator for the favicon and OG image
public/               Favicon and OG image
```

## Design system

The site follows the Lumos conventions in [LUMOS.md](LUMOS.md). In short:

- **Tokens** live in `src/styles/base.css`: colour swatches and themes, the
  fluid type scale (`--h1` to `--h6`, `--text-large`, `--text-main`,
  `--text-small`), spacing (`--space-1` to `--space-8`) and radii. Change the
  values, keep the names. Pages use the dark theme by default.
- **Build pages from components**: `Section`, `ContentWrapper`, `Grid`,
  `Slider`, `Eyebrow`, `Heading`, `Paragraph`, `ButtonWrapper`, `Button`, `Card`.
- **Utilities** (`.color-faded`, `.background-2`, `.gap-4`…) override one
  thing on one instance. A look that needs several becomes a component variant.
- **Custom components** go in `src/components/content/` only when they own CSS
  or a script, with a root class ending in `_wrap`.
- No px in CSS: rem for lengths, ch for text widths, em for anything tied to
  font size.

## Editing content

Projects and testimonials live in `src/data/`.

**Add a project:** put a 16:9 cover image (2880×1620 works well) in
`src/assets/projects/`, import it at the top of `src/data/projects.ts`, and
add an entry to the `projects` array. The array order is the display order in
both the hero slider and the work slider. Astro resizes and converts the
images to WebP at build time.

**Add a testimonial:** add an entry to the array in `src/data/testimonials.ts`.

## Favicon, OG image and sitemap

`public/favicon.svg` is the source icon. `scripts/generate-images.mjs` builds
`apple-touch-icon.png`, `favicon-32.png` and the 1200×630 `og-image.png` from it,
drawing text with the site's own fonts. Edit the script and run
`npm run generate:images` after changing the logo or headline.

The sitemap is generated at build time by `@astrojs/sitemap` from `SITE_URL`
in `src/consts.ts`, and `src/pages/robots.txt.ts` points to it.

## Deployment

Pushes to `main` deploy to production on Vercel.
