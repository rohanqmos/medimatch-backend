import { Router } from 'express';
import {
  registerEmail,
  registerMobile,
  verifyOtp,
  login,
  logout,
  refreshToken,
  forgotPassword,
  resetPassword,
  verifyEmail,
  resendOtp,
} from '../controllers/authController';

const router = Router();

/**
 * Auth routes
 */
router.post('/register', registerEmail);
router.post('/register-mobile', registerMobile);
router.post('/verify-otp', verifyOtp);
router.post('/login', login);
router.post('/logout', logout);
router.post('/refresh', refreshToken);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.post('/verify-email', verifyEmail);
router.post('/resend-otp', resendOtp);

export default router;
