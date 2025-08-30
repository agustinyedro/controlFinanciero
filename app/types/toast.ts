// types/toast.ts
import type { Component } from "vue";

export interface ToastProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  duration?: number;
  variant?: "default" | "destructive";
}

export interface ToastActionElement {
  component: Component;
  props?: Record<string, any>;
}

export interface ToasterToast extends ToastProps {
  id: string;
  title?: string;
  description?: string;
  action?: ToastActionElement;
}

export interface ToastState {
  toasts: ToasterToast[];
}
