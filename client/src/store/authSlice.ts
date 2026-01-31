import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UserProfile {
    id: string;
    username: string;
    email: string;
    role: string;
    permissions: string[];
}

interface AuthState {
    token: string | null;
    role: string | null;
    permissions: string[];
    user: UserProfile | null;
    isLogged: boolean;
}

const initialState: AuthState = {
    token: localStorage.getItem('token'),
    role: localStorage.getItem('role'),
    permissions: JSON.parse(localStorage.getItem('permissions') || '[]'),
    user: null,
    isLogged: !!localStorage.getItem('token'),
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess: (state, action: PayloadAction<{ token: string; user: UserProfile }>) => {
            state.token = action.payload.token;
            state.user = action.payload.user;
            state.role = action.payload.user.role;
            state.permissions = action.payload.user.permissions || [];
            state.isLogged = true;
            localStorage.setItem('token', action.payload.token);
            localStorage.setItem('role', action.payload.user.role);
            localStorage.setItem('permissions', JSON.stringify(state.permissions));
        },
        logout: (state) => {
            state.token = null;
            state.role = null;
            state.user = null;
            state.isLogged = false;
            localStorage.removeItem('token');
            localStorage.removeItem('role');
            localStorage.removeItem('permissions');
        },
    },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
