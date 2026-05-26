import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../../hooks/useAuth';
import { Button, Input, ErrorMessage, Loading } from '../../components/common';
import { Validators } from '../../utils/validators';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../constants/theme';
import { LoginCredentials } from '../../types/auth.types';
import ENV from '../../config/env';

const LoginScreen = () => {
  const { login, isLoading, error, clearError } = useAuth();
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiErr, setApiErr] = useState('');

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!credentials.email) e.email = 'Email is required';
    else if (!Validators.isValidEmail(credentials.email)) e.email = 'Invalid email format';
    if (!credentials.password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async () => {
    setApiErr('');
    if (!validate()) return;
    try {
      await login(credentials);
      // After success navigate to match (or ProfileChoice if we want to track)
      router.replace('/match');
    } catch (err: any) {
      setApiErr(err?.message || 'Login failed');
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.logo}>❤️</Text>
          <Text style={styles.title}>MediMatch</Text>
          <Text style={styles.subtitle}>Welcome back, Doctor!</Text>
        </View>
        {error && <ErrorMessage message={error} onRetry={clearError} />}
        {apiErr && <View style={styles.apiErrBox}><Text style={styles.apiErrText}>{apiErr}</Text></View>}
        <View style={styles.form}>
          <Input label="Email Address" placeholder="Enter your email" value={credentials.email}
            onChangeText={(t) => { setCredentials({ ...credentials, email: t }); if (errors.email) setErrors(prev => ({ ...prev, email: '' })); }}
            error={errors.email} keyboardType="email-address" autoCapitalize="none" required editable={!isLoading} />
          <Input label="Password" placeholder="Enter your password" value={credentials.password}
            onChangeText={(t) => { setCredentials({ ...credentials, password: t }); if (errors.password) setErrors(prev => ({ ...prev, password: '' })); }}
            error={errors.password} secureTextEntry required editable={!isLoading} />
          <TouchableOpacity style={styles.forgotRow} onPress={() => router.push('/forgot-password')}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
          <Button title="Login" onPress={handleLogin} loading={isLoading} disabled={isLoading} size="large" style={styles.loginBtn} />
          <View style={styles.dividerRow}>
            <View style={styles.divLine} /><Text style={styles.divWord}>or</Text><View style={styles.divLine} />
          </View>
          <View style={styles.signupRow}>
            <Text style={styles.signupPrompt}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/register')}>
              <Text style={styles.signupLink}>Create account</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      {isLoading && <Loading fullScreen />}
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BG_PRIMARY },
  scroll: { flexGrow: 1, paddingHorizontal: SPACING.LG, paddingTop: SPACING.XL, paddingBottom: SPACING.LG },
  header: { alignItems: 'center', marginBottom: SPACING.XXXL },
  logo: { fontSize: 48 },
  title: { fontSize: FONT_SIZES.HUGE, fontWeight: '700', color: COLORS.TEXT_PRIMARY, marginTop: SPACING.SM },
  subtitle: { fontSize: FONT_SIZES.BASE, color: COLORS.TEXT_SECONDARY },
  apiErrBox: { backgroundColor: '#FEE2E2', borderWidth: 1, borderColor: COLORS.ERROR, borderRadius: BORDER_RADIUS.MD, padding: SPACING.MD, marginBottom: SPACING.MD },
  apiErrText: { color: COLORS.ERROR, fontSize: FONT_SIZES.SM, textAlign: 'center' },
  form: { flex: 1 },
  forgotRow: { alignItems: 'flex-end', marginTop: -SPACING.SM, marginBottom: SPACING.LG },
  forgotText: { color: COLORS.PRIMARY, fontSize: FONT_SIZES.SM, fontWeight: '600' },
  loginBtn: { marginBottom: SPACING.LG },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: SPACING.LG, gap: SPACING.MD },
  divLine: { flex: 1, height: 1, backgroundColor: COLORS.GRAY_300 },
  divWord: { fontSize: FONT_SIZES.BASE, color: COLORS.TEXT_TERTIARY, fontWeight: '700' },
  signupRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  signupPrompt: { fontSize: FONT_SIZES.BASE, color: COLORS.TEXT_SECONDARY },
  signupLink: { fontSize: FONT_SIZES.BASE, color: COLORS.PRIMARY, fontWeight: '600' },
});
