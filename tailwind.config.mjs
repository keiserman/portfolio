import defaultTheme from "tailwindcss/defaultTheme";

// Fluid size that scales linearly from `min` rem at a 320px viewport
// to `max` rem at 1440px, matching the Lumos type scale.
const fluid = (min, max) =>
  `clamp(${min}rem, calc(${min}rem + ${max - min} * ((100vw - 20rem) / 70)), ${max}rem)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Google Sans Flex", ...defaultTheme.fontFamily.sans],
        mono: ["Google Sans Code", ...defaultTheme.fontFamily.mono],
      },
      fontSize: {
        // Headings: tight tracking, short line height
        h1: [fluid(3, 5), { lineHeight: "1", letterSpacing: "-0.03em" }],
        h2: [fluid(2.5, 4), { lineHeight: "1", letterSpacing: "-0.03em" }],
        h3: [fluid(2.25, 3), { lineHeight: "1.1", letterSpacing: "-0.03em" }],
        h4: [fluid(1.75, 2), { lineHeight: "1.1", letterSpacing: "-0.03em" }],
        h5: [fluid(1.125, 1.25), { lineHeight: "1.1" }],
        eyebrow: ["0.875rem", { lineHeight: "1.1", letterSpacing: "0.03em" }],
        // Body text
        "body-lg": [fluid(1.125, 1.25), { lineHeight: "1.5" }],
        body: [fluid(1, 1.125), { lineHeight: "1.5" }],
        "body-sm": [fluid(0.875, 1), { lineHeight: "1.5" }],
      },
      // Colours by role. Use these instead of raw colours or opacities.
      colors: {
        surface: {
          DEFAULT: "#0d0d0d", // page background
          raised: "#1a1a1a", // cards, alternate sections
          overlay: "rgb(255 255 255 / 0.1)", // badges, icon tiles
        },
        content: {
          DEFAULT: "#ffffff", // headings, primary text
          muted: "rgb(255 255 255 / 0.7)", // body copy
          subtle: "rgb(255 255 255 / 0.5)", // step numbers, small print
          inverse: "#0d0d0d", // text on light fills
        },
        line: {
          DEFAULT: "rgb(255 255 255 / 0.1)", // card and section borders
          strong: "rgb(255 255 255 / 0.3)", // buttons, dividers, inputs
        },
      },
      height: {
        thumbnail: fluid(8.75, 13.75), // hero project thumbnails
      },
      backgroundImage: {
        // Darkens the middle of a section so text stays readable over a pattern
        spotlight:
          "radial-gradient(ellipse 50% 45% at center, rgb(13 13 13 / 0.9), transparent)",
      },
      maxWidth: {
        container: "80rem",
      },
    },
  },
  plugins: [],
};
