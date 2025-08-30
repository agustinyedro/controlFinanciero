<script setup lang="ts">
import { inject } from "vue";
import { UCarouselKey } from "./context";
import type { UCarouselContext } from "~/types/uCarousel";

const carousel = inject<UCarouselContext>(UCarouselKey);
if (!carousel) throw new Error("UCarouselNext must be used inside UCarousel");
</script>

<template>
  <div ref="carousel?.emblaRef" class="overflow-hidden">
    <div
      class="flex"
      :class="carousel?.orientation === 'vertical' ? 'flex-col' : ''"
    >
      <slot />
    </div>
  </div>
</template>
