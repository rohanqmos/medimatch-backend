import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { createProfile, getProfile, updateProfile } from '../controllers/profile.controller';

const router = Router();

// Profile routes - all require authentication
router.post('/create', authenticate, createProfile);
router.put('/update', authenticate, updateProfile);
router.get('/me', authenticate, getProfile);

export default router;