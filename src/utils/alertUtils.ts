import Swal, { SweetAlertIcon, SweetAlertResult } from "sweetalert2";

/**
 * Alert utility functions for consistent SweetAlert usage across the app
 */

// Success alerts (auto-close after 2 seconds)
export const showSuccessAlert = async (
  title: string,
  message: string,
  timer: number = 2000
): Promise<void> => {
  await Swal.fire({
    icon: "success",
    title: title,
    text: message,
    timer: timer,
    showConfirmButton: false,
  });
};

// Confirmation alerts (with Yes/No buttons)
export const showConfirmAlert = async (
  title: string,
  message: string,
  confirmButtonText: string = "Yes, proceed! ",
  cancelButtonText: string = "Cancel"
): Promise<boolean> => {
  const result: SweetAlertResult = await Swal.fire({
    title: title,
    text: message,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: confirmButtonText,
    cancelButtonText: cancelButtonText,
  });

  return result.isConfirmed;
};

// Error alerts
export const showErrorAlert = async (
  title: string,
  message: string
): Promise<void> => {
  await Swal.fire({
    icon: "error",
    title: title,
    text: message,
    confirmButtonText: "OK",
  });
};

// Warning alerts
export const showWarningAlert = async (
  title: string,
  message: string
): Promise<void> => {
  await Swal.fire({
    icon: "warning",
    title: title,
    text: message,
    confirmButtonText: "OK",
  });
};

// Info alerts
export const showInfoAlert = async (
  title: string,
  message: string
): Promise<void> => {
  await Swal.fire({
    icon: "info",
    title: title,
    text: message,
    confirmButtonText: "OK",
  });
};

// Generic alert
export const showAlert = async (
  icon: SweetAlertIcon,
  title: string,
  message: string,
  confirmButtonText: string = "OK",
  timer?: number
): Promise<void> => {
  await Swal.fire({
    icon: icon,
    title: title,
    text: message,
    confirmButtonText: confirmButtonText,
    timer: timer,
    showConfirmButton: !timer,
  });
};

// Specific alerts for common operations
export const alerts = {
  // Success alerts
  loginSuccess: (name: string) =>
    showSuccessAlert("Login Successful!", `Welcome back, ${name}!`),

  createSuccess: (entityName: string) =>
    showSuccessAlert("Success!", `${entityName} created successfully`),

  updateSuccess: (entityName: string) =>
    showSuccessAlert("Success! ", `${entityName} updated successfully`),

  deleteSuccess: (entityName: string) =>
    showSuccessAlert("Deleted!", `${entityName} has been deleted.`),

  // Confirmation alerts
  deleteConfirm: (entityName: string) =>
    showConfirmAlert(
      "Are you sure?",
      `You won't be able to revert this ${entityName}!`,
      "Yes, delete it!"
    ),

  logoutConfirm: () =>
    showConfirmAlert(
      "Logout",
      "Are you sure you want to logout?",
      "Yes, logout"
    ),

  // Error alerts
  operationFailed: (operation: string, reason?: string) =>
    showErrorAlert(
      "Operation Failed",
      reason || `Failed to ${operation}. Please try again.`
    ),

  // Warning alerts
  validationError: (message: string) =>
    showWarningAlert("Validation Error", message),
};
