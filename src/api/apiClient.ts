import axios from "axios";
import type {
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

const apiClient: AxiosInstance = axios.create({
  baseURL: "https://ebook.cloudpulsetech.in/api",
  //baseURL: "https://localhost:7087/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

/* ===============================
   REQUEST INTERCEPTOR
   =============================== */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* ===============================
   RESPONSE INTERCEPTOR
   =============================== */
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Session expired. Logging out user.");

      // 1. Remove invalid token
      localStorage.removeItem("token");

      // 2. Optional: notify app (for header, cart badge, etc.)
      window.dispatchEvent(new Event("auth-logout"));

      // 3. Optional: redirect
      // window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default apiClient;