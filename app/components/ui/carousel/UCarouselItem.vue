<script setup lang="ts">
import { inject, computed } from "vue";
import { UCarouselKey } from "./context";
import type { UCarouselContext } from "~/types/uCarousel";

const carousel = inject<UCarouselContext>(UCarouselKey);
if (!carousel) throw new Error("UCarouselNext must be used inside UCarousel");
const orientation = computed(() => carousel?.orientation ?? "horizontal");
</script>

<template>
  <div
    class="min-w-0 flex-shrink-0 flex-grow-0"
    :class="
      orientation === 'horizontal' ? 'basis-full pl-4' : 'pt-4 basis-full'
    "
  >
    <slot />
  </div>
</template>
