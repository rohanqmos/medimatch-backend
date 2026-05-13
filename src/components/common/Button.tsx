/**
 * Button Component
 * Reusable button with multiple variants
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZES } from '../../constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const buttonStyle = [
    styles.button,
    styles[`button_${variant}`],
    styles[`button_${size}`],
    disabled && styles.buttonDisabled,
    style,
  ];

  const textStyleArray = [
    styles.text,
    styles[`text_${variant}`],
    styles[`text_${size}`],
    textStyle,
  ];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={buttonStyle}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? COLORS.WHITE : COLORS.PRIMARY}
          size="small"
        />
      ) : (
        <Text style={textStyleArray}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.MD,
    flexDirection: 'row',
  },
  button_primary: {
    backgroundColor: COLORS.PRIMARY,
  },
  button_secondary: {
    backgroundColor: COLORS.SECONDARY,
  },
  button_outline: {
    backgroundColor: COLORS.WHITE,
    borderWidth: 1,
    borderColor: COLORS.PRIMARY,
  },
  button_ghost: {
    backgroundColor: 'transparent',
  },
  button_small: {
    paddingHorizontal: SPACING.MD,
    paddingVertical: SPACING.SM,
  },
  button_medium: {
    paddingHorizontal: SPACING.LG,
    paddingVertical: SPACING.MD,
  },
  button_large: {
    paddingHorizontal: SPACING.XL,
    paddingVertical: SPACING.LG,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  text: {
    fontWeight: '600',
  },
  text_primary: {
    color: COLORS.WHITE,
  },
  text_secondary: {
    color: COLORS.WHITE,
  },
  text_outline: {
    color: COLORS.PRIMARY,
  },
  text_ghost: {
    color: COLORS.PRIMARY,
  },
  text_small: {
    fontSize: FONT_SIZES.SM,
  },
  text_medium: {
    fontSize: FONT_SIZES.BASE,
  },
  text_large: {
    fontSize: FONT_SIZES.LG,
  },
});

export default Button;
