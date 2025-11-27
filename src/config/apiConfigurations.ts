import { Configuration } from "../api/runtime";
import { localStorageUtil } from "../utils/localStorage";
import { errorInterceptor } from "../interceptors/errorInterceptor";

// Get environment configuration
const getEnvironment = () => {
  const env = process.env.REACT_APP_ENV || "development";
  if (env === "production") {
    return require("./environment.prod").environment;
  }
  return require("./environment").environment;
};

const env = getEnvironment();

const createErrorResponse = (status: number, message: string): Response => {
  return new Response(JSON.stringify({ message, errorMessage: message }), {
    status: status,
    statusText: message,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

// Configuration for OpenAPI generated services
export const apiConfiguration = new Configuration({
  basePath: env.apiUrl,
  middleware: [
    {
      // Pre-request middleware (add JWT token)
      pre: async (context) => {
        const token = localStorageUtil.getToken();

        if (token) {
          context.init.headers = {
            ...context.init.headers,
            Authorization: `Bearer ${token}`,
          };
        }

        return context;
      },

      post: async (context) => {
        const response = context.response;

        if (!response.ok) {
          let errorData: any = {};

          try {
            // Clone response 
            const clonedResponse = response.clone();
            errorData = await clonedResponse.json();
          } catch (e) {
            // If JSON parsing fails, use statusText
            errorData = { message: response.statusText };
          }

          // Create error object for errorInterceptor
          const error = {
            response: {
              status: response.status,
              data: errorData,
              statusText: response.statusText,
            },
          };

          // Call error interceptor to show SweetAlert
          errorInterceptor(error as any);
        }

        // Return the reponse for further processing
        return response;
      },

      // Error middleware (handle NETWORK errors: server down, no internet, etc.)
      onError: async (context) => {
        console.error("Network error occurred:", context.error);

        // Call error interceptor for network errors
        errorInterceptor({
          response: undefined, // No response means network error
        } as any);

        return createErrorResponse(503, "Unable to connect to server");
      },
    },
  ],
});
