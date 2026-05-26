/**
 * Full User Profile Model
 */
export type UserGender = 'male' | 'female' | 'other';
export type UserStatus = 'active' | 'inactive' | 'banned' | 'deleted';
export type MaritalStatus = 'never_married' | 'divorced' | 'widowed' | 'separated';

export interface UserProfileModel {
  id: string;
  email: string;
  phone: string;
  fullName: string;
  password: string; // hashed in production
  gender: UserGender;
  dateOfBirth: string;
  age: number;
  height: string;
  weight: string;
  religion: string;
  caste: string;
  subCaste: string;
  willingAnyCaste: boolean;
  hasDosham: boolean;
  doshamDescription: string;
  country: string;
  state: string;
  city: string;
  education: string;
  employment: string;
  occupation: string;
  income: string;
  incomeCurrency: string;
  familyStatus: string;
  bio: string;
  avatar: string;
  photos: string[];
  physicalStatus: string;
  maritalStatus: MaritalStatus;
  hasChildren: boolean | null;

  // Partner preferences
  preferredGender: string;
  preferredMinAge: number;
  preferredMaxAge: number;
  preferredReligion: string;
  preferredCaste: string;
  preferredMaritalStatus: string;
  preferredEducation: string;
  preferredOccupation: string;
  preferredCountry: string;
  preferredState: string;
  preferredCity: string;

  // Status
  isVerified: boolean;
  isProfileComplete: boolean;
  profileCompletionPercentage: number;
  status: UserStatus;

  createdAt: string;
  updatedAt: string;
}

export interface ProfileCompletion {
  userId: string;
  percentage: number;
  missingFields: string[];
}

export interface MatchRecord {
  id: string;
  user1Id: string;
  user2Id: string;
  matchedAt: string;
}
