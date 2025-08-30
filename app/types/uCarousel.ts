import type { EmblaCarouselType } from "embla-carousel";

export type UCarouselApi = EmblaCarouselType;

export interface UCarouselContext {
  emblaRef: HTMLDivElement | null;
  emblaApi: UCarouselApi | null;
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  orientation: "horizontal" | "vertical";
}

export interface UCarouselProps {
  options?: Parameters<typeof import("embla-carousel-vue")["default"]>[1];
  orientation?: "horizontal" | "vertical";
  setApi?: (api: UCarouselApi) => void;
}
