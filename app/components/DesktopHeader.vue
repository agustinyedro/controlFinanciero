<template>
  <div class="flex justify-between items-center p-4 border-b">
    <div class="flex items-center gap-2 font-headline text-lg font-semibold">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        class="size-6 text-primary"
      >
        <path
          d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"
        />
        <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
        <path
          d="M12 2v2M12 20v2M5.636 5.636l1.414 1.414M16.95 16.95l1.414 1.414M2 12h2M20 12h2M5.636 18.364l1.414-1.414M16.95 7.05l1.414-1.414"
        />
      </svg>
      <span>EcoTrack</span>
    </div>
    <div>
      <DropdownMenu
        trigger-label="Add New"
        :options="[
          {
            label: 'New Transaction',
            icon: PlusCircle,
            action: 'add-transaction',
          },
          { label: 'New Transfer', icon: PlusCircle, action: 'add-transfer' },
          {
            label: 'New Savings Jar',
            icon: PlusCircle,
            action: 'add-savings-jar',
          },
          { label: 'New Account', icon: PlusCircle, action: 'add-account' },
        ]"
        @add-transaction="console.log('transaction')"
        @add-transfer="console.log('transfer')"
        @add-savings-jar="console.log('jar')"
        @add-account="console.log('account')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { PlusCircle } from "lucide-vue-next";
import DropdownMenu from "./ui/UDropdown.vue";
</script>
