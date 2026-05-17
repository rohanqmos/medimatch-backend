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
  TextInput,
  Platform
} from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../constants/theme';
import { useNavigation } from '@react-navigation/native';
import { useProfile } from '../../context/ProfileContext';

const { width } = Dimensions.get('window');

type ProfessionalData = {
  education: string;
  employment: string;
  occupation: string;
  incomeCurrency: string;
  annualIncome: string;
};

type Props = {
  route: any;
};

const ProfessionalInfoScreen: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation<any>();
  const { setProfessionalInfo } = useProfile();

  const [formData, setFormData] = useState<ProfessionalData>({
    education: '',
    employment: '',
    occupation: '',
    incomeCurrency: '',
    annualIncome: ''
  });

  const [showEducationModal, setShowEducationModal] = useState(false);
  const [showEmploymentModal, setShowEmploymentModal] = useState(false);
  const [showOccupationModal, setShowOccupationModal] = useState(false);
  const [showCurrencyModal, setShowCurrencyModal] = useState(false);

  const educationOptions = [
    'Less than 10th',
    'High School/10th',
    'Intermediate/12th',
    ' diploma/certification',
    'Bachelor\'s Degree',
    'Master\'s Degree',
    'PhD/Doctorate',
    'Professional Degree (MBBS, LLB, etc.)',
    'Other'
  ];

  const employmentOptions = [
    'Government Job',
    'Private Sector',
    'Self-Employed/Business',
    'Healthcare Professional',
    'Doctor',
    'Nurse',
    'Engineer',
    'Teacher/Professor',
    'Retired',
    'Homemaker',
    'Student',
    'Other'
  ];

  const occupationOptions = [
    'Cardiologist', 'Dermatologist', 'Neurologist', 'Pediatrician', 'Surgeon',
    'General Physician', 'Gynecologist', 'Orthopedic', 'Psychiatrist',
    'Registered Nurse', 'Nurse Practitioner', 'Pharmacist', 'Dentist',
    'Physiotherapist', 'Medical Researcher', 'Healthcare Administrator',
    'Software Engineer', 'IT Manager', 'Business Owner', 'Consultant',
    'Teacher', 'Professor', 'Lawyer', 'CA/Chartered Accountant',
    'Civil Services', 'Bank Manager', 'Marketing Manager', 'Other'
  ];

  const currencyOptions = [
    'INR - Indian Rupee',
    'USD - US Dollar',
    'EUR - Euro',
    'GBP - British Pound',
    'AUD - Australian Dollar',
    'CAD - Canadian Dollar',
    'SGD - Singapore Dollar',
    'AED - UAE Dirham',
    'SAR - Saudi Riyal',
    'QAR - Qatari Riyal',
    'KWD - Kuwaiti Dinar',
    'OMR - Omani Rial',
    'MYR - Malaysian Ringgit',
    'ZAR - South African Rand',
    'NPR - Nepalese Rupee',
    'BDT - Bangladeshi Taka'
  ];

  const isFormValid = () => {
    return (
      formData.education !== '' &&
      formData.employment !== '' &&
      formData.occupation !== '' &&
      formData.incomeCurrency !== '' &&
      formData.annualIncome !== ''
    );
  };

  const handleNext = () => {
    if (!isFormValid()) return;
    setProfessionalInfo(formData);
    navigation.navigate('FamilyInfo');
  };

  const DropdownOption: React.FC<{ label: string; onSelect: () => void }> = ({ label, onSelect }) => (
    <TouchableOpacity style={styles.modalOption} onPress={onSelect}>
      <Text style={styles.modalOptionText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Professional Details</Text>
        <Text style={styles.stepText}>4 of 5</Text>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: '80%' }]} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Education */}
          <Text style={styles.label}>Education</Text>
          <TouchableOpacity
            style={[styles.dropdown, formData.education && styles.dropdownSelected]}
            onPress={() => setShowEducationModal(true)}
          >
            <Text style={[styles.dropdownText, formData.education && styles.dropdownTextSelected]}>
              {formData.education || 'Select Education'}
            </Text>
          </TouchableOpacity>

          {/* Employment */}
          <Text style={styles.label}>Employment Type</Text>
          <TouchableOpacity
            style={[styles.dropdown, formData.employment && styles.dropdownSelected]}
            onPress={() => setShowEmploymentModal(true)}
          >
            <Text style={[styles.dropdownText, formData.employment && styles.dropdownTextSelected]}>
              {formData.employment || 'Select Employment'}
            </Text>
          </TouchableOpacity>

          {/* Occupation */}
          <Text style={styles.label}>Occupation</Text>
          <TouchableOpacity
            style={[styles.dropdown, formData.occupation && styles.dropdownSelected]}
            onPress={() => setShowOccupationModal(true)}
          >
            <Text style={[styles.dropdownText, formData.occupation && styles.dropdownTextSelected]}>
              {formData.occupation || 'Select Occupation'}
            </Text>
          </TouchableOpacity>

          {/* Income Currency */}
          <Text style={styles.label}>Income Currency</Text>
          <TouchableOpacity
            style={[styles.dropdown, formData.incomeCurrency && styles.dropdownSelected]}
            onPress={() => setShowCurrencyModal(true)}
          >
            <Text style={[styles.dropdownText, formData.incomeCurrency && styles.dropdownTextSelected]}>
              {formData.incomeCurrency || 'Select Currency'}
            </Text>
          </TouchableOpacity>

          {/* Annual Income */}
          <Text style={styles.label}>Annual Income</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter annual income"
            value={formData.annualIncome}
            onChangeText={(text) => setFormData({ ...formData, annualIncome: text })}
            keyboardType="numeric"
          />

          <View style={{ height: SPACING.XL }} />
        </View>
      </ScrollView>

      {!isFormValid() && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Please fill all required fields</Text>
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

      {/* Education Modal */}
      <Modal visible={showEducationModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowEducationModal(false)}>
          <View style={styles.modalContent}>
            <FlatList
              data={educationOptions}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <DropdownOption
                  label={item}
                  onSelect={() => {
                    setFormData({ ...formData, education: item });
                    setShowEducationModal(false);
                  }}
                />
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Employment Modal */}
      <Modal visible={showEmploymentModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowEmploymentModal(false)}>
          <View style={styles.modalContent}>
            <FlatList
              data={employmentOptions}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <DropdownOption
                  label={item}
                  onSelect={() => {
                    setFormData({ ...formData, employment: item });
                    setShowEmploymentModal(false);
                  }}
                />
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Occupation Modal */}
      <Modal visible={showOccupationModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowOccupationModal(false)}>
          <View style={styles.modalContent}>
            <FlatList
              data={occupationOptions}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <DropdownOption
                  label={item}
                  onSelect={() => {
                    setFormData({ ...formData, occupation: item });
                    setShowOccupationModal(false);
                  }}
                />
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Currency Modal */}
      <Modal visible={showCurrencyModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowCurrencyModal(false)}>
          <View style={styles.modalContent}>
            <FlatList
              data={currencyOptions}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <DropdownOption
                  label={item}
                  onSelect={() => {
                    setFormData({ ...formData, incomeCurrency: item.split(' -')[0] });
                    setShowCurrencyModal(false);
                  }}
                />
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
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
  dropdown: {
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
  modalOption: {
    paddingVertical: SPACING.MD,
    paddingHorizontal: SPACING.LG,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalOptionText: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.BLACK,
  },
  textInput: {
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    borderRadius: BORDER_RADIUS.MD,
    padding: SPACING.MD,
    fontSize: FONT_SIZES.BASE,
    color: COLORS.BLACK,
    marginTop: SPACING.SM,
    backgroundColor: COLORS.WHITE,
  },
});

export default ProfessionalInfoScreen;
