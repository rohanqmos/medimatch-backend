/**
 * useAuth Hook
 * Location: Access authentication state and functions
 * 
 * Usage:
 * const { user, isLoading, login, logout } = useAuth();
 */

import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
