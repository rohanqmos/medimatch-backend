/**
 * Error Interceptor
 * Standardizes error responses and logging
 */

import { AxiosInstance, AxiosError } from 'axios';
import { Logger } from '../../utils/logger';
import { ApiError } from '../../types/api.types';
import { ERROR_STRINGS } from '../../constants/strings';

export class ErrorInterceptor {
  constructor(private axiosInstance: AxiosInstance) {}

  async onError(error: AxiosError): Promise<void> {
    const { response, message } = error;

    const apiError: ApiError = {
      code: response?.status?.toString() || 'UNKNOWN_ERROR',
      message: message,
      details: response?.data as Record<string, any>,
    };

    // Log error
    Logger.error('API Error', {
      status: response?.status,
      endpoint: error.config?.url,
      error: apiError,
    });

    // Handle specific status codes
    switch (response?.status) {
      case 400:
        apiError.message = 'Bad Request';
        break;
      case 401:
        apiError.message = ERROR_STRINGS.UNAUTHORIZED;
        break;
      case 403:
        apiError.message = ERROR_STRINGS.PERMISSION_DENIED;
        break;
      case 404:
        apiError.message = 'Not Found';
        break;
      case 500:
        apiError.message = 'Server Error';
        break;
      case 503:
        apiError.message = 'Service Unavailable';
        break;
      default:
        apiError.message = ERROR_STRINGS.SOMETHING_WENT_WRONG;
    }

    return Promise.reject(apiError);
  }
}
