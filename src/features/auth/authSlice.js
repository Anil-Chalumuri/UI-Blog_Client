import {
  login,
  register,
  fetchUserProfile,
  refreshAccessToken,
  logout,
} from "@/src/services/authService";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: localStorage.getItem("ACCESS_TOKEN") ? true : false,
  user: null,
  isLoading: false,
  error: null,
};

// Async Actions
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (jsonData, thunkAPI) => {
    try {
      const data = await login({
        email: jsonData.credentials.email,
        password: jsonData.credentials.password,
      });

      console.log("Data: ", data);

      if (data && data.status === "success") {
        const tokenData = data.data;
        localStorage.setItem("ACCESS_TOKEN", tokenData.accessToken);
        localStorage.setItem("REFRESH_TOKEN", tokenData.refreshToken);
        jsonData.navigate("/dashboard");
        return data;
      }

      return data;
    } catch (error) {
      console.error("Login Error: ", error);
      thunkAPI.rejectWithValue(
        error?.response?.data?.message || "Login failed"
      );
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (jsonData, thunkAPI) => {
    try {
      const data = await register({
        username: jsonData.credentials.username,
        email: jsonData.credentials.email,
        password: jsonData.credentials.password,
      });

      if (data && data.status === "success") {
        jsonData.navigate("/dashboard");
        return data;
      }

      return data;
    } catch (error) {
      console.error("Register Error: ", error);
      thunkAPI.rejectWithValue(
        error?.response?.data?.message || "Login failed"
      );
    }
  }
);

export const fetchLoggedInUserProfile = createAsyncThunk(
  "auth/fetchUserProfile",
  async (_, thunkAPI) => {
    try {
      const data = await fetchUserProfile();
      console.log("data: ", data);

      if (data && data.status === "success") {
        return data.data;
      }

      return data;
    } catch (error) {
      console.error(" Fetch User Profile Error: ", error);
      thunkAPI.rejectWithValue(
        error?.response?.data?.message || "Fetch User Profile failed"
      );
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, thunkAPI) => {
    try {
      const refreshToken = localStorage.getItem("REFRESH_TOKEN");
      await logout(refreshToken);
      return true;
    } catch (error) {
      console.error("Logout Error: ", error);
      thunkAPI.rejectWithValue("Logout failed");
    }
  }
);

export const refreshToken = createAsyncThunk(
  "auth/refreshToken",
  async (_, thunkAPI) => {
    try {
      const refreshToken = localStorage.getItem("REFRESH_TOKEN");

      if (!refreshToken) {
        thunkAPI.rejectWithValue("No refresh token found");
      }

      const response = await refreshAccessToken(refreshToken);

      if (
        response &&
        response.status === "success" &&
        response.data.accessToken
      ) {
        localStorage.setItem("ACCESS_TOKEN", response.data.accessToken);
        return response.data.accessToken;
      } else {
        thunkAPI.rejectWithValue("Failed to refresh access token");
      }
    } catch (error) {
      console.error("Refresh Token Error: ", error);

      // Remove tokens from localStorage on failure
      localStorage.removeItem("ACCESS_TOKEN");
      localStorage.removeItem("REFRESH_TOKEN");

      //
      thunkAPI.rejectWithValue("Refresh token failed");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  extraReducers: (builder) => {
    builder
      // Login User Cases
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.error = action.payload;
      })
      // Register User Cases
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.error = action.payload;
      })
      // Logout User Cases
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.user = null;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Fetch Logged In User Profile Cases
      .addCase(fetchLoggedInUserProfile.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchLoggedInUserProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
      })
      .addCase(fetchLoggedInUserProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Refresh Access Token Cases
      .addCase(refreshToken.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
      })
      .addCase(refreshToken.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.error = action.payload;
      });
  },
});

export default authSlice.reducer;
