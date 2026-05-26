import { Router } from 'express';
import {
  getProfile,
  updateProfile,
  uploadAvatar,
  uploadPhotos,
  getPreferences,
  updatePreferences,
  getProfileCompletion,
} from '../controllers/userController';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

/**
 * All routes require authentication
 */
router.use(authenticate);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.post('/avatar', uploadAvatar);
router.post('/photos', uploadPhotos);
router.get('/preferences', getPreferences);
router.put('/preferences', updatePreferences);
router.get('/profile/completion', getProfileCompletion);

export default router;
