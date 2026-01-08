import { AppStorage } from '@/services/storage';
import { create } from 'zustand';
import { createJSONStorage, persist, StateStorage } from 'zustand/middleware';

interface AppState {
    theme: 'light' | 'dark' | 'system';
    setTheme: (theme: 'light' | 'dark' | 'system') => void;
    isFirstLaunch: boolean;
    setFirstLaunch: (isFirst: boolean) => void;
    biometricsEnabled: boolean;
    setBiometricsEnabled: (enabled: boolean) => void;
}

// AsyncStorage Adapter for Zustand
const zustandStorage: StateStorage = {
    setItem: async (name, value) => {
        return AppStorage.setItem(name, value);
    },
    getItem: async (name) => {
        const value = await AppStorage.getItem(name);
        return value ?? null;
    },
    removeItem: async (name) => {
        return AppStorage.removeItem(name);
    },
};

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            theme: 'system',
            setTheme: (theme) => set({ theme }),
            isFirstLaunch: true,
            setFirstLaunch: (isFirst) => set({ isFirstLaunch: isFirst }),
            biometricsEnabled: false,
            setBiometricsEnabled: (enabled) => set({ biometricsEnabled: enabled }),
        }),
        {
            name: 'app-storage',
            storage: createJSONStorage(() => zustandStorage),
        }
    )
);
