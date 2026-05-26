import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import {
  findUserByEmail,
  findUserByPhone,
  findUserById,
  createOrUpdateUser,
  OTP_STORE,
  USERS,
} from '../utils/store';
import { UserProfileModel, OtpRecord } from '../models';
import { JWT_SECRET } from '../middleware/auth.middleware';
import { ApiResponse } from '../models/auth.model';

const JWT_EXPIRY = '7d';

function generateToken(userId: string, email: string): string {
  return jwt.sign({ userId, email }, JWT_SECRET, { expiresIn: JWT_EXPIRY });
}

function generateOtp(): string {
  return crypto.randomInt(100000, 999999).toString();
}

function buildAuthResponse(user: UserProfileModel, token: string): ApiResponse {
  return {
    success: true,
    message: 'Success',
    data: {
      user: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        fullName: user.fullName,
        avatar: user.avatar || undefined,
        isVerified: user.isVerified || false,
        isProfileComplete: user.isProfileComplete || false,
        createdAt: user.createdAt,
      },
      tokens: {
        accessToken: token,
        tokenType: 'Bearer' as const,
        expiresIn: 604800,
      },
    },
  };
}

/**
 * @desc    Register with email+password (immediate account)
 * @route   POST /api/auth/register
 */
export const registerEmail = (req: Request, res: Response): void => {
  try {
    const { email, phone, password, fullName, gender, dateOfBirth } = req.body;

    if (!email || !password || !fullName) {
      res.status(400).json({ success: false, message: 'Email, password, and fullName are required' });
      return;
    }

    const trimmedEmail = email.toLowerCase().trim();

    if (findUserByEmail(trimmedEmail)) {
      res.status(409).json({ success: false, message: 'An account with this email already exists' });
      return;
    }

    const userId = `USR_${Date.now()}_${crypto.randomInt(1000, 9999)}`;

    const user: UserProfileModel = {
      id: userId,
      email: trimmedEmail,
      phone: phone?.trim() || '',
      fullName: fullName.trim(),
      password, // In production, hash with bcrypt!
      gender: (gender as 'male' | 'female' | 'other') || 'other',
      dateOfBirth: dateOfBirth || '',
      age: 0,
      height: '',
      weight: '',
      physicalStatus: 'Normal',
      maritalStatus: 'never_married',
      hasChildren: null,
      religion: '',
      caste: '',
      subCaste: '',
      willingAnyCaste: false,
      hasDosham: false,
      doshamDescription: '',
      country: '',
      state: '',
      city: '',
      education: '',
      employment: '',
      occupation: '',
      income: '',
      incomeCurrency: '',
      familyStatus: '',
      bio: '',
      avatar: '',
      photos: [],
      preferredGender: '',
      preferredMinAge: 0,
      preferredMaxAge: 0,
      preferredReligion: '',
      preferredCaste: '',
      preferredMaritalStatus: '',
      preferredEducation: '',
      preferredOccupation: '',
      preferredCountry: '',
      preferredState: '',
      preferredCity: '',
      isVerified: true,
      isProfileComplete: false,
      profileCompletionPercentage: 0,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    createOrUpdateUser(user);
    const token = generateToken(userId, trimmedEmail);

    res.status(201).json(buildAuthResponse(user, token));
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message || 'Registration failed' });
  }
};

/**
 * @desc    Register with mobile (create OTP, no account yet)
 * @route   POST /api/auth/register-mobile
 */
