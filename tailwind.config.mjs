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
        "body": [fluid(1, 1.125), { lineHeight: "1.5" }],
        "body-sm": [fluid(0.875, 1), { lineHeight: "1.5" }],
      },
      colors: {
        dark: {
          800: "#1a1a1a",
          900: "#0d0d0d",
        },
      },
    },
  },
  plugins: [],
};
