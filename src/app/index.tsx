import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  Animated,
  StatusBar,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.92)).current;
  
  // Loading dots pulse animations
  const dot1Anim = useRef(new Animated.Value(0.3)).current;
  const dot2Anim = useRef(new Animated.Value(0.3)).current;
  const dot3Anim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    // Fade in content
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    // Pulse animation for loading dots
    const createPulse = (anim: Animated.Value, delay: number) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0.3,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      );
    };

    const pulse1 = createPulse(dot1Anim, 0);
    const pulse2 = createPulse(dot2Anim, 200);
    const pulse3 = createPulse(dot3Anim, 400);

    pulse1.start();
    pulse2.start();
    pulse3.start();

    // Timeout to navigate to onboarding
    const timer = setTimeout(() => {
      router.replace('/onboarding');
    }, 3000);

    return () => {
      clearTimeout(timer);
      pulse1.stop();
      pulse2.stop();
      pulse3.stop();
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a12" />

      {/* Ambient Radial Underglows */}
      <View style={styles.topGlow} />
      <View style={styles.centerGlow} />
      <View style={styles.bottomGlow} />

      {/* Main Content Area */}
      <View style={styles.mainContent}>
        <Animated.View
          style={[
            styles.animatedContainer,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {/* Logo Container with Neon Glow */}
          <View style={styles.logoWrapper}>
            <View style={styles.logoUnderglow} />
            <Image
              source={require('@/assets/images/logo.png')}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>

          {/* Typography */}
          <View style={styles.textWrapper}>
            <Text style={styles.headline}>
              TRYON <Text style={styles.primaryText}>AI</Text>
            </Text>

            <Text style={styles.subtitle}>
              YOUR VIRTUAL DRESSING ROOM
            </Text>
          </View>
        </Animated.View>
      </View>

      {/* Bottom Loading Dots */}
      <Animated.View style={[styles.loadingContainer, { opacity: fadeAnim }]}>
        <Animated.View style={[styles.dot, { opacity: dot1Anim, transform: [{ scale: dot1Anim }] }]} />
        <Animated.View style={[styles.dot, { opacity: dot2Anim, transform: [{ scale: dot2Anim }] }]} />
        <Animated.View style={[styles.dot, { opacity: dot3Anim, transform: [{ scale: dot3Anim }] }]} />
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a12',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  topGlow: {
    position: 'absolute',
    top: -100,
    left: width * 0.2,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(255, 45, 120, 0.08)',
  },
  centerGlow: {
    position: 'absolute',
    top: height * 0.3,
    left: width * 0.1,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: 'rgba(255, 45, 120, 0.14)',
  },
  bottomGlow: {
    position: 'absolute',
    bottom: -80,
    right: -50,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(0, 255, 204, 0.06)',
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  animatedContainer: {
    alignItems: 'center',
  },
  logoWrapper: {
    width: 220,
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginBottom: 32,
  },
  logoUnderglow: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#ff2d78',
    opacity: 0.3,
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  textWrapper: {
    alignItems: 'center',
  },
  headline: {
    fontSize: 48,
    fontWeight: '900',
    color: '#e8e0f0',
    letterSpacing: -1,
    marginBottom: 10,
    textAlign: 'center',
  },
  primaryText: {
    color: '#ff2d78',
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#00ffcc',
    letterSpacing: 4,
    opacity: 0.9,
    textAlign: 'center',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 48,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ff2d78',
  },
});
