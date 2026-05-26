/**
 * Authentication Service
 * Location: Core authentication business logic
 * 
 * Handles:
 * - Login/Register logic
 * - Token management
 * - Session management
 * - Protected routes
 */

import { AuthApi } from '../../api/endpoints/auth.api';
import { StorageService } from '../storage/storage.service';
import { ApiResponse } from '../../types/api.types';
import {
  LoginCredentials,
  RegisterCredentials,
  AuthResponse,
  UserAuth,
} from '../../types/auth.types';
import apiClient from '../../api/client';

export class AuthService {
  /**
   * Login user
   * Stores tokens and user data in secure storage
   */
  static async login(credentials: LoginCredentials): Promise<UserAuth> {
    try {
      const response: ApiResponse<AuthResponse> = await AuthApi.login(credentials);
      const payload = response.data?.data;

      if (response.success && payload) {
        const { user, tokens } = payload;

        // Store tokens
        await StorageService.setToken(tokens.accessToken);
        await StorageService.setRefreshToken(tokens.refreshToken);

        // Store user
        await StorageService.setUser(user);

        // Set authorization header
        apiClient.setAuthToken(tokens.accessToken);

        return user;
      }

      throw new Error(response.message || 'Login failed');
    } catch (error) {
      throw error;
    }
  }

  /**
   * Register new user
   */
  static async register(credentials: RegisterCredentials): Promise<UserAuth> {
    try {
      const response: ApiResponse<AuthResponse> = await AuthApi.register(credentials);
      const payload = response.data?.data;

      if (response.success && payload) {
        const { user, tokens } = payload;

        // Store tokens
        await StorageService.setToken(tokens.accessToken);
        await StorageService.setRefreshToken(tokens.refreshToken);

        // Store user
        await StorageService.setUser(user);

        // Set authorization header
        apiClient.setAuthToken(tokens.accessToken);

        return user;
      }

      throw new Error(response.message || 'Registration failed');
    } catch (error) {
      throw error;
    }
  }

  /**
   * Logout user
   * Clears tokens and user data
   */
  static async logout(): Promise<void> {
    try {
      // Call logout endpoint
      await AuthApi.logout();
    } catch (error) {
      console.error('Logout error:', error);
      // Continue with cleanup even if API call fails
    } finally {
      // Clear all stored data
      await StorageService.clear();
      apiClient.clearAuthToken();
    }
  }

  /**
   * Get current user from storage
   */
  static async getCurrentUser(): Promise<UserAuth | null> {
    try {
      return await StorageService.getUser();
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  /**
   * Check if user is authenticated
   */
  static async isAuthenticated(): Promise<boolean> {
    try {
      const token = await StorageService.getToken();
      return !!token;
    } catch (error) {
      console.error('Error checking authentication:', error);
      return false;
    }
  }

  /**
   * Verify email with OTP
   */
  static async verifyEmail(email: string, otp: string): Promise<ApiResponse<AuthResponse>> {
    try {
      return await AuthApi.verifyEmail(email, otp);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Resend OTP
   */
  static async resendOtp(email: string): Promise<any> {
    try {
      return await AuthApi.resendOtp(email);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Forgot password
   */
  static async forgotPassword(email: string): Promise<any> {
    try {
      return await AuthApi.forgotPassword(email);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Reset password
   */
  static async resetPassword(
    token: string,
    newPassword: string,
    confirmPassword: string
  ): Promise<any> {
    try {
      return await AuthApi.resetPassword(token, newPassword, confirmPassword);
    } catch (error) {
      throw error;
    }
  }

  /**
    * Initialize auth - check if user is already logged in
    */
  static async initializeAuth(): Promise<{
    isLoading: boolean;
    userToken: string | null;
  }> {
    try {
      const token = await StorageService.getToken();
      
      if (token) {
        // Optionally verify token with server
        apiClient.setAuthToken(token);
      }

      return {
        isLoading: false,
        userToken: token,
      };
    } catch (error) {
      console.error('Error initializing auth:', error);
      return {
        isLoading: false,
        userToken: null,
      };
    }
  }

  /**
   * Update user profile
   */
  static async updateProfile(profileData: any): Promise<any> {
    try {
      const response = await AuthApi.updateProfile(profileData);
      return response;
    } catch (error) {
      throw error;
    }
  }
}
