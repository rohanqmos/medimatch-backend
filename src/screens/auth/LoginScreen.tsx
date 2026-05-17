/**
 * Login Screen
 * Location: Where users enter credentials
 * Designed for doctor/healthcare professionals
 */

import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useAuth } from '../../hooks/useAuth';
import { Button, Input, ErrorMessage, Loading } from '../../components/common';
import { Validators } from '../../utils/validators';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../constants/theme';
import { LoginCredentials } from '../../types/auth.types';
import { useNavigation } from '@react-navigation/native';

const LoginScreen: React.FC<any> = () => {
  const navigation = useNavigation<any>();
  const { login, isLoading, error, clearError } = useAuth();
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!credentials.email) {
      newErrors.email = 'Email is required';
    } else if (!Validators.isValidEmail(credentials.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!credentials.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    try {
      await login(credentials);
    } catch (err) {
      // Error is handled by context
    }
  };

  if (isLoading) {
    return <Loading fullScreen />;
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>❤️</Text>
          </View>
          <Text style={styles.title}>MediMatch</Text>
          <Text style={styles.subtitle}>Welcome back, Doctor!</Text>
        </View>

        {/* Error Message */}
        {error && (
          <ErrorMessage message={error} onRetry={clearError} />
        )}

        {/* Form */}
        <View style={styles.form}>
          <Input
            label="Email Address"
            placeholder="Enter your email"
            value={credentials.email}
            onChangeText={(email) => {
              setCredentials({ ...credentials, email });
              if (errors.email) setErrors({ ...errors, email: '' });
            }}
            error={errors.email}
            editable={!isLoading}
            keyboardType="email-address"
            autoCapitalize="none"
            required
          />

          <Input
            label="Password"
            placeholder="Enter your password"
            value={credentials.password}
            onChangeText={(password) => {
              setCredentials({ ...credentials, password });
              if (errors.password) setErrors({ ...errors, password: '' });
            }}
            error={errors.password}
            secureTextEntry
            editable={!isLoading}
            required
          />

          {/* Forgot Password Link */}
          <TouchableOpacity
            style={styles.forgotContainer}
            onPress={() => navigation.navigate('ForgotPassword')}
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <Button
            title="Login"
            onPress={handleLogin}
            loading={isLoading}
            disabled={isLoading}
            size="large"
            style={styles.loginButton}
          />

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Create Account Link */}
          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.signupLink}>Create one</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG_PRIMARY,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.LG,
    paddingTop: SPACING.XL,
    paddingBottom: SPACING.LG,
  },
  header: {
    marginBottom: SPACING.XXXL,
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: SPACING.MD,
  },
  logo: {
    fontSize: 48,
  },
  title: {
    fontSize: FONT_SIZES.HUGE,
    fontWeight: '700',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: SPACING.SM,
  },
  subtitle: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.TEXT_SECONDARY,
  },
  form: {
    flex: 1,
  },
  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: -SPACING.SM,
    marginBottom: SPACING.LG,
  },
  forgotText: {
    color: COLORS.PRIMARY,
    fontSize: FONT_SIZES.SM,
    fontWeight: '600',
  },
  loginButton: {
    marginBottom: SPACING.LG,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.LG,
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
    fontWeight: '500',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signupText: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.TEXT_SECONDARY,
  },
  signupLink: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.PRIMARY,
    fontWeight: '600',
  },
});

export default LoginScreen;
