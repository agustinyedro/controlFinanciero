<script setup lang="ts">
import {
  DropdownMenuRoot as DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
} from "radix-vue";
import { defineProps, defineEmits } from "vue";

const _props = withDefaults(
  defineProps<{
    triggerLabel?: string;
    options: {
      label: string;
      icon?: import("vue").Component;
      action: string;
    }[];
  }>(),
  {
    triggerLabel: "Abrir menú", // 👈 valor por defecto
  }
);

const emit = defineEmits<(e: string) => void>();
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger class="px-3 py-1.5 bg-gray-200 rounded-md">
      {{ triggerLabel || "Abrir menú" }}
    </DropdownMenuTrigger>

    <DropdownMenuPortal>
      <DropdownMenuContent
        class="z-50 min-w-[8rem] rounded-md border bg-popover p-1 text-sm shadow-md"
      >
        <DropdownMenuItem
          v-for="(opt, i) in options"
          :key="i"
          class="flex items-center gap-2 px-2 py-1.5 rounded-sm focus:bg-accent"
          @click="emit(opt.action)"
        >
          <component :is="opt.icon" v-if="opt.icon" class="w-4 h-4" />
          {{ opt.label }}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenu>
</template>
