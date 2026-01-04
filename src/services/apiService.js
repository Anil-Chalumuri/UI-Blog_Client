import axios from "axios";
import endpoint from "../constants/endpoint";
import { refreshToken } from "../features/auth/authSlice";

const axiosInstance = axios.create({
  baseURL: endpoint.BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000, // 5 seconds timeout
});

// Request interceptor
axiosInstance.interceptors.request.use((config) => {
  const accessToken = localStorage.getItem("ACCESS_TOKEN");
  console.log("accessToken: ", accessToken);
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  console.log("Config: ", config);

  return config;
});

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If we are getting 401 error, try to refresh the token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refToken = localStorage.getItem("REFRESH_TOKEN");

      if (refToken) {
        try {
          const response = refreshToken(refToken);
          if (
            response &&
            response.status === "success" &&
            response.data.accessToken
          ) {
            localStorage.setItem("ACCESS_TOKEN", response.data.accessToken);

            // Update Original Request with new Access Token
            originalRequest.headers.Authorization = `Bearer ${response.data.accessToken}`;

            // Retry the original request
            return axiosInstance(originalRequest);
          }
        } catch (error) {
          localStorage.removeItem("ACCESS_TOKEN");
          localStorage.removeItem("REFRESH_TOKEN");
          window.location.href = "/auth/login"; // Redirect to login
          return Promise.reject(error);
        }
      } else {
        window.location.href = "/auth/login"; // Redirect to login
        return Promise.reject(error);
      }
    }
  }
);

export default axiosInstance;
