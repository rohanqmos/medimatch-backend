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

type LocationData = {
  country: string;
  state: string;
  city: string;
};

type Props = {
  route: any;
};

const LocationInfoScreen: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation<any>();
  const { setLocationInfo } = useProfile();

  const [formData, setFormData] = useState<LocationData>({
    country: '',
    state: '',
    city: ''
  });

  const [showCountryModal, setShowCountryModal] = useState(false);
  const [showStateModal, setShowStateModal] = useState(false);
  const [showCityModal, setShowCityModal] = useState(false);

  const countries = [
    'India', 'United States', 'United Kingdom', 'Canada', 'Australia',
    'New Zealand', 'Singapore', 'UAE', 'Saudi Arabia', 'Qatar', 'Kuwait',
    'Oman', 'Bahrain', 'Malaysia', 'South Africa', 'Nepal', 'Bangladesh'
  ];

  const statesData: Record<string, string[]> = {
    'India': [
      'Maharashtra', 'Gujarat', 'Rajasthan', 'Punjab', 'Haryana',
      'Uttar Pradesh', 'Bihar', 'West Bengal', 'Tamil Nadu', 'Karnataka',
      'Telangana', 'Andhra Pradesh', 'Kerala', 'Madhya Pradesh', 'Delhi'
    ],
    'United States': [
      'California', 'Texas', 'Florida', 'New York', 'Pennsylvania',
      'Illinois', 'Ohio', 'Georgia', 'North Carolina', 'Michigan'
    ],
    'United Kingdom': ['England', 'Scotland', 'Wales', 'Northern Ireland'],
    'Canada': ['Ontario', 'Quebec', 'British Columbia', 'Alberta', 'Manitoba'],
    'Australia': ['New South Wales', 'Victoria', 'Queensland', 'Western Australia'],
    'Singapore': ['Central Region', 'East Region', 'North Region', 'West Region'],
    'UAE': ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman'],
    'Saudi Arabia': ['Riyadh', 'Jeddah', 'Mecca', 'Dammam'],
    'Qatar': ['Doha', 'Al Rayyan'],
    'Kuwait': ['Al Asimah', 'Hawalli'],
    'Oman': ['Muscat', 'Dhofar'],
    'Bahrain': ['Manama', 'Muharraq'],
    'Malaysia': ['Selangor', 'Kuala Lumpur', 'Johor', 'Penang'],
    'South Africa': ['Gauteng', 'Western Cape', 'KwaZulu-Natal'],
    'Nepal': ['Bagmati', 'Gandaki', 'Lumbini'],
    'Bangladesh': ['Dhaka', 'Chittagong', 'Rajshahi']
  };

  const citiesData: Record<string, string[]> = {
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad'],
    'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'],
    'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota'],
    'Punjab': ['Amritsar', 'Ludhiana', 'Chandigarh', 'Jalandhar'],
    'Haryana': ['Gurgaon', 'Faridabad', 'Panipat'],
    'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi'],
    'Bihar': ['Patna', 'Gaya', 'Bhagalpur'],
    'West Bengal': ['Kolkata', 'Howrah', 'Durgapur'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'],
    'Karnataka': ['Bangalore', 'Mysore', 'Hubli'],
    'Telangana': ['Hyderabad', 'Warangal'],
    'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada'],
    'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode'],
    'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur'],
    'Delhi': ['New Delhi', 'North Delhi', 'South Delhi'],
    'California': ['Los Angeles', 'San Francisco', 'San Diego', 'San Jose'],
    'Texas': ['Houston', 'Dallas', 'Austin', 'San Antonio'],
    'Florida': ['Miami', 'Orlando', 'Tampa'],
    'New York': ['New York City', 'Buffalo', 'Rochester'],
    'Ontario': ['Toronto', 'Ottawa', 'Mississauga'],
    'Quebec': ['Montreal', 'Quebec City'],
    'New South Wales': ['Sydney', 'Newcastle'],
    'Victoria': ['Melbourne', 'Geelong'],
    'Dubai': ['Dubai City', 'Deira', 'Bur Dubai'],
    'Abu Dhabi': ['Abu Dhabi City', 'Al Ain'],
    'Riyadh': ['Riyadh City'],
    'Jeddah': ['Jeddah City'],
    'Doha': ['Doha City'],
    'Kuala Lumpur': ['Kuala Lumpur City', 'Petaling Jaya']
  };

  const isFormValid = () => {
    return (
      formData.country !== '' &&
      formData.state !== '' &&
      formData.city !== ''
    );
  };

  const handleNext = () => {
    if (!isFormValid()) return;
    setLocationInfo(formData);
    navigation.navigate('ProfessionalInfo');
  };

  const getFilteredStates = () => {
    if (!formData.country) return [];
    return statesData[formData.country] || [];
  };

  const getFilteredCities = () => {
    if (!formData.state) return [];
    return citiesData[formData.state] || [];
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
        <Text style={styles.headerTitle}>Location</Text>
        <Text style={styles.stepText}>3 of 5</Text>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: '60%' }]} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Country */}
          <Text style={styles.label}>Country</Text>
          <TouchableOpacity
            style={[styles.dropdown, formData.country && styles.dropdownSelected]}
            onPress={() => setShowCountryModal(true)}
          >
            <Text style={[styles.dropdownText, formData.country && styles.dropdownTextSelected]}>
              {formData.country || 'Select Country'}
            </Text>
          </TouchableOpacity>

          {/* State */}
          <Text style={styles.label}>State/Province</Text>
          <TouchableOpacity
            style={[
              styles.dropdown,
              (formData.state || !formData.country) ? (formData.state ? styles.dropdownSelected : {}) : {}
            ]}
            onPress={() => {
              if (formData.country) setShowStateModal(true);
            }}
            disabled={!formData.country}
          >
            <Text style={[
              styles.dropdownText,
              (formData.state || !formData.country) ? (formData.state ? styles.dropdownTextSelected : {}) : styles.disabledText
            ]}>
              {formData.state || formData.country ? 'Select State' : 'Select Country first'}
            </Text>
          </TouchableOpacity>

          {/* City */}
          <Text style={styles.label}>City</Text>
          <TouchableOpacity
            style={[
              styles.dropdown,
              formData.city ? styles.dropdownSelected : {}
            ]}
            onPress={() => {
              if (formData.state) setShowCityModal(true);
            }}
            disabled={!formData.state}
          >
            <Text style={[
              styles.dropdownText,
              formData.city ? styles.dropdownTextSelected : (!formData.state ? styles.disabledText : {})
            ]}>
              {formData.city || (formData.state ? 'Select City' : 'Select State first')}
            </Text>
          </TouchableOpacity>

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

      {/* Country Modal */}
      <Modal visible={showCountryModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowCountryModal(false)}>
          <View style={styles.modalContent}>
            <FlatList
              data={countries}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <DropdownOption
                  label={item}
                  onSelect={() => {
                    setFormData({ ...formData, country: item, state: '', city: '' });
                    setShowCountryModal(false);
                  }}
                />
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* State Modal */}
      <Modal visible={showStateModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowStateModal(false)}>
          <View style={styles.modalContent}>
            <FlatList
              data={getFilteredStates()}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <DropdownOption
                  label={item}
                  onSelect={() => {
                    setFormData({ ...formData, state: item, city: '' });
                    setShowStateModal(false);
                  }}
                />
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* City Modal */}
      <Modal visible={showCityModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowCityModal(false)}>
          <View style={styles.modalContent}>
            <FlatList
              data={getFilteredCities()}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <DropdownOption
                  label={item}
                  onSelect={() => {
                    setFormData({ ...formData, city: item });
                    setShowCityModal(false);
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
    display: 'flex',
  },
  dropdownTextSelected: {
    color: COLORS.PRIMARY,
    fontWeight: '500',
  },
  disabledText: {
    color: COLORS.GRAY_400,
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
    display: 'flex',
  },
});

export default LocationInfoScreen;
