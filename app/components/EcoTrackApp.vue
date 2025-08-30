<template>
  <div class="flex flex-col min-h-screen">
    <DesktopHeader
      v-if="!isMobile"
      @add-transaction="isTransactionDialogOpen = true"
      @add-transfer="isTransferDialogOpen = true"
      @add-savings-jar="isSavingsJarDialogOpen = true"
      @add-account="isAccountDialogOpen = true"
    />

    <main class="flex-grow pb-16 md:pb-0">
      <template v-if="isMobile === undefined">
        <div />
        <!-- Loading state -->
      </template>
      <template v-else-if="isMobile">
        <component :is="mobileContentComponent" />
      </template>
      <template v-else>
        <Dashboard
          :accounts="accounts"
          :transactions="transactions"
          :savings-jars="savingsJars"
          :tags="tags"
          @jar-click="handleOpenAddFundsDialog"
        />
      </template>
    </main>

    <template v-if="isMobile">
      <component :is="mobileFabComponent" />
      <BottomNavBar :active-item="activeNav" @nav-item-click="setActiveNav" />
    </template>

    <!-- Dialogs -->
    <AddAccountDialog
      v-model:open="isAccountDialogOpen"
      @add-account="handleAddAccount"
    />
    <AddTransactionDialog
      v-model:open="isTransactionDialogOpen"
      :accounts="accounts"
      :tags="tags"
      @add-transaction="handleAddTransaction"
    />
    <AddTransferDialog
      v-model:open="isTransferDialogOpen"
      :accounts="accounts"
      @add-transfer="handleAddTransfer"
    />
    <AddSavingsJarDialog
      v-model:open="isSavingsJarDialogOpen"
      @add-savings-jar="handleAddSavingsJar"
    />
    <AddTagDialog v-model:open="isTagDialogOpen" @add-tag="handleAddTag" />
    <EditTagDialog
      v-model:open="isEditTagDialogOpen"
      :tag="selectedTag"
      @edit-tag="handleEditTag"
    />
    <AddFundsToJarDialog
      v-model:open="isAddFundsDialogOpen"
      :jar="selectedJar"
      :accounts="positiveBalanceAccounts"
      @add-funds="handleAddFundsToJar"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, defineAsyncComponent } from "vue";
import type {
  Account,
  Transaction,
  SavingsJar,
  Tag,
  TransactionFormData,
  AccountType,
} from "~/types";

// Import components
import DesktopHeader from "~/components/DesktopHeader.vue";
import BottomNavBar from "~/components/BottomNavBar.vue";
import Dashboard from "~/components/MyDashboard.vue";
import AddAccountDialog from "~/components/AddAccountDialog.vue";
import AddTransactionDialog from "~/components/AddTransactionDialog.vue";
import AddTransferDialog from "~/components/AddTransferDialog.vue";
import AddSavingsJarDialog from "~/components/AddSavingsJarDialog.vue";
import AddTagDialog from "~/components/AddTagDialog.vue";
import EditTagDialog from "~/components/EditTagDialog.vue";
import AddFundsToJarDialog from "~/components/AddFundsToJarDialog.vue";

// Import Lucide icons
import {
  Landmark,
  CreditCard,
  PiggyBank,
  Car,
  Plane,
  Home,
  Gift,
  // PlusCircle,
  // LayoutDashboard,
  // List,
  // Settings,
  ShoppingBasket,
  Car as CarIcon,
  Home as HomeIcon,
  Heart as HealthIcon,
  Shirt,
  Utensils,
  Plus,
  // Tag as TagIcon,
  Wallet,
  DollarSign,
} from "lucide-vue-next";

// Initial data
const initialAccounts: Account[] = [
  {
    id: "acc1",
    name: "Main Checking",
    balance: 5210.5,
    icon: Landmark,
    type: "checking",
  },
  {
    id: "acc2",
    name: "Visa Gold",
    balance: -870.0,
    icon: CreditCard,
    type: "credit-card",
    bankName: "Global Bank",
    cardBrand: "visa",
    last4Digits: "1234",
    creditLimit: 5000,
  },
  {
    id: "acc3",
    name: "High-Yield Savings",
    balance: 12500.0,
    icon: PiggyBank,
    type: "savings",
  },
];

const initialTags: Tag[] = [
  { id: "tag1", name: "Groceries", color: "#4ade80", icon: ShoppingBasket },
  { id: "tag2", name: "Transport", color: "#facc15", icon: CarIcon },
  { id: "tag3", name: "Housing", color: "#60a5fa", icon: HomeIcon },
  { id: "tag4", name: "Health", color: "#f87171", icon: HealthIcon },
  { id: "tag5", name: "Shopping", color: "#c084fc", icon: Shirt },
  { id: "tag6", name: "Food", color: "#fb923c", icon: Utensils },
  { id: "tag7", name: "Salary", color: "#2dd4bf", icon: Plus },
];

