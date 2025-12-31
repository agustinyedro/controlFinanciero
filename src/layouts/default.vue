<template>
  <div class="min-h-screen bg-base-200 text-base-content font-sans">
    <Sidebar />
    <div class="lg:pl-64 flex flex-col min-h-screen">
      <Header />
      <main class="flex-grow p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
        <slot />
      </main>
    </div>
    <BottomNav />
    <TransactionModal
      v-if="showAddTransaction"
      @close="showAddTransaction = false"
      @save="handleSaveTransaction"
    />
    <DebugTheme />
  </div>
</template>

<script setup lang="ts">
// Components are auto-imported in Nuxt, but we might need explicit imports if auto-import config is off or to be safe initially.
// However, Nuxt auto-imports components from ~/components by default.
// Composables are also auto-imported.

const { showAddTransaction } = useModal(); // Assumes useModal is in composables and properly exported
const databaseStore = useDatabaseStore();

const handleSaveTransaction = (transactionData: any) => {
  // Type needs fix or import
  databaseStore.addTransaction(transactionData);
  showAddTransaction.value = false;
};
</script>

<style>
.font-sans {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
}
</style>
