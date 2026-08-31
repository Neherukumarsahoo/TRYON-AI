import React, { useState, useEffect } from 'react';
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
  ActivityIndicator,
  Share,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft,
  MoreVertical,
  Sparkles,
  Sliders,
  ZoomIn,
  Shirt,
  Heart,
  Share2,
  ArrowRight,
} from 'lucide-react-native';
import { BottomNavMenu } from '@/components/BottomNavMenu';

export default function ResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const garmentTitle = (params.garmentTitle as string) || 'Classic White Shirt';

  const [isLoading, setIsLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [showCompare, setShowCompare] = useState(false);

  // Default AI generated image result
  const resultImage =
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1000&auto=format&fit=crop&q=80';
  const originalUserPhoto =
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1000&auto=format&fit=crop&q=80';

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out my new look with TRYON AI! ${resultImage}`,
      });
    } catch (error) {
      console.log('Share error:', error);
    }
  };

  const handleTryAnother = () => {
    router.push('/(tabs)/tryon');
  };

  const handleExploreOutfits = () => {
    router.push('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a12" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn} activeOpacity={0.7}>
          <ArrowLeft size={22} color="#a098b0" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Your New Look <Text style={styles.sparkleText}>✨</Text>
        </Text>

        <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7}>
          <MoreVertical size={20} color="#a098b0" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Background Radial Glow */}
        <View style={styles.ambientGlow} />

        {/* Hero Result Card */}
        <View style={styles.heroCard}>
          {isLoading ? (
            <View style={styles.loadingWrapper}>
              <ActivityIndicator size="large" color="#ff2d78" />
              <Text style={styles.loadingText}>RENDERING AI TRY-ON...</Text>
            </View>
          ) : (
            <View style={styles.resultWrapper}>
              <Image
                source={{ uri: showCompare ? originalUserPhoto : resultImage }}
                style={styles.resultImage}
                resizeMode="cover"
              />

              {/* AI Badge Top Left */}
              <View style={styles.aiBadge}>
                <Sparkles size={12} color="#00ffcc" />
                <Text style={styles.aiBadgeText}>AI GENERATED</Text>
              </View>

              {/* Image Floating Action Buttons Bottom Right */}
              <View style={styles.floatingActions}>
                <TouchableOpacity
                  style={[styles.floatingBtn, showCompare && styles.floatingBtnActive]}
                  onPress={() => setShowCompare(!showCompare)}
                  activeOpacity={0.8}
                >
                  <Sliders size={18} color={showCompare ? '#ff2d78' : '#e8e0f0'} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.floatingBtn} activeOpacity={0.8}>
                  <ZoomIn size={18} color="#e8e0f0" />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* Details Title */}
        <View style={styles.detailsContainer}>
          <Text style={styles.garmentTitle}>{garmentTitle}</Text>
          <Text style={styles.garmentSubtitle}>
            Your AI virtual try-on is ready. Looking sharp.
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsSection}>
          {/* Primary CTA */}
          <TouchableOpacity
            style={styles.primaryCtaBtn}
            onPress={handleTryAnother}
            activeOpacity={0.85}
          >
            <Shirt size={20} color="#ff2d78" />
            <Text style={styles.primaryCtaText}>Try Another Outfit</Text>
          </TouchableOpacity>

          {/* Secondary Actions Grid */}
          <View style={styles.secondaryGrid}>
            <TouchableOpacity
              style={[styles.secondaryBtn, isSaved && styles.savedBtn]}
              onPress={() => setIsSaved(!isSaved)}
              activeOpacity={0.8}
            >
              <Heart
                size={18}
                color={isSaved ? '#00ffcc' : '#e8e0f0'}
                fill={isSaved ? '#00ffcc' : 'none'}
              />
              <Text style={[styles.secondaryBtnText, isSaved && { color: '#00ffcc' }]}>
                {isSaved ? 'Saved Look' : 'Save Look'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryBtn} onPress={handleShare} activeOpacity={0.8}>
              <Share2 size={18} color="#e8e0f0" />
              <Text style={styles.secondaryBtnText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Upsell Card */}
        <View style={styles.upsellCard}>
          <Text style={styles.upsellTitle}>Want to explore more styles?</Text>
          <Text style={styles.upsellSub}>Discover trending outfits tailored for you.</Text>

          <TouchableOpacity
            style={styles.exploreBtn}
            onPress={handleExploreOutfits}
            activeOpacity={0.7}
          >
            <Text style={styles.exploreBtnText}>EXPLORE OUTFITS</Text>
            <ArrowRight size={14} color="#00ffcc" />
          </TouchableOpacity>
        </View>
      </ScrollView>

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
    borderBottomColor: 'rgba(48, 40, 64, 0.3)',
    backgroundColor: 'rgba(10, 10, 18, 0.8)',
  },
  headerBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#e8e0f0',
  },
  sparkleText: {
    color: '#ff2d78',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 100,
    position: 'relative',
  },
  ambientGlow: {
    position: 'absolute',
    top: 60,
    alignSelf: 'center',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255, 45, 120, 0.15)',
  },
  heroCard: {
    width: '100%',
    aspectRatio: 2 / 2.8,
    borderRadius: 24,
    backgroundColor: '#1e1e30',
    borderWidth: 1,
    borderColor: 'rgba(48, 40, 64, 0.4)',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  loadingWrapper: {
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#ff2d78',
    letterSpacing: 1.5,
  },
  resultWrapper: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  resultImage: {
    width: '100%',
    height: '100%',
  },
  aiBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 10, 18, 0.75)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(48, 40, 64, 0.5)',
    gap: 6,
  },
  aiBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#00ffcc',
    letterSpacing: 1,
  },
  floatingActions: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    gap: 10,
  },
  floatingBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(10, 10, 18, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(48, 40, 64, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatingBtnActive: {
    borderColor: '#ff2d78',
    backgroundColor: 'rgba(255, 45, 120, 0.15)',
  },
  detailsContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  garmentTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#e8e0f0',
    marginBottom: 6,
  },
  garmentSubtitle: {
    fontSize: 14,
    color: '#a098b0',
    textAlign: 'center',
  },
  actionsSection: {
    gap: 12,
    marginBottom: 24,
  },
  primaryCtaBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#141422',
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.6)',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 10,
  },
  primaryCtaText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#ff2d78',
  },
  secondaryGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1e1e30',
    borderWidth: 1,
    borderColor: 'rgba(48, 40, 64, 0.4)',
    paddingVertical: 14,
    borderRadius: 16,
    gap: 8,
  },
  savedBtn: {
    borderColor: '#00ffcc',
    backgroundColor: 'rgba(0, 255, 204, 0.1)',
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e8e0f0',
  },
  upsellCard: {
    backgroundColor: '#111118',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(48, 40, 64, 0.3)',
    alignItems: 'center',
  },
  upsellTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#e8e0f0',
    marginBottom: 4,
  },
  upsellSub: {
    fontSize: 13,
    color: '#a098b0',
    textAlign: 'center',
    marginBottom: 16,
  },
  exploreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  exploreBtnText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#00ffcc',
    letterSpacing: 1,
  },
});
