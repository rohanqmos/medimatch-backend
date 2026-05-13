/**
 * Token Interceptor
 * Handles automatic token injection and refresh
 */

import { InternalAxiosRequestConfig, AxiosInstance } from 'axios';
import { StorageService } from '../../services/storage/storage.service';
import ENV from '../../config/env';

export class TokenInterceptor {
  private isRefreshing = false;
  private failedQueue: Array<{
    resolve: (token: string) => void;
    reject: (error: Error) => void;
  }> = [];

  constructor(private axiosInstance: AxiosInstance) {}

  async onRequest(config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> {
    try {
      const token = await StorageService.getToken();
      
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    } catch (error) {
      return Promise.reject(error);
    }
  }

  private processQueue(token: string): void {
    this.failedQueue.forEach((prom) => {
      prom.resolve(token);
    });
    this.failedQueue = [];
  }

  async onError(error: any): Promise<any> {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (this.isRefreshing) {
        return new Promise((resolve, reject) => {
          this.failedQueue.push({ resolve, reject });
        });
      }

      originalRequest._retry = true;
      this.isRefreshing = true;

      try {
        const refreshToken = await StorageService.getRefreshToken();
        
        if (!refreshToken) {
          throw new Error('No refresh token available');
        }

        const response = await this.axiosInstance.post(
          ENV.ENDPOINTS.REFRESH_TOKEN,
          { refreshToken }
        );

        const newToken = response.data?.data?.accessToken;
        
        if (newToken) {
          await StorageService.setToken(newToken);
          this.axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
          this.processQueue(newToken);
          return this.axiosInstance(originalRequest);
        }
      } catch (refreshError) {
        this.failedQueue = [];
        // Redirect to login
        await StorageService.clear();
        throw refreshError;
      } finally {
        this.isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
}
