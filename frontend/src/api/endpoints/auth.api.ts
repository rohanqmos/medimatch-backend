/**
 * Authentication API Endpoints
 * Location: All authentication API calls
 * 
 * Usage:
 * import { AuthApi } from '@/api/endpoints/auth.api';
 * const result = await AuthApi.login(credentials);
 */

import apiClient from '../client';
import { ApiResponse } from '../../types/api.types';
import { 
  LoginCredentials, 
  RegisterCredentials, 
  AuthResponse,
  AuthToken 
} from '../../types/auth.types';
import ENV from '../../config/env';

export class AuthApi {
  static async login(credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> {
    try {
      const response = await apiClient.post<AuthResponse>(
        ENV.ENDPOINTS.LOGIN,
        credentials
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async register(credentials: RegisterCredentials): Promise<ApiResponse<AuthResponse>> {
    try {
      const response = await apiClient.post<AuthResponse>(
        ENV.ENDPOINTS.REGISTER,
        credentials
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async logout(): Promise<void> {
    try {
      await apiClient.post(ENV.ENDPOINTS.LOGOUT);
    } catch (error) {
      throw error;
    }
  }

  static async refreshToken(refreshToken: string): Promise<ApiResponse<AuthToken>> {
    try {
      const response = await apiClient.post<AuthToken>(
        ENV.ENDPOINTS.REFRESH_TOKEN,
        { refreshToken }
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async verifyEmail(email: string, otp: string): Promise<ApiResponse<AuthResponse>> {
    try {
      const response = await apiClient.post<AuthResponse>(
        ENV.ENDPOINTS.VERIFY_EMAIL,
        { email, otp }
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async resendOtp(email: string): Promise<any> {
    try {
      const response = await apiClient.post(
        ENV.ENDPOINTS.RESEND_OTP,
        { email }
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async forgotPassword(email: string): Promise<any> {
    try {
      const response = await apiClient.post(
        ENV.ENDPOINTS.FORGOT_PASSWORD,
        { email }
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async resetPassword(
    token: string,
    newPassword: string,
    confirmPassword: string
  ): Promise<any> {
    try {
      const response = await apiClient.post(
        ENV.ENDPOINTS.RESET_PASSWORD,
        { token, newPassword, confirmPassword }
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  static async updateProfile(profileData: any): Promise<any> {
    try {
      const response = await apiClient.put(
        ENV.ENDPOINTS.UPDATE_USER_PROFILE,
        profileData
      );
      return response;
    } catch (error) {
      throw error;
    }
  }
}
