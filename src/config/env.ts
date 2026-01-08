// src/config/env.ts

/**
 * Environment variables configuration
 * Using standard process.env which Expo automatically inlines for EXPO_PUBLIC_ variables
 */

export const ExecEnv = {
    API_URL: process.env.EXPO_PUBLIC_API_URL || 'https://api.dev.example.com',
    ENV: process.env.NODE_ENV || 'development',
    IS_DEV: process.env.NODE_ENV === 'development',
    IS_PROD: process.env.NODE_ENV === 'production',
};

export default ExecEnv;
