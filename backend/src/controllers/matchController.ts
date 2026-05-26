import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { USERS, LIKES, SUPER_LIKES, PASSES, CONNECTIONS, MATCHES } from '../utils/store';
import { computeProfileCompletion } from '../services/profileCompletion.service';
import { ApiResponse } from '../models/auth.model';

function getPublicProfile(userId: string): any | null {
  const user = USERS.get(userId);
  if (!user) return null;

  // Incomplete profiles show blurred details (masked)
  const completion = computeProfileCompletion(userId);
  const isIncomplete = completion.percentage < 50;

  return {
    id: user.id,
    fullName: isIncomplete ? 'Profile Incomplete' : user.fullName,
    avatar: user.avatar || null,
    photos: user.photos,
    gender: user.gender,
    age: user.dateOfBirth ? Math.floor((Date.now() - new Date(user.dateOfBirth).getTime()) / (365.25 * 24 * 60 * 60 * 1000)) : 0,
    height: isIncomplete ? '*****' : user.height,
    education: isIncomplete ? '*****' : user.education,
    occupation: isIncomplete ? '*****' : user.occupation,
    income: isIncomplete ? '*****' : user.income,
    city: isIncomplete ? '*****' : user.city,
    state: isIncomplete ? '*****' : user.state,
    country: isIncomplete ? '*****' : user.country,
    religion: isIncomplete ? '*****' : user.religion,
    caste: isIncomplete ? '*****' : user.caste,
    maritalStatus: isIncomplete ? '*****' : user.maritalStatus,
    bio: isIncomplete ? '' : user.bio,
    _isIncomplete: isIncomplete,
    _completionPercentage: completion.percentage,
  };
}

/**
 * @desc    Get match suggestions
 * @route   GET /api/matches/suggestions
 */
export const getSuggestions = (req: AuthRequest, res: Response): void => {
  try {
    const currentUserId = req.userId!;
    const currentUser = USERS.get(currentUserId);

    if (!currentUser) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    // Get suggested users (exclude self, not passed, not liked)
    const codes = [...USERS.values()]
      .filter((u) => u.id !== currentUserId && u.status === 'active')
      .map((u) => getPublicProfile(u.id)!)
      .filter(Boolean);

    // Paginate
    const limit = Number(req.query.limit) || 10;
    const page = Number(req.query.page) || 1;
    const start = (page - 1) * limit;
    const paged = codes.slice(start, start + limit);

    res.status(200).json({
      success: true,
      data: {
        suggestions: paged,
        total: codes.length,
        page,
        limit,
        hasMore: start + limit < codes.length,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * @desc    Like a user
 * @route   POST /api/matches/like
 */
export const likeUser = (req: AuthRequest, res: Response): void => {
  try {
    const { targetUserId } = req.body;
    const likerId = req.userId!;

    if (!targetUserId || targetUserId === likerId) {
      res.status(400).json({ success: false, message: 'Invalid target user' });
      return;
    }

    const list = LIKES.get(likerId) || [];
    if (!list.includes(targetUserId)) {
      list.push(targetUserId);
      LIKES.set(likerId, list);
    }

    // Check mutual like
    const targetLikes = LIKES.get(targetUserId) || [];
    const mutual = targetLikes.includes(likerId);

    if (mutual) {
      const matchRecord = {
        id: `MTCH_${Date.now()}`,
        user1Id: likerId,
        user2Id: targetUserId,
        matchedAt: new Date().toISOString(),
      };
      const conns = CONNECTIONS.get(likerId) || [];
      conns.push({ matchedAt: matchRecord.matchedAt });
      CONNECTIONS.set(likerId, conns);

      const targetConns = CONNECTIONS.get(targetUserId) || [];
      targetConns.push({ matchedAt: matchRecord.matchedAt });
      CONNECTIONS.set(targetUserId, targetConns);

      res.status(200).json({
        success: true,
        message: 'It\'s a match!',
        data: { matched: true, match: matchRecord },
      });
    } else {
      res.status(200).json({
        success: true,
        message: 'Liked!',
        data: { matched: false },
      });
    }
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * @desc    Super-like a user
 * @route   POST /api/matches/super-like
 */
export const superLikeUser = (req: AuthRequest, res: Response): void => {
  try {
    const { targetUserId } = req.body;
    const likerId = req.userId!;

    const list = SUPER_LIKES.get(likerId) || [];
    if (!list.includes(targetUserId!)) {
      list.push(targetUserId!);
      SUPER_LIKES.set(likerId, list);
    }

    res.status(200).json({ success: true, message: 'Super liked!', data: { matched: false } });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * @desc    Pass on a user
 * @route   POST /api/matches/pass
 */
export const passUser = (req: AuthRequest, res: Response): void => {
  try {
    const { targetUserId } = req.body;
    const passUserId = req.userId!;

    const list = PASSES.get(passUserId) || [];
    if (!list.includes(targetUserId!)) {
      list.push(targetUserId!);
      PASSES.set(passUserId, list);
    }

    res.status(200).json({ success: true, message: 'Passed' });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * @desc    Get connections / matches
 * @route   GET /api/matches/connections
 */
export const getConnections = (req: AuthRequest, res: Response): void => {
  try {
    const userId = req.userId!;
    // Find all matches involving this user
    const allRecords = [...MATCHES.values()].flat();
    const userMatches = allRecords.filter(
      (m) => m.user1Id === userId || m.user2Id === userId
    );

    const matches = userMatches.map((record) => {
      const otherUserId = record.user2Id === userId ? record.user1Id : record.user2Id;
      const otherUser = getPublicProfile(otherUserId);
      return {
        id: record.id,
        matchedAt: record.matchedAt,
        otherUser,
      };
    });

    res.status(200).json({
      success: true,
      data: { connections: matches, total: matches.length },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};
