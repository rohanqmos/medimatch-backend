import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  Platform,
  StatusBar,
  Alert
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { DUMMY_PROFILES } from '../../data/dummyProfiles';

const { width } = Dimensions.get('window');

const THEME = {
  primary: '#FF2D7A',
  background: '#FFF7FA',
  white: '#FFFFFF',
  textMain: '#333333',
  textSub: '#777777',
  verified: '#10B981',
  lightPink: '#FFE5EE',
};

export default function ProfileDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [liked, setLiked] = useState(false);

  // Find profile or fallback to first
  const profile = DUMMY_PROFILES.find(p => p.id === id) || DUMMY_PROFILES[0];

  const handleLike = () => {
    setLiked(!liked);
    if (!liked) {
      Alert.alert("Interest Sent", `Your interest has been sent to ${profile.name}.`);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false} bounces={false}>
        {/* Top Image Gallery Placeholder */}
        <View style={styles.imageContainer}>
          <Image source={profile.profileImage} style={styles.mainImage} />
          
          {/* Header overlay for back button */}
          <View style={styles.headerOverlay}>
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={24} color={THEME.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <Ionicons name="ellipsis-vertical" size={24} color={THEME.white} />
            </TouchableOpacity>
          </View>

          {/* Bottom Info Overlay */}
          <View style={styles.imageInfoOverlay}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.overlayName}>{profile.name}, {profile.age}</Text>
              {profile.verified && (
                <View style={styles.verifiedBadge}>
                  <Ionicons name="checkmark" size={14} color={THEME.white} />
                </View>
              )}
            </View>
            <Text style={styles.overlaySub}>{profile.profession} • {profile.location}</Text>
          </View>
        </View>

        {/* Content Section */}
        <View style={styles.contentSection}>
          
          {/* Match Score */}
          <View style={styles.matchScoreCard}>
            <View style={styles.matchScoreLeft}>
              <View style={styles.matchCircle}>
                <Text style={styles.matchCircleText}>{profile.matchPercentage}%</Text>
              </View>
              <View>
                <Text style={styles.matchTitle}>Great Match!</Text>
                <Text style={styles.matchSub}>You both share similar core values.</Text>
              </View>
            </View>
          </View>

          {/* About Section */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>About {profile.name.split(' ')[1]}</Text>
            <Text style={styles.aboutText}>{profile.about}</Text>
          </View>

          {/* Basic Details */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Basic Details</Text>
            <View style={styles.detailRow}>
              <Ionicons name="person-outline" size={20} color={THEME.textSub} style={styles.detailIcon} />
              <View>
                <Text style={styles.detailLabel}>Height & Age</Text>
                <Text style={styles.detailValue}>{profile.height}, {profile.age} yrs</Text>
              </View>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="location-outline" size={20} color={THEME.textSub} style={styles.detailIcon} />
              <View>
                <Text style={styles.detailLabel}>Location</Text>
                <Text style={styles.detailValue}>{profile.location}</Text>
              </View>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="moon-outline" size={20} color={THEME.textSub} style={styles.detailIcon} />
              <View>
                <Text style={styles.detailLabel}>Religion & Mother Tongue</Text>
                <Text style={styles.detailValue}>{profile.religion}, {profile.motherTongue}</Text>
              </View>
            </View>
          </View>

          {/* Professional Details */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Professional & Education</Text>
            <View style={styles.detailRow}>
              <Ionicons name="medical-outline" size={20} color={THEME.textSub} style={styles.detailIcon} />
              <View>
                <Text style={styles.detailLabel}>Profession</Text>
                <Text style={styles.detailValue}>{profile.profession} ({profile.specialization})</Text>
              </View>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="school-outline" size={20} color={THEME.textSub} style={styles.detailIcon} />
              <View>
                <Text style={styles.detailLabel}>Education</Text>
                <Text style={styles.detailValue}>{profile.education}</Text>
              </View>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="briefcase-outline" size={20} color={THEME.textSub} style={styles.detailIcon} />
              <View>
                <Text style={styles.detailLabel}>Experience</Text>
                <Text style={styles.detailValue}>{profile.experience}</Text>
              </View>
            </View>
          </View>

          {/* Family Details Placeholder */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Family Details</Text>
            <Text style={styles.aboutText}>Comes from a respected family with moderate values. Father is retired, mother is a homemaker. Has 1 sibling.</Text>
          </View>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Floating Bottom Actions */}
      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.actionChatBtn} onPress={() => router.push('/chat')}>
          <Ionicons name="chatbubble-ellipses-outline" size={24} color={THEME.primary} />
          <Text style={styles.actionChatText}>Message</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionLikeBtn, liked && { backgroundColor: THEME.white, borderWidth: 1, borderColor: THEME.primary }]} 
          onPress={handleLike}
        >
          <Ionicons name={liked ? "heart" : "heart-outline"} size={24} color={liked ? THEME.primary : THEME.white} />
          <Text style={[styles.actionLikeText, liked && { color: THEME.primary }]}>
            {liked ? 'Interest Sent' : 'Send Interest'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.background,
  },
  container: {
    flex: 1,
  },
  
  // Image
  imageContainer: {
    width: '100%',
    height: 450,
    position: 'relative',
  },
  mainImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  headerOverlay: {
    position: 'absolute',
    top: Platform.OS === 'android' ? 40 : 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.LG,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageInfoOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.XL,
    paddingBottom: SPACING.XXL,
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingTop: 80,
  },
  overlayName: {
    fontSize: 28,
    fontWeight: '800',
    color: THEME.white,
    marginRight: SPACING.SM,
  },
  verifiedBadge: {
    backgroundColor: THEME.verified,
    borderRadius: 12,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlaySub: {
    fontSize: FONT_SIZES.BASE,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
    fontWeight: '500',
  },

  // Content
  contentSection: {
    flex: 1,
    backgroundColor: THEME.background,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    paddingTop: SPACING.XL,
    paddingHorizontal: SPACING.LG,
  },
  
  // Match Score
  matchScoreCard: {
    backgroundColor: THEME.lightPink,
    borderRadius: BORDER_RADIUS.LG,
    padding: SPACING.MD,
    marginBottom: SPACING.LG,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  matchScoreLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  matchCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: THEME.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.MD,
  },
  matchCircleText: {
    color: THEME.white,
    fontWeight: '800',
    fontSize: FONT_SIZES.SM,
  },
  matchTitle: {
    fontSize: FONT_SIZES.BASE,
    fontWeight: '700',
    color: THEME.textMain,
  },
  matchSub: {
    fontSize: FONT_SIZES.XS,
    color: THEME.textSub,
    marginTop: 2,
  },

  // Cards
  card: {
    backgroundColor: THEME.white,
    borderRadius: BORDER_RADIUS.LG,
    padding: SPACING.LG,
    marginBottom: SPACING.LG,
    ...SHADOWS.SM,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.LG,
    fontWeight: '700',
    color: THEME.textMain,
    marginBottom: SPACING.MD,
  },
  aboutText: {
    fontSize: FONT_SIZES.BASE,
    color: THEME.textSub,
    lineHeight: 24,
  },
  
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.MD,
  },
  detailIcon: {
    width: 24,
    marginRight: SPACING.MD,
  },
  detailLabel: {
    fontSize: FONT_SIZES.XS,
    color: THEME.textSub,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: FONT_SIZES.BASE,
    fontWeight: '600',
    color: THEME.textMain,
  },

  // Bottom Actions
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: THEME.white,
    paddingHorizontal: SPACING.LG,
    paddingVertical: SPACING.MD,
    paddingBottom: Platform.OS === 'ios' ? 30 : SPACING.MD,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    ...SHADOWS.LG,
  },
  actionChatBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: THEME.white,
    borderWidth: 1,
    borderColor: THEME.primary,
    borderRadius: BORDER_RADIUS.LG,
    paddingVertical: 14,
    marginRight: SPACING.SM,
  },
  actionChatText: {
    color: THEME.primary,
    fontWeight: '700',
    fontSize: FONT_SIZES.BASE,
    marginLeft: SPACING.SM,
  },
  actionLikeBtn: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: THEME.primary,
    borderRadius: BORDER_RADIUS.LG,
    paddingVertical: 14,
  },
  actionLikeText: {
    color: THEME.white,
    fontWeight: '700',
    fontSize: FONT_SIZES.BASE,
    marginLeft: SPACING.SM,
  },
});
