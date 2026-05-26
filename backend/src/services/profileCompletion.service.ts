import { UserProfileModel, ProfileCompletion } from '../models';
import { USERS, PROFILE_COMPLETION } from '../utils/store';

/**
 * Calculate profile completion percentage
 * Total weighted fields across profile steps:
 *  BasicInfo: gender, dob, height, physicalStatus, maritalStatus, hasChildren = 35%
 *  ReligionInfo: religion, caste, willingAnyCaste, hasDosham = 20%
 *  LocationInfo: country, state, city = 15%
 *  ProfessionalInfo: education, employment, occupation, income = 20%
 *  FamilyInfo: familyStatus = 5%
 *  PartnerPreferences: preferredGender, preferredMinAge, preferredMaxAge, preferredReligion, preferredCaste, preferredMaritalStatus = 5%
 */
export function computeProfileCompletion(userId: string): ProfileCompletion {
  const user = USERS.get(userId);
  if (!user) {
    return { userId, percentage: 0, missingFields: ['profile does not exist'] };
  }

  const missing: string[] = [];

  // Basic Info (35%)
  let basic = 0;
  if (user.gender) basic += 7;
  else missing.push('gender');
  if (user.dateOfBirth) basic += 7;
  else missing.push('date of birth');
  if (user.height) basic += 7;
  else missing.push('height');
  if (user.physicalStatus) basic += 7;
  else missing.push('physical status');
  if (user.maritalStatus) basic += 7;
  else missing.push('marital status');
  if (user.hasChildren !== undefined && user.hasChildren !== null) basic += 0; // optional

  // Religion Info (20%)
  let religion = 0;
  if (user.religion) religion += 7;
  else missing.push('religion');
  if (user.caste) religion += 7;
  else missing.push('caste');
  if (user.willingAnyCaste !== undefined) religion += 3;
  else missing.push('caste preference');
  if (user.hasDosham !== undefined) religion += 3;
  else missing.push('dosham status');

  // Location Info (15%)
  let location = 0;
  if (user.country) location += 5;
  else missing.push('country');
  if (user.state) location += 5;
  else missing.push('state');
  if (user.city) location += 5;
  else missing.push('city');

  // Professional Info (20%)
  let professional = 0;
  if (user.education) professional += 5;
  else missing.push('education');
  if (user.employment) professional += 5;
  else missing.push('employment type');
  if (user.occupation) professional += 5;
  else missing.push('occupation');
  if (user.income) professional += 5;
  else missing.push('annual income');

  // Family Info (5%)
  let family = 0;
  if (user.familyStatus) family += 5;
  else missing.push('family status');

  // Partner Preferences (5%)
  let pp = 0;
  if (user.preferredGender) pp += 2;
  else missing.push('partner gender preference');
  if (user.preferredMinAge) pp += 1;
  else missing.push('partner min age');
  if (user.preferredMaxAge) pp += 1;
  else missing.push('partner max age');
  if (user.preferredReligion) pp += 0.5;
  else missing.push('partner religion preference');

  const percentage = Math.round(basic + religion + location + professional + family + pp);

  const result: ProfileCompletion = { userId, percentage, missingFields: missing.slice(0, 8) };
  PROFILE_COMPLETION.set(userId, result);
  return result;
}

export function isProfileComplete(userId: string, threshold = 50): boolean {
  return computeProfileCompletion(userId).percentage >= threshold;
}
