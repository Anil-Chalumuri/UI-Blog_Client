import endpoint from "../constants/endpoint";
import {
  showErrorNotification,
  showSuccessNotification,
} from "../utils/showToastMessage";
import apiService from "./apiService";

export const login = async ({ email, password }) => {
  try {
    const response = await apiService.post(endpoint.LOGIN, {
      email,
      password,
    });
    const data = response.data;
    showSuccessNotification(data.message, "success");
    return data;
  } catch (error) {
    showErrorNotification(error, "error");
    return error;
  }
};

export const register = async ({ username, email, password }) => {
  try {
    const response = await apiService.post(endpoint.REGISTER, {
      username,
      email,
      password,
    });
    const data = response.data;
    showSuccessNotification(data.message, "success");
    return data;
  } catch (error) {
    showErrorNotification(error, "error");
    return error;
  }
};

export const fetchUserProfile = async () => {
  try {
    const response = await apiService.get(endpoint.LOGGED_IN_USER_PROFILE);
    const data = response.data;
    showSuccessNotification(data.message, "success");
    return data;
  } catch (error) {
    showErrorNotification(error, "error");
    return error;
  }
};

// Refresh Access Token
export const refreshAccessToken = async (refreshToken) => {
  try {
    const response = await apiService.post(endpoint.REFRESH_ACCESS_TOKEN, {
      refreshToken,
    });
    const data = response.data;
    return data;
  } catch (error) {
    showErrorNotification(error, "error");
    return error;
  }
};

// Logout
export const logout = async (refreshToken) => {
  try {
    const response = await apiService.post(endpoint.LOGOUT, {
      refreshToken,
    });
    const data = response.data;
    showSuccessNotification(data.message, "success");
    return data;
  } catch (error) {
    showErrorNotification(error, "error");
    return error;
  } finally {
    // Remove both tokens from local storage
    localStorage.removeItem("ACCESS_TOKEN");
    localStorage.removeItem("REFRESH_TOKEN");
  }
};
