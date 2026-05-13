/**
 * Common Reusable Types
 */

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

export interface AsyncState<T> {
  status: AsyncStatus;
  data: T | null;
  error: string | null;
  isLoading: boolean;
}

export interface Result<T> {
  success: boolean;
  data?: T;
  error?: string;
  code?: string;
}

export interface GenericError {
  message: string;
  code: string;
  statusCode: number;
  details?: any;
}
