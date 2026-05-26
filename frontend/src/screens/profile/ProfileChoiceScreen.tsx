import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { Button } from '../../components/common';

const { width } = Dimensions.get('window');

export default function ProfileChoiceScreen() {
  const [isLoading, setIsLoading] = useState(false);

  const handleFillNow = () => {
    router.push('/basic-info');
  };

  const handleSkip = () => {
    // Skip profile — go directly to Match tab
    router.replace('/match');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.illustrationSection}>
          <Text style={styles.illustrationEmoji}>🎯</Text>
          <View style={styles.illustrationCard}>
            <Text style={styles.cardIcon}>💑</Text>
            <Text style={styles.cardTitle}>Let's Find Your Match</Text>
            <Text style={styles.cardSub}>The more you share, the better we match</Text>
          </View>
          <View style={styles.statCards}>
            {[
              { num: '95%', label: 'Better Matches', accent: false },
              { num: '3x', label: 'More Responses', accent: true },
              { num: '⭐', label: 'Top Rated', accent: false },
            ].map((s, i) => (
              <View key={i} style={[styles.statCard, s.accent && styles.statCardAccent]}>
                <Text style={styles.statNum}>{s.num}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.question}>Complete your profile to get better matches?</Text>
        <Text style={styles.explanation}>A detailed profile helps our algorithm find the most compatible partners. It only takes a few minutes!</Text>

        <View style={styles.benefitsSection}>
          <Text style={styles.benefitsTitle}>What you'll get:</Text>
          {['✅ Accurate daily matches', '✅ Full details of suggestions', '✅ Unlimited likes', '✅ Free chat & connect', '✅ Shorter reminders'].map((b, i) => (
            <View key={i} style={styles.benefitRow}>
              <Text style={styles.benefitIcon}>{b[0]}</Text>
              <Text style={styles.benefitText}>{b.slice(2)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.actions}>
          <Button title="Fill Details Now" onPress={handleFillNow} loading={isLoading} size="large" style={styles.fillBtn} />
          <TouchableOpacity onPress={handleSkip}><Text style={styles.skipText}>Skip For Now</Text></TouchableOpacity>
          <Text style={styles.footerText}>You can always fill it later from Profile settings. Profiles with more details get 3× better matches!</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.WHITE },
  scroll: { flexGrow: 1, paddingHorizontal: SPACING.XL, paddingTop: SPACING.XXL, paddingBottom: SPACING.XXL },
  illustrationSection: { alignItems: 'center', marginBottom: SPACING.XXL },
  illustrationEmoji: { fontSize: 60, marginBottom: SPACING.LG },
  illustrationCard: { backgroundColor: COLORS.PRIMARY, borderRadius: BORDER_RADIUS.XL, padding: SPACING.LG, alignItems: 'center', width: width * 0.78, marginBottom: SPACING.LG },
  cardIcon: { fontSize: 40, marginBottom: SPACING.SM },
  cardTitle: { fontSize: FONT_SIZES.LG, fontWeight: '700', color: COLORS.WHITE, textAlign: 'center' },
  cardSub: { fontSize: FONT_SIZES.SM, color: COLORS.WHITE_90, opacity: 0.88, textAlign: 'center', marginTop: SPACING.XS, lineHeight: 18 },
  statCards: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  statCard: { backgroundColor: COLORS.BG_SECONDARY, borderRadius: BORDER_RADIUS.LG, padding: SPACING.MD, alignItems: 'center', flex: 1, margin: 4, ...SHADOWS.SM },
  statCardAccent: { borderTopWidth: 3, borderTopColor: COLORS.PRIMARY },
  statNum: { fontSize: FONT_SIZES.XXL, fontWeight: '800', color: COLORS.PRIMARY },
  statLabel: { fontSize: FONT_SIZES.XS, color: COLORS.TEXT_SECONDARY, marginTop: 2, textAlign: 'center' },
  question: { fontSize: FONT_SIZES.XXL - 2, fontWeight: '700', color: COLORS.TEXT_PRIMARY, textAlign: 'center', marginBottom: SPACING.MD, lineHeight: 28 },
  explanation: { fontSize: FONT_SIZES.BASE, color: COLORS.TEXT_SECONDARY, textAlign: 'center', lineHeight: 22, marginBottom: SPACING.XXL },
  benefitsSection: { marginBottom: SPACING.XL },
  benefitsTitle: { fontSize: FONT_SIZES.BASE, fontWeight: '600', color: COLORS.TEXT_PRIMARY, marginBottom: SPACING.MD },
  benefitRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: SPACING.SM },
  benefitIcon: { marginRight: SPACING.MD, fontSize: FONT_SIZES.LG },
  benefitText: { fontSize: FONT_SIZES.BASE, color: COLORS.TEXT_SECONDARY },
  actions: { alignItems: 'center', paddingBottom: SPACING.XXL },
  fillBtn: { width: '100%', marginBottom: SPACING.MD },
  skipText: { fontSize: FONT_SIZES.LG, fontWeight: '600', color: COLORS.TEXT_SECONDARY, marginBottom: SPACING.LG },
  footerText: { fontSize: FONT_SIZES.XS, color: COLORS.TEXT_TERTIARY, textAlign: 'center', lineHeight: 18, paddingHorizontal: SPACING.LG },
});
