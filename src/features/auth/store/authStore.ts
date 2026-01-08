import { SecureStorage } from '@/services/storage';
import { create } from 'zustand';

interface User {
    id: string;
    email: string;
    name?: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (token: string, user: User) => Promise<void>;
    logout: () => Promise<void>;
    checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true, // Start loading to check token
    login: async (token, user) => {
        await SecureStorage.setItem('auth_token', token);
        set({ token, user, isAuthenticated: true });
    },
    logout: async () => {
        await SecureStorage.removeItem('auth_token');
        set({ token: null, user: null, isAuthenticated: false });
    },
    checkAuth: async () => {
        try {
            set({ isLoading: true });
            const token = await SecureStorage.getItem('auth_token');
            if (token) {
                // Validation with API would happen here
                // For now assume valid if exists (setup phase)
                // const user = await authApi.me();
                const user = { id: '1', email: 'demo@example.com', name: 'Demo User' }; // Mock
                set({ token, user, isAuthenticated: true });
            } else {
                set({ token: null, user: null, isAuthenticated: false });
            }
        } catch (error) {
            set({ token: null, user: null, isAuthenticated: false });
        } finally {
            set({ isLoading: false });
        }
    },
}));
