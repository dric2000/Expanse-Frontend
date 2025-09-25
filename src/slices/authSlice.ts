import { authAPI } from "@/api";
import type { AuthState, LoginCredentials } from "@/types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState: AuthState = {
  user: null,
  access: localStorage.getItem("access"),
  refresh: localStorage.getItem("refresh"),
  isAuthenticated: false,
  isLoading: Boolean(localStorage.getItem("access")),
  error: null,
};

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials: LoginCredentials) => {
    try {
      const response = await authAPI.login(credentials);
      return response;
    } catch (error) {
      console.log(error);
    }
  }
);

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  await authAPI.logout();
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      // Connexion de l'utilisateur

      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.isLoading = false;
        state.user = action.payload?.user ?? null;
        state.access = action.payload?.access ?? null;
        state.refresh = action.payload?.refresh ?? null;
        state.error = null;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.isAuthenticated = false;
        state.isLoading = false;
        state.error = action.payload as string;
        state.access = null;
        state.refresh = null;
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
      })

      // Logout

      .addCase(logoutUser.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.user = null;
        state.access = null;
        state.refresh = null;
        state.error = null;
      });
  },
});

export default authSlice.reducer;