const initialTransactions: Transaction[] = [
  // ... (mismo array de transacciones)
];

const initialSavingsJars: SavingsJar[] = [
  {
    id: "jar1",
    name: "New Car",
    icon: Car,
    currentAmount: 8500,
    targetAmount: 25000,
  },
  {
    id: "jar2",
    name: "Vacation to Japan",
    icon: Plane,
    currentAmount: 3200,
    targetAmount: 7000,
  },
  {
    id: "jar3",
    name: "House Down Payment",
    icon: Home,
    currentAmount: 45000,
    targetAmount: 100000,
  },
  {
    id: "jar4",
    name: "Christmas Gifts",
    icon: Gift,
    currentAmount: 250,
    targetAmount: 800,
  },
];

// Reactive state
const accounts = ref<Account[]>(initialAccounts);
const transactions = ref<Transaction[]>(initialTransactions);
const savingsJars = ref<SavingsJar[]>(initialSavingsJars);
const tags = ref<Tag[]>(initialTags);

const isAccountDialogOpen = ref(false);
const isTransactionDialogOpen = ref(false);
const isTransferDialogOpen = ref(false);
const isSavingsJarDialogOpen = ref(false);
const isTagDialogOpen = ref(false);
const isEditTagDialogOpen = ref(false);
const isAddFundsDialogOpen = ref(false);
const selectedJar = ref<SavingsJar | null>(null);
const selectedTag = ref<Tag | null>(null);
const activeNav = ref<NavItem>("dashboard");

// Mobile detection (necesitarás implementar este composable)
const isMobile = useIsMobile();

// Computed
const positiveBalanceAccounts = computed(() =>
  accounts.value.filter((a) => a.balance > 0)
);

const mobileContentComponent = computed(() => {
  switch (activeNav.value) {
    case "dashboard":
      return Dashboard;
    case "transactions":
      return defineAsyncComponent(
        () => import("~/components/TransactionsTable.vue")
      );
    case "savings":
      return defineAsyncComponent(() => import("~/components/SavingsJars.vue"));
    case "accounts":
      return defineAsyncComponent(
        () => import("~/components/AccountsPage.vue")
      );
    case "settings":
      return defineAsyncComponent(
        () => import("~/components/SettingsPage.vue")
      );
    default:
      return Dashboard;
  }
});

const mobileFabComponent = computed(() => {
  // Lógica para FAB móvil (similar a React)
  return defineAsyncComponent(() => import("~/components/MobileFab.vue"));
});

// Methods
const getIconForAccountType = (accountType: AccountType) => {
  switch (accountType) {
    case "checking":
      return Landmark;
    case "savings":
      return PiggyBank;
    case "credit-card":
      return CreditCard;
    case "cash":
      return Wallet;
    case "investment":
      return DollarSign;
    default:
      return Landmark;
  }
};

const handleAddAccount = (data: Omit<Account, "id" | "icon">) => {
  const newAccount: Account = {
    ...data,
    id: `acc${Date.now()}`,
    icon: getIconForAccountType(data.type),
  };
  accounts.value = [...accounts.value, newAccount];
};

const handleAddTransaction = (data: TransactionFormData) => {
  // Implementar lógica de transacciones
};

const handleAddTransfer = (
  fromAccountId: string,
  toAccountId: string,
  amount: number,
  description: string,
  date?: Date
) => {
  // Implementar lógica de transferencias
};

const handleAddSavingsJar = (data: Omit<SavingsJar, "id">) => {
  const newSavingsJar: SavingsJar = {
    ...data,
    id: `jar${Date.now()}`,
  };
  savingsJars.value = [...savingsJars.value, newSavingsJar];
};

const handleAddTag = (tag: Omit<Tag, "id">) => {
  const newTag: Tag = {
    ...tag,
    id: `tag${Date.now()}`,
  };
  tags.value = [...tags.value, newTag];
};

const handleEditTag = (updatedTag: Tag) => {
  tags.value = tags.value.map((t) => (t.id === updatedTag.id ? updatedTag : t));
  isEditTagDialogOpen.value = false;
  selectedTag.value = null;
};

const handleOpenEditTagDialog = (tag: Tag) => {
  selectedTag.value = tag;
  isEditTagDialogOpen.value = true;
};

const handleOpenAddFundsDialog = (jar: SavingsJar) => {
  selectedJar.value = jar;
  isAddFundsDialogOpen.value = true;
};

const handleAddFundsToJar = (
  jarId: string,
  accountId: string,
  amount: number
) => {
  // Implementar lógica de añadir fondos
};

const setActiveNav = (item: NavItem) => {
  activeNav.value = item;
};

// Types
type NavItem =
  | "dashboard"
  | "transactions"
  | "savings"
  | "accounts"
  | "settings";
</script>
