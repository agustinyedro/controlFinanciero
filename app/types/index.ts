// types/index.ts

// Para iconos en Vue, usamos Component importado directamente
import type { Component } from "vue";

export type AccountType =
  | "checking"
  | "savings"
  | "credit-card"
  | "cash"
  | "investment";
export type CardBrand = "visa" | "mastercard" | "amex" | "other";

export interface Account {
  id: string;
  name: string;
  balance: number;
  icon: Component; // Cambiado de React.ComponentType a Component de Vue
  type: AccountType;
  // Optional fields for credit cards
  bankName?: string;
  cardBrand?: CardBrand;
  last4Digits?: string;
  creditLimit?: number;
  closingDate?: number; // Day of the month
  paymentDueDate?: number; // Day of the month
}

export interface Tag {
  id: string;
  name: string;
  color: string;
  icon: Component; // Cambiado de React.ComponentType a Component de Vue
}

export interface Transaction {
  id: string;
  accountId: string;
  type: "income" | "expense" | "transfer";
  amount: number;
  description: string;
  date: Date;
  tags: string[]; // This will now store tag IDs
  fromAccountId?: string;
  toAccountId?: string;
  purchaseId?: string; // To group installments of the same purchase
}

export interface SavingsJar {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  icon: Component; // Cambiado de LucideIcon a Component de Vue
}

export interface TransactionFormData
  extends Omit<Transaction, "id" | "purchaseId"> {
  installments: number;
}

export type ThemeName = "neutral" | "green" | "blue" | "orange" | "pink";
export type ThemeMode = "light" | "dark";

export interface ThemeConfig {
  color: ThemeName;
  mode: ThemeMode;
}

// Tipo para los temas de la UI
export interface UITheme {
  name: ThemeName;
  label: string;
  color: string;
}

export interface DashboardProps {
  accounts: Account[];
  transactions: Transaction[];
  savingsJars: SavingsJar[];
  tags: Tag[];
  onJarClick: (jar: SavingsJar) => void;
}
