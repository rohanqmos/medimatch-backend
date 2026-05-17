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

type ReligionData = {
  religion: string;
  caste: string;
  subCaste: string;
  willingAnyCaste: boolean;
  hasDosham: boolean;
  doshamDescription: string;
};

type Props = {
  route: any;
};

const ReligionInfoScreen: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation<any>();
  const { setReligionInfo } = useProfile();

  const [formData, setFormData] = useState<ReligionData>({
    religion: '',
    caste: '',
    subCaste: '',
    willingAnyCaste: false,
    hasDosham: false,
    doshamDescription: ''
  });

  const [showReligionModal, setShowReligionModal] = useState(false);
  const [showCasteModal, setShowCasteModal] = useState(false);
  const [showSubCasteModal, setShowSubCasteModal] = useState(false);
  const [searchText, setSearchText] = useState('');

  const religions = [
    'Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain',
    'Jewish', 'Parsi', 'No Religion'
  ];

  const casteData: Record<string, string[]> = {
    'Hindu': ['Brahmin', 'Kshatriya', 'Vaishya', 'Shudra', 'Other Backward Class', 'General'],
    'Muslim': ['Sunni', 'Shia', 'Ahmadi', 'Bohra', 'Other'],
    'Christian': ['Catholic', 'Protestant', 'Orthodox', 'Other'],
    'Sikh': ['Jat', 'Khatri', 'Arora', 'Ramgarhia', 'Other'],
    'Buddhist': ['Theravada', 'Mahayana', 'Vajrayana', 'Other'],
    'Jain': ['Digambara', 'Shvetambara', 'Other'],
    'Jewish': ['Orthodox', 'Conservative', 'Reform', 'Other'],
    'Parsi': ['Parsi', 'Irani'],
    'No Religion': []
  };

  const subCasteData: Record<string, string[]> = {
    'Brahmin': ['Iyer', 'Iyer Brahmin', 'Iyengar', 'Gautam', 'Kanyakubja', 'Saraswat', 'Other'],
    'Kshatriya': ['Rajput', 'Thakur', 'Maratha', 'Sisodia', 'Other'],
    'Vaishya': ['Agarwal', 'Maheshwari', 'Gupta', 'Other'],
    'Shudra': ['Other'],
    'Other Backward Class': ['Yadav', 'Kurmi', 'Koeri', 'Other'],
    'General': ['Other'],
    'Sunni': ['Hanafi', 'Shafi', 'Maliki', 'Hanbali', 'Other'],
    'Shia': ['Ithna Ashari', 'Ismaili', 'Other'],
    'Catholic': ['Latin', 'Syro-Malabar', 'Syro-Malankara', 'Other'],
    'Jat': ['Other'],
    'Khatri': ['Khosla', 'Kapoor', 'Other'],
    'Digambara': ['Terapanthi', 'Bisapanthi', 'Other'],
    'Shvetambara': ['Murtipujaka', 'Sthanakvasi', 'Other']
  };

  const isFormValid = () => {
    return (
      formData.religion !== '' &&
      formData.caste !== '' &&
      formData.subCaste !== ''
    );
  };

  const handleNext = () => {
    if (!isFormValid()) return;
    setReligionInfo(formData);
    navigation.navigate('LocationInfo');
  };

  const getFilteredCastes = () => {
    if (!formData.religion) return [];
    return casteData[formData.religion] || [];
  };

  const getFilteredSubCastes = () => {
    if (!formData.caste) return [];
    const key = formData.caste;
    return subCasteData[key] || ['Other'];
  };

  const ReligionModalOption: React.FC<{ label: string; onSelect: () => void }> = ({ label, onSelect }) => (
    <TouchableOpacity style={styles.modalOption} onPress={onSelect}>
      <Text style={styles.modalOptionText}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Religion & Caste</Text>
        <Text style={styles.stepText}>2 of 5</Text>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: '40%' }]} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Religion */}
          <Text style={styles.label}>Religion</Text>
          <TouchableOpacity
            style={[styles.dropdown, formData.religion && styles.dropdownSelected]}
            onPress={() => {
              setSearchText('');
              setShowReligionModal(true);
            }}
          >
            <Text style={[styles.dropdownText, formData.religion && styles.dropdownTextSelected]}>
              {formData.religion || 'Select Religion'}
            </Text>
          </TouchableOpacity>

          {/* Caste */}
          <Text style={styles.label}>Caste</Text>
          <TouchableOpacity
            style={[
              styles.dropdown,
              formData.caste ? styles.dropdownSelected : {}
            ]}
            onPress={() => {
              if (formData.religion) {
                setSearchText('');
                setShowCasteModal(true);
              }
            }}
            disabled={!formData.religion}
          >
            <Text style={[
              styles.dropdownText,
              formData.caste ? styles.dropdownTextSelected : (!formData.religion ? styles.disabledText : {})
            ]}>
              {formData.caste || (formData.religion ? 'Select Caste' : 'Select Religion first')}
            </Text>
          </TouchableOpacity>

          {/* Sub Caste */}
          <Text style={styles.label}>Sub Caste</Text>
          <TouchableOpacity
            style={[
              styles.dropdown,
              formData.subCaste ? styles.dropdownSelected : {}
            ]}
            onPress={() => {
              if (formData.caste) {
                setSearchText('');
                setShowSubCasteModal(true);
              }
            }}
            disabled={!formData.caste}
          >
            <Text style={[
              styles.dropdownText,
              formData.subCaste ? styles.dropdownTextSelected : (!formData.caste ? styles.disabledText : {})
            ]}>
              {formData.subCaste || (formData.caste ? 'Select Sub Caste' : 'Select Caste first')}
            </Text>
          </TouchableOpacity>

          {/* Willing to marry any caste */}
          <View style={styles.checkboxContainer}>
            <TouchableOpacity
              style={[styles.checkbox, formData.willingAnyCaste && styles.checkboxSelected]}
              onPress={() => setFormData({ ...formData, willingAnyCaste: !formData.willingAnyCaste })}
            >
              {formData.willingAnyCaste && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>
            <Text style={styles.checkboxLabel}>Willing to marry from any caste</Text>
          </View>

          {/* Dosham */}
          <Text style={styles.label}>Do you have any Dosham?</Text>
          <View style={styles.cardRow}>
            <TouchableOpacity
              style={[styles.card, formData.hasDosham === false ? styles.cardSelected : styles.cardUnselected]}
              onPress={() => setFormData({ ...formData, hasDosham: false, doshamDescription: '' })}
            >
              <Text style={[styles.cardText, formData.hasDosham === false ? styles.cardTextSelected : styles.cardTextUnselected]}>No</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.card, formData.hasDosham === true ? styles.cardSelected : styles.cardUnselected]}
              onPress={() => setFormData({ ...formData, hasDosham: true })}
            >
              <Text style={[styles.cardText, formData.hasDosham === true ? styles.cardTextSelected : styles.cardTextUnselected]}>Yes</Text>
            </TouchableOpacity>
          </View>

          {formData.hasDosham && (
            <>
              <Text style={styles.label}>Dosham Description</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Describe your dosham (e.g., Mangal dosha, Kalasarpa dosha)"
                value={formData.doshamDescription}
                onChangeText={(text) => setFormData({ ...formData, doshamDescription: text })}
                multiline
                numberOfLines={3}
              />
            </>
          )}

          <View style={{ height: SPACING.XL }} />
        </View>
      </ScrollView>

      {/* Error Text */}
      {!isFormValid() && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Please fill all required fields</Text>
        </View>
      )}

      {/* Next Button */}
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

      {/* Religion Modal */}
      <Modal visible={showReligionModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowReligionModal(false)}>
          <View style={styles.modalContent}>
            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search religion..."
                value={searchText}
                onChangeText={setSearchText}
              />
            </View>
            <FlatList
              data={religions}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalOption}
                  onPress={() => {
                    setFormData({ ...formData, religion: item, caste: '', subCaste: '' });
                    setShowReligionModal(false);
                    setSearchText('');
                  }}
                >
                  <Text style={styles.modalOptionText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Caste Modal */}
      <Modal visible={showCasteModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowCasteModal(false)}>
          <View style={styles.modalContent}>
            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search caste..."
                value={searchText}
                onChangeText={setSearchText}
              />
            </View>
            <FlatList
              data={getFilteredCastes()}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalOption}
                  onPress={() => {
                    setFormData({ ...formData, caste: item, subCaste: '' });
                    setShowCasteModal(false);
                    setSearchText('');
                  }}
                >
                  <Text style={styles.modalOptionText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Sub Caste Modal */}
      <Modal visible={showSubCasteModal} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowSubCasteModal(false)}>
          <View style={styles.modalContent}>
            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search sub caste..."
                value={searchText}
                onChangeText={setSearchText}
              />
            </View>
            <FlatList
              data={getFilteredSubCastes()}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalOption}
                  onPress={() => {
                    setFormData({ ...formData, subCaste: item });
                    setShowSubCasteModal(false);
                    setSearchText('');
                  }}
                >
                  <Text style={styles.modalOptionText}>{item}</Text>
                </TouchableOpacity>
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
  disabledText: {
    color: COLORS.GRAY_400,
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
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.MD,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BORDER_RADIUS.SM,
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.WHITE,
  },
  checkboxSelected: {
    backgroundColor: COLORS.PRIMARY,
    borderColor: COLORS.PRIMARY,
  },
  checkmark: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZES.BASE,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.BLACK,
    marginLeft: SPACING.SM,
  },
  textInput: {
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    borderRadius: BORDER_RADIUS.MD,
    padding: SPACING.MD,
    fontSize: FONT_SIZES.BASE,
    color: COLORS.BLACK,
    textAlignVertical: 'top',
    marginTop: SPACING.SM,
    backgroundColor: COLORS.WHITE,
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
  searchContainer: {
    padding: SPACING.MD,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  searchInput: {
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    borderRadius: BORDER_RADIUS.MD,
    padding: SPACING.MD,
    fontSize: FONT_SIZES.BASE,
    color: COLORS.BLACK,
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
});

export default ReligionInfoScreen;
