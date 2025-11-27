import Swal from "sweetalert2";

interface ErrorResponse {
  message?: string;
  detail?: string;
  errorMessage?: string;
}

interface HttpError {
  response?: {
    status: number;
    data: ErrorResponse;
    statusText: string;
  };
}

export const errorInterceptor = (error: HttpError): void => {
  const { response } = error;

  if (!response) {
    // Network error (server down, no internet)
    Swal.fire({
      icon: "error",
      title: "Network Error",
      text: "Unable to connect to the server. Please check your internet connection.",
    });
    return;
  }

  const { status, data } = response;
  let errorMessage =
    data?.message ||
    data?.errorMessage ||
    data?.detail ||
    "Something went wrong.";

  switch (status) {
    case 401:
      Swal.fire({
        title: "Unauthorized Access",
        text: errorMessage,
        icon: "warning",
        confirmButtonText: "OK",
      });
      break;

    case 400:
      Swal.fire({
        icon: "error",
        title: "Validation Error",
        html: errorMessage,
      });
      break;

    case 404:
      Swal.fire({
        icon: "error",
        title: "Not Found",
        html: errorMessage,
      });
      break;

    case 500:
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: data?.detail || errorMessage,
      });
      break;

    default:
      Swal.fire({
        icon: "warning",
        title: "Oops!",
        text: errorMessage,
      });
      break;
  }
};
