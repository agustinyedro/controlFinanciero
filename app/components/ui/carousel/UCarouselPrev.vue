<script setup lang="ts">
import { inject } from "vue";
import { ArrowLeft } from "lucide-vue-next";
import { UCarouselKey } from "./context";
import type { UCarouselContext } from "~/types/uCarousel";

const carousel = inject<UCarouselContext>(UCarouselKey);
if (!carousel) throw new Error("UCarouselNext must be used inside UCarousel");
</script>

<template>
  <button
    :disabled="!carousel?.canScrollPrev"
    class="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-white p-2 shadow"
    @click="carousel?.scrollPrev()"
  >
    <ArrowLeft class="w-5 h-5" />
    <span class="sr-only">Previous slide</span>
  </button>
</template>
