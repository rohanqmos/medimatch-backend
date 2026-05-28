import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * @desc    Create profile for logged in user
 * @route   POST /api/profile/create
 * @access  Private
 */
export const createProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as AuthRequest).userId; // Set by auth middleware
    if (!userId) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    // Check if profile already exists
    const existingProfile = await prisma.profile.findUnique({
      where: { userId: Number(userId) },
    });

    if (existingProfile) {
      res.status(409).json({
        success: false,
        message: 'Profile already exists. Use update endpoint instead.',
      });
      return;
    }

    const {
      gender,
      dateOfBirth,
      height,
      religion,
      caste,
      motherTongue,
      education,
      profession,
      salary,
      city,
      state,
      country,
      aboutMe,
    } = req.body;

    // Create profile
    const profile = await prisma.profile.create({
      data: {
        userId: Number(userId),
        gender,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
        height,
        religion,
        caste,
        motherTongue,
        education,
        profession,
        salary,
        city,
        state,
        country,
        aboutMe,
        profileCompleted: true, // Mark as complete when profile is created
      },
    });

    res.status(201).json({
      success: true,
      message: 'Profile created successfully',
      data: profile,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to create profile',
    });
  }
};

/**
 * @desc    Update profile for logged in user
 * @route   PUT /api/profile/update
 * @access  Private
 */
export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as AuthRequest).userId; // Set by auth middleware
    if (!userId) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const {
      gender,
      dateOfBirth,
      height,
      religion,
      caste,
      motherTongue,
      education,
      profession,
      salary,
      city,
      state,
      country,
      aboutMe,
    } = req.body;

    // Update profile
    const profile = await prisma.profile.update({
      where: { userId: Number(userId) },
      data: {
        gender,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
        height,
        religion,
        caste,
        motherTongue,
        education,
        profession,
        salary,
        city,
        state,
        country,
        aboutMe,
        // profileCompleted will be updated by the frontend based on completion logic
        // We'll leave it as is, or we could recalculate but that's complex here
      },
    });

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: profile,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to update profile',
    });
  }
};

/**
 * @desc    Get profile for logged in user
 * @route   GET /api/profile/me
 * @access  Private
 */
export const getProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as AuthRequest).userId; // Set by auth middleware
    if (!userId) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    const profile = await prisma.profile.findUnique({
      where: { userId: Number(userId) },
    });

    if (!profile) {
      res.status(404).json({
        success: false,
        message: 'Profile not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Profile retrieved successfully',
      data: profile,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to retrieve profile',
    });
  }
};