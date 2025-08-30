<script setup lang="ts">
import { inject } from "vue";
import { ArrowRight } from "lucide-vue-next";
import { UCarouselKey } from "./context";
import type { UCarouselContext } from "~/types/uCarousel";

const carousel = inject<UCarouselContext>(UCarouselKey);
if (!carousel) throw new Error("UCarouselPrev must be used inside UCarousel");
</script>

<template>
  <button
    :disabled="!carousel?.canScrollNext"
    class="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-white p-2 shadow"
    @click="carousel?.scrollNext()"
  >
    <ArrowRight class="w-5 h-5" />
    <span class="sr-only">Next slide</span>
  </button>
</template>
