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
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  Zap,
  RefreshCw,
  Lock,
} from 'lucide-react-native';
import { BottomNavMenu } from '@/components/BottomNavMenu';

export default function ReviewScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  const userPhoto = (params.userPhoto as string) || 
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80';
  const garmentImage = (params.garmentImage as string) || 
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80';
  const garmentTitle = (params.garmentTitle as string) || 'Selected Outfit';

  const handleGenerateLook = () => {
    // Navigate to Step 3 result rendering page
    router.push({
      pathname: '/processing' as any,
      params: { userPhoto, garmentImage, garmentTitle },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a12" />

      {/* Top Navigation Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerBtn}
          activeOpacity={0.7}
        >
          <ArrowLeft size={22} color="#ff2d78" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          TRYON <Text style={styles.pinkText}>AI</Text>
        </Text>

        <View style={{ width: 28 }} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Progress Stepper */}
        <View style={styles.stepperContainer}>
          <View style={styles.stepperItem}>
            <View style={styles.completedBadge}>
              <Check size={14} color="#00ffcc" />
            </View>
            <Text style={styles.completedStepText}>PHOTO</Text>
          </View>

          <View style={styles.stepperLineCompleted} />

          <View style={styles.stepperItem}>
            <View style={styles.completedBadge}>
              <Check size={14} color="#00ffcc" />
            </View>
            <Text style={styles.completedStepText}>OUTFIT</Text>
          </View>

          <View style={styles.stepperLineActive} />

          <View style={styles.stepperItem}>
            <View style={styles.activeBadge}>
              <Sparkles size={14} color="#ff2d78" />
            </View>
            <Text style={styles.activeStepText}>GENERATE</Text>
          </View>
        </View>

        {/* Headline */}
        <View style={styles.headlineContainer}>
          <Text style={styles.headlineTitle}>
            Ready to Try It On? <Text style={styles.pinkText}>✨</Text>
          </Text>
          <Text style={styles.headlineSub}>
            Review your photo and selected outfit before AI creates your new look.
          </Text>
        </View>

        {/* Side-by-Side Comparison Cards */}
        <View style={styles.comparisonSection}>
          {/* Photo Card */}
          <View style={styles.card}>
            <View style={styles.imageWrapper}>
              <Image source={{ uri: userPhoto }} style={styles.cardImage} resizeMode="cover" />
              <View style={styles.imageOverlay}>
                <Text style={styles.cardTag}>SOURCE INPUT</Text>
                <Text style={styles.cardLabel}>Your Photo</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.changeBtn}
              onPress={() => router.push('/upload')}
              activeOpacity={0.8}
            >
              <RefreshCw size={14} color="#a098b0" />
              <Text style={styles.changeBtnText}>CHANGE</Text>
            </TouchableOpacity>
          </View>

          {/* Connector Arrow */}
          <View style={styles.connectorContainer}>
            <ArrowRight size={28} color="#ff2d78" />
          </View>

          {/* Outfit Card */}
          <View style={styles.card}>
            <View style={styles.imageWrapper}>
              <Image source={{ uri: garmentImage }} style={styles.cardImage} resizeMode="cover" />
              <View style={styles.imageOverlay}>
                <Text style={styles.cardTag}>TARGET STYLE</Text>
                <Text style={styles.cardLabel}>{garmentTitle}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.changeBtn}
              onPress={() => router.push('/select-style')}
              activeOpacity={0.8}
            >
              <RefreshCw size={14} color="#a098b0" />
              <Text style={styles.changeBtnText}>CHANGE</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* AI Info Card */}
        <View style={styles.infoCard}>
          <Sparkles size={24} color="#ff2d78" />
          <View style={styles.infoTextWrapper}>
            <Text style={styles.infoTitle}>AI Virtual Try-On</Text>
            <Text style={styles.infoSub}>
              Our neural engine will map the garment's texture, lighting, and drape onto your photo to create a photorealistic simulation.
            </Text>
          </View>
        </View>

        {/* Preferences */}
        <View style={styles.preferencesSection}>
          <Text style={styles.prefHeading}>GENERATION PREFERENCES</Text>
          <View style={styles.prefCard}>
            <Text style={styles.prefLabel}>Pose Preservation</Text>
            <View style={styles.prefBadge}>
              <Text style={styles.prefBadgeText}>STRICT MATCH</Text>
              <Lock size={12} color="#00ffcc" />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.generateBtn}
          onPress={handleGenerateLook}
          activeOpacity={0.85}
        >
          <Zap size={20} color="#ff2d78" />
          <Text style={styles.generateBtnText}>GENERATE MY LOOK</Text>
        </TouchableOpacity>
        <Text style={styles.timingText}>
          GENERATION MAY TAKE APPROX 15-30 SECONDS
        </Text>
      </View>

      {/* Shared Bottom Navigation Menu */}
      <BottomNavMenu activeTab="tryon" />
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
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 30) + 14 : 24,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 45, 120, 0.3)',
    backgroundColor: 'rgba(15, 15, 26, 0.8)',
  },
  headerBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#e8e0f0',
    letterSpacing: -0.5,
  },
  pinkText: {
    color: '#ff2d78',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 130,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },
  stepperItem: {
    alignItems: 'center',
    gap: 4,
  },
  completedBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(0, 255, 204, 0.15)',
    borderWidth: 1,
    borderColor: '#00ffcc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedStepText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#00ffcc',
  },
  stepperLineCompleted: {
    flex: 1,
    height: 1,
    backgroundColor: '#00ffcc',
    marginHorizontal: 8,
    opacity: 0.5,
  },
  stepperLineActive: {
    flex: 1,
    height: 1,
    backgroundColor: '#ff2d78',
    marginHorizontal: 8,
    opacity: 0.5,
  },
  activeBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255, 45, 120, 0.15)',
    borderWidth: 1,
    borderColor: '#ff2d78',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeStepText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#ff2d78',
  },
  headlineContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  headlineTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#e8e0f0',
    marginBottom: 6,
  },
  headlineSub: {
    fontSize: 13,
    color: '#a098b0',
    textAlign: 'center',
    maxWidth: 300,
    lineHeight: 18,
  },
  comparisonSection: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 16,
    marginVertical: 12,
  },
  card: {
    width: '100%',
    backgroundColor: '#141422',
    borderRadius: 20,
    padding: 10,
    borderWidth: 1,
    borderColor: 'rgba(48, 40, 64, 0.6)',
  },
  imageWrapper: {
    width: '100%',
    aspectRatio: 3 / 3.8,
    borderRadius: 14,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#0f0f1a',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: 'rgba(10, 10, 18, 0.75)',
  },
  cardTag: {
    fontSize: 9,
    fontWeight: '800',
    color: '#a098b0',
    letterSpacing: 1,
  },
  cardLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#e8e0f0',
    marginTop: 2,
  },
  changeBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1e1e30',
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 10,
    gap: 6,
  },
  changeBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#a098b0',
    letterSpacing: 1,
  },
  connectorContainer: {
    transform: [{ rotate: '90deg' }],
    marginVertical: 4,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#141422',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.3)',
    gap: 14,
    marginVertical: 12,
  },
  infoTextWrapper: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#e8e0f0',
    marginBottom: 4,
  },
  infoSub: {
    fontSize: 12,
    color: '#a098b0',
    lineHeight: 18,
  },
  preferencesSection: {
    marginTop: 8,
  },
  prefHeading: {
    fontSize: 10,
    fontWeight: '800',
    color: '#a098b0',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  prefCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#141422',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#302840',
  },
  prefLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e8e0f0',
  },
  prefBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 255, 204, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 204, 0.3)',
    gap: 6,
  },
  prefBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#00ffcc',
    letterSpacing: 1,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
    marginBottom: Platform.OS === 'ios' ? 75 : 62,
    backgroundColor: '#0a0a12',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 45, 120, 0.3)',
    alignItems: 'center',
    gap: 8,
  },
  generateBtn: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#141422',
    borderWidth: 1,
    borderColor: '#ff2d78',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 10,
  },
  generateBtnText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#ff2d78',
    letterSpacing: 1,
  },
  timingText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#a098b0',
    letterSpacing: 1,
  },
});
