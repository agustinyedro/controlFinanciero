<script setup lang="ts">
import { AvatarRoot, AvatarFallback } from "radix-vue";
import { computed } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  class?: string;
}>();

const rootClasses = computed(() =>
  cn(
    "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
    props.class
  )
);

const fallbackClasses = computed(() =>
  cn("flex h-full w-full items-center justify-center rounded-full bg-muted")
);
</script>

<template>
  <AvatarRoot :class="rootClasses">
    <!-- Slot dinámico para la imagen -->
    <slot name="image" />

    <!-- Fallback dinámico -->
    <AvatarFallback :class="fallbackClasses">
      <slot name="fallback" />
    </AvatarFallback>
  </AvatarRoot>
</template>
