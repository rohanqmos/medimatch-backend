/**
 * Welcome Screen - Mobile First Design
 * Inspired by BharatMatrimony Android app
 * Professional matrimony app for healthcare professionals
 */

import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  StatusBar,
  Platform,
} from 'react-native';
import { Button } from '../../components/common';
import ImageCarousel from '../../components/ImageCarousel';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../../constants/theme';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

// Sample images - Replace these with your real images
// Place your images in src/assets/images/ folder
const carouselImages = [
  require('../../../assets/images/sample1.jpg'),
  require('../../../assets/images/sample2.jpg'),
  require('../../../assets/images/sample3.jpg'),
];

const WelcomeScreen: React.FC<any> = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.WHITE} />

      <View style={[styles.container, styles.scrollContent]}>
        {/* ==================== TOP HALF - IMAGE COLLAGE ==================== */}
        <View style={styles.imageSection}>
          {/* Gradient background for top section */}
          <View style={styles.topBackground}>
            {/* Image Carousel - Auto-rotates through real images */}
            <View style={styles.carouselWrapper}>
              <ImageCarousel 
                images={carouselImages}
                autoScroll={true}
                scrollInterval={2000}
                height={height * 0.48}
              />
            </View>

            {/* Bottom curved transition */}
            <View style={styles.bottomWave}>
              <View style={styles.waveCircle} />
            </View>
          </View>

        </View>

        {/* ==================== BOTTOM HALF - CONTENT SECTION ==================== */}
        <View style={styles.contentSection}>
         {/* App Name */}
           <Text style={styles.appName}>MediMatch</Text>

           {/* Logo */}
           <Image
            source={require('../../../assets/images/icon.png')} 
             style={styles.logo}
             resizeMode="contain"
           />

           {/* Subtitle */}
           <Text style={styles.subtitle}>
             The trusted matrimony platform for healthcare professionals
           </Text>

          {/* Tagline highlights */}
          <View style={styles.taglineContainer}>
            <View style={styles.taglineItem}>
              <Text style={styles.taglineIcon}>🩺</Text>
              <Text style={styles.taglineText}>Made for Doctors & Nurses</Text>
            </View>
          </View>

          {/* Spacer before buttons */}
          <View style={styles.spacer} />

          {/* Create Profile Button */}
          <Button
            title="Create Profile"
            onPress={() => router.push('/register')}
            variant="primary"
            size="large"
            style={styles.createButton}
          />

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Login Button */}
          <Text style={styles.loginPrompt}>Already a member?</Text>
          <Button
            title="Login"
            onPress={() => router.push('/login')}
            variant="outline"
            size="large"
            style={styles.loginButton}
          />

          {/* Bottom spacing for scroll */}
          <View style={styles.bottomSpacer} />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  // ===== COMMON =====
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  scrollContent: {
    flex: 1,
  },

  // ===== TOP HALF - IMAGE SECTION =====
  imageSection: {
    position: 'relative',
    height: height * 0.48,
    zIndex: 0,
  },
  topBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#FFF3E0',
    position: 'relative',
  },

  // Couple photos collage
  collageContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  carouselWrapper: {
    flex: 1,
    width: '100%',
  },
  collagePhoto: {
    position: 'absolute',
    width: width * 0.38,
    height: height * 0.22,
    borderRadius: BORDER_RADIUS.LG,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: COLORS.WHITE,
    ...SHADOWS.LG,
  },
  photoLeft: {
    left: width * 0.06,
    top: height * 0.06,
    transform: [{ rotate: '-8deg' }],
    zIndex: 3,
  },
  photoCenter: {
    left: width * 0.33,
    top: height * 0.02,
    zIndex: 5,
  },
  photoRight: {
    right: width * 0.06,
    top: height * 0.08,
    transform: [{ rotate: '8deg' }],
    zIndex: 2,
  },
  photoFrame: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.GRAY_200,
    borderStyle: 'dashed',
  },
  photoFramePrimary: {
    backgroundColor: '#FEF3E2',
    borderColor: COLORS.PRIMARY_LIGHT,
    borderStyle: 'solid',
  },
  photoEmoji: {
    fontSize: 44,
  },
  photoLabelBadge: {
    position: 'absolute',
    bottom: 6,
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: SPACING.SM,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.SM,
  },
  badgePrimary: {
    backgroundColor: COLORS.PRIMARY,
  },
  photoLabelText: {
    fontSize: FONT_SIZES.XS,
    color: COLORS.TEXT_PRIMARY,
    fontWeight: '600',
  },

  // Decorative floating hearts
  floatingHearts: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  heartBubble: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(230, 126, 34, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartIcon: {
    fontSize: 22,
  },

  // Bottom curved wave transition
  bottomWave: {
    position: 'absolute',
    bottom: -30,
    left: 0,
    right: 0,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    pointerEvents: 'none',
  },
  waveCircle: {
    width: width * 1.5,
    height: 60,
    borderRadius: 60,
    backgroundColor: COLORS.WHITE,
  },

  // Overlapping logo
  logoWrapper: {
    position: 'absolute',
    bottom: -25,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  logoCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: COLORS.WHITE,
    borderWidth: 5,
    borderColor: COLORS.WHITE,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.LG,
  },
  logoEmoji: {
    fontSize: 44,
  },

  // ===== BOTTOM HALF - CONTENT SECTION =====
  contentSection: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: SPACING.XL,
    paddingTop: SPACING.LG,
    paddingBottom: SPACING.MD,
  },
   appName: {
     fontSize: 36,
     fontWeight: '900',
     color: COLORS.PRIMARY,
     textAlign: 'center',
     marginTop: SPACING.SM,
     letterSpacing: 0.5,
   },
   logo: {
     width: 100,
     height: 100,
     alignSelf: 'center',
     marginVertical: 12,
   },
  subtitle: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    marginTop: SPACING.XS,
    lineHeight: 22,
  },

  // Tagline highlights
  taglineContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SPACING.MD,
    marginTop: SPACING.LG,
  },
  taglineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.BG_SECONDARY,
    paddingHorizontal: SPACING.MD,
    paddingVertical: SPACING.SM,
    borderRadius: BORDER_RADIUS.MD,
    minWidth: '45%',
    justifyContent: 'center',
  },
  taglineIcon: {
    fontSize: 16,
    marginRight: SPACING.XS,
  },
  taglineText: {
    fontSize: FONT_SIZES.SM,
    color: COLORS.TEXT_PRIMARY,
    fontWeight: '600',
  },

  // Spacer
  spacer: {
    height: SPACING.MD,
  },

  // Buttons
  createButton: {
    marginTop: SPACING.MD,
    marginBottom: SPACING.SM,
  },
  linkButton: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.MD,
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: SPACING.LG,
  },
  linkButtonText: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZES.LG,
    fontWeight: '600',
  },
  linkButtonOutline: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.MD,
    borderWidth: 1,
    borderColor: COLORS.PRIMARY,
    paddingVertical: SPACING.LG,
    backgroundColor: COLORS.WHITE,
  },
  linkButtonOutlineText: {
    color: COLORS.PRIMARY,
    fontSize: FONT_SIZES.LG,
    fontWeight: '600',
  },

  // Divider
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.SM,
    gap: SPACING.MD,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.GRAY_300,
  },
  dividerText: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.TEXT_TERTIARY,
    fontWeight: '700',
  },

  // Login
  loginPrompt: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    marginBottom: SPACING.SM,
  },
  loginButton: {
    marginBottom: 0,
  },

  // Bottom spacing
  bottomSpacer: {
    height: SPACING.SM,
  },
});

export default WelcomeScreen;
