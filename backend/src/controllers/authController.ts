import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { AuthService } from '../services/auth.service';

const JWT_SECRET = process.env.JWT_SECRET || 'medimatch_secret_key';
const JWT_EXPIRY = '7d';

function generateToken(userId: string | number, email: string): string {
  const stringifiedUserId = String(userId);
  return jwt.sign({ userId: stringifiedUserId, email }, JWT_SECRET, { expiresIn: JWT_EXPIRY });
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email: string): boolean {
  return emailRegex.test(email);
}

// REGISTER: mobile/email + password
/**
 * @desc    Register with mobile/email + password
 * @route   POST /api/auth/register
 */
export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { mobileNumber, email, password, fullName } = req.body;

    // Validate required fields
    if (!fullName || !mobileNumber || !password) {
      res.status(400).json({
        success: false,
        message: 'Full name, mobile number, and password are required',
      });
      return;
    }

    // Validate password length
    if (password.length < 6) {
      res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters',
      });
      return;
    }

    // Validate email format if provided
    if (email && !isValidEmail(email)) {
      res.status(400).json({
        success: false,
        message: 'Invalid email format',
      });
      return;
    }

    // Check for existing user by mobile
    const existingMobile = await AuthService.findUserByMobile(mobileNumber.trim());
    if (existingMobile) {
      res.status(409).json({
        success: false,
        message: 'Mobile number already registered',
      });
      return;
    }

    // Check for existing user by email
    const existingEmail = email ? await AuthService.findUserByEmail(email.toLowerCase().trim()) : null;
    if (existingEmail) {
      res.status(409).json({
        success: false,
        message: 'Email already registered',
      });
      return;
    }

    // Create user
    const user = await AuthService.createUser({
      mobileNumber: mobileNumber.trim(),
      email: email?.toLowerCase().trim() || undefined,
      password,
      fullName: fullName.trim(),
    });

    // Return success response with user data
    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: {
        user: {
          id: user.id,
          fullName: user.fullName,
          mobileNumber: user.mobileNumber,
        },
        tokens: {
          accessToken: generateToken(user.id, user.email || ''),
          refreshToken: generateToken(user.id, user.email || ''),
          expiresIn: 7 * 24 * 60 * 60 * 1000,
          tokenType: 'Bearer' as const,
        },
      },
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || 'Registration failed',
    });
  }
};

// LOGIN: mobile/email + password
/**
 * @desc    Login with mobile/email + password
 * @route   POST /api/auth/login
 */
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    // The frontend sends identifier (can be mobile or email) and password
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      res.status(400).json({
        success: false,
        message: 'Identifier and password are required',
      });
      return;
    }

    // Find user by identifier (mobile or email)
    let user: any = null;
    if (identifier.includes('@')) {
      // Treat as email
      user = await AuthService.findUserByEmail(identifier.toLowerCase().trim());
    } else {
      // Treat as mobile number
      user = await AuthService.findUserByMobile(identifier.trim());
    }

    if (!user) {
      res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
      return;
    }

    // Compare password
    const isPasswordValid = await AuthService.comparePassword(password, user.password);
    if (!isPasswordValid) {
      res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
      return;
    }

    // Generate JWT token
    const token = generateToken(user.id, user.email || '');

    // Return login success with token and user data
    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          fullName: user.fullName,
          mobileNumber: user.mobileNumber,
        },
        tokens: {
          accessToken: token,
          refreshToken: token,
          expiresIn: 7 * 24 * 60 * 60 * 1000,
          tokenType: 'Bearer' as const,
        },
      },
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || 'Login failed',
    });
  }
};

export const logout = async (_req: Request, res: Response): Promise<void> => {
  res.status(200).json({ success: true, message: 'Logged out successfully' });
};