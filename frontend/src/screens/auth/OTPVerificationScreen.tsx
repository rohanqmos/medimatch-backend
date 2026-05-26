import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, Dimensions, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../constants/theme';
import { Button } from '../../components/common';

const { width } = Dimensions.get('window');

type Props = { route?: any };

export default function OTPVerificationScreen({ route }: Props) {
  // Try to get phone from route.params if available, else fallback
  const phone = route?.params?.phone || '+910000000000';
  
  const [otpCode, setOtpCode] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const inputsRef = useRef<(TextInput | null)[]>([]);
  const verifyPhone = phone;
  const canResend = resendTimer === 0;

  useEffect(() => { 
    if (resendTimer > 0) { 
      const t = setTimeout(() => setResendTimer(resendTimer - 1), 1000); 
      return () => clearTimeout(t); 
    } 
  }, [resendTimer]);

  const handleOtpChange = (digit: string, idx: number) => {
    if (!/\d/.test(digit) && digit !== '') return;
    
    setOtpCode((prev) => { 
      const next = [...prev]; 
      next[idx] = digit.slice(-1); 
      return next; 
    });
    setError('');
    
    if (digit && idx < 3) {
      inputsRef.current?.[idx + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, idx: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otpCode[idx] && idx > 0) {
      inputsRef.current?.[idx - 1]?.focus();
    }
  };

  const isOtpComplete = otpCode.join('').length === 4;

  const handleVerify = () => {
    const code = otpCode.join('');
    if (code.length < 4) { 
      setError('Please enter valid OTP'); 
      return; 
    }
    
    setIsLoading(true);
    
    // Simulate loading for 1 second before navigating
    // TODO: Replace with real OTP backend integration
    setTimeout(() => {
      setIsLoading(false);
      router.replace('/profile-choice');
    }, 1000);
  };

  const handleResend = () => {
    setError(''); 
    setResendTimer(30);
    Alert.alert('OTP Resent', `A new demo code has been sent to ${verifyPhone}`);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        
        <View style={styles.content}>
          <Text style={styles.emoji}>🔐</Text>
          <Text style={styles.title}>Verify Your Number</Text>
          <Text style={styles.subtitle}>We sent a 4-digit code to{'\n'}<Text style={styles.phoneText}>{verifyPhone}</Text></Text>
          
          <View style={styles.otpRow}>
            {otpCode.map((d, i) => (
              <TextInput
                key={i} 
                ref={(r) => { inputsRef.current[i] = r; }}
                style={[
                  styles.otpBox, 
                  d ? styles.otpBoxFilled : styles.otpBoxEmpty, 
                  error && styles.otpBoxError
                ]}
                value={d} 
                onChangeText={(text) => handleOtpChange(text, i)} 
                onKeyPress={(e) => handleKeyPress(e, i)}
                keyboardType="number-pad" 
                maxLength={1} 
                selectionColor="#E67E22"
              />
            ))}
          </View>
          
          <Text style={styles.demoText}>Demo Mode: Enter any 4-digit OTP</Text>
          
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
          
          <Button 
            title={isLoading ? 'Verifying…' : 'Verify'} 
            onPress={handleVerify} 
            loading={isLoading} 
            disabled={isLoading || !isOtpComplete} 
            size="large" 
            style={[styles.verifyBtn, isOtpComplete ? { backgroundColor: '#E67E22' } : null]} 
          />
          
          <View style={styles.resendRow}>
            {!canResend ? (
              <Text style={styles.timerText}>Resend OTP in {resendTimer}s</Text>
            ) : (
              <TouchableOpacity onPress={handleResend}>
                <Text style={styles.resendLink}>Resend OTP</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG_PRIMARY },
  scroll: { flexGrow: 1, paddingBottom: SPACING.XXL },
  backBtn: { paddingTop: SPACING.LG, paddingLeft: SPACING.LG },
  backArrow: { fontSize: 28, color: COLORS.TEXT_PRIMARY },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: SPACING.XXL },
  emoji: { fontSize: 64, marginBottom: SPACING.LG },
  title: { fontSize: FONT_SIZES.XXXL - 2, fontWeight: '700', color: COLORS.TEXT_PRIMARY, textAlign: 'center', marginBottom: SPACING.SM },
  subtitle: { fontSize: FONT_SIZES.BASE, color: COLORS.TEXT_SECONDARY, textAlign: 'center', lineHeight: 22 },
  phoneText: { fontWeight: '700', color: COLORS.TEXT_PRIMARY },
  otpRow: { flexDirection: 'row', justifyContent: 'center', gap: SPACING.MD, width: '100%', marginVertical: SPACING.LG },
  otpBox: { width: 60, height: 60, borderRadius: BORDER_RADIUS.MD, borderWidth: 1.5, textAlign: 'center', fontSize: FONT_SIZES.XXL, fontWeight: '700' },
  otpBoxEmpty: { backgroundColor: COLORS.BG_SECONDARY, borderColor: COLORS.GRAY_300, color: COLORS.GRAY_500 },
  otpBoxFilled: { backgroundColor: COLORS.WHITE, borderColor: '#E67E22', color: COLORS.TEXT_PRIMARY },
  otpBoxError: { borderColor: COLORS.ERROR },
  demoText: { fontSize: FONT_SIZES.SM, color: COLORS.GRAY_500, marginBottom: SPACING.LG, textAlign: 'center' },
  errorText: { color: COLORS.ERROR, fontSize: FONT_SIZES.SM, marginTop: -SPACING.SM, marginBottom: SPACING.SM },
  verifyBtn: { width: '100%', marginTop: SPACING.MD },
  resendRow: { marginTop: SPACING.LG },
  timerText: { fontSize: FONT_SIZES.SM, color: COLORS.TEXT_TERTIARY },
  resendLink: { fontSize: FONT_SIZES.BASE, color: '#E67E22', fontWeight: '600' },
});
