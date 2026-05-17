import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
  Platform
} from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../constants/theme';
import { useAuth } from '../../hooks/useAuth';
import { useNavigation } from '@react-navigation/native';
import { useProfile } from '../../context/ProfileContext';

const { width } = Dimensions.get('window');

type FamilyData = {
  familyStatus: string;
};

type Props = {
  route: any;
};

const FamilyInfoScreen: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation<any>();
  const { profileData, setFamilyInfo } = useProfile();
  const [formData, setFormData] = useState<FamilyData>({
    familyStatus: ''
  });

  const { updateProfile } = useAuth();

  const familyOptions = [
    'Lower Middle Class',
    'Middle Class',
    'Upper Middle Class',
    'Upper Class / Rich',
    'Affluent / Very Rich'
  ];

  const isFormValid = () => {
    return formData.familyStatus !== '';
  };

  const handleFinish = async () => {
    if (!isFormValid()) return;

    try {
      setFamilyInfo(formData);

      const allProfileData = {
        ...profileData.basicInfo,
        ...profileData.religionInfo,
        ...profileData.locationInfo,
        ...profileData.professionalInfo,
        familyStatus: formData.familyStatus
      };

      // Call API to save profile
      await updateProfile(allProfileData);

      // Navigate to home
      navigation.navigate('Main');
    } catch (error) {
      Alert.alert('Error', 'Failed to save profile. Please try again.');
    }
  };

  const StatusCard: React.FC<{ value: string; label: string }> = ({ value, label }) => {
    const isSelected = formData.familyStatus === value;
    return (
      <TouchableOpacity
        style={[
          styles.statusCard,
          isSelected ? styles.statusCardSelected : styles.statusCardUnselected
        ]}
        onPress={() => setFormData({ ...formData, familyStatus: value })}
      >
        <Text style={[styles.statusText, isSelected ? styles.statusTextSelected : styles.statusTextUnselected]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Family Status</Text>
        <Text style={styles.stepText}>5 of 5</Text>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: '100%' }]} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.description}>
            Select your family's socioeconomic status
          </Text>

          {familyOptions.map((option) => (
            <StatusCard key={option} value={option} label={option} />
          ))}

          <View style={styles.successMessage}>
            <Text style={styles.successIcon}>🎉</Text>
            <Text style={styles.successText}>You're all set!</Text>
            <Text style={styles.subText}>
              Once you complete your profile, you'll be able to browse matches and connect with potential partners.
            </Text>
          </View>

          <View style={{ height: SPACING.XL }} />
        </View>
      </ScrollView>

      {!isFormValid() && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Please select family status</Text>
        </View>
      )}

      <TouchableOpacity
        style={[
          styles.nextButton,
          isFormValid() ? styles.nextButtonActive : styles.nextButtonInactive
        ]}
        onPress={handleFinish}
      >
        <Text style={[
          styles.nextButtonText,
          isFormValid() ? styles.nextButtonTextActive : styles.nextButtonTextInactive
        ]}>
          Complete Profile
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.XL,
    paddingTop: SPACING.SM,
    paddingBottom: SPACING.MD,
  },
  backArrow: {
    fontSize: 24,
    color: COLORS.BLACK,
  },
  backButton: {
    padding: SPACING.MD,
    marginTop: SPACING.SM,
  },
  headerTitle: {
    fontSize: FONT_SIZES.LG,
    fontWeight: '600',
    color: COLORS.BLACK,
  },
  stepText: {
    fontSize: FONT_SIZES.SM,
    color: COLORS.GRAY_500,
  },
  progressBarContainer: {
    height: 4,
    backgroundColor: '#F0F0F0',
    width: '100%',
    marginTop: SPACING.SM,
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.PRIMARY,
  },
  content: {
    paddingHorizontal: SPACING.XL,
    paddingVertical: SPACING.LG,
  },
  description: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    marginBottom: SPACING.XL,
    lineHeight: 22,
  },
  statusCard: {
    borderRadius: BORDER_RADIUS.MD,
    padding: SPACING.LG,
    borderWidth: 1.5,
    alignItems: 'center',
    marginBottom: SPACING.MD,
  },
  statusCardSelected: {
    borderColor: COLORS.PRIMARY,
    backgroundColor: '#FFF3E0',
  },
  statusCardUnselected: {
    borderColor: '#E0E0E0',
    backgroundColor: COLORS.WHITE,
  },
  statusText: {
    fontSize: FONT_SIZES.BASE,
    fontWeight: '500',
  },
  statusTextSelected: {
    color: COLORS.PRIMARY,
  },
  statusTextUnselected: {
    color: COLORS.GRAY_500,
  },
  successMessage: {
    backgroundColor: '#F0FDF4',
    borderRadius: BORDER_RADIUS.MD,
    padding: SPACING.LG,
    alignItems: 'center',
    marginTop: SPACING.LG,
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  successIcon: {
    fontSize: 48,
    marginBottom: SPACING.SM,
  },
  successText: {
    fontSize: FONT_SIZES.LG,
    fontWeight: '600',
    color: COLORS.SUCCESS,
    marginBottom: SPACING.SM,
  },
  subText: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: 22,
  },
  nextButton: {
    height: 54,
    borderRadius: BORDER_RADIUS.MD,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: SPACING.XL,
    marginBottom: SPACING.LG,
    width: width - SPACING.XL * 2,
  },
  nextButtonActive: {
    backgroundColor: COLORS.PRIMARY,
  },
  nextButtonInactive: {
    backgroundColor: '#CCCCCC',
  },
  nextButtonText: {
    fontSize: FONT_SIZES.LG,
    fontWeight: '600',
  },
  nextButtonTextActive: {
    color: COLORS.WHITE,
  },
  nextButtonTextInactive: {
    color: COLORS.GRAY_500,
  },
  errorContainer: {
    paddingHorizontal: SPACING.XL,
    marginBottom: SPACING.SM,
  },
  errorText: {
    color: 'red',
    fontSize: FONT_SIZES.SM,
  },
});

export default FamilyInfoScreen;
