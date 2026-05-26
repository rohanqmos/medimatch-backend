/**
 * Error Message Component
 */

import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES } from '../../constants/theme';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  containerStyle?: ViewStyle;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  onRetry,
  containerStyle,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.icon}>⚠️</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry && (
        <Text style={styles.retry} onPress={onRetry}>
          Try Again
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: `${COLORS.ERROR}10`,
    borderWidth: 1,
    borderColor: COLORS.ERROR,
    borderRadius: BORDER_RADIUS.MD,
    padding: SPACING.MD,
    marginVertical: SPACING.MD,
    alignItems: 'center',
  },
  icon: {
    fontSize: 24,
    marginBottom: SPACING.SM,
  },
  message: {
    color: COLORS.ERROR,
    fontSize: FONT_SIZES.SM,
    textAlign: 'center',
    marginBottom: SPACING.SM,
  },
  retry: {
    color: COLORS.ERROR,
    fontSize: FONT_SIZES.SM,
    fontWeight: '600',
    marginTop: SPACING.SM,
    textDecorationLine: 'underline',
  },
});

export default ErrorMessage;
