<template>
  <div class="fixed bottom-0 left-0 right-0 bg-card border-t z-50">
    <div class="flex justify-around items-center h-16">
      <button
        v-for="item in navItems"
        :key="item.id"
        :class="[
          'flex flex-col items-center justify-center w-full h-full gap-1 text-xs',
          activeItem === item.id ? 'text-primary' : 'text-muted-foreground',
        ]"
        @click="$emit('nav-item-click', item.id)"
      >
        <component :is="item.icon" class="h-5 w-5" />
        <span>{{ item.label }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  LayoutDashboard,
  List,
  PiggyBank,
  Wallet,
  Settings,
} from "lucide-vue-next";
import type { NavItem, NavigationItem } from "~/types/navigation";

defineProps<{
  activeItem: NavItem;
}>();

defineEmits<{
  (e: "nav-item-click", item: NavItem): void;
}>();

const navItems: NavigationItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", icon: List },
  { id: "savings", label: "Savings", icon: PiggyBank },
  { id: "accounts", label: "Accounts", icon: Wallet },
  { id: "settings", label: "Settings", icon: Settings },
];
</script>
