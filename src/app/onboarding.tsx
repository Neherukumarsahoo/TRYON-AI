import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { User, Shirt, Sparkles, ArrowRight } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();

  const handleNext = () => {
    // Navigate to main home tabs
    router.replace('/auth' as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a12" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <Image
            source={require('@/assets/images/logo.png')}
            style={styles.headerLogo}
            resizeMode="contain"
          />
        </View>
        <TouchableOpacity onPress={handleNext} activeOpacity={0.7}>
          <Text style={styles.skipText}>SKIP</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Hero Illustration Card */}
        <View style={styles.heroWrapper}>
          <View style={styles.heroBlur} />
          <View style={styles.heroCard}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80',
              }}
              style={styles.heroImage}
              resizeMode="cover"
            />
            <View style={styles.heroGradient} />
          </View>
        </View>

        {/* Typography */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>
            See Yourself in{'\n'}
            <Text style={styles.highlightText}>Any Style</Text>
          </Text>
          <Text style={styles.subtitle}>
            Upload your photo, choose an outfit, and let AI create your new look.
          </Text>
        </View>

        {/* Bento Steps List */}
        <View style={styles.stepsContainer}>
          {/* Step 1 */}
          <View style={styles.stepCard}>
            <View style={[styles.iconCircle, { borderColor: 'rgba(255, 45, 120, 0.3)' }]}>
              <User size={20} color="#ff2d78" />
            </View>
            <View style={styles.stepTextWrapper}>
              <Text style={styles.stepTitle}>Upload Your Photo</Text>
              <Text style={styles.stepDesc}>Start with a base image.</Text>
            </View>
          </View>

          {/* Step 2 */}
          <View style={styles.stepCard}>
            <View style={[styles.iconCircle, { borderColor: 'rgba(0, 255, 204, 0.3)' }]}>
              <Shirt size={20} color="#00ffcc" />
            </View>
            <View style={styles.stepTextWrapper}>
              <Text style={styles.stepTitle}>Choose Your Style</Text>
              <Text style={styles.stepDesc}>Pick from latest trends.</Text>
            </View>
          </View>

          {/* Step 3 */}
          <View style={styles.stepCard}>
            <View style={[styles.iconCircle, { borderColor: 'rgba(255, 224, 74, 0.3)' }]}>
              <Sparkles size={20} color="#ffe04a" />
            </View>
            <View style={styles.stepTextWrapper}>
              <Text style={styles.stepTitle}>See Your New Look</Text>
              <Text style={styles.stepDesc}>Instant AI transformation.</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Footer Actions */}
      <View style={styles.footer}>
        {/* Progress Indicators */}
        <View style={styles.progressRow}>
          <View style={styles.activeDot} />
          <View style={styles.inactiveDot} />
          <View style={styles.inactiveDot} />
        </View>

        {/* CTA Button */}
        <TouchableOpacity style={styles.ctaButton} onPress={handleNext} activeOpacity={0.85}>
          <Text style={styles.ctaText}>Get Started</Text>
          <View style={styles.arrowBadge}>
            <ArrowRight size={20} color="#ff2d78" />
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a12',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 30) + 12 : 24,
    paddingBottom: 14,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLogo: {
    width: 44,
    height: 44,
  },
  skipText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#00ffcc',
    letterSpacing: 2,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    alignItems: 'center',
  },
  heroWrapper: {
    width: '100%',
    aspectRatio: 4 / 4.8,
    position: 'relative',
    marginVertical: 16,
  },
  heroBlur: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 45, 120, 0.12)',
    borderRadius: 24,
  },
  heroCard: {
    width: '100%',
    height: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.35)',
    backgroundColor: '#111118',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: 'rgba(10, 10, 18, 0.5)',
  },
  textContainer: {
    alignItems: 'center',
    marginVertical: 12,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#e8e0f0',
    textAlign: 'center',
    lineHeight: 38,
  },
  highlightText: {
    color: '#ff2d78',
  },
  subtitle: {
    fontSize: 14,
    color: '#a098b0',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  stepsContainer: {
    width: '100%',
    marginTop: 20,
    gap: 12,
  },
  stepCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(20, 20, 34, 0.75)',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(48, 40, 64, 0.6)',
    gap: 14,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#28283e',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  stepTextWrapper: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#e8e0f0',
  },
  stepDesc: {
    fontSize: 12,
    color: '#a098b0',
    marginTop: 2,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    alignItems: 'center',
    gap: 20,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  activeDot: {
    width: 32,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ff2d78',
  },
  inactiveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1e1e30',
  },
  ctaButton: {
    width: '100%',
    backgroundColor: '#141422',
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.5)',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ctaText: {
    fontSize: 17,
    fontWeight: '800',
    color: '#e8e0f0',
  },
  arrowBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 45, 120, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
