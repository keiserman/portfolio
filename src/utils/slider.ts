import type { NavigationOptions, PaginationOptions } from "swiper/types";

/** Wires a Swiper to the arrows and dots of a SliderControls inside `root`. */
export function sliderControls(root: HTMLElement): {
  navigation: NavigationOptions;
  pagination: PaginationOptions;
} {
  return {
    navigation: {
      prevEl: root.querySelector<HTMLElement>("[data-slider-prev]"),
      nextEl: root.querySelector<HTMLElement>("[data-slider-next]"),
    },
    pagination: {
      el: root.querySelector<HTMLElement>("[data-slider-dots]"),
      clickable: true,
      bulletClass: "slider-controls_dot",
      bulletActiveClass: "is-active",
      renderBullet: (index, className) =>
        `<button type="button" class="${className}" aria-label="Go to slide ${index + 1}"></button>`,
    },
  };
}
