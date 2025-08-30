<script setup lang="ts">
import { ref, onMounted } from "vue";
import useEmblaCarousel from "embla-carousel-vue";
import type { UCarouselProps } from "~/types/uCarousel";

const props = defineProps<UCarouselProps>();

// Tupla del carousel: [ref contenedor, API]
const [emblaRef, emblaApiRef] = useEmblaCarousel({
  loop: false,
  axis: props.orientation === "horizontal" ? "x" : "y",
  ...props.options,
});

// Reactive buttons
const canScrollPrev = ref(false);
const canScrollNext = ref(false);

// Funciones de scroll
const _scrollPrev = () => emblaApiRef.value?.scrollPrev();
const _scrollNext = () => emblaApiRef.value?.scrollNext();

const updateButtons = () => {
  if (!emblaApiRef.value) return;
  canScrollPrev.value = emblaApiRef.value.canScrollPrev();
  canScrollNext.value = emblaApiRef.value.canScrollNext();
};

onMounted(() => {
  if (!emblaApiRef.value) return;

  emblaApiRef.value.on("select", updateButtons);
  emblaApiRef.value.on("reInit", updateButtons);
  updateButtons();

  props.setApi?.(emblaApiRef.value);
});
</script>

<template>
  <div ref="emblaRef" class="overflow-hidden">
    <div class="flex">
      <slot />
    </div>
  </div>
</template>
