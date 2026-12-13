import type { ImageMetadata } from "astro";
import axelaConstruction from "../assets/projects/axela-construction.png";
import aBisselBitachon from "../assets/projects/a-bissel-bitachon.png";
import moltenPerceptions from "../assets/projects/molten-perceptions.png";
import dotsafe from "../assets/projects/dotsafe.png";
import brandchamp from "../assets/projects/brandchamp.png";
import lumispecLighting from "../assets/projects/lumispec-lighting.png";

export interface Project {
  title: string;
  tags: string[];
  description: string;
  image: ImageMetadata;
  link: string;
}

// Displayed in this order in the hero slider and the work section.
export const projects: Project[] = [
  {
    title: "Axela Construction",
    tags: ["Development"],
    description: "Full-service Connecticut construction group helping owners and developers add value and longevity through commercial builds.",
    image: axelaConstruction,
    link: "https://www.axelaconstruction.com/",
  },
  {
    title: "A Bissel Bitachon",
    tags: ["Development"],
    description: "A Bissel Bitachon is a movement to bring more faith and inner peace into your life, one small step at a time.",
    image: aBisselBitachon,
    link: "https://www.abisselbitachon.com/",
  },
  {
    title: "Molten Perceptions",
    tags: ["Development"],
    description: "Shape the way the world perceives you. Creating brands that forge impressions and drive influence.",
    image: moltenPerceptions,
    link: "https://www.moltenperceptions.com/",
  },
  {
    title: "Dotsafe",
    tags: ["Development"],
    description: "Providing cyber insurance solutions to protect businesses from data breaches, ransomware, and cyber threats.",
    image: dotsafe,
    link: "https://www.dotsafe.com/",
  },
  {
    title: "BrandChamp",
    tags: ["Development"],
    description: "Creating unique and compelling brand identities through innovative design and comprehensive branding strategies that help businesses stand out and succeed.",
    image: brandchamp,
    link: "https://www.brandchamp.studio/",
  },
  {
    title: "Lumispec Lighting",
    tags: ["Development"],
    description: "Lighting design, photometrics, specifications, and product sourcing for architects, designers, contractors, and developers.",
    image: lumispecLighting,
    link: "https://www.lumispeclighting.com/",
  },
];
