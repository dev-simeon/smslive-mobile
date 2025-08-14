import { Redirect } from 'expo-router';
import React, { useState } from 'react';
import { useAuth } from '../lib/AuthContext';
import SplashScreen from './components/SplashScreen';

export default function Index() {
  const [showSplash, setShowSplash] = useState(true);
  const { isAuthenticated, loading } = useAuth();

  const handleSplashFinish = () => {
    setShowSplash(false);
  };

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  // Don't show anything while auth is loading
  if (loading) {
    return null;
  }

  // Redirect based on authentication status
  if (isAuthenticated) {
    return <Redirect href="/(tabs)/dashboard" />;
  } else {
    return <Redirect href="/(auth)/login" />;
  }
}
