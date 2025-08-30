<template>
  <div
    :class="
      cn(
        'rounded-lg border bg-card text-card-foreground shadow-sm',
        props.class
      )
    "
  >
    <!-- Header section - completamente personalizable -->
    <div v-if="$slots.header" :class="cn('card-header', headerClass)">
      <slot name="header" />
    </div>

    <div
      v-else-if="title || description"
      :class="cn('flex flex-col space-y-1.5 p-6', headerClass)"
    >
      <h3
        v-if="title"
        :class="
          cn('text-2xl font-semibold leading-none tracking-tight', titleClass)
        "
      >
        {{ title }}
      </h3>
      <p
        v-if="description"
        :class="cn('text-sm text-muted-foreground', descriptionClass)"
      >
        {{ description }}
      </p>
    </div>

    <!-- Content -->
    <div :class="cn('p-6', contentClass, hasHeader ? 'pt-0' : 'pt-6')">
      <slot />
    </div>

    <!-- Footer -->
    <div
      v-if="$slots.footer"
      :class="cn('flex items-center p-6 pt-0', footerClass)"
    >
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { cn } from "~/lib/utils";

const props = defineProps<{
  class?: string;
  title?: string;
  description?: string;
  headerClass?: string;
  titleClass?: string;
  descriptionClass?: string;
  contentClass?: string;
  footerClass?: string;
}>();

const hasHeader = computed(
  () => props.title || props.description || !!useSlots().header
);
</script>
