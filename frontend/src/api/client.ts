/**
 * HTTP Client Configuration
 * Location: All API calls go through this
 * 
 * Features:
 * - Automatic token injection
 * - Request/Response interceptors
 * - Error handling
 * - Retry logic
 * - Timeout management
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';
import ENV from '../config/env';
import { ApiResponse, ApiError } from '../types/api.types';
import { TokenInterceptor } from './interceptors/token.interceptor';
import { ErrorInterceptor } from './interceptors/error.interceptor';

class ApiClient {
  private axiosInstance: AxiosInstance;
  private tokenInterceptor: TokenInterceptor;
  private errorInterceptor: ErrorInterceptor;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: ENV.API_URL,
      timeout: ENV.API_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    // Initialize interceptors
    this.tokenInterceptor = new TokenInterceptor(this.axiosInstance);
    this.errorInterceptor = new ErrorInterceptor(this.axiosInstance);

    // Setup interceptors
    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptors
    this.axiosInstance.interceptors.request.use(
      (config) => this.tokenInterceptor.onRequest(config),
      (error) => Promise.reject(error)
    );

    // Response interceptors
    this.axiosInstance.interceptors.response.use(
      (response) => response.data,
      (error) => this.errorInterceptor.onError(error)
    );
  }

  async get<T = any>(
    endpoint: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.axiosInstance.get(endpoint, config);
  }

  async post<T = any>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.axiosInstance.post(endpoint, data, config);
  }

  async put<T = any>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.axiosInstance.put(endpoint, data, config);
  }

  async patch<T = any>(
    endpoint: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.axiosInstance.patch(endpoint, data, config);
  }

  async delete<T = any>(
    endpoint: string,
    config?: AxiosRequestConfig
  ): Promise<ApiResponse<T>> {
    return this.axiosInstance.delete(endpoint, config);
  }

  setAuthToken(token: string): void {
    this.axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  clearAuthToken(): void {
    delete this.axiosInstance.defaults.headers.common['Authorization'];
  }
}

export default new ApiClient();
