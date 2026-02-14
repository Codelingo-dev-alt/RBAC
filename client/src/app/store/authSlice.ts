import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: string;
  permissions: string[];
  pages: string[];
}

interface AuthState {
  token: string | null;
  role: string | null;
  permissions: string[];
  pages: string[];
  user: UserProfile | null;
  isLogged: boolean;
  loginSuccess: (data: { token: string; user: UserProfile }) => void;
  logout: () => void;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      role: null,
      permissions: [],
      pages: [],
      user: null,
      isLogged: false,

      loginSuccess: ({ token, user }) =>
        set({
          token,
          user,
          role: user.role,
          permissions: user.permissions || [],
          pages: user.pages || [],
          isLogged: true,
        }),

      logout: () =>
        set({
          token: null,
          role: null,
          permissions: [],
          pages: [],
          user: null,
          isLogged: false,
        }),


    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        token: state.token,
        role: state.role,
        permissions: state.permissions,
        pages: state.pages,
        user: state.user,
        isLogged: state.isLogged,
      }),
    },
  ),
);

export default useAuthStore;
