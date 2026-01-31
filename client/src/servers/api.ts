import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  permissions: string[];
}

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const login = (data: { email: string; password: string }) => {
  return api.post("/login", data);
};

export const updateUser = (data: Partial<User> & { id: number }) => {
  return api.put(`users/${data.id}`, data);
};

export const signup = (data: {
  name: string;
  email: string;
  password: string;
}) => {
  return api.post("/signup", data);
};

export const deleteUser = (userId: number) => {
  return api.delete(`users/${userId}`);
};

export const getAllUser = () => {
  return api.get("users");
};

export const getProfile = () => {
  return api.get("profile");
};


