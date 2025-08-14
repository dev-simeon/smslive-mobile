import React from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TextStyle,
    TouchableOpacity,
    ViewStyle,
} from 'react-native';
import { Colors } from '../../src/constants/Colors';
import { Sizes } from '../../src/constants/Sizes';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  style,
  textStyle,
}: ButtonProps) {
  const buttonStyles = [
    styles.button,
    styles[`button_${variant}`],
    styles[`button_${size}`],
    disabled && styles.buttonDisabled,
    style,
  ];

  const textStyles = [
    styles.buttonText,
    styles[`buttonText_${variant}`],
    styles[`buttonText_${size}`],
    disabled && styles.buttonTextDisabled,
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator 
          color={variant === 'primary' ? Colors.textLight : Colors.primary} 
          size="small"
        />
      ) : (
        <Text style={textStyles}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: Sizes.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    elevation: 2,
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },

  // Variants
  button_primary: {
    backgroundColor: Colors.primary,
  },
  button_secondary: {
    backgroundColor: Colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  button_outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.primary,
  },

  // Sizes
  button_small: {
    paddingHorizontal: Sizes.md,
    paddingVertical: Sizes.sm,
    minHeight: 36,
  },
  button_medium: {
    paddingHorizontal: Sizes.lg,
    paddingVertical: Sizes.md,
    minHeight: 48,
  },
  button_large: {
    paddingHorizontal: Sizes.xl,
    paddingVertical: Sizes.lg,
    minHeight: 56,
  },

  // Disabled state
  buttonDisabled: {
    backgroundColor: Colors.backgroundSecondary,
    borderColor: Colors.border,
    elevation: 0,
    shadowOpacity: 0,
  },

  // Text styles
  buttonText: {
    fontWeight: '600',
    textAlign: 'center',
  },

  // Text variant styles
  buttonText_primary: {
    color: Colors.textLight,
  },
  buttonText_secondary: {
    color: Colors.text,
  },
  buttonText_outline: {
    color: Colors.primary,
  },

  // Text size styles
  buttonText_small: {
    fontSize: Sizes.fontSize.sm,
  },
  buttonText_medium: {
    fontSize: Sizes.fontSize.md,
  },
  buttonText_large: {
    fontSize: Sizes.fontSize.lg,
  },

  buttonTextDisabled: {
    color: Colors.textMuted,
  },
});