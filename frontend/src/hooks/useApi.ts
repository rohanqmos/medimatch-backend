/**
 * useApi Hook
 * Location: Simplified API calls with loading and error states
 * 
 * Usage:
 * const { data, isLoading, error, execute } = useApi(() => MatchApi.getSuggestions());
 */

import { useState, useCallback, useRef } from 'react';
import { AsyncState } from '../types/common.types';

export const useApi = <T,>(
  apiCall: () => Promise<T>,
  immediate = true
) => {
  const [state, setState] = useState<AsyncState<T>>({
    status: 'idle',
    data: null,
    error: null,
    isLoading: false,
  });

  const executeAsync = useCallback(async () => {
    setState({ status: 'loading', data: null, error: null, isLoading: true });
    try {
      const result = await apiCall();
      setState({
        status: 'success',
        data: result,
        error: null,
        isLoading: false,
      });
      return result;
    } catch (error: any) {
      const errorMessage = error?.message || 'An error occurred';
      setState({
        status: 'error',
        data: null,
        error: errorMessage,
        isLoading: false,
      });
      throw error;
    }
  }, [apiCall]);

  // Execute immediately if flag is true
  const executeRef = useRef(false);
  if (immediate && !executeRef.current) {
    executeRef.current = true;
    executeAsync();
  }

  return {
    ...state,
    execute: executeAsync,
  };
};
