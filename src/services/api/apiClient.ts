import { ExecEnv } from '@/config/env';
import { SecureStorage } from '@/services/storage';
import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

const apiClient = axios.create({
    baseURL: ExecEnv.API_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor
apiClient.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
        const token = await SecureStorage.getItem('auth_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
apiClient.interceptors.response.use(
    (response) => response.data,
    async (error: AxiosError) => {
        // Handle 401, Refresh Token logic here
        if (error.response?.status === 401) {
            // Event: Validation Failed or Token Expired
            // TODO: Implement Token Refresh or Logout
        }
        return Promise.reject(error);
    }
);

export default apiClient;
