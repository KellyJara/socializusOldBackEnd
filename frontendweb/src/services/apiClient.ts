import axios, { AxiosRequestConfig, AxiosError } from "axios";
import { getHostname } from "../../hostName/hostName";

console.log("apiClient: Initializing with HOSTNAME:", getHostname());

interface ApiErrorResponse {
  status?: number;
  data?: unknown;
  headers?: Record<string, string>;
  message: string;
}

const apiClient = {
  get: async <T>(endpoint: string, config: AxiosRequestConfig = {}): Promise<T> => {
    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;
      console.log("apiClient GET: Token retrieved from localStorage:", token);
      const url = `${getHostname()}${endpoint}`;
      console.log("apiClient GET: Sending request to:", url);

      const headers: { [key: string]: string } = {
        "Content-Type": "application/json",
        Accept: "application/json",
      };
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      console.log("apiClient GET: Headers:", headers);
      const response = await axios.get<T>(url, {
        headers,
        params: config.params,
        timeout: 10000,
      });

      if (response.data === undefined) {
        console.error("apiClient GET: response.data is undefined for endpoint:", endpoint);
        throw new Error("Aucune donnée reçue dans la réponse");
      }

      console.log("apiClient GET: Response received:", JSON.stringify(response.data, null, 2));
      return response.data;
    } catch (error: unknown) {
      const errorDetails: ApiErrorResponse = {
        message: error instanceof Error ? error.message : "Erreur inconnue",
      };

      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        errorDetails.status = axiosError.response?.status;
        errorDetails.data = axiosError.response?.data;
        errorDetails.headers = axiosError.response?.headers as Record<string, string>;
      }

      console.error("apiClient GET request failed for endpoint:", endpoint, {
        status: errorDetails.status,
        data: JSON.stringify(errorDetails.data || errorDetails.message, null, 2),
        headers: errorDetails.headers,
        message: errorDetails.message,
      });
      throw error;
    }
  },

  post: async <T, D>(endpoint: string, data: D, config: AxiosRequestConfig = {}): Promise<T> => {
    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;
      console.log("apiClient POST: Token retrieved from localStorage:", token);
      const url = `${getHostname()}${endpoint}`;
      console.log("apiClient POST: Requesting endpoint:", url);

      const headers: { [key: string]: string } = {};
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      if (data instanceof FormData) {
        console.log("apiClient POST: Sending FormData to", url);
        const formDataEntries: { key: string; value: string }[] = [];
        data.forEach((value: unknown, key: string) => {
          formDataEntries.push({
            key,
            value: typeof value === "object" && value !== null ? "File" : String(value),
          });
        });
        console.log("apiClient POST: FormData content:", formDataEntries);
        headers["Content-Type"] = "multipart/form-data";
      } else {
        headers["Content-Type"] = "application/json";
      }

      console.log("apiClient POST: Headers:", headers);
      const response = await axios.post<T>(url, data, {
        headers,
        ...config,
        timeout: 10000,
      });

      console.log("apiClient POST: Response received:", JSON.stringify(response.data, null, 2));
      return response.data;
    } catch (error: unknown) {
      const errorDetails: ApiErrorResponse = {
        message: error instanceof Error ? error.message : "Erreur inconnue",
      };

      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        errorDetails.status = axiosError.response?.status;
        errorDetails.data = axiosError.response?.data;
        errorDetails.headers = axiosError.response?.headers as Record<string, string>;
      }

      console.error("apiClient POST request failed:", {
        status: errorDetails.status,
        data: JSON.stringify(errorDetails.data || errorDetails.message, null, 2),
        headers: errorDetails.headers,
        message: errorDetails.message,
      });
      throw error;
    }
  },

  put: async <T, D>(endpoint: string, data: D, config: AxiosRequestConfig = {}): Promise<T> => {
    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;
      console.log("apiClient PUT: Token retrieved from localStorage:", token);
      const url = `${getHostname()}${endpoint}`;
      console.log("apiClient PUT: Requesting endpoint:", url);

      const headers: { [key: string]: string } = {};
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      if (data instanceof FormData) {
        console.log("apiClient PUT: Sending FormData to", url);
        const formDataEntries: { key: string; value: string }[] = [];
        data.forEach((value: unknown, key: string) => {
          formDataEntries.push({
            key,
            value: typeof value === "object" && value !== null ? "File" : String(value),
          });
        });
        console.log("apiClient PUT: FormData content:", formDataEntries);
        headers["Content-Type"] = "multipart/form-data";
      } else {
        headers["Content-Type"] = "application/json";
      }

      console.log("apiClient PUT: Headers:", headers);
      const response = await axios.put<T>(url, data, {
        headers,
        ...config,
        timeout: 10000,
      });

      console.log("apiClient PUT: Response received:", JSON.stringify(response.data, null, 2));
      return response.data;
    } catch (error: unknown) {
      const errorDetails: ApiErrorResponse = {
        message: error instanceof Error ? error.message : "Erreur inconnue",
      };

      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        errorDetails.status = axiosError.response?.status;
        errorDetails.data = axiosError.response?.data;
        errorDetails.headers = axiosError.response?.headers as Record<string, string>;
      }

      console.error("apiClient PUT request failed:", {
        status: errorDetails.status,
        data: JSON.stringify(errorDetails.data || errorDetails.message, null, 2),
        headers: errorDetails.headers,
        message: errorDetails.message,
      });
      throw error;
    }
  },

  delete: async <T>(endpoint: string, config: AxiosRequestConfig = {}): Promise<T> => {
    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;
      console.log("apiClient DELETE: Token retrieved from localStorage:", token);
      const url = `${getHostname()}${endpoint}`;
      console.log("apiClient DELETE: Requesting endpoint:", url);

      const headers: { [key: string]: string } = {
        "Content-Type": "application/json",
      };
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      console.log("apiClient DELETE: Headers:", headers);
      const response = await axios.delete<T>(url, {
        headers,
        ...config,
        timeout: 10000,
      });

      console.log("apiClient DELETE: Response received:", JSON.stringify(response.data, null, 2));
      return response.data;
    } catch (error: unknown) {
      const errorDetails: ApiErrorResponse = {
        message: error instanceof Error ? error.message : "Erreur inconnue",
      };

      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        errorDetails.status = axiosError.response?.status;
        errorDetails.data = axiosError.response?.data;
        errorDetails.headers = axiosError.response?.headers as Record<string, string>;
      }

      console.error("apiClient DELETE request failed:", {
        status: errorDetails.status,
        data: JSON.stringify(errorDetails.data || errorDetails.message, null, 2),
        headers: errorDetails.headers,
        message: errorDetails.message,
      });
      throw error;
    }
  },
};

export default apiClient;