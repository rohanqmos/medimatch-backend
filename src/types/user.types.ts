/**
 * User Profile Related Types
 */

export type UserGender = 'male' | 'female' | 'other';
export type UserStatus = 'active' | 'inactive' | 'banned' | 'deleted';
export type MaritalStatus = 'never_married' | 'divorced' | 'widowed' | 'separated';

export interface UserProfile {
  id: string;
  email: string;
  phone: string;
  fullName: string;
  gender: UserGender;
  dateOfBirth: string;
  age: number;
  avatar: string;
  photos: string[];
  bio: string;
  location: Location;
  maritalStatus: MaritalStatus;
  height?: string;
  weight?: string;
  religion?: string;
  caste?: string;
  occupation?: string;
  income?: string;
  education?: string;
  languages?: string[];
  interests?: string[];
  verified: boolean;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Location {
  city: string;
  state: string;
  country: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface UserPreferences {
  minAge: number;
  maxAge: number;
  gender: UserGender;
  maritalStatus?: MaritalStatus[];
  locations?: string[];
  religions?: string[];
  castes?: string[];
  occupations?: string[];
}

export interface UpdateProfileRequest {
  fullName?: string;
  bio?: string;
  avatar?: string;
  photos?: string[];
  location?: Location;
  maritalStatus?: MaritalStatus;
  height?: string;
  weight?: string;
  religion?: string;
  caste?: string;
  occupation?: string;
  income?: string;
  education?: string;
  languages?: string[];
  interests?: string[];
  preferences?: UserPreferences;
}
