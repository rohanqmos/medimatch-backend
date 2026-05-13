/**
 * Match API Endpoints
 */

import apiClient from '../client';
import { Match, MatchCard, UserInteraction } from '../../types/match.types';
import { PaginatedResponse, ApiResponse } from '../../types/api.types';
import ENV from '../../config/env';

export class MatchApi {
  static async getMatches(
    page: number = 1,
    limit: number = 20
  ): Promise<ApiResponse<PaginatedResponse<Match>>> {
    try {
      return await apiClient.get<PaginatedResponse<Match>>(
        ENV.ENDPOINTS.GET_MATCHES,
        { params: { page, limit } }
      );
    } catch (error) {
      throw error;
    }
  }

  static async getSuggestions(
    page: number = 1,
    limit: number = 10
  ): Promise<ApiResponse<MatchCard[]>> {
    try {
      return await apiClient.get<MatchCard[]>(
        ENV.ENDPOINTS.GET_MATCH_SUGGESTIONS,
        { params: { page, limit } }
      );
    } catch (error) {
      throw error;
    }
  }

  static async likeUser(userId: string): Promise<ApiResponse<Match>> {
    try {
      return await apiClient.post<Match>(ENV.ENDPOINTS.LIKE_USER, {
        targetUserId: userId,
      });
    } catch (error) {
      throw error;
    }
  }

  static async superLikeUser(userId: string): Promise<ApiResponse<Match>> {
    try {
      return await apiClient.post<Match>(ENV.ENDPOINTS.SUPER_LIKE_USER, {
        targetUserId: userId,
      });
    } catch (error) {
      throw error;
    }
  }

  static async passUser(userId: string): Promise<ApiResponse<UserInteraction>> {
    try {
      return await apiClient.post<UserInteraction>(ENV.ENDPOINTS.PASS_USER, {
        targetUserId: userId,
      });
    } catch (error) {
      throw error;
    }
  }

  static async getConnections(
    page: number = 1,
    limit: number = 20
  ): Promise<ApiResponse<PaginatedResponse<Match>>> {
    try {
      return await apiClient.get<PaginatedResponse<Match>>(
        ENV.ENDPOINTS.GET_CONNECTIONS,
        { params: { page, limit } }
      );
    } catch (error) {
      throw error;
    }
  }
}
