/**
 * In-memory data store (mock database)
 * Replace with real DB (PostgreSQL/Prisma/MongoDB) in production
 */

import {
  UserProfileModel,
  ProfileCompletion,
  MatchRecord,
  OtpRecord,
} from '../models';

/**
 * User profile store
 */
export const USERS: Map<string, UserProfileModel> = new Map();

/**
 * Email → userId index
 */
const EMAIL_INDEX: Map<string, string> = new Map();

/**
 * Phone → userId index
 */
const PHONE_INDEX: Map<string, string> = new Map();

/**
 * OTP store
 */
export const OTP_STORE: Map<string, OtpRecord> = new Map();

/**
 * Profile completion snapshots
 */
export const PROFILE_COMPLETION: Map<string, ProfileCompletion> = new Map();

/**
 * Like/Pass stores
 */
export const LIKES: Map<string, string[]> = new Map(); // likerId → targetId[]
export const SUPER_LIKES: Map<string, string[]> = new Map();
export const PASSES: Map<string, string[]> = new Map();
export const CONNECTIONS: Map<string, { matchedAt: string }[]> = new Map();

/**
 * Match records
 */
export const MATCHES: Map<string, MatchRecord[]> = new Map();

export function findUserByEmail(email: string): UserProfileModel | undefined {
  return USERS.get(EMAIL_INDEX.get(email.toLowerCase()) || '');
}

export function findUserByPhone(phone: string): UserProfileModel | undefined {
  return USERS.get(PHONE_INDEX.get(phone) || '');
}

export function findUserById(id: string): UserProfileModel | undefined {
  return USERS.get(id);
}

export function createOrUpdateUser(user: UserProfileModel): UserProfileModel {
  USERS.set(user.id, user);
  if (user.email) EMAIL_INDEX.set(user.email.toLowerCase(), user.id);
  if (user.phone) PHONE_INDEX.set(user.phone, user.id);
  return user;
}
