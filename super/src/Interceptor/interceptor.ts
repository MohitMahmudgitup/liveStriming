import axios, {
  type AxiosInstance,
  type AxiosResponse,
  AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";

// Create an Axios instance with default configuration
const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  timeout: 10000, 
  headers: {
    "Content-Type": "application/json",
  },
});


api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("accessToken")
        : null;

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);


api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error: AxiosError) => {

    // const originalRequest = error.config;

    if (error.response?.status === 401) {
      console.warn(
        "Unauthorized access - redirecting to login or refreshing token..."
      );

      if (typeof window !== "undefined") {
        localStorage.removeItem("accessToken");
        window.location.href = '/login';
      }
    }

    // Handle 403 Forbidden errors
    if (error.response?.status === 403) {
      console.error("Access Forbidden: You do not have permission.");
    }

    // Handle 500 Server errors
    if (error.response?.status === 500) {
      console.error("Server Error: Something went wrong on the backend.");
    }

    return Promise.reject(error);
  }
);

export default api;
