import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Modal,
  FlatList,
  Platform
} from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../constants/theme';
import { useNavigation } from '@react-navigation/native';
import { useProfile } from '../../context/ProfileContext';

const { width } = Dimensions.get('window');

type BasicInfoData = {
  gender: 'Male' | 'Female' | '';
  dateOfBirth: { day: string; month: string; year: string };
  height: string;
  physicalStatus: 'Normal' | 'Physically Challenged' | '';
  maritalStatus: 'Never Married' | 'Widower / Widow' | 'Awaiting Divorce' | 'Divorced' | '';
  hasChildren?: 'None' | '1' | '2' | '3' | '4+';
};

type Props = {
  route: any;
};

const BasicInfoScreen: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation<any>();
  const { setBasicInfo } = useProfile();

  const [formData, setFormData] = useState<BasicInfoData>({
    gender: '',
    dateOfBirth: { day: '', month: '', year: '' },
    height: '',
    physicalStatus: '',
    maritalStatus: '',
  });

  const [showDayModal, setShowDayModal] = useState(false);
  const [showMonthModal, setShowMonthModal] = useState(false);
  const [showYearModal, setShowYearModal] = useState(false);
  const [showHeightModal, setShowHeightModal] = useState(false);

  const days = Array.from({ length: 31 }, (_, i) => `${i + 1}`);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const years = Array.from({ length: 46 }, (_, i) => `${1960 + i}`);
  const heights = [
    '4ft 0in', '4ft 1in', '4ft 2in', '4ft 3in', '4ft 4in', '4ft 5in',
    '4ft 6in', '4ft 7in', '4ft 8in', '4ft 9in', '4ft 10in', '4ft 11in',
    '5ft 0in', '5ft 1in', '5ft 2in', '5ft 3in', '5ft 4in', '5ft 5in',
    '5ft 6in', '5ft 7in', '5ft 8in', '5ft 9in', '5ft 10in', '5ft 11in',
    '6ft 0in', '6ft 1in', '6ft 2in', '6ft 3in', '6ft 4in', '6ft 5in'
  ];

  const isFormValid = () => {
    return (
      formData.gender !== '' &&
      formData.dateOfBirth.day !== '' &&
      formData.dateOfBirth.month !== '' &&
      formData.dateOfBirth.year !== '' &&
      formData.height !== '' &&
      formData.physicalStatus !== '' &&
      formData.maritalStatus !== ''
    );
  };

  const handleNext = () => {
    if (!isFormValid()) {
      return;
    }
    setBasicInfo(formData);
    navigation.navigate('ReligionInfo');
  };

  const childrenOptions = ['None', '1', '2', '3', '4+'];

  const GenderCard: React.FC<{ value: 'Male' | 'Female'; label: string }> = ({ value, label }) => {
    const isSelected = formData.gender === value;
    return (
      <TouchableOpacity
        style={[
          styles.card,
          isSelected ? styles.cardSelected : styles.cardUnselected
        ]}
        onPress={() => setFormData({ ...formData, gender: value })}
      >
        <Text style={[styles.cardText, isSelected ? styles.cardTextSelected : styles.cardTextUnselected]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  const PhysicalStatusCard: React.FC<{ value: 'Normal' | 'Physically Challenged'; label: string }> = ({ value, label }) => {
    const isSelected = formData.physicalStatus === value;
    return (
      <TouchableOpacity
        style={[
          styles.card,
          isSelected ? styles.cardSelected : styles.cardUnselected
        ]}
        onPress={() => setFormData({ ...formData, physicalStatus: value })}
      >
        <Text style={[styles.cardText, isSelected ? styles.cardTextSelected : styles.cardTextUnselected]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  const MaritalStatusCard: React.FC<{ value: typeof formData.maritalStatus; label: string }> = ({ value, label }) => {
    const isSelected = formData.maritalStatus === value;
    return (
      <TouchableOpacity
        style={[
          styles.maritalCard,
          isSelected ? styles.cardSelected : styles.cardUnselected
        ]}
        onPress={() => setFormData({ ...formData, maritalStatus: value })}
      >
        <Text style={[styles.maritalCardText, isSelected ? styles.cardTextSelected : styles.cardTextUnselected]} numberOfLines={2}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  const DropdownOption: React.FC<{ label: string; onSelect: () => void }> = ({ label, onSelect }) => (
    <TouchableOpacity style={styles.dropdownOption} onPress={onSelect}>
      <Text style={styles.dropdownOptionText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Basic Information</Text>
        <Text style={styles.stepText}>1 of 5</Text>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: '20%' }]} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.label}>Your Gender</Text>
          <View style={styles.cardRow}>
            <GenderCard value="Male" label="Male" />
            <GenderCard value="Female" label="Female" />
          </View>

          <Text style={styles.label}>Date of Birth</Text>
          <View style={styles.cardRow}>
            <TouchableOpacity
              style={[styles.dropdown, formData.dateOfBirth.day && styles.dropdownSelected]}
              onPress={() => setShowDayModal(true)}
            >
              <Text style={[styles.dropdownText, formData.dateOfBirth.day && styles.dropdownTextSelected]}>
                {formData.dateOfBirth.day || 'Day'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.dropdown, formData.dateOfBirth.month && styles.dropdownSelected]}
              onPress={() => setShowMonthModal(true)}
            >
              <Text style={[styles.dropdownText, formData.dateOfBirth.month && styles.dropdownTextSelected]}>
                {formData.dateOfBirth.month || 'Month'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.dropdown, formData.dateOfBirth.year && styles.dropdownSelected]}
              onPress={() => setShowYearModal(true)}
            >
              <Text style={[styles.dropdownText, formData.dateOfBirth.year && styles.dropdownTextSelected]}>
                {formData.dateOfBirth.year || 'Year'}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Your Height</Text>
          <TouchableOpacity
            style={[styles.heightDropdown, formData.height && styles.dropdownSelected]}
            onPress={() => setShowHeightModal(true)}
          >
            <Text style={[styles.dropdownText, formData.height && styles.dropdownTextSelected]}>
              {formData.height || 'Select Height'}
            </Text>
          </TouchableOpacity>

          <Text style={styles.label}>Physical Status</Text>
          <View style={styles.cardRow}>
            <PhysicalStatusCard value="Normal" label="Normal" />
            <PhysicalStatusCard value="Physically Challenged" label="Physically Challenged" />
          </View>

          <Text style={styles.label}>Marital Status</Text>
          <View style={styles.grid}>
            <MaritalStatusCard value="Never Married" label="Never Married" />
            <MaritalStatusCard value="Widower / Widow" label="Widower / Widow" />
            <MaritalStatusCard value="Awaiting Divorce" label="Awaiting Divorce" />
            <MaritalStatusCard value="Divorced" label="Divorced" />
          </View>

          {formData.maritalStatus === 'Divorced' && (
            <>
              <Text style={styles.label}>Do you have children?</Text>
              <View style={styles.pillRow}>
                {childrenOptions.map((option) => (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.pill,
                      formData.hasChildren === option
                        ? styles.pillSelected
                        : styles.pillUnselected
                    ]}
                    onPress={() => setFormData({ ...formData, hasChildren: option as any })}
                  >
                    <Text
                      style={[
                        styles.pillText,
                        formData.hasChildren === option ? styles.pillTextSelected : styles.pillTextUnselected
                      ]}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}
        </View>
      </ScrollView>

      <Modal visible={showDayModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowDayModal(false)}>
          <View style={styles.modalContent}>
            <FlatList
              data={days}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <DropdownOption
                  label={item}
                  onSelect={() => {
                    setFormData({ ...formData, dateOfBirth: { ...formData.dateOfBirth, day: item } });
                    setShowDayModal(false);
                  }}
                />
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      <Modal visible={showMonthModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowMonthModal(false)}>
          <View style={styles.modalContent}>
            <FlatList
              data={months}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <DropdownOption
                  label={item}
                  onSelect={() => {
                    setFormData({ ...formData, dateOfBirth: { ...formData.dateOfBirth, month: item } });
                    setShowMonthModal(false);
                  }}
                />
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      <Modal visible={showYearModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowYearModal(false)}>
          <View style={styles.modalContent}>
            <FlatList
              data={years}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <DropdownOption
                  label={item}
                  onSelect={() => {
                    setFormData({ ...formData, dateOfBirth: { ...formData.dateOfBirth, year: item } });
                    setShowYearModal(false);
                  }}
                />
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      <Modal visible={showHeightModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowHeightModal(false)}>
          <View style={styles.modalContent}>
            <FlatList
              data={heights}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <DropdownOption
                  label={item}
                  onSelect={() => {
                    setFormData({ ...formData, height: item });
                    setShowHeightModal(false);
                  }}
                />
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {!isFormValid() && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Please fill in all required fields</Text>
        </View>
      )}

      <TouchableOpacity
        style={[
          styles.nextButton,
          isFormValid() ? styles.nextButtonActive : styles.nextButtonInactive
        ]}
        onPress={handleNext}
      >
        <Text style={[
          styles.nextButtonText,
          isFormValid() ? styles.nextButtonTextActive : styles.nextButtonTextInactive
        ]}>
          Next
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
  label: {
    fontSize: FONT_SIZES.BASE,
    fontWeight: '600',
    color: '#333',
    marginBottom: SPACING.SM,
    marginTop: SPACING.MD,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.MD,
  },
  card: {
    flex: 1,
    borderRadius: BORDER_RADIUS.MD,
    padding: SPACING.LG,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  cardSelected: {
    borderColor: COLORS.PRIMARY,
    backgroundColor: '#FFF3E0',
  },
  cardUnselected: {
    borderColor: '#E0E0E0',
    backgroundColor: COLORS.WHITE,
  },
  cardText: {
    fontSize: FONT_SIZES.BASE,
    fontWeight: '500',
  },
  cardTextSelected: {
    color: COLORS.PRIMARY,
  },
  cardTextUnselected: {
    color: COLORS.GRAY_500,
  },
  dropdown: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    borderRadius: BORDER_RADIUS.MD,
    paddingVertical: SPACING.MD,
    paddingHorizontal: SPACING.SM,
    alignItems: 'center',
  },
  heightDropdown: {
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    borderRadius: BORDER_RADIUS.MD,
    paddingVertical: SPACING.MD,
    paddingHorizontal: SPACING.SM,
    alignItems: 'center',
  },
  dropdownSelected: {
    borderColor: COLORS.PRIMARY,
    backgroundColor: '#FFF3E0',
  },
  dropdownText: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.GRAY_500,
  },
  dropdownTextSelected: {
    color: COLORS.PRIMARY,
    fontWeight: '500',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: SPACING.SM,
  },
  maritalCard: {
    flexBasis: '48%',
    minWidth: '48%',
    borderRadius: BORDER_RADIUS.MD,
    padding: SPACING.LG,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  maritalCardText: {
    fontSize: FONT_SIZES.SM,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: FONT_SIZES.SM * 1.4,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.SM,
  },
  pill: {
    paddingVertical: SPACING.SM,
    paddingHorizontal: SPACING.MD,
    borderRadius: BORDER_RADIUS.FULL,
    borderWidth: 1.5,
  },
  pillSelected: {
    backgroundColor: COLORS.PRIMARY,
    borderColor: COLORS.PRIMARY,
  },
  pillUnselected: {
    backgroundColor: COLORS.WHITE,
    borderColor: COLORS.PRIMARY,
  },
  pillText: {
    fontSize: FONT_SIZES.SM,
    fontWeight: '500',
  },
  pillTextSelected: {
    color: COLORS.WHITE,
  },
  pillTextUnselected: {
    color: COLORS.PRIMARY,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.WHITE,
    borderTopLeftRadius: BORDER_RADIUS.LG,
    borderTopRightRadius: BORDER_RADIUS.LG,
    maxHeight: '60%',
  },
  dropdownOption: {
    paddingVertical: SPACING.MD,
    paddingHorizontal: SPACING.LG,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  dropdownOptionText: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.BLACK,
  },
});

export default BasicInfoScreen;
