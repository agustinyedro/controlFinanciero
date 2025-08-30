// composables/useToast.ts
import { toast } from "vue-sonner";

export const useToast = () => {
  return {
    toast,
    success: (message: string, description?: string) => {
      toast.success(message, { description });
    },
    error: (message: string, description?: string) => {
      toast.error(message, { description });
    },
    warning: (message: string, description?: string) => {
      toast.warning(message, { description });
    },
    info: (message: string, description?: string) => {
      toast.info(message, { description });
    },
    loading: (message: string, description?: string) => {
      toast.loading(message, { description });
    },
    dismiss: (toastId?: string) => {
      toast.dismiss(toastId);
    },
    promise: toast.promise,
  };
};
