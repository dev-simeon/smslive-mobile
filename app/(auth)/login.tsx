import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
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
import { LoginForm } from '../../src/types';
import Button from '../components/Button';
import Input from '../components/Input';

export default function LoginScreen() {
  const { login, loading, error, clearError } = useAuth();
  const [formData, setFormData] = useState<LoginForm>({
    username: '',
    password: '',
  });
  const [formErrors, setFormErrors] = useState<Partial<LoginForm>>({});

  const validateForm = (): boolean => {
    const errors: Partial<LoginForm> = {};
    
    if (!formData.username) {
      errors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      errors.username = 'Username must be at least 3 characters';
    }
    
    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLogin = async () => {
    clearError();
    
    if (!validateForm()) return;
    
    const result = await login(formData);
    
    if (!result.success && result.error) {
      Alert.alert('Login Failed', result.error);
    }
  };

  const handleInputChange = (field: keyof LoginForm, value: string) => {
    setFormData((prev: LoginForm) => ({ ...prev, [field]: value }));
    // Clear field error when user starts typing
    if (formErrors[field]) {
      setFormErrors((prev: Partial<LoginForm>) => ({ ...prev, [field]: undefined }));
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
            <Text style={styles.title}>Welcome Back!</Text>
            <Text style={styles.subtitle}>Sign in to your SMSLive247 account</Text>
          </View>

          {/* Login Form */}
          <View style={styles.formContainer}>
            <View style={styles.form}>
              <Text style={styles.formTitle}>Login</Text>
              
              {error && (
                <View style={styles.errorContainer}>
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              )}
              
              <Input
                label="Username"
                placeholder="Enter your username"
                value={formData.username}
                onChangeText={(text) => handleInputChange('username', text)}
                error={formErrors.username}
                autoCapitalize="none"
                autoCorrect={false}
                leftIcon="user"
              />
              
              <Input
                label="Password"
                placeholder="Enter your password"
                value={formData.password}
                onChangeText={(text) => handleInputChange('password', text)}
                error={formErrors.password}
                secureTextEntry
                leftIcon="lock"
              />
              
              <TouchableOpacity onPress={() => Alert.alert(
                'Forgot Password?', 
                'Please contact SMSLive247 support or use the web dashboard to reset your password.',
                [{ text: 'OK', style: 'default' }]
              )}>
                <Text style={styles.forgotPasswordText}>
                  Forgot Password?
                </Text>
              </TouchableOpacity>
              
              <Button
                title="Sign In"
                onPress={handleLogin}
                loading={loading}
                size="large"
                style={styles.loginButton}
              />
            </View>
            
            {/* Demo Info */}
            <View style={styles.demoContainer}>
              <Text style={styles.demoTitle}>🚀 SMSLive247 Login</Text>
              <Text style={styles.demoText}>
                Use your SMSLive247 dashboard credentials to login
              </Text>
              <Text style={styles.demoText}>
                Don&apos;t have an account? Visit SMSLive247.com to register
              </Text>
            </View>
            
            {/* Sign Up Link */}
            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>
                Don&apos;t have an account?{' '}
                <Link href="/(auth)/signup" asChild>
                  <TouchableOpacity>
                    <Text style={styles.signupLink}>Create Account</Text>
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
  },
  header: {
    alignItems: 'center',
    marginBottom: Sizes.xxxl,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 16,
    marginBottom: Sizes.lg,
    elevation: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: Sizes.sm,
    ...(Platform.OS === 'web' ? {
      textShadow: '0px 2px 4px rgba(0, 0, 0, 0.3)',
    } : {
      textShadowColor: 'rgba(0, 0, 0, 0.3)',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    }),
  },
  subtitle: {
    fontSize: 18,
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
    fontSize: 24,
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
  forgotPasswordText: {
    color: Colors.primary,
    fontSize: Sizes.fontSize.md,
    fontWeight: '600',
    textAlign: 'right',
    marginBottom: Sizes.lg,
    marginTop: -Sizes.sm,
  },
  loginButton: {
    marginTop: Sizes.md,
  },
  demoContainer: {
    backgroundColor: `${Colors.accent}15`,
    borderRadius: Sizes.borderRadius.md,
    padding: Sizes.lg,
    marginBottom: Sizes.lg,
    borderWidth: 1,
    borderColor: `${Colors.accent}30`,
  },
  demoTitle: {
    fontSize: Sizes.fontSize.lg,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Sizes.sm,
  },
  demoText: {
    fontSize: Sizes.fontSize.md,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Sizes.xs,
  },
  signupContainer: {
    alignItems: 'center',
  },
  signupText: {
    fontSize: Sizes.fontSize.md,
    color: Colors.textLight,
    textAlign: 'center',
  },
  signupLink: {
    color: Colors.accent,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});