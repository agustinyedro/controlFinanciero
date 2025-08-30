// stores/toast.store.ts
import { defineStore } from "pinia";
import { ref } from "vue";
import type { ToasterToast } from "~/types/toast";

const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;

export const useToastStore = defineStore("toast", () => {
  const toasts = ref<ToasterToast[]>([]);
  const toastTimeouts = ref(new Map<string, number>());

  // Generar ID único
  const genId = (): string => {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  };

  // Añadir a la cola de eliminación
  const addToRemoveQueue = (toastId: string) => {
    if (toastTimeouts.value.has(toastId)) {
      return;
    }

    const timeout = setTimeout(() => {
      toastTimeouts.value.delete(toastId);
      removeToast(toastId);
    }, TOAST_REMOVE_DELAY);

    toastTimeouts.value.set(toastId, timeout as unknown as number);
  };

  // Añadir toast
  const addToast = (toast: ToasterToast) => {
    toasts.value = [toast, ...toasts.value].slice(0, TOAST_LIMIT);
  };

  // Actualizar toast
  const updateToast = (toast: Partial<ToasterToast> & { id: string }) => {
    toasts.value = toasts.value.map((t) =>
      t.id === toast.id ? { ...t, ...toast } : t
    );
  };

  // Descartar toast
  const dismissToast = (toastId?: string) => {
    if (toastId) {
      addToRemoveQueue(toastId);
    } else {
      toasts.value.forEach((toast) => {
        addToRemoveQueue(toast.id);
      });
    }

    toasts.value = toasts.value.map((t) =>
      t.id === toastId || toastId === undefined ? { ...t, open: false } : t
    );
  };

  // Eliminar toast
  const removeToast = (toastId?: string) => {
    if (toastId === undefined) {
      toasts.value = [];
    } else {
      toasts.value = toasts.value.filter((t) => t.id !== toastId);
    }
  };

  // Función principal toast
  const toast = (props: Omit<ToasterToast, "id">) => {
    const id = genId();

    const update = (props: Partial<ToasterToast>) => {
      updateToast({ ...props, id });
    };

    const dismiss = () => {
      dismissToast(id);
    };

    const toastObj: ToasterToast = {
      ...props,
      id,
      open: true,
      onOpenChange: (open: boolean) => {
        if (!open) dismiss();
      },
    };

    addToast(toastObj);
    return { id, dismiss, update };
  };

  return {
    toasts,
    toast,
    dismiss: dismissToast,
  };
});
