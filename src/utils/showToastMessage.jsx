import { toast } from "sonner";

export const showErrorNotification = (error, type) => {
  const errorMessage = error.response?.data?.message;
  toast(errorMessage, { type });
};

export const showSuccessNotification = (message, type) => {
  toast(message, { type });
};
