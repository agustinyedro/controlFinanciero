// types/navigation.ts
import type { Component } from "vue";

export type NavItem =
  | "dashboard"
  | "transactions"
  | "savings"
  | "accounts"
  | "settings";

export interface NavigationItem {
  id: NavItem;
  label: string;
  icon: Component; // Tipo específico para componentes Vue
}
