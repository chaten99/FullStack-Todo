import { create } from "zustand";
import { apiClient } from "../api/apiClient";
import type { AuthState, UpdateProfilePayload } from "../types/authTypes";

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  checkingAuth: false,

  login: async (data) => {
    const response = await apiClient.post("/auth/login", data);
    set({ user: response.data.data.user, isAuthenticated: true });
  },

  signup: async (data) => {
    const response = await apiClient.post("/auth/signup", data);
    set({ user: response.data.data.user, isAuthenticated: true });
  },

  logout: async () => {
    await apiClient.post("/auth/logout");
    set({ user: null, isAuthenticated: false });
  },

  checkAuth: async () => {
    set({ checkingAuth: true });
    try {
      const response = await apiClient.get("/auth/me");
      set({ user: response.data.data.user, isAuthenticated: true });
    } catch {
      set({ user: null, isAuthenticated: false });
    } finally {
      set({ checkingAuth: false });
    }
  },

  updateProfile: async (data: UpdateProfilePayload | FormData) => {
    const response = await apiClient.put("/auth/update-profile", data);
    const backendUser = response.data.data.user;

    const normalizedUser = {
      ...backendUser,
      avatar: backendUser.avatarUrl || backendUser.avatar,
    };

    set({ user: normalizedUser });
  },
}));
