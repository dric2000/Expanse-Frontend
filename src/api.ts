import axios from "axios";
import type { LoginCredentials, LoginResponse, Transaction } from "./types";
const API_BASE_URL = "http://127.0.0.1:8000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Intercepteur pour ajouter un token aux requetes vers l'API

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur de réponse pour gérer l'expiration de l'access Token

export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await api.post("/token/", credentials);

    localStorage.setItem("access", response.data.access);

    return {
      user: response.data.user,
      access: response.data.access,
      refresh: response.data.refresh,
    };
  },

  logout: async (): Promise<void> => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
  },
};

export const transactionsAPI = {
  getAll: async () => {
    const response = await api.get("/transactions/");
    return response.data;
  },
  getById: async (id: number) => {
    const response = await api.get(`/transactions/${id}/`);
    return response.data;
  },
  create: async (data: Partial<Transaction>) => {
    const response = await api.post("/transactions/", data);
    return response.data;
  },
  update: async (id: number, data: Partial<Transaction>) => {
    const response = await api.put(`/transactions/${id}/`, data);
    return response.data;
  },
  delete: async (id: number) => {
    const response = await api.delete(`/transactions/${id}/`);
    return response.data;
  },
};

export default api;
