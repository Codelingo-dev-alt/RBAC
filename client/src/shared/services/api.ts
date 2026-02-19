import axios from "axios";
import useAuthStore from "../../app/store/authSlice";
import { useQuery } from "@tanstack/react-query";

const API_URL = import.meta.env.VITE_API_URL;

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  permissions: string[];
  pages: string[];
}

export const useFetchUser = () => {
  return useQuery({
    queryKey: ["fetchUser"],
    queryFn: () => getAllUser(),
    staleTime: 60_000,
  });
};

export const api = axios.create({
  baseURL: API_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export const login = (data: { email: string; password: string }) => {
  return api.post("/login", data);
};

export const updateUser = (data: Partial<User> & { id: number }) => {
  return api.put(`users/${data.id}`, data);
};

export const createUser = (data: Partial<User> & { password?: string }) => {
  return api.post("users", data);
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

export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await getAllUser();
      return res.data as User[];
    },
    staleTime: 60_000,
  });
};

export const getProfile = () => {
  return api.get("profile");
};

export interface Role {
  id: string;
  name: string;
  permissions: string[];
  isSystem: boolean;
}

export const getAllRoles = () => {
  return api.get<Role[]>("roles");
};

export const useRoles = () => {
  return useQuery({
    queryKey: ["roles"],
    queryFn: async () => {
      const res = await getAllRoles();
      return res.data as Role[];
    },
    staleTime: 60_000,
  });
};

export const createRole = (data: { name: string; permissions: string[] }) => {
  return api.post<Role>("roles", data);
};

export const updateRole = (id: string, data: { name?: string; permissions?: string[] }) => {
  return api.put<Role>(`roles/${id}`, data);
};

export const deleteRole = (id: string) => {
  return api.delete(`roles/${id}`);
};
