/**
 * OTP Record (in-memory store)
 */
export interface OtpRecord {
  email: string;
  phone: string;
  code: string;
  purpose: 'register' | 'login' | 'forgot-password';
  fullName?: string;
  gender?: 'male' | 'female' | 'other';
  dateOfBirth?: string;
  createdAt: number;
}
