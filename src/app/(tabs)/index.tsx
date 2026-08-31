import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Bell, Camera, Sparkles, ArrowRight } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();

  const categories = [
    { id: 'tops', name: 'Tops', emoji: '👕' },
    { id: 'jackets', name: 'Jackets', emoji: '🧥' },
    { id: 'bottoms', name: 'Bottoms', emoji: '👖' },
    { id: 'dresses', name: 'Dresses', emoji: '👗' },
  ];

  const handleTryOnPress = () => {
    router.push('/(tabs)/tryon');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />

      {/* Top Navigation Header */}
      <View style={styles.header}>
        {/* Leading Avatar */}
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>R</Text>
        </View>

        {/* Headline / Brand */}
        <Text style={styles.headerTitle}>
          TRYON <Text style={styles.headerTitlePink}>AI</Text>
        </Text>

        {/* Trailing Notification Icon */}
        <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
          <Bell size={18} color="#a098b0" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={styles.heroContainer}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1000&auto=format&fit=crop&q=80',
            }}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.heroOverlay} />

          {/* Hero Content */}
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>
              Ready for a{'\n'}
              <Text style={styles.heroTitlePink}>New Look?</Text>
            </Text>

            <TouchableOpacity
              style={styles.heroCtaBtn}
              onPress={handleTryOnPress}
              activeOpacity={0.85}
            >
              <Sparkles size={18} color="#ff2d78" />
              <Text style={styles.heroCtaText}>Try On Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.mainPadding}>
          {/* Explore Styles */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Explore Styles</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.categoryCard}
                onPress={() => router.push('/outfits' as any)}
                activeOpacity={0.8}
              >
                <View style={styles.categoryIconCircle}>
                  <Text style={styles.categoryEmoji}>{item.emoji}</Text>
                </View>
                <Text style={styles.categoryName}>{item.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Recent Looks */}
          <View style={styles.sectionHeaderBetween}>
            <Text style={styles.sectionTitle}>Recent Looks</Text>
            <TouchableOpacity activeOpacity={0.7} onPress={() => router.push('/(tabs)/mylooks')}>
              <Text style={styles.viewAllText}>View All →</Text>
            </TouchableOpacity>
          </View>

          {/* Empty State Card */}
          <TouchableOpacity
            style={styles.emptyStateCard}
            onPress={handleTryOnPress}
            activeOpacity={0.8}
          >
            <View style={styles.cameraIconCircle}>
              <Camera size={26} color="#ff2d78" />
            </View>
            <Text style={styles.emptyStateTitle}>No looks yet</Text>
            <Text style={styles.emptyStateSubtitle}>
              Create your first AI masterpiece.
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 30) + 12 : 24,
    paddingBottom: 14,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(48, 40, 64, 0.3)',
    zIndex: 10,
  },
  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#141422',
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#ff2d78',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#e8e0f0',
    letterSpacing: -0.5,
  },
  headerTitlePink: {
    color: '#ff2d78',
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#141422',
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 110,
  },
  heroContainer: {
    width: '100%',
    height: 480,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  heroContent: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: '900',
    color: '#FFFFFF',
    lineHeight: 42,
  },
  heroTitlePink: {
    color: '#ff2d78',
  },
  heroCtaBtn: {
    marginTop: 20,
    backgroundColor: 'rgba(20, 20, 34, 0.75)',
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.5)',
    paddingVertical: 14,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  heroCtaText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#ff2d78',
  },
  mainPadding: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionHeaderBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#e8e0f0',
  },
  viewAllText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#ff2d78',
  },
  categoriesScroll: {
    gap: 14,
  },
  categoryCard: {
    width: 120,
    height: 140,
    backgroundColor: 'rgba(20, 20, 34, 0.6)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  categoryIconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#28283e',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.3)',
  },
  categoryEmoji: {
    fontSize: 26,
  },
  categoryName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#a098b0',
  },
  emptyStateCard: {
    backgroundColor: 'rgba(20, 20, 34, 0.5)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.25)',
    paddingVertical: 32,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  cameraIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 45, 120, 0.08)',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(255, 45, 120, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  emptyStateTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#e8e0f0',
    marginBottom: 4,
  },
  emptyStateSubtitle: {
    fontSize: 13,
    color: 'rgba(160, 152, 176, 0.7)',
  },
});
