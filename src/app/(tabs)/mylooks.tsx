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
import { SlidersHorizontal, Sparkles, Download } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function MyLooksScreen() {
  const router = useRouter();
  const savedLooks = [
    {
      id: 'look-1',
      title: 'Classic White',
      category: 'OFFICE READY',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 'look-2',
      title: 'Midnight Style',
      category: 'EVENING WEAR',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 'look-3',
      title: 'Ocean Look',
      category: 'CASUAL RESORT',
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 'look-4',
      title: 'Weekend Fit',
      category: 'STREETWEAR',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop&q=80',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a12" />

      {/* Top Header Bar */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <Sparkles size={22} color="#ff2d78" />
          <Text style={styles.headerBrand}>
            TRYON <Text style={styles.pinkText}>AI</Text>
          </Text>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconCircle} activeOpacity={0.7}>
            <SlidersHorizontal size={18} color="#a098b0" />
          </TouchableOpacity>

          <View style={styles.avatarContainer}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
              }}
              style={styles.avatarImage}
            />
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Headline */}
        <View style={styles.headlineContainer}>
          <Text style={styles.title}>My Looks</Text>
          <Text style={styles.subtitle}>Your AI-generated style collection</Text>
        </View>

        {/* 2-Column Grid */}
        <View style={styles.grid}>
          {savedLooks.map((item) => (
            <TouchableOpacity key={item.id} style={styles.card} onPress={() => router.push({ pathname: '/look-detail' as any, params: { image: item.image, title: item.title } })} activeOpacity={0.85}>
              {/* Image Container */}
              <View style={styles.imageWrapper}>
                <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />

                {/* AI Badge Top-Left */}
                <View style={styles.aiBadge}>
                  <Sparkles size={10} color="#ff2d78" />
                  <Text style={styles.aiBadgeText}>AI GENERATED</Text>
                </View>
              </View>

              {/* Card Footer Info */}
              <View style={styles.cardFooter}>
                <View style={styles.infoWrapper}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardCategory}>{item.category}</Text>
                </View>

                <TouchableOpacity style={styles.downloadBtn} activeOpacity={0.7}>
                  <Download size={18} color="#00ffcc" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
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
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 30) + 12 : 24,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(48, 40, 64, 0.3)',
    backgroundColor: 'rgba(10, 10, 18, 0.85)',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerBrand: {
    fontSize: 20,
    fontWeight: '900',
    color: '#e8e0f0',
    letterSpacing: -0.5,
  },
  pinkText: {
    color: '#ff2d78',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(20, 20, 34, 0.7)',
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(48, 40, 64, 0.4)',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 110,
  },
  headlineContainer: {
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#e8e0f0',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#a098b0',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    justifyContent: 'space-between',
  },
  card: {
    width: '47.5%',
    backgroundColor: 'rgba(20, 20, 34, 0.7)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.25)',
    overflow: 'hidden',
    marginBottom: 4,
  },
  imageWrapper: {
    width: '100%',
    aspectRatio: 3 / 4,
    position: 'relative',
    backgroundColor: '#1e1e30',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  aiBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 10, 18, 0.85)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.3)',
    gap: 4,
  },
  aiBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#ff2d78',
    letterSpacing: 0.5,
  },
  cardFooter: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoWrapper: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#e8e0f0',
    marginBottom: 2,
  },
  cardCategory: {
    fontSize: 9,
    fontWeight: '700',
    color: '#a098b0',
    letterSpacing: 1,
  },
  downloadBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#141422',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(48, 40, 64, 0.4)',
  },
});
