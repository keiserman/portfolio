import type { PaginationOptions } from "swiper/types";

// Shared pagination settings so every slider's dots look and behave the same.
// Dot styles live in global.css under `.pagination-dot`.
export function pagination(el: string): PaginationOptions {
  return {
    el,
    clickable: true,
    bulletClass: "pagination-dot",
    bulletActiveClass: "is-active",
    renderBullet: (index, className) =>
      `<button type="button" class="${className}" aria-label="Go to slide ${index + 1}"></button>`,
  };
}
