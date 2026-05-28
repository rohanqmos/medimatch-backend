import { Request, Response } from 'express';
import {
  findUserById,
  createOrUpdateUser,
} from '../utils/store';
import { UserProfileModel } from '../models';
import { authenticate, AuthRequest } from '../middleware/auth.middleware';
import { ApiResponse } from '../models/auth.model';
import { computeProfileCompletion as computeCompletion } from '../services/profileCompletion.service';

/**
 * @desc    Get current user profile
 * @route   GET /api/users/profile
 */
export const getProfile = (req: AuthRequest, res: Response): void => {
  try {
    const userId = req.userId!;
    const user = findUserById(userId);

    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    res.status(200).json({
      success: true,
      data: sanitizeUser(user),
    } as ApiResponse);
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * @desc    Update user profile
 * @route   PUT /api/users/profile
 */
export const updateProfile = (req: AuthRequest, res: Response): void => {
  try {
    const userId = req.userId!;
    const user = findUserById(userId);

    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    const updates: Partial<UserProfileModel> = {
      ...req.body,
      updatedAt: new Date().toISOString(),
    };

    // Don't allow password update through this endpoint
    delete (updates as any).password;

    const updated = createOrUpdateUser({ ...user, ...updates } as UserProfileModel);

    // Recalculate completion
    const completion = computeCompletion(userId);
    updated.profileCompletionPercentage = completion.percentage;
    updated.isProfileComplete = completion.percentage >= 50;
    createOrUpdateUser(updated);

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        user: sanitizeUser(updated),
        profileCompletion: completion,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * @desc    Upload avatar
 * @route   POST /api/users/avatar
 */
export const uploadAvatar = (req: AuthRequest, res: Response): void => {
  try {
    const userId = req.userId!;
    const user = findUserById(userId);
    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }
    // Mock: accept any uploaded file URL
    const avatarUrl = req.body.avatarUrl || 'https://via.placeholder.com/150';
    const updated = createOrUpdateUser({ ...user, avatar: avatarUrl } as UserProfileModel);
    res.status(200).json({ success: true, message: 'Avatar uploaded', data: { avatar: avatarUrl } });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * @desc    Upload photos
 * @route   POST /api/users/photos
 */
export const uploadPhotos = (req: AuthRequest, res: Response): void => {
  try {
    const userId = req.userId!;
    const user = findUserById(userId);
    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }

    // Mock: return photo URLs from body
    const photoUrls = req.body.photoUrls || [];
    const existingPhotos = user.photos || [];
    const updated = createOrUpdateUser({
      ...user,
      photos: [...existingPhotos, ...photoUrls].slice(0, 12),
    } as UserProfileModel);

    res.status(200).json({
      success: true,
      message: 'Photos uploaded',
      data: { photoUrls: updated.photos },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * @desc    Get partner preferences
 * @route   GET /api/users/preferences
 */
export const getPreferences = (req: AuthRequest, res: Response): void => {
  try {
    const user = findUserById(req.userId!);
    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }
    res.status(200).json({
      success: true,
      data: {
        preferredGender: user.preferredGender,
        preferredMinAge: user.preferredMinAge,
        preferredMaxAge: user.preferredMaxAge,
        preferredReligion: user.preferredReligion,
        preferredCaste: user.preferredCaste,
        preferredMaritalStatus: user.preferredMaritalStatus,
        preferredEducation: user.preferredEducation,
        preferredOccupation: user.preferredOccupation,
        preferredCountry: user.preferredCountry,
        preferredState: user.preferredState,
        preferredCity: user.preferredCity,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * @desc    Update partner preferences
 * @route   PUT /api/users/preferences
 */
export const updatePreferences = (req: AuthRequest, res: Response): void => {
  try {
    const user = findUserById(req.userId!);
    if (!user) {
      res.status(404).json({ success: false, message: 'User not found' });
      return;
    }
    const updated = createOrUpdateUser({
      ...user,
      ...req.body,
      updatedAt: new Date().toISOString(),
    } as UserProfileModel);
    res.status(200).json({
      success: true,
      message: 'Preferences updated',
      data: {
        preferredGender: updated.preferredGender,
        preferredMinAge: updated.preferredMinAge,
        preferredMaxAge: updated.preferredMaxAge,
        preferredReligion: updated.preferredReligion,
        preferredCaste: updated.preferredCaste,
        preferredMaritalStatus: updated.preferredMaritalStatus,
        preferredEducation: updated.preferredEducation,
        preferredOccupation: updated.preferredOccupation,
        preferredCountry: updated.preferredCountry,
        preferredState: updated.preferredState,
        preferredCity: updated.preferredCity,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * @desc    Get profile completion status
 * @route   GET /api/users/profile/completion
 */
export const getProfileCompletion = (req: AuthRequest, res: Response): void => {
  try {
    const completion = computeCompletion(req.userId!);
    res.status(200).json({
      success: true,
      data: completion,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

function sanitizeUser(user: UserProfileModel) {
  return {
    id: user.id,
    email: user.email,
    phone: user.phone,
    fullName: user.fullName,
    avatar: user.avatar || undefined,
    isVerified: user.isVerified,
    isProfileComplete: user.isProfileComplete,
    profileCompletionPercentage: user.profileCompletionPercentage,
    status: user.status,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}