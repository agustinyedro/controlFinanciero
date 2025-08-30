<template>
  <div class="flex-1 space-y-4 p-4 md:p-8 pt-6">
    <div class="flex items-center justify-between space-y-2">
      <h2 class="text-3xl font-bold tracking-tight font-headline">Dashboard</h2>
    </div>

    <AccountsList v-if="isMobile" :accounts="accounts" />

    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <SummaryCard
        title="Total Balance"
        :value="totalBalance"
        :icon="DollarSign"
      />
      <SummaryCard
        title="Total Income"
        :value="totalIncome"
        :icon="ArrowUp"
        :is-positive="true"
      />
      <SummaryCard
        title="Total Expenses"
        :value="totalExpenses"
        :icon="ArrowDown"
        :is-positive="false"
      />
    </div>

    <SavingsJars
      v-if="!isMobile"
      :savings-jars="savingsJars"
      @jar-click="$emit('jarClick', $event)"
    />

    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
      <div class="col-span-1 lg:col-span-4 grid gap-4">
        <Card class="col-span-1">
          <CardHeader>
            <CardTitle>Spending Overview</CardTitle>
          </CardHeader>
          <CardContent class="pl-2">
            <SpendingChart :transactions="transactions" :tags="tags" />
          </CardContent>
        </Card>
        <div class="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Current Month Income</CardTitle>
            </CardHeader>
            <CardContent>
              <IncomeChart :transactions="transactions" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Expenses Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <ExpensesPieChart :transactions="transactions" :tags="tags" />
            </CardContent>
          </Card>
        </div>
      </div>
      <div class="col-span-1 lg:col-span-3">
        <AIInsights :transactions="transactions" :net-balance="totalBalance" />
      </div>
    </div>

    <TransactionsTable
      v-if="!isMobile"
      :transactions="transactions"
      :accounts="accounts"
      :tags="tags"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Account, Transaction, SavingsJar, Tag } from "~/types";

// Import Lucide icons
import { DollarSign, ArrowUp, ArrowDown } from "lucide-vue-next";

// Import components
import SummaryCard from "~/components/SummaryCard.vue";
import SpendingChart from "~/components/SpendingChart.vue";
import TransactionsTable from "~/components/TransactionsTable.vue";
import AIInsights from "~/components/AIInsights.vue";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import ExpensesPieChart from "~/components/ExpensesPieChart.vue";
import IncomeChart from "~/components/IncomeChart.vue";
import SavingsJars from "~/components/SavingsJars.vue";
import AccountsList from "~/components/AccountsList.vue";

// Props
const props = defineProps<{
  accounts: Account[];
  transactions: Transaction[];
  savingsJars: SavingsJar[];
  tags: Tag[];
}>();

defineEmits<{
  jarClick: [jar: SavingsJar];
}>();

// Composable for mobile detection
const isMobile = useIsMobile();

// Computed properties
const totalBalance = computed(() =>
  props.accounts.reduce((sum, acc) => sum + acc.balance, 0)
);

const totalIncome = computed(() =>
  props.transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)
);

const totalExpenses = computed(() =>
  props.transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)
);
</script>
