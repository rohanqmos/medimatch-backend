import React, { createContext, useContext, useState, ReactNode } from 'react';

type BasicInfoData = {
  gender: 'Male' | 'Female' | '';
  dateOfBirth: { day: string; month: string; year: string };
  height: string;
  physicalStatus: 'Normal' | 'Physically Challenged' | '';
  maritalStatus: 'Never Married' | 'Widower / Widow' | 'Awaiting Divorce' | 'Divorced' | '';
  hasChildren?: 'None' | '1' | '2' | '3' | '4+';
};

type ReligionInfoData = {
  religion: string;
  caste: string;
  subCaste: string;
  willingAnyCaste: boolean;
  hasDosham: boolean;
  doshamDescription: string;
};

type LocationInfoData = {
  country: string;
  state: string;
  city: string;
};

type ProfessionalInfoData = {
  education: string;
  employment: string;
  occupation: string;
  incomeCurrency: string;
  annualIncome: string;
};

type FamilyInfoData = {
  familyStatus: string;
};

type ProfileData = {
  basicInfo?: BasicInfoData;
  religionInfo?: ReligionInfoData;
  locationInfo?: LocationInfoData;
  professionalInfo?: ProfessionalInfoData;
  familyInfo?: FamilyInfoData;
};

type ProfileContextType = {
  profileData: ProfileData;
  setBasicInfo: (data: BasicInfoData) => void;
  setReligionInfo: (data: ReligionInfoData) => void;
  setLocationInfo: (data: LocationInfoData) => void;
  setProfessionalInfo: (data: ProfessionalInfoData) => void;
  setFamilyInfo: (data: FamilyInfoData) => void;
  clearProfile: () => void;
};

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const ProfileProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [profileData, setProfileData] = useState<ProfileData>({});

  const setBasicInfo = (data: BasicInfoData) => {
    setProfileData(prev => ({ ...prev, basicInfo: data }));
  };

  const setReligionInfo = (data: ReligionInfoData) => {
    setProfileData(prev => ({ ...prev, religionInfo: data }));
  };

  const setLocationInfo = (data: LocationInfoData) => {
    setProfileData(prev => ({ ...prev, locationInfo: data }));
  };

  const setProfessionalInfo = (data: ProfessionalInfoData) => {
    setProfileData(prev => ({ ...prev, professionalInfo: data }));
  };

  const setFamilyInfo = (data: FamilyInfoData) => {
    setProfileData(prev => ({ ...prev, familyInfo: data }));
  };

  const clearProfile = () => {
    setProfileData({});
  };

  return (
    <ProfileContext.Provider value={{
      profileData,
      setBasicInfo,
      setReligionInfo,
      setLocationInfo,
      setProfessionalInfo,
      setFamilyInfo,
      clearProfile
    }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};
