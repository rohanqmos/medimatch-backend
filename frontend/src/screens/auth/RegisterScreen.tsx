import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { Button, Loading } from '../../components/common';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../../constants/theme';

const { width } = Dimensions.get('window');

export default function RegisterScreen() {
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const isValidPhone = (p: string) => /^[6-9]\d{9}$/.test(p);

  const handleMobileSendOtp = async () => {
    if (!isValidPhone(phone)) { 
      return; 
    }
    setIsLoading(true);
    
    // Simulate network delay
    setTimeout(() => {
      setIsLoading(false);
      // TODO: Replace with real OTP backend integration
      router.push({ 
        pathname: '/otp-verification', 
        params: { phone: `+91${phone}` } 
      });
    }, 500);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        
        <View style={styles.header}>
          <Text style={styles.logo}>📱</Text>
          <Text style={styles.title}>Welcome to MediMatch</Text>
          <Text style={styles.subtitle}>Enter your mobile number to login or register.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.methodHint}>We will send a 4-digit OTP to verify.</Text>
          <View style={styles.phoneRow}>
            <View style={styles.countryBadge}><Text style={styles.countryCodeText}>+91</Text></View>
            <TextInput 
              style={styles.phoneInput} 
              placeholder="10-digit mobile number" 
              placeholderTextColor={COLORS.TEXT_TERTIARY}
              value={phone} 
              onChangeText={(t) => { 
                setPhone(t.replace(/\D/g, '').slice(0, 10)); 
              }}
              keyboardType="phone-pad" 
              maxLength={10} 
              editable={!isLoading} 
            />
          </View>
          
          <Button 
            title={isLoading ? 'Sending OTP…' : 'Get OTP'} 
            onPress={handleMobileSendOtp} 
            loading={isLoading} 
            disabled={isLoading || phone.length < 10} 
            size="large" 
            style={[styles.submitBtn, phone.length === 10 ? { backgroundColor: '#E67E22' } : null]} 
          />
        </View>

        {isLoading && <Loading fullScreen />}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG_PRIMARY },
  scroll: { flexGrow: 1, paddingHorizontal: SPACING.LG, paddingTop: SPACING.XL, paddingBottom: SPACING.XXL },
  backBtn: { marginBottom: SPACING.MD },
  backArrow: { fontSize: 28, color: COLORS.TEXT_PRIMARY },
  header: { alignItems: 'center', marginBottom: SPACING.XL },
  logo: { fontSize: 48, marginBottom: SPACING.SM },
  title: { fontSize: FONT_SIZES.XXL, fontWeight: '700', color: COLORS.TEXT_PRIMARY, textAlign: 'center' },
  subtitle: { fontSize: FONT_SIZES.BASE, color: COLORS.TEXT_SECONDARY, marginTop: SPACING.XS, textAlign: 'center', lineHeight: 22 },
  
  card: { backgroundColor: COLORS.WHITE, borderRadius: BORDER_RADIUS.LG, padding: SPACING.LG, ...SHADOWS.SM, marginBottom: SPACING.XL },
  methodHint: { fontSize: FONT_SIZES.SM, color: COLORS.TEXT_SECONDARY, marginBottom: SPACING.MD, textAlign: 'center' },
  phoneRow: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.SM },
  countryBadge: { backgroundColor: COLORS.BG_SECONDARY, borderRadius: BORDER_RADIUS.MD, paddingHorizontal: SPACING.MD, paddingVertical: SPACING.MD + 2, marginRight: -SPACING.SM, zIndex: 1 },
  countryCodeText: { fontWeight: '700', color: COLORS.TEXT_PRIMARY, fontSize: FONT_SIZES.BASE },
  phoneInput: { flex: 1, borderWidth: 1, borderColor: COLORS.GRAY_300, borderRadius: BORDER_RADIUS.MD, paddingHorizontal: SPACING.MD, paddingVertical: SPACING.MD + 2, fontSize: FONT_SIZES.BASE, color: COLORS.TEXT_PRIMARY, backgroundColor: COLORS.WHITE },
  fieldError: { color: COLORS.ERROR, fontSize: FONT_SIZES.XS, marginTop: -SPACING.SM, marginBottom: SPACING.SM },
  submitBtn: { marginTop: SPACING.MD },

  divider: { flexDirection: 'row', alignItems: 'center', marginVertical: SPACING.MD, paddingHorizontal: SPACING.LG },
  dividerLine: { flex: 1, height: 1, backgroundColor: COLORS.GRAY_300 },

  benefitsSection: { backgroundColor: COLORS.BG_SECONDARY, borderRadius: BORDER_RADIUS.LG, padding: SPACING.LG, marginTop: SPACING.SM },
  benefitsTitle: { fontSize: FONT_SIZES.LG, fontWeight: '700', color: COLORS.TEXT_PRIMARY, marginBottom: SPACING.SM },
  benefitsDesc: { fontSize: FONT_SIZES.SM, color: COLORS.TEXT_SECONDARY, marginBottom: SPACING.MD, lineHeight: 20 },
  benefitRow: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.SM },
  benefitText: { fontSize: FONT_SIZES.BASE, color: COLORS.TEXT_PRIMARY, fontWeight: '500' },
});
