import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

// Exporting a dummy object for MMKV simple compatibility if imported elsewhere, 
// strictly we should remove it but to minimize breakage we can hide it or mock it.
// Ideally we just replace usage.

export const SecureStorage = {
    async setItem(key: string, value: string) {
        await SecureStore.setItemAsync(key, value);
    },
    async getItem(key: string) {
        return await SecureStore.getItemAsync(key);
    },
    async removeItem(key: string) {
        await SecureStore.deleteItemAsync(key);
    },
};

export const AppStorage = {
    setItem: async (key: string, value: string | number | boolean) => {
        try {
            await AsyncStorage.setItem(key, String(value));
        } catch (e) {
            console.error('Error setting item:', e);
        }
    },
    getItem: async (key: string) => {
        try {
            return await AsyncStorage.getItem(key);
        } catch (e) {
            console.error('Error getting item:', e);
            return null;
        }
    },
    removeItem: async (key: string) => {
        try {
            await AsyncStorage.removeItem(key);
        } catch (e) {
            console.error('Error removing item:', e);
        }
    },
    clearAll: async () => {
        try {
            await AsyncStorage.clear();
        } catch (e) {
            console.error('Error clearing storage:', e);
        }
    }
};
