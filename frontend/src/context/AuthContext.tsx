/**
 * Auth Context
 * Location: Global authentication state management
 * 
 * Usage:
 * const { user, isLoading, login, logout } = useAuth();
 */

import React, { createContext, useReducer, ReactNode, useCallback } from 'react';
import { AuthService } from '../services/auth/auth.service';
import { AuthState, UserAuth, LoginCredentials, RegisterCredentials } from '../types/auth.types';
import { Logger } from '../utils/logger';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
  updateProfile: (profileData: any) => Promise<void>;
}

const initialState: AuthState = {
  isLoading: true,
  isSignout: false,
  userToken: null,
  refreshToken: null,
  user: null,
  error: null,
};

type AuthAction =
  | { type: 'RESTORE_TOKEN'; payload: { userToken: string | null } }
  | { type: 'SIGN_IN_START' }
  | { type: 'SIGN_IN_SUCCESS'; payload: { user: UserAuth; userToken: string } }
  | { type: 'SIGN_IN_FAILURE'; payload: string }
  | { type: 'SIGN_UP_START' }
  | { type: 'SIGN_UP_SUCCESS'; payload: { user: UserAuth; userToken: string } }
  | { type: 'SIGN_UP_FAILURE'; payload: string }
  | { type: 'SIGN_OUT' }
  | { type: 'CLEAR_ERROR' };

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'RESTORE_TOKEN':
      return {
        ...state,
        userToken: action.payload.userToken,
        isLoading: false,
      };
    case 'SIGN_IN_START':
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case 'SIGN_IN_SUCCESS':
      return {
        ...state,
        isLoading: false,
        isSignout: false,
        userToken: action.payload.userToken,
        user: action.payload.user,
        error: null,
      };
    case 'SIGN_IN_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    case 'SIGN_UP_START':
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case 'SIGN_UP_SUCCESS':
      return {
        ...state,
        isLoading: false,
        isSignout: false,
        userToken: action.payload.userToken,
        user: action.payload.user,
        error: null,
      };
    case 'SIGN_UP_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    case 'SIGN_OUT':
      return {
        ...state,
        isLoading: false,
        isSignout: true,
        userToken: null,
        refreshToken: null,
        user: null,
        error: null,
      };
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };
    default:
      return state;
  }
};

export const AuthContext = createContext<AuthContextType>(
  {} as AuthContextType
);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Bootstrap async
  React.useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        const { userToken } = await AuthService.initializeAuth();
        dispatch({ type: 'RESTORE_TOKEN', payload: { userToken } });
      } catch (e) {
        Logger.error('Auth restore error:', e);
      }
    };

    bootstrapAsync();
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    dispatch({ type: 'SIGN_IN_START' });
    try {
      const user = await AuthService.login(credentials);
      const token = (await (AuthService as any).getCurrentToken?.()) || 'token';
      dispatch({
        type: 'SIGN_IN_SUCCESS',
        payload: { user, userToken: token },
      });
    } catch (error: any) {
      const errorMessage =
        error?.message || error?.data?.message || 'Login failed';
      dispatch({ type: 'SIGN_IN_FAILURE', payload: errorMessage });
      throw error;
    }
  }, []);

  const register = useCallback(async (credentials: RegisterCredentials) => {
    dispatch({ type: 'SIGN_UP_START' });
    try {
      const user = await AuthService.register(credentials);
      const token = (await (AuthService as any).getCurrentToken?.()) || 'token';
      dispatch({
        type: 'SIGN_UP_SUCCESS',
        payload: { user, userToken: token },
      });
    } catch (error: any) {
      const errorMessage =
        error?.message || error?.data?.message || 'Registration failed';
      dispatch({ type: 'SIGN_UP_FAILURE', payload: errorMessage });
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await AuthService.logout();
      dispatch({ type: 'SIGN_OUT' });
    } catch (error: any) {
      Logger.error('Logout error:', error);
      // Still dispatch SIGN_OUT to clear state even if API fails
      dispatch({ type: 'SIGN_OUT' });
    }
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  const updateProfile = useCallback(async (profileData: any) => {
    try {
      await AuthService.updateProfile(profileData);
      // Optionally refresh user data
    } catch (error: any) {
      throw error;
    }
  }, []);

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout,
    clearError,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
