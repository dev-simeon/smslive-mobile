import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { AuthState, LoginForm, SignUpForm, User } from '../src/types';
import { APIError, smsLive247API, validateToken } from './smslive247';

interface AuthContextType extends AuthState {
  login: (credentials: LoginForm) => Promise<{ success: boolean; error?: string }>;
  signUp: (userData: SignUpForm) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Secure storage keys
const TOKEN_KEY = 'smslive247_token';
const USER_KEY = 'smslive247_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    token: null,
    loading: true,
    error: null,
  });

  // Initialize auth state from secure storage
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      const token = await SecureStore.getItemAsync(TOKEN_KEY);
      const userData = await SecureStore.getItemAsync(USER_KEY);
      
      if (token && userData) {
        const user = JSON.parse(userData) as User;
        
        // Set token for service and validate it
        smsLive247API.setToken(token);
        const isValid = await validateToken(token);
        
        if (isValid) {
          setState({
            isAuthenticated: true,
            user,
            token,
            loading: false,
            error: null,
          });
        } else {
          // Token is invalid, clear storage
          await SecureStore.deleteItemAsync(TOKEN_KEY);
          await SecureStore.deleteItemAsync(USER_KEY);
          setState(prev => ({ ...prev, loading: false }));
        }
      } else {
        setState(prev => ({ ...prev, loading: false }));
      }
    } catch (error) {
      console.error('Error initializing auth:', error);
      setState(prev => ({ ...prev, loading: false }));
    }
  };

  const login = async (credentials: LoginForm): Promise<{ success: boolean; error?: string }> => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      // Call login API
      const response = await smsLive247API.login(credentials);
      
      if (response.data) {
        const { token, user: userData } = response.data;
        
        // Transform API response to match our User interface
        const user: User = {
          id: userData.id,
          email: userData.email,
          firstName: userData.firstName,
          lastName: userData.lastName,
          phone: userData.phone,
          balance: userData.balance,
          status: userData.status,
          createdAt: userData.createdAt,
          verified: userData.verified,
        };
        
        // Set token for future requests
        smsLive247API.setToken(token);
        
        // Store token and user data securely
        await SecureStore.setItemAsync(TOKEN_KEY, token);
        await SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
        
        setState({
          isAuthenticated: true,
          user,
          token,
          loading: false,
          error: null,
        });
        
        // Navigate to main app
        router.replace('/(tabs)/dashboard');
        return { success: true };
      } else {
        const errorMessage = 'Invalid credentials';
        setState(prev => ({ 
          ...prev, 
          loading: false, 
          error: errorMessage 
        }));
        return { success: false, error: errorMessage };
      }
    } catch (error) {
      let errorMessage = 'Login failed';
      
      if (error instanceof APIError) {
        if (error.status === 401) {
          errorMessage = 'Invalid username or password. Please check your credentials.';
        } else {
          errorMessage = error.message || errorMessage;
        }
      } else {
        errorMessage = 'Network error. Please try again.';
      }
      
      setState(prev => ({ 
        ...prev, 
        loading: false, 
        error: errorMessage 
      }));
      return { success: false, error: errorMessage };
    }
  };

  const signUp = async (userData: SignUpForm): Promise<{ success: boolean; error?: string }> => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      // Validate passwords match
      if (userData.password !== userData.confirmPassword) {
        const error = 'Passwords do not match';
        setState(prev => ({ ...prev, loading: false, error }));
        return { success: false, error };
      }

      // Call SMSLive247 register API
      await smsLive247API.register({
        email: userData.email,
        password: userData.password,
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
      });
      
      setState(prev => ({ ...prev, loading: false }));
      
      // Navigate to login screen with success message
      router.push('/(auth)/login');
      return { success: true };
    } catch (error) {
      let errorMessage = 'Registration failed';
      
      if (error instanceof APIError) {
        if (error.errorData.errors && error.errorData.errors.length > 0) {
          errorMessage = error.errorData.errors.map(e => e.message).join(', ');
        } else {
          errorMessage = error.message;
        }
      } else {
        errorMessage = 'Network error. Please try again.';
      }
      
      setState(prev => ({ 
        ...prev, 
        loading: false, 
        error: errorMessage 
      }));
      return { success: false, error: errorMessage };
    }
  };

  // Note: SMSLive247 API doesn't have a forgot password endpoint in v5.0
  // Users need to contact support or use their dashboard to reset passwords

  const logout = async () => {
    try {
      // Remove stored credentials
      await SecureStore.deleteItemAsync(TOKEN_KEY);
      await SecureStore.deleteItemAsync(USER_KEY);
      
      // Clear token from API service
      smsLive247API.clearToken();
      
      setState({
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
        error: null,
      });
      
      // Navigate to auth screen
      router.replace('/(auth)/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const clearError = () => {
    setState(prev => ({ ...prev, error: null }));
  };

  const value: AuthContextType = {
    ...state,
    login,
    signUp,
    logout,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

