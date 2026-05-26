/**
 * User Profile API Endpoints
 * Location: All user profile related API calls
 */

import apiClient from '../client';
import { UserProfile, UpdateProfileRequest, UserPreferences } from '../../types/user.types';
import ENV from '../../config/env';
import { ApiResponse } from '../../types/api.types';

export class UserApi {
  static async getProfile(): Promise<ApiResponse<UserProfile>> {
    try {
      return await apiClient.get<UserProfile>(ENV.ENDPOINTS.GET_USER_PROFILE);
    } catch (error) {
      throw error;
    }
  }

  static async updateProfile(data: UpdateProfileRequest): Promise<ApiResponse<UserProfile>> {
    try {
      return await apiClient.put<UserProfile>(
        ENV.ENDPOINTS.UPDATE_USER_PROFILE,
        data
      );
    } catch (error) {
      throw error;
    }
  }

  static async uploadAvatar(formData: FormData): Promise<ApiResponse<{ avatarUrl: string }>> {
    try {
      return await apiClient.post(
        ENV.ENDPOINTS.UPLOAD_AVATAR,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
    } catch (error) {
      throw error;
    }
  }

  static async uploadPhotos(formData: FormData): Promise<ApiResponse<{ photoUrls: string[] }>> {
    try {
      return await apiClient.post(
        ENV.ENDPOINTS.UPLOAD_PHOTOS,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
    } catch (error) {
      throw error;
    }
  }

  static async getPreferences(): Promise<ApiResponse<UserPreferences>> {
    try {
      return await apiClient.get<UserPreferences>(ENV.ENDPOINTS.GET_PREFERENCES);
    } catch (error) {
      throw error;
    }
  }

  static async updatePreferences(
    preferences: UserPreferences
  ): Promise<ApiResponse<UserPreferences>> {
    try {
      return await apiClient.put<UserPreferences>(
        ENV.ENDPOINTS.UPDATE_PREFERENCES,
        preferences
      );
    } catch (error) {
      throw error;
    }
  }
}
