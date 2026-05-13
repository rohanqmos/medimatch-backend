/**
 * Authentication Related Types
 * Location: Where JWT tokens, auth states, and login/registration data live
 */

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterCredentials {
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  gender: 'male' | 'female' | 'other';
  dateOfBirth: string;
}

export interface AuthToken {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: 'Bearer';
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    user: UserAuth;
    tokens: AuthToken;
  };
  error?: string;
}

export interface UserAuth {
  id: string;
  email: string;
  phone: string;
  fullName: string;
  avatar?: string;
  isVerified: boolean;
  createdAt: string;
}

export interface AuthState {
  isLoading: boolean;
  isSignout: boolean;
  userToken: string | null;
  refreshToken: string | null;
  user: UserAuth | null;
  error: string | null;
}
