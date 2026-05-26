import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../constants/theme';
import { Button, Loading } from '../../components/common';
import { useProfile } from '../../context/ProfileContext';

const { width } = Dimensions.get('window');

export default function PartnerPreferencesScreen() {
  const router = useRouter();
  const { profileData, setPartnerPreferences } = useProfile();
  const [isLoading, setIsLoading] = useState(false);

  const [preferredGender, setPreferredGender] = useState('female');
  const [preferredMinAge, setPreferredMinAge] = useState('21');
  const [preferredMaxAge, setPreferredMaxAge] = useState('45');
  const [preferredReligion, setPreferredReligion] = useState('');
  const [preferredMaritalStatus, setPreferredMaritalStatus] = useState('');

  const religions = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain', 'Other', 'No Preference'];
  const maritalStatuses = ['Never Married', 'Divorced', 'Widow / Widower', 'Separated', 'No Preference'];

  const handleSubmit = async () => {
    const min = parseInt(preferredMinAge) || 21;
    const max = parseInt(preferredMaxAge) || 45;
    if (min > max) return;

    setPartnerPreferences({
      preferredGender,
      preferredMinAge: min,
      preferredMaxAge: max,
      preferredReligion: preferredReligion === 'No Preference' ? '' : preferredReligion,
      preferredMaritalStatus: preferredMaritalStatus === 'No Preference' ? '' : preferredMaritalStatus,
    });

    setIsLoading(true);
    try {
      // All steps done — navigate to home
      router.replace('/match');
    } catch (err) {
      Alert.alert('Error', 'Failed to save preferences');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Partner Preferences</Text>
        <Text style={styles.stepText}>7 of 7</Text>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: '100%' }]} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.description}>
            Tell us your preferences so we can show you the most compatible matches
          </Text>

          <Text style={styles.sectionLabel}>Gender Preference</Text>
          <View style={styles.selectionRow}>
            {['male', 'female', 'both'].map((g) => (
              <TouchableOpacity
                key={g}
                style={[styles.selectBtn, preferredGender === g && styles.selectBtnActive]}
                onPress={() => setPreferredGender(g)}
              >
                <Text style={[styles.selectBtnText, preferredGender === g && styles.selectBtnTextActive]}>
                  {g === 'both' ? 'Any' : g.charAt(0).toUpperCase() + g.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionLabel}>Age Range</Text>
          <View style={styles.ageRow}>
            <View style={styles.ageInputWrap}>
              <Text style={styles.ageLabel}>Min</Text>
              <TouchableOpacity
                style={[styles.ageCard, preferredMinAge && styles.ageCardActive]}
                onPress={() => {
                  const ages = ['21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '35', '40', '45'];
                  const opts = ages.map((a) => ({
                    label: a,
                    onPress: () => setPreferredMinAge(a),
                  }));
                  if (opts.length) opts[0].onPress();
                }}
              >
                <Text style={[styles.ageValue, preferredMinAge && styles.ageValueActive]}>
                  {preferredMinAge || '21'}
                </Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.ageDash}>—</Text>
            <View style={styles.ageInputWrap}>
              <Text style={styles.ageLabel}>Max</Text>
              <TouchableOpacity style={[styles.ageCard, preferredMaxAge && styles.ageCardActive]}>
                <Text style={[styles.ageValue, preferredMaxAge && styles.ageValueActive]}>
                  {preferredMaxAge || '45'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.sectionLabel}>Religion Preference</Text>
          <View style={styles.chipsWrap}>
            {religions.map((r) => (
              <TouchableOpacity
                key={r}
                style={[styles.chip, (preferredReligion === r || (r === 'No Preference' && !preferredReligion)) && styles.chipActive]}
                onPress={() => setPreferredReligion(r === 'No Preference' ? '' : r)}
              >
                <Text style={[(preferredReligion === r || (r === 'No Preference' && !preferredReligion)) && styles.chipTextActive, styles.chipTextDefault]}>
                  {r}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionLabel}>Marital Status Preference</Text>
          <View style={styles.chipsWrap}>
            {maritalStatuses.map((m) => (
              <TouchableOpacity
                key={m}
                style={[styles.chip, (preferredMaritalStatus === m || (m === 'No Preference' && !preferredMaritalStatus)) && styles.chipActive]}
                onPress={() => setPreferredMaritalStatus(m === 'No Preference' ? '' : m)}
              >
                <Text style={[(preferredMaritalStatus === m || (m === 'No Preference' && !preferredMaritalStatus)) && styles.chipTextActive, styles.chipTextDefault]}>
                  {m}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.bonusCard}>
            <Text style={styles.bonusIcon}>⭐</Text>
            <Text style={styles.bonusTitle}>The more details, the better matches</Text>
            <Text style={styles.bonusText}>
              Your preferences help us understand exactly who you're looking for.
            </Text>
          </View>

          <View style={{ height: SPACING.XL }} />
        </View>
      </ScrollView>

      <TouchableOpacity
        style={[styles.submitBtn, isLoading ? styles.submitBtnDisabled : styles.submitBtnActive]}
        onPress={handleSubmit}
        disabled={isLoading}
      >
        <Text style={styles.submitBtnText}>{isLoading ? 'Saving…' : 'Complete Setup'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.WHITE },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: SPACING.XL, paddingTop: SPACING.SM, paddingBottom: SPACING.MD },
  backBtn: { padding: SPACING.SM },
  backArrow: { fontSize: 28, color: COLORS.BLACK },
  headerTitle: { flex: 1, fontSize: FONT_SIZES.LG, fontWeight: '600', color: COLORS.BLACK, textAlign: 'center' },
  stepText: { fontSize: FONT_SIZES.SM, color: COLORS.GRAY_500 },
  progressBarContainer: { height: 4, backgroundColor: '#F0F0F0', width: '100%', marginTop: SPACING.SM },
  progressBar: { height: '100%', backgroundColor: COLORS.PRIMARY },
  content: { paddingHorizontal: SPACING.XL, paddingVertical: SPACING.LG },
  description: { fontSize: FONT_SIZES.BASE, color: COLORS.TEXT_SECONDARY, textAlign: 'center', marginBottom: SPACING.XL, lineHeight: 22 },
  sectionLabel: { fontSize: FONT_SIZES.BASE, fontWeight: '600', color: COLORS.TEXT_PRIMARY, marginBottom: SPACING.MD, marginTop: SPACING.LG },
  selectionRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.SM },
  selectBtn: { flex: 1, paddingVertical: SPACING.MD, borderRadius: BORDER_RADIUS.MD, alignItems: 'center', marginHorizontal: SPACING.XS, borderWidth: 1.5, borderColor: COLORS.GRAY_300, backgroundColor: COLORS.WHITE },
  selectBtnActive: { borderColor: COLORS.PRIMARY, backgroundColor: '#FFF3E0' },
  selectBtnText: { fontSize: FONT_SIZES.BASE, fontWeight: '500', color: COLORS.TEXT_SECONDARY },
  selectBtnTextActive: { color: COLORS.PRIMARY, fontWeight: '700' },
  ageRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: SPACING.MD },
  ageInputWrap: { alignItems: 'center', flex: 1 },
  ageLabel: { fontSize: FONT_SIZES.XS, color: COLORS.TEXT_TERTIARY, marginBottom: SPACING.XS },
  ageCard: { paddingVertical: SPACING.MD, paddingHorizontal: SPACING.LG, borderRadius: BORDER_RADIUS.MD, borderWidth: 1.5, borderColor: COLORS.GRAY_300, backgroundColor: COLORS.WHITE, minWidth: 70, alignItems: 'center' },
  ageCardActive: { borderColor: COLORS.PRIMARY, backgroundColor: '#FFF3E0' },
  ageValue: { fontSize: FONT_SIZES.XL, fontWeight: '700', color: COLORS.TEXT_PRIMARY },
  ageValueActive: { color: COLORS.PRIMARY },
  ageDash: { fontSize: FONT_SIZES.XXL, color: COLORS.GRAY_400, marginHorizontal: SPACING.MD },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -SPACING.XS },
  chip: {
    paddingHorizontal: SPACING.MD,
    paddingVertical: SPACING.SM,
    borderRadius: BORDER_RADIUS.MD,
    borderWidth: 1.5,
    borderColor: COLORS.GRAY_300,
    backgroundColor: COLORS.WHITE,
    margin: SPACING.XS,
  },
  chipActive: { borderColor: COLORS.PRIMARY, backgroundColor: '#FFF3E0' },
  chipTextDefault: { fontSize: FONT_SIZES.SM, color: COLORS.TEXT_SECONDARY },
  chipTextActive: { color: COLORS.PRIMARY, fontWeight: '600' },
  bonusCard: {
    backgroundColor: '#EBF5FF',
    borderWidth: 1,
    borderColor: COLORS.INFO,
    borderRadius: BORDER_RADIUS.LG,
    padding: SPACING.LG,
    alignItems: 'center',
    marginTop: SPACING.LG,
  },
  bonusIcon: { fontSize: 32 },
  bonusTitle: { fontSize: FONT_SIZES.BASE, fontWeight: '600', color: COLORS.INFO, textAlign: 'center', marginTop: SPACING.SM },
  bonusText: { fontSize: FONT_SIZES.SM, color: COLORS.TEXT_SECONDARY, textAlign: 'center', marginTop: SPACING.XS },
  submitBtn: {
    position: 'absolute',
    bottom: SPACING.XL,
    left: SPACING.XL,
    right: SPACING.XL,
    height: 54,
    borderRadius: BORDER_RADIUS.MD,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.PRIMARY,
  },
  submitBtnDisabled: { backgroundColor: COLORS.GRAY_300 },
  submitBtnText: { fontSize: FONT_SIZES.LG, fontWeight: '700', color: COLORS.WHITE },
});
