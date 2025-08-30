<script setup lang="ts">
import { computed } from "vue";

type Variant = "default" | "destructive";

const props = withDefaults(
  defineProps<{
    variant?: Variant;
    title?: string;
    description?: string;
    icon?: import("vue").Component; // lucide-vue o cualquier componente
    class?: string;
  }>(),
  {
    variant: "default",
    title: "", // default vacío
    description: "", // default vacío
    icon: undefined, // default undefined
    class: "", // default vacío
  }
);

const baseClasses =
  "relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:-translate-y-[3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground";

const variantClasses: Record<Variant, string> = {
  default: "bg-background text-foreground",
  destructive:
    "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive",
};

const alertClasses = computed(
  () => `${baseClasses} ${variantClasses[props.variant]} ${props.class ?? ""}`
);
</script>

<template>
  <div role="alert" :class="alertClasses">
    <!-- Icono opcional -->
    <component :is="icon" v-if="icon" class="h-4 w-4" />

    <!-- Contenido -->
    <div>
      <h5
        v-if="props.title"
        class="mb-1 font-medium leading-none tracking-tight"
      >
        {{ props.title }}
      </h5>

      <div v-if="props.description" class="text-sm [&_p]:leading-relaxed">
        {{ props.description }}
      </div>

      <!-- Slot para contenido extra -->
      <slot />
    </div>
  </div>
</template>
