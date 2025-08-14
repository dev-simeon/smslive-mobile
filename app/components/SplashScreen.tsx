import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Colors } from '../../src/constants/Colors';
import { Sizes } from '../../src/constants/Sizes';

const { width, height } = Dimensions.get('window');

interface SplashScreenProps {
  onFinish: () => void;
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  // Animation values
  const logoScale = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoRotation = useRef(new Animated.Value(0)).current;
  const titleTranslateY = useRef(new Animated.Value(30)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const taglineTranslateY = useRef(new Animated.Value(20)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const pulseAnimation = useRef(new Animated.Value(1)).current;
  const shimmerAnimation = useRef(new Animated.Value(-1)).current;

  useEffect(() => {
    // Create sophisticated animation sequence
    const animationSequence = Animated.sequence([
      // Logo entrance with scale, rotation and fade
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(logoRotation, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
      
      // Title slides up with fade
      Animated.parallel([
        Animated.spring(titleTranslateY, {
          toValue: 0,
          tension: 80,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
      
      // Tagline slides up with fade
      Animated.parallel([
        Animated.spring(taglineTranslateY, {
          toValue: 0,
          tension: 80,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(taglineOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    ]);

    // Continuous pulse effect for logo
    const pulseEffect = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnimation, {
          toValue: 1.08,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnimation, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    );

    // Shimmer effect for premium feel
    const shimmerEffect = Animated.loop(
      Animated.timing(shimmerAnimation, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      })
    );

    // Start animations
    animationSequence.start();
    
    setTimeout(() => {
      pulseEffect.start();
      shimmerEffect.start();
    }, 1200);

    // Extended splash duration for premium feel
    const timer = setTimeout(() => {
      onFinish();
    }, 4000);

    return () => {
      clearTimeout(timer);
      pulseEffect.stop();
      shimmerEffect.stop();
    };
  }, [logoOpacity, logoScale, logoRotation, titleTranslateY, titleOpacity, taglineTranslateY, taglineOpacity, pulseAnimation, shimmerAnimation, onFinish]);

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      <LinearGradient
        colors={Colors.gradientPrimary}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Background Pattern */}
        <View style={styles.backgroundPattern}>
          {[...Array(20)].map((_, index) => (
            <View
              key={index}
              style={[
                styles.patternDot,
                {
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  opacity: 0.1,
                },
              ]}
            />
          ))}
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          {/* Logo Container */}
          <Animated.View
            style={[
              styles.logoContainer,
              {
                transform: [
                  { scale: logoScale },
                  { scale: pulseAnimation },
                ],
                opacity: logoOpacity,
              },
            ]}
          >
            {/* SMSLive247 Logo */}
            <View style={styles.logoWrapper}>
              <Animated.Image
                source={require('../../assets/images/smslive-logo.jpeg')}
                style={[
                  styles.logo,
                  {
                    transform: [
                      {
                        rotate: logoRotation.interpolate({
                          inputRange: [0, 1],
                          outputRange: ['0deg', '360deg'],
                        }),
                      },
                    ],
                  },
                ]}
                resizeMode="contain"
              />
              {/* Premium shine effect */}
              <Animated.View
                style={[
                  styles.logoShine,
                  {
                    opacity: shimmerAnimation.interpolate({
                      inputRange: [-1, 0, 1],
                      outputRange: [0, 0.8, 0],
                    }),
                    transform: [
                      {
                        translateX: shimmerAnimation.interpolate({
                          inputRange: [-1, 1],
                          outputRange: [-100, 100],
                        }),
                      },
                    ],
                  },
                ]}
              />
            </View>
          </Animated.View>

          {/* App Title */}
          <Animated.View 
            style={[
              styles.titleContainer, 
              { 
                opacity: titleOpacity,
                transform: [{ translateY: titleTranslateY }],
              }
            ]}
          >
            <Text style={styles.title}>SMSLive247</Text>
            <View style={styles.titleUnderline} />
          </Animated.View>

          {/* Tagline */}
          <Animated.View 
            style={[
              styles.taglineContainer, 
              { 
                opacity: taglineOpacity,
                transform: [{ translateY: taglineTranslateY }],
              }
            ]}
          >
            <Text style={styles.tagline}>Nigeria&apos;s #1 SMS Platform</Text>
            <Text style={styles.subtitle}>Send SMS That Actually Reach Your Customers</Text>
            {/* Premium badge */}
            <View style={styles.premiumBadge}>
              <Text style={styles.premiumText}>✨ PREMIUM SMS DELIVERY</Text>
            </View>
          </Animated.View>

          {/* Loading Indicator */}
          <View style={styles.loadingContainer}>
            <View style={styles.loadingBar}>
              <Animated.View style={[styles.loadingProgress, { opacity: taglineOpacity }]} />
            </View>
          </View>
        </View>

        {/* Footer */}
        <Animated.View style={[styles.footer, { opacity: taglineOpacity }]}>
          <Text style={styles.footerText}>Powered by SMSLive247</Text>
        </Animated.View>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width,
    height,
  },
  backgroundPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
    pointerEvents: 'none',
  },
  patternDot: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.textLight,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Sizes.xl,
  },
  logoContainer: {
    marginBottom: Sizes.xxl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 20,
    elevation: 8,
    // Premium shadow for the logo
    ...(Platform.OS === 'web' ? {
      boxShadow: '0px 8px 32px rgba(0, 123, 255, 0.3)',
    } : {}),
  },
  logoShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    transform: [{ skewX: '-20deg' }],
  },
  titleContainer: {
    marginBottom: Sizes.lg,
    alignItems: 'center',
  },
  title: {
    fontSize: 52,
    fontWeight: '900',
    color: Colors.textLight,
    textAlign: 'center',
    letterSpacing: -2,
    ...(Platform.OS === 'web' ? {
      textShadow: '0px 2px 4px rgba(0, 0, 0, 0.3)',
    } : {
      textShadowColor: 'rgba(0, 0, 0, 0.3)',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    }),
  },
  titleUnderline: {
    width: 60,
    height: 4,
    backgroundColor: Colors.accent,
    borderRadius: 2,
    marginTop: Sizes.sm,
  },
  taglineContainer: {
    alignItems: 'center',
    marginBottom: Sizes.xxxl,
  },
  tagline: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textLight,
    textAlign: 'center',
    marginBottom: Sizes.sm,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  subtitle: {
    fontSize: 18,
    color: Colors.textLight,
    opacity: 0.95,
    textAlign: 'center',
    marginBottom: Sizes.lg,
    fontWeight: '500',
    lineHeight: 24,
  },
  premiumBadge: {
    backgroundColor: Colors.accent,
    paddingHorizontal: Sizes.lg,
    paddingVertical: Sizes.sm,
    borderRadius: Sizes.borderRadius.round,
    elevation: 4,
    ...(Platform.OS === 'web' ? {
      boxShadow: '0px 4px 16px rgba(255, 69, 0, 0.3)',
    } : {}),
  },
  premiumText: {
    color: Colors.textLight,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
  },
  loadingContainer: {
    width: '70%',
    alignItems: 'center',
    marginTop: Sizes.lg,
  },
  loadingBar: {
    width: '100%',
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  loadingProgress: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: 4,
    elevation: 2,
    ...(Platform.OS === 'web' ? {
      boxShadow: '0px 2px 8px rgba(255, 69, 0, 0.4)',
    } : {}),
  },
  footer: {
    paddingBottom: Sizes.xxl,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 16,
    color: Colors.textLight,
    opacity: 0.9,
    fontWeight: '600',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});