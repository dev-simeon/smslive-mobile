import { LinearGradient } from 'expo-linear-gradient';
import { Link, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAuth } from '../../lib/AuthContext';
import { Colors } from '../../src/constants/Colors';
import { Sizes } from '../../src/constants/Sizes';
import { SignUpForm } from '../../src/types';
import Button from '../components/Button';
import Input from '../components/Input';

export default function SignUpScreen() {
  const { signUp, loading, error, clearError } = useAuth();
  const [formData, setFormData] = useState<SignUpForm>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
  });
  const [formErrors, setFormErrors] = useState<Partial<SignUpForm>>({});
  const [acceptTerms, setAcceptTerms] = useState(false);

  const validateForm = (): boolean => {
    const errors: Partial<SignUpForm> = {};
    
    if (!formData.firstName.trim()) {
      errors.firstName = 'First name is required';
    } else if (formData.firstName.trim().length < 2) {
      errors.firstName = 'First name must be at least 2 characters';
    }
    
    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])/.test(formData.password)) {
      errors.password = 'Password must contain uppercase and lowercase letters';
    }
    
    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    
    if (formData.phone && !/^\+?[\d\s\-\(\)]{10,}$/.test(formData.phone)) {
      errors.phone = 'Please enter a valid phone number';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0 && acceptTerms;
  };

  const handleSignUp = async () => {
    clearError();
    
    if (!acceptTerms) {
      Alert.alert('Terms Required', 'Please accept the Terms of Service to continue.');
      return;
    }
    
    if (!validateForm()) return;
    
    const result = await signUp(formData);
    
    if (result.success) {
      Alert.alert(
        'Account Created! 🎉',
        'Your account has been created successfully. Please sign in to continue.',
        [
          {
            text: 'Sign In',
            onPress: () => router.push('/(auth)/login'),
          },
        ]
      );
    } else if (result.error) {
      Alert.alert('Registration Failed', result.error);
    }
  };

  const handleInputChange = (field: keyof SignUpForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear field error when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: undefined }));
    }
    clearError();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar style="light" />
      
      <LinearGradient
        colors={Colors.gradientPrimary}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Image
              source={require('../../assets/images/smslive-logo.jpeg')}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.title}>Join SMSLive247!</Text>
            <Text style={styles.subtitle}>Create your account and start sending SMS</Text>
          </View>

          {/* Sign Up Form */}
          <View style={styles.formContainer}>
            <View style={styles.form}>
              <Text style={styles.formTitle}>Create Account</Text>
              
              {error && (
                <View style={styles.errorContainer}>
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              )}
              
              <Input
                label="Full Name"
                placeholder="Enter your full name"
                value={formData.firstName}
                onChangeText={(text) => handleInputChange('firstName', text)}
                error={formErrors.firstName}
                autoCapitalize="words"
                leftIcon="user"
              />
              
              <Input
                label="Email Address"
                placeholder="Enter your email"
                value={formData.email}
                onChangeText={(text) => handleInputChange('email', text)}
                error={formErrors.email}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                leftIcon="mail"
              />
              
              <Input
                label="Phone Number (Optional)"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChangeText={(text) => handleInputChange('phone', text)}
                error={formErrors.phone}
                keyboardType="phone-pad"
                leftIcon="phone"
                helperText="We'll use this for SMS notifications"
              />
              
              <Input
                label="Password"
                placeholder="Create a strong password"
                value={formData.password}
                onChangeText={(text) => handleInputChange('password', text)}
                error={formErrors.password}
                secureTextEntry
                leftIcon="lock"
                helperText="Must contain uppercase, lowercase letters and be 6+ characters"
              />
              
              <Input
                label="Confirm Password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChangeText={(text) => handleInputChange('confirmPassword', text)}
                error={formErrors.confirmPassword}
                secureTextEntry
                leftIcon="lock"
              />
              
              {/* Terms Checkbox */}
              <TouchableOpacity
                style={styles.termsContainer}
                onPress={() => setAcceptTerms(!acceptTerms)}
              >
                <View style={[styles.checkbox, acceptTerms && styles.checkboxChecked]}>
                  {acceptTerms && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.termsText}>
                  I agree to the{' '}
                  <Text style={styles.termsLink}>Terms of Service</Text>
                  {' '}and{' '}
                  <Text style={styles.termsLink}>Privacy Policy</Text>
                </Text>
              </TouchableOpacity>
              
              <Button
                title="Create Account"
                onPress={handleSignUp}
                loading={loading}
                size="large"
                style={styles.signupButton}
                disabled={!acceptTerms}
              />
            </View>
            
            {/* Sign In Link */}
            <View style={styles.signinContainer}>
              <Text style={styles.signinText}>
                Already have an account?{' '}
                <Link href="/(auth)/login" asChild>
                  <TouchableOpacity>
                    <Text style={styles.signinLink}>Sign In</Text>
                  </TouchableOpacity>
                </Link>
              </Text>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: Sizes.xl,
    paddingTop: Sizes.xxxl,
  },
  header: {
    alignItems: 'center',
    marginBottom: Sizes.xxl,
  },
  logo: {
    width: 70,
    height: 70,
    borderRadius: 14,
    marginBottom: Sizes.lg,
    elevation: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: Sizes.sm,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textLight,
    textAlign: 'center',
    opacity: 0.9,
    fontWeight: '500',
  },
  formContainer: {
    flex: 1,
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  form: {
    backgroundColor: Colors.background,
    borderRadius: Sizes.borderRadius.xl,
    padding: Sizes.xl,
    elevation: 8,
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    marginBottom: Sizes.lg,
  },
  formTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Sizes.lg,
  },
  errorContainer: {
    backgroundColor: `${Colors.error}15`,
    borderColor: Colors.error,
    borderWidth: 1,
    borderRadius: Sizes.borderRadius.md,
    padding: Sizes.md,
    marginBottom: Sizes.md,
  },
  errorText: {
    color: Colors.error,
    fontSize: Sizes.fontSize.md,
    fontWeight: '500',
    textAlign: 'center',
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Sizes.lg,
    marginTop: Sizes.sm,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: Colors.border,
    borderRadius: 4,
    marginRight: Sizes.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  checkmark: {
    color: Colors.textLight,
    fontSize: 12,
    fontWeight: 'bold',
  },
  termsText: {
    flex: 1,
    fontSize: Sizes.fontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  termsLink: {
    color: Colors.primary,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  signupButton: {
    marginTop: Sizes.md,
  },
  signinContainer: {
    alignItems: 'center',
  },
  signinText: {
    fontSize: Sizes.fontSize.md,
    color: Colors.textLight,
    textAlign: 'center',
  },
  signinLink: {
    color: Colors.accent,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});