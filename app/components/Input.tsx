import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    TouchableOpacity,
    View,
} from 'react-native';
import { Colors } from '../../src/constants/Colors';
import { Sizes } from '../../src/constants/Sizes';

interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: keyof typeof Feather.glyphMap;
  rightIcon?: keyof typeof Feather.glyphMap;
  onRightIconPress?: () => void;
  containerStyle?: any;
  inputStyle?: any;
}

export default function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  inputStyle,
  secureTextEntry,
  ...props
}: InputProps) {
  const [isSecureTextVisible, setIsSecureTextVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const showSecureToggle = secureTextEntry;
  const isSecure = secureTextEntry && !isSecureTextVisible;

  const containerStyles = [
    styles.container,
    containerStyle,
  ];

  const inputContainerStyles = [
    styles.inputContainer,
    isFocused && styles.inputContainerFocused,
    error && styles.inputContainerError,
  ];

  const textInputStyles = [
    styles.input,
    leftIcon && styles.inputWithLeftIcon,
    (rightIcon || showSecureToggle) && styles.inputWithRightIcon,
    inputStyle,
  ];

  return (
    <View style={containerStyles}>
      {label && <Text style={styles.label}>{label}</Text>}
      
      <View style={inputContainerStyles}>
        {leftIcon && (
          <Feather
            name={leftIcon}
            size={20}
            color={isFocused ? Colors.primary : Colors.textSecondary}
            style={styles.leftIcon}
          />
        )}
        
        <TextInput
          style={textInputStyles}
          secureTextEntry={isSecure}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholderTextColor={Colors.textMuted}
          {...props}
        />
        
        {showSecureToggle && (
          <TouchableOpacity
            onPress={() => setIsSecureTextVisible(!isSecureTextVisible)}
            style={styles.rightIcon}
          >
            <Feather
              name={isSecureTextVisible ? 'eye-off' : 'eye'}
              size={20}
              color={Colors.textSecondary}
            />
          </TouchableOpacity>
        )}
        
        {rightIcon && !showSecureToggle && (
          <TouchableOpacity onPress={onRightIconPress} style={styles.rightIcon}>
            <Feather
              name={rightIcon}
              size={20}
              color={isFocused ? Colors.primary : Colors.textSecondary}
            />
          </TouchableOpacity>
        )}
      </View>
      
      {error && <Text style={styles.errorText}>{error}</Text>}
      {helperText && !error && <Text style={styles.helperText}>{helperText}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Sizes.md,
  },
  
  label: {
    fontSize: Sizes.fontSize.md,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Sizes.sm,
  },
  
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Sizes.borderRadius.md,
    paddingHorizontal: Sizes.md,
    minHeight: 50,
  },
  
  inputContainerFocused: {
    borderColor: Colors.primary,
    elevation: 2,
    shadowColor: Colors.primary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  
  inputContainerError: {
    borderColor: Colors.error,
  },
  
  input: {
    flex: 1,
    fontSize: Sizes.fontSize.md,
    color: Colors.text,
    paddingVertical: Sizes.sm,
  },
  
  inputWithLeftIcon: {
    marginLeft: Sizes.sm,
  },
  
  inputWithRightIcon: {
    marginRight: Sizes.sm,
  },
  
  leftIcon: {
    marginRight: Sizes.xs,
  },
  
  rightIcon: {
    padding: Sizes.xs,
    marginLeft: Sizes.xs,
  },
  
  errorText: {
    fontSize: Sizes.fontSize.sm,
    color: Colors.error,
    marginTop: Sizes.xs,
    marginLeft: Sizes.xs,
  },
  
  helperText: {
    fontSize: Sizes.fontSize.sm,
    color: Colors.textSecondary,
    marginTop: Sizes.xs,
    marginLeft: Sizes.xs,
  },
});