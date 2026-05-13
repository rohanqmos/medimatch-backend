/**
 * Storage Service
 * Location: Handles secure storage of tokens, user data, preferences
 * 
 * Uses AsyncStorage for data persistence
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import ENV from '../../config/env';

export class StorageService {
  /**
   * Token Management
   */
  static async setToken(token: string): Promise<void> {
    try {
      await AsyncStorage.setItem(ENV.TOKEN_STORAGE_KEY, token);
    } catch (error) {
      console.error('Error saving token:', error);
      throw error;
    }
  }

  static async getToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(ENV.TOKEN_STORAGE_KEY);
    } catch (error) {
      console.error('Error retrieving token:', error);
      throw error;
    }
  }

  static async clearToken(): Promise<void> {
    try {
      await AsyncStorage.removeItem(ENV.TOKEN_STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing token:', error);
      throw error;
    }
  }

  /**
   * Refresh Token Management
   */
  static async setRefreshToken(token: string): Promise<void> {
    try {
      await AsyncStorage.setItem(ENV.REFRESH_TOKEN_STORAGE_KEY, token);
    } catch (error) {
      console.error('Error saving refresh token:', error);
      throw error;
    }
  }

  static async getRefreshToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(ENV.REFRESH_TOKEN_STORAGE_KEY);
    } catch (error) {
      console.error('Error retrieving refresh token:', error);
      throw error;
    }
  }

  static async clearRefreshToken(): Promise<void> {
    try {
      await AsyncStorage.removeItem(ENV.REFRESH_TOKEN_STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing refresh token:', error);
      throw error;
    }
  }

  /**
   * User Data Management
   */
  static async setUser(userData: any): Promise<void> {
    try {
      await AsyncStorage.setItem(ENV.USER_STORAGE_KEY, JSON.stringify(userData));
    } catch (error) {
      console.error('Error saving user data:', error);
      throw error;
    }
  }

  static async getUser(): Promise<any | null> {
    try {
      const user = await AsyncStorage.getItem(ENV.USER_STORAGE_KEY);
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Error retrieving user data:', error);
      throw error;
    }
  }

  static async clearUser(): Promise<void> {
    try {
      await AsyncStorage.removeItem(ENV.USER_STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing user data:', error);
      throw error;
    }
  }

  /**
   * Generic key-value storage
   */
  static async setItem(key: string, value: string): Promise<void> {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.error(`Error saving ${key}:`, error);
      throw error;
    }
  }

  static async getItem(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(key);
    } catch (error) {
      console.error(`Error retrieving ${key}:`, error);
      throw error;
    }
  }

  static async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing ${key}:`, error);
      throw error;
    }
  }

  /**
   * Clear all stored data
   */
  static async clear(): Promise<void> {
    try {
      await Promise.all([
        this.clearToken(),
        this.clearRefreshToken(),
        this.clearUser(),
      ]);
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw error;
    }
  }
}
