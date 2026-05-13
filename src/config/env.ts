/**
 * Environment Configuration
 * Location: Access all environment variables here
 * 
 * Create a .env file in root with:
 * EXPO_PUBLIC_API_URL=https://api.medimatch.com
 * EXPO_PUBLIC_API_TIMEOUT=30000
 * EXPO_PUBLIC_ENV=production
 * EXPO_PUBLIC_LOG_LEVEL=error
 */

const ENV = {
  // API Configuration
  API_URL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api',
  API_TIMEOUT: parseInt(process.env.EXPO_PUBLIC_API_TIMEOUT || '30000', 10),

  // Environment
  ENV: (process.env.EXPO_PUBLIC_ENV || 'development') as 'development' | 'staging' | 'production',

  // Feature Flags
  ENABLE_LOGGING: process.env.EXPO_PUBLIC_LOG_LEVEL !== 'error',
  LOG_LEVEL: process.env.EXPO_PUBLIC_LOG_LEVEL || 'info',

  // Authentication
  TOKEN_STORAGE_KEY: '@medimatch_auth_token',
  REFRESH_TOKEN_STORAGE_KEY: '@medimatch_refresh_token',
  USER_STORAGE_KEY: '@medimatch_user',

  // API Endpoints
  ENDPOINTS: {
    // Auth
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh',
    VERIFY_EMAIL: '/auth/verify-email',
    RESEND_OTP: '/auth/resend-otp',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',

    // Users
    GET_USER_PROFILE: '/users/profile',
    UPDATE_USER_PROFILE: '/users/profile',
    UPLOAD_AVATAR: '/users/avatar',
    UPLOAD_PHOTOS: '/users/photos',
    GET_PREFERENCES: '/users/preferences',
    UPDATE_PREFERENCES: '/users/preferences',

    // Matches
    GET_MATCHES: '/matches',
    GET_MATCH_SUGGESTIONS: '/matches/suggestions',
    LIKE_USER: '/matches/like',
    SUPER_LIKE_USER: '/matches/super-like',
    PASS_USER: '/matches/pass',
    GET_CONNECTIONS: '/matches/connections',

    // Chat
    GET_CONVERSATIONS: '/chat/conversations',
    GET_MESSAGES: '/chat/messages',
    SEND_MESSAGE: '/chat/messages',
    MARK_READ: '/chat/mark-read',
    DELETE_CONVERSATION: '/chat/conversations',
    BLOCK_USER: '/chat/block',

    // Subscriptions
    GET_PLANS: '/subscriptions/plans',
    GET_ACTIVE_SUBSCRIPTION: '/subscriptions/active',
    PURCHASE_SUBSCRIPTION: '/subscriptions/purchase',
    CANCEL_SUBSCRIPTION: '/subscriptions/cancel',

    // Notifications
    GET_NOTIFICATIONS: '/notifications',
    MARK_NOTIFICATION_READ: '/notifications/read',
    DELETE_NOTIFICATION: '/notifications',
    UPDATE_NOTIFICATION_PREFERENCES: '/notifications/preferences',
  },
};

export default ENV;
