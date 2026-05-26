import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const THEME = {
  primary: '#FF2D7A',
  background: '#FFF7FA',
  white: '#FFFFFF',
  textMain: '#333333',
  textSub: '#777777',
};

export default function ChatScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={THEME.white} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={THEME.textMain} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Messages</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <Ionicons name="chatbubbles-outline" size={80} color={THEME.primary} style={styles.icon} />
        <Text style={styles.title}>Chat Coming Soon</Text>
        <Text style={styles.subtitle}>We are working hard to bring you a seamless messaging experience to connect with your matches.</Text>
        
        <TouchableOpacity style={styles.btn} onPress={() => router.back()}>
          <Text style={styles.btnText}>Go Back to Matches</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.background,
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.LG,
    paddingVertical: SPACING.MD,
    backgroundColor: THEME.white,
    ...SHADOWS.SM,
  },
  backBtn: {
    padding: SPACING.XS,
  },
  headerTitle: {
    fontSize: FONT_SIZES.LG,
    fontWeight: '700',
    color: THEME.textMain,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.XXL,
  },
  icon: {
    marginBottom: SPACING.LG,
    opacity: 0.9,
  },
  title: {
    fontSize: FONT_SIZES.XXL,
    fontWeight: '800',
    color: THEME.textMain,
    marginBottom: SPACING.SM,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: FONT_SIZES.BASE,
    color: THEME.textSub,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING.XXL,
  },
  btn: {
    backgroundColor: THEME.primary,
    paddingHorizontal: SPACING.XL,
    paddingVertical: SPACING.MD,
    borderRadius: BORDER_RADIUS.LG,
    ...SHADOWS.MD,
  },
  btnText: {
    color: THEME.white,
    fontSize: FONT_SIZES.BASE,
    fontWeight: '700',
  },
});
