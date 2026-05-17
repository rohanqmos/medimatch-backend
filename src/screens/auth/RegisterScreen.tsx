/**
 * Register Screen
 * Location: Where users create new accounts
 * For doctor and healthcare professionals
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
import { RegisterCredentials } from '../../types/auth.types';
import { useNavigation } from '@react-navigation/native';

const RegisterScreen: React.FC<any> = () => {
  const navigation = useNavigation<any>();
  const { register, isLoading, error, clearError } = useAuth();
  const [credentials, setCredentials] = useState<RegisterCredentials>({
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    gender: 'male',
    dateOfBirth: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!credentials.fullName) {
      newErrors.fullName = 'Name is required';
    } else if (!Validators.isValidName(credentials.fullName)) {
      newErrors.fullName = 'Name must be at least 2 characters';
    }

    if (!credentials.email) {
      newErrors.email = 'Email is required';
    } else if (!Validators.isValidEmail(credentials.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!credentials.phone) {
      newErrors.phone = 'Phone is required';
    } else if (!Validators.isValidPhone(credentials.phone)) {
      newErrors.phone = 'Invalid phone number';
    }

    if (!credentials.password) {
      newErrors.password = 'Password is required';
    } else if (!Validators.isValidPassword(credentials.password)) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (credentials.password !== credentials.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    try {
      await register(credentials);
      // Navigate to profile setup after registration
      navigation.navigate('BasicInfo');
    } catch (err) {
      // Error handled by context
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
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>❤️</Text>
          </View>
          <Text style={styles.title}>MediMatch</Text>
          <Text style={styles.subtitle}>Find your perfect match</Text>
        </View>

        {/* Error Message */}
        {error && <ErrorMessage message={error} onRetry={clearError} />}

        {/* Form */}
        <View style={styles.form}>
          <Input
            label="Full Name"
            placeholder="Enter your full name"
            value={credentials.fullName}
            onChangeText={(fullName) => {
              setCredentials({ ...credentials, fullName });
              if (errors.fullName) setErrors({ ...errors, fullName: '' });
            }}
            error={errors.fullName}
            editable={!isLoading}
            required
          />

          <Input
            label="Email Address"
            placeholder="Enter your email"
            value={credentials.email}
            onChangeText={(email) => {
              setCredentials({ ...credentials, email });
              if (errors.email) setErrors({ ...errors, email: '' });
            }}
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
            editable={!isLoading}
            required
          />

          <Input
            label="Phone Number"
            placeholder="10-digit phone number"
            value={credentials.phone}
            onChangeText={(phone) => {
              setCredentials({ ...credentials, phone });
              if (errors.phone) setErrors({ ...errors, phone: '' });
            }}
            error={errors.phone}
            keyboardType="phone-pad"
            editable={!isLoading}
            required
          />

          <Input
            label="Password"
            placeholder="Minimum 8 characters"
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

          <Input
            label="Confirm Password"
            placeholder="Re-enter your password"
            value={credentials.confirmPassword}
            onChangeText={(confirmPassword) => {
              setCredentials({ ...credentials, confirmPassword });
              if (errors.confirmPassword)
                setErrors({ ...errors, confirmPassword: '' });
            }}
            error={errors.confirmPassword}
            secureTextEntry
            editable={!isLoading}
            required
          />

          {/* Register Button */}
          <Button
            title="Create Account"
            onPress={handleRegister}
            loading={isLoading}
            disabled={isLoading}
            size="large"
            style={styles.registerButton}
          />

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Login Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}>Login here</Text>
            </TouchableOpacity>
          </View>

          {/* Terms */}
          <Text style={styles.termsText}>
            By creating an account, you agree to our Terms and Privacy Policy
          </Text>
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
    marginBottom: SPACING.XXL,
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
  registerButton: {
    marginTop: SPACING.LG,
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
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.LG,
  },
  loginText: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.TEXT_SECONDARY,
  },
  loginLink: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.PRIMARY,
    fontWeight: '600',
  },
  termsText: {
    fontSize: FONT_SIZES.XS,
    color: COLORS.TEXT_TERTIARY,
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default RegisterScreen;
