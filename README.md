# Kevin Eiserman — Portfolio

My portfolio site, for my work as a Webflow developer for agencies.

**Live:** [keiserman.com](https://www.keiserman.com/)

## Stack

- [Astro 5](https://astro.build/): static site generator
- [Tailwind CSS 3](https://tailwindcss.com/): styling
- [GSAP](https://gsap.com/): scroll animations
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
  components/         Site-level pieces (Navbar, Footer, sliders, DotGrid)
    sections/         Page sections (hero, work, services, process…)
    ui/               Design-system components (Section, Button, Card…)
  data/               Projects and testimonials
  layouts/            MainLayout (head, meta, nav, footer)
  lib/slider.ts       Shared slider pagination settings
  pages/              Routes: / and /pricing
  styles/global.css   Global styles and font faces
scripts/              Image generator for the favicon and OG image
public/               Fonts, favicon, OG image, robots.txt
```

## Design system

Styles are built from tokens in `tailwind.config.mjs` and components in
`src/components/ui/`. Prefer these over one-off classes: no arbitrary values
(`[...]`), inline styles, `!` overrides or px values in CSS. If something new
is needed, add a token or a component variant.

**Tokens**

- **Type:** `text-h1`–`text-h5`, `text-body-lg`, `text-body`, `text-body-sm`,
  `text-eyebrow`. Sizes are fluid between 320px and 1440px viewports.
  `h1`, `h2` and `h3` elements get their heading style automatically.
- **Colour by role:** `surface` (page), `surface-raised` (cards, alternate
  sections), `surface-overlay` (badges, icon tiles), `content`,
  `content-muted` (body copy), `content-subtle`, `content-inverse` (text on
  light fills), `line` and `line-strong` (borders).
- **Spacing:** Tailwind's default rem scale. Stick to `2`, `3`, `4`, `6`, `8`,
  `12` and `16` for gaps.

**Components** (`src/components/ui/`)

| Component       | Use                                                                                                   |
| --------------- | ----------------------------------------------------------------------------------------------------- |
| `Section`       | Every page section. `size="md" \| "lg"`, `surface="base" \| "raised"`, `bleed` for full-width content |
| `Container`     | Page padding and max width                                                                            |
| `SectionHeader` | Eyebrow, heading, intro and buttons at the top of a section                                           |
| `Card`          | Bordered card. `surface="base"` when it sits on a raised section                                      |
| `Button`        | Pill link button. `variant="primary" \| "secondary"`                                                  |
| `IconButton`    | Round icon-only button (slider arrows)                                                                |
| `IconBadge`     | Icon tile at the top of cards                                                                         |
| `Badge`         | Small uppercase tag                                                                                   |

Swiper sliders use the modifier classes in `src/styles/global.css`
(`slider-bleed`, `slide-fit`, `slide-stretch`, `slider-focus`) and the shared
`pagination()` helper in `src/lib/slider.ts`.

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
