/**
 * Forgot Password Screen
 * Email-based password recovery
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
import { Button, Input, ErrorMessage, Loading } from '../../components/common';
import { Validators } from '../../utils/validators';
import { COLORS, SPACING, FONT_SIZES } from '../../constants/theme';
import { AuthService } from '../../services/auth/auth.service';
import { Logger } from '../../utils/logger';
import { useNavigation } from '@react-navigation/native';

const ForgotPasswordScreen: React.FC<any> = () => {
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState('');
  const [success, setSuccess] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!Validators.isValidEmail(email)) {
      newErrors.email = 'Invalid email format';
    }

    setEmailError(newErrors.email || '');
    return Object.keys(newErrors).length === 0;
  };

  const handleForgotPassword = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    setError(null);

    try {
      await AuthService.forgotPassword(email);
      setSuccess(true);
      Logger.info('Password reset email sent', { email });
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to send reset email';
      setError(errorMessage);
      Logger.error('Forgot password error', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.successContainer}>
            <Text style={styles.successEmoji}>✅</Text>
            <Text style={styles.successTitle}>Check Your Email</Text>
            <Text style={styles.successMessage}>
              We've sent password reset instructions to {email}. Please check your email inbox and follow the link to reset your password.
            </Text>

            <Button
              title="Back to Login"
              onPress={() => navigation.navigate('Login')}
              size="large"
              style={styles.button}
            />
          </View>
        </ScrollView>
      </View>
    );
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
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.subtitle}>
            Enter your email to receive password reset instructions
          </Text>
        </View>

        {/* Error Message */}
        {error && (
          <ErrorMessage
            message={error}
            onRetry={() => setError(null)}
          />
        )}

        {/* Form */}
        <View style={styles.form}>
          <Input
            label="Email Address"
            placeholder="Enter your registered email"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (emailError) setEmailError('');
            }}
            error={emailError}
            editable={!isLoading}
            keyboardType="email-address"
            autoCapitalize="none"
            required
          />

          <Button
            title="Send Reset Email"
            onPress={handleForgotPassword}
            loading={isLoading}
            disabled={isLoading}
            size="large"
            style={styles.button}
          />

          <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
            style={styles.loginLink}
          >
            <Text style={styles.loginLinkText}>Back to Login</Text>
          </TouchableOpacity>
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
  },
  backButton: {
    marginBottom: SPACING.LG,
  },
  backButtonText: {
    color: COLORS.PRIMARY,
    fontSize: FONT_SIZES.BASE,
    fontWeight: '600',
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
    lineHeight: 22,
  },
  form: {
    flex: 1,
  },
  button: {
    marginTop: SPACING.LG,
  },
  loginLink: {
    alignItems: 'center',
    marginTop: SPACING.LG,
  },
  loginLinkText: {
    color: COLORS.PRIMARY,
    fontSize: FONT_SIZES.BASE,
    fontWeight: '600',
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successEmoji: {
    fontSize: 64,
    marginBottom: SPACING.LG,
  },
  successTitle: {
    fontSize: FONT_SIZES.HUGE,
    fontWeight: '700',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: SPACING.MD,
    textAlign: 'center',
  },
  successMessage: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: SPACING.XXXL,
  },
});

export default ForgotPasswordScreen;
