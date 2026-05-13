/**
 * Matching Related Types
 */

export type MatchStatus = 'pending' | 'accepted' | 'rejected' | 'liked' | 'super_liked' | 'connected';
export type InteractionType = 'like' | 'super_like' | 'pass' | 'block' | 'report';

export interface Match {
  id: string;
  userId: string;
  matchedUserId: string;
  status: MatchStatus;
  createdAt: string;
  updatedAt: string;
}

export interface MatchCard {
  id: string;
  user: {
    id: string;
    name: string;
    age: number;
    avatar: string;
    photos: string[];
    location: string;
  };
  compatibility: number; // 0-100
  distance?: number; // in km
  hasCommonInterests?: boolean;
  tags?: string[];
}

export interface UserInteraction {
  id: string;
  userId: string;
  targetUserId: string;
  type: InteractionType;
  createdAt: string;
}

export interface MatchAlgorithmInput {
  userPreferences: any;
  userProfile: any;
  targetUserProfile: any;
}

export interface MatchSuggestion {
  userId: string;
  score: number;
  reasons: string[];
}