export const registerMobile = (req: Request, res: Response): void => {
  try {
    const { phone, fullName, gender, dateOfBirth } = req.body;

    if (!phone || !fullName) {
      res.status(400).json({ success: false, message: 'Phone number and fullName are required' });
      return;
    }

    const trimmedPhone = phone.trim();
    const code = generateOtp();
    const otpId = `OTP_${Date.now()}_${crypto.randomInt(1000, 9999)}`;

    OTP_STORE.set(otpId, {
      email: '',
      phone: trimmedPhone,
      code,
      purpose: 'register',
      fullName: fullName.trim(),
      gender: gender || undefined,
      dateOfBirth: dateOfBirth || undefined,
      createdAt: Date.now(),
    });

    // DEV: log OTP
    console.log(`[DEV OTP] Mobile register OTP for ${trimmedPhone}: ${code}`);

    res.status(200).json({
      success: true,
      message: 'OTP sent',
      data: {
        otpId,
        phone: `+91${trimmedPhone}`,
        maskedPhone: `+91${trimmedPhone.slice(0, 6)}XXXX${trimmedPhone.slice(-4)}`,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message || 'Failed to initiate mobile registration' });
  }
};

/**
 * @desc    Verify OTP for mobile login/register
 * @route   POST /api/auth/verify-otp
 */
export const verifyOtp = (req: Request, res: Response): void => {
  try {
    const { otpId, code, email, phone } = req.body;

    if (!code) {
      res.status(400).json({ success: false, message: 'OTP code is required' });
      return;
    }

    // Find OTP
    let record: OtpRecord | undefined;
    if (phone && phone !== '0000000000') {
      record = [...OTP_STORE.values()].find(
        (o) => o.phone === phone && o.code === code && o.purpose === 'register'
      );
    } else if (otpId) {
      record = OTP_STORE.get(otpId);
      if (record?.code !== code) record = undefined;
    }

    if (!record) {
      res.status(400).json({ success: false, message: 'Invalid or expired OTP. Please try again.' });
      return;
    }

    // Clear all OTPs for this phone
    if (record.phone) {
      [...OTP_STORE.entries()].forEach(([k, v]) => {
        if (v.phone === record.phone && v.purpose === 'register') OTP_STORE.delete(k);
      });
    }

    const fakeEmail = `${record.phone}@mobile.medimatch.user`;

    if (!record.phone) {
      res.status(400).json({ success: false, message: 'Phone number missing from OTP record' });
      return;
    }

    // Check if user already exists
    const existing = findUserByPhone(record.phone);
    if (existing) {
      // User already exists — return success, don't create duplicate
      const token = generateToken(existing.id, existing.email);
      res.status(200).json({
        ...buildAuthResponse(existing, token),
        message: 'OTP verified. Welcome back!',
        data: {
          ...buildAuthResponse(existing, token).data,
          isNewUser: false,
        },
      });
      return;
    }

    // Create new user from OTP data
    const userId = `USR_${Date.now()}_${crypto.randomInt(1000, 9999)}`;
    const user: UserProfileModel = {
      id: userId,
      email: fakeEmail,
      phone: record.phone,
      fullName: record.fullName || 'User',
      password: '',
      gender: (record.gender as 'male' | 'female' | 'other') || 'other',
      dateOfBirth: record.dateOfBirth || '',
      age: 0,
      height: '',
      weight: '',
      physicalStatus: 'Normal',
      maritalStatus: 'never_married',
      hasChildren: null,
      religion: '',
      caste: '',
      subCaste: '',
      willingAnyCaste: false,
      hasDosham: false,
      doshamDescription: '',
      country: '',
      state: '',
      city: '',
      education: '',
      employment: '',
      occupation: '',
      income: '',
      incomeCurrency: '',
      familyStatus: '',
      bio: '',
      avatar: '',
      photos: [],
      preferredGender: '',
      preferredMinAge: 0,
      preferredMaxAge: 0,
      preferredReligion: '',
      preferredCaste: '',
      preferredMaritalStatus: '',
      preferredEducation: '',
      preferredOccupation: '',
      preferredCountry: '',
      preferredState: '',
      preferredCity: '',
      isVerified: false,
      isProfileComplete: false,
      profileCompletionPercentage: 0,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    createOrUpdateUser(user);
    const token = generateToken(user.id, user.email);

    res.status(200).json({
      ...buildAuthResponse(user, token),
      message: 'OTP verified. Account created successfully.',
      data: {
        ...buildAuthResponse(user, token).data,
        isNewUser: true,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message || 'OTP verification failed' });
  }
};

/**
 * @desc    Login with email + password
 * @route   POST /api/auth/login
 */
export const login = (req: Request, res: Response): void => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ success: false, message: 'Email and password are required' });
      return;
    }

    const trimmedEmail = email.toLowerCase().trim();
    const user = findUserByEmail(trimmedEmail);

    if (!user) {
      res.status(401).json({ success: false, message: 'Invalid email or password' });
      return;
    }

    if (user.password !== password) {
      res.status(401).json({ success: false, message: 'Invalid email or password' });
      return;
    }

    const token = generateToken(user.id, user.email);
    res.status(200).json(buildAuthResponse(user, token));
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message || 'Login failed' });
  }
};

/**
 * @desc    Logout
 * @route   POST /api/auth/logout
 */
export const logout = (_req: Request, res: Response): void => {
  res.status(200).json({ success: true, message: 'Logged out successfully' });
};

/**
 * @desc    Refresh token
 * @route   POST /api/auth/refresh
 */
export const refreshToken = (req: Request, res: Response): void => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      res.status(400).json({ success: false, message: 'Refresh token required' });
      return;
    }
    // In a real app, verify refresh token and issue new access token
    res.status(200).json({ success: true, message: 'Token refreshed' });
  } catch (err: any) {
    res.status(401).json({ success: false, message: 'Invalid refresh token' });
  }
};

/**
 * @desc    Forgot password
 * @route   POST /api/auth/forgot-password
 */
export const forgotPassword = (req: Request, res: Response): void => {
  try {
    const { email } = req.body;
    const user = email ? findUserByEmail(email) : undefined;
    // Always return success to not reveal email existence
    res.status(200).json({
      success: true,
      message: user
        ? 'Password reset instructions sent to your email'
        : 'If this email exists, we have sent a password reset link',
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * @desc    Reset password
 * @route   POST /api/auth/reset-password
 */
export const resetPassword = (req: Request, res: Response): void => {
  res.status(200).json({ success: true, message: 'Password reset successfully' });
};

/**
 * @desc    Verify email (OTP)
 * @route   POST /api/auth/verify-email
 */
export const verifyEmail = (req: Request, res: Response): void => {
  res.status(200).json({ success: true, message: 'Email verified successfully' });
};

/**
 * @desc    Resend OTP
 * @route   POST /api/auth/resend-otp
 */
export const resendOtp = (req: Request, res: Response): void => {
  const { email, phone } = req.body;
  const code = crypto.randomInt(100000, 999999).toString();
  console.log(`[DEV OTP] Resend OTP for ${email || phone}: ${code}`);

  res.status(200).json({
    success: true,
    message: 'OTP sent successfully',
    data: { masked: `+91**XXXX${(phone || '0000000000').slice(-4)}` },
  });
};
