export interface AuthState {
  isLogged: boolean;
  token: string | null;
  user?: {
    id: string;
    name: string;
    role: string;
  };
}