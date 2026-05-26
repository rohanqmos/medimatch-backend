import { Router } from 'express';
import {
  getSuggestions,
  likeUser,
  superLikeUser,
  passUser,
  getConnections,
} from '../controllers/matchController';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

/**
 * All match routes require authentication
 */
router.use(authenticate);

router.get('/suggestions', getSuggestions);
router.post('/like', likeUser);
router.post('/super-like', superLikeUser);
router.post('/pass', passUser);
router.get('/connections', getConnections);

export default router;
