/**
 * String Constants - All hardcoded strings centralized here
 * Medical/Doctor Matrimony App Theme
 */

export const AUTH_STRINGS = {
  LOGIN_TITLE: 'Welcome Back, Doctor!',
  LOGIN_SUBTITLE: 'Sign in to continue to MediMatch',
  REGISTER_TITLE: 'Create Profile',
  REGISTER_SUBTITLE: 'Join the trusted medical matrimony network',
  EMAIL_PLACEHOLDER: 'Enter your email',
  PASSWORD_PLACEHOLDER: 'Enter your password',
  FORGOT_PASSWORD: 'Forgot Password?',
  DONT_HAVE_ACCOUNT: "Don't have an account?",
  ALREADY_HAVE_ACCOUNT: 'Already have an account?',
  LOGIN_BUTTON: 'Login',
  REGISTER_BUTTON: 'Create Account',
  VERIFY_EMAIL: 'Verify Email',
  RESEND_OTP: 'Resend OTP',
  CREATE_PROFILE: 'Create profile',
};

export const ERROR_STRINGS = {
  INVALID_EMAIL: 'Please enter a valid email',
  PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
  PASSWORDS_DONT_MATCH: 'Passwords do not match',
  NETWORK_ERROR: 'Network error. Please check your connection',
  SOMETHING_WENT_WRONG: 'Something went wrong. Please try again',
  UNAUTHORIZED: 'Invalid credentials',
  SESSION_EXPIRED: 'Your session has expired. Please login again',
  PERMISSION_DENIED: 'Permission denied',
};

export const SUCCESS_STRINGS = {
  LOGIN_SUCCESS: 'Logged in successfully',
  REGISTER_SUCCESS: 'Account created successfully',
  PROFILE_UPDATED: 'Profile updated successfully',
  EMAIL_VERIFIED: 'Email verified successfully',
  RESET_EMAIL_SENT: 'Password reset email sent to your inbox',
};

export const WELCOME_STRINGS = {
  APP_NAME: 'MediMatch',
  TAGLINE: 'The most trusted matrimonial service for doctors and healthcare professionals!',
  NEW_USER: 'New user?',
  ALREADY_REGISTERED: 'Already registered?',
};

export const VALIDATION_RULES = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 8,
  PHONE_REGEX: /^[0-9]{10}$/,
  NAME_MIN_LENGTH: 2,
};
