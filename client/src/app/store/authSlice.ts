import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserProfile {
  id: number;
  name: string;
  email: string;
  role: string;
  permissions: string[];
  pages: string[];
}

interface AuthState {
  token: string | null;
  user: UserProfile | null;
  role: string | null;
  permissions: string[];
  pages: string[];
  isLogged: boolean;
  loginSuccess: (data: { token: string; user: UserProfile }) => void;
  logout: () => void;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      role: null,
      permissions: [],
      pages: [],
      isLogged: false,
      loginSuccess: ({ token, user }) =>
        set({
          token,
          user,
          role: user.role,
          isLogged: true,
          permissions: user.permissions || [],
          pages: user.pages || [],
        }),
      logout: () =>
        set({
          token: null,
          user: null,
          role: null,
          permissions: [],
          pages: [],
          isLogged: false,
        }),
    }),
    { name: "auth-storage" },
  ),
);

export default useAuthStore;
