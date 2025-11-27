import axios from 'axios';
import { API_BASE_URL } from './env';
import * as SecureStore from 'expo-secure-store';
import { jwtDecode } from 'jwt-decode';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: false,
});

axiosInstance.interceptors.request.use(
    async (config) => {
        const token = await SecureStore.getItemAsync('session');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add request interceptor for token refresh
axiosInstance.interceptors.request.use(
    async (config) => {
        const token = await SecureStore.getItemAsync('session');
        if (token && token.split('.').length === 3) {
            // Check if token is expired and refresh if needed
            try {
                const decoded: any = jwtDecode(token);
                const currentTime = Date.now() / 1000;
                if (decoded.exp < currentTime) {
                    // Token expired, try to refresh
                    const refreshResponse = await axios.post(`${API_BASE_URL}/api/refresh`, {}, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    });
                    const newToken = refreshResponse.data.token;
                    await SecureStore.setItemAsync('session', newToken);
                    config.headers.Authorization = `Bearer ${newToken}`;
                }
            } catch (error) {
                console.error('Token refresh failed:', error);
                // Clear session on refresh failure
                await SecureStore.deleteItemAsync('session');
                await SecureStore.deleteItemAsync('user');
            }
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
            // Token is invalid or expired, clear session
            await SecureStore.deleteItemAsync('session');
            await SecureStore.deleteItemAsync('user');
            // Don't trigger redirect here to prevent app shutdown
            // Let the AuthGuard handle navigation based on session state
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
