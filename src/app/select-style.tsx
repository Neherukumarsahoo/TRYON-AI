import React, { useState } from 'react';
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
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Shirt,
  Upload,
  Settings,
} from 'lucide-react-native';
import { BottomNavMenu } from '@/components/BottomNavMenu';

export default function SelectStyleScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const userPhoto = params.userPhoto as string | undefined;

  const [selectedGarment, setSelectedGarment] = useState<{
    id: string;
    title: string;
    image: string;
  }>({
    id: 'classic-shirt',
    title: 'Classic White Shirt',
    image: 'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=600&auto=format&fit=crop&q=80',
  });

  const categories = [
    {
      id: 'tops',
      title: 'Tops',
      image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
    },
    {
      id: 'jackets',
      title: 'Jackets',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80',
    },
    {
      id: 'bottoms',
      title: 'Bottoms',
      image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=80',
    },
    {
      id: 'dresses',
      title: 'Dresses',
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format&fit=crop&q=80',
    },
  ];

  const handleUploadGarment = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert('Permission Required', 'Permission to access gallery is required!');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.9,
      });

      if (!result.canceled && result.assets[0].uri) {
        setSelectedGarment({
          id: `custom-${Date.now()}`,
          title: 'Custom Uploaded Garment',
          image: result.assets[0].uri,
        });
      }
    } catch (error) {
      console.log('Error selecting garment:', error);
    }
  };

  const handleContinue = () => {
    // Navigate to Review page before AI try-on rendering
    router.push({
      pathname: '/review',
      params: {
        userPhoto: userPhoto || '',
        garmentImage: selectedGarment.image,
        garmentTitle: selectedGarment.title,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a12" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerBtn}
          activeOpacity={0.7}
        >
          <ArrowLeft size={22} color="#ff2d78" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Choose Your Outfit</Text>

        <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7}>
          <Settings size={20} color="#a098b0" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Stepper Header */}
        <View style={styles.stepperContainer}>
          <Text style={styles.stepTitle}>STEP 2 OF 3</Text>
          <View style={styles.stepLabelsRow}>
            <View style={styles.stepCheckRow}>
              <Text style={styles.completedStepText}>Your Photo</Text>
              <Check size={14} color="#00ffcc" />
            </View>
            <ArrowRight size={12} color="#a098b0" />
            <Text style={styles.activeStepText}>Clothing</Text>
            <ArrowRight size={12} color="#a098b0" />
            <Text style={styles.inactiveStepText}>Result</Text>
          </View>
        </View>

        {/* Upload Custom Garment Card */}
        <View style={styles.uploadCard}>
          <View style={styles.hangerCircle}>
            <Shirt size={44} color="#ff2d78" />
          </View>

          <Text style={styles.uploadCardTitle}>Upload Clothing</Text>
          <Text style={styles.uploadCardSub}>
            Provide an image of the garment you wish to virtually try on.
          </Text>

          <TouchableOpacity
            style={styles.uploadPillBtn}
            onPress={handleUploadGarment}
            activeOpacity={0.85}
          >
            <Upload size={18} color="#ff2d78" />
            <Text style={styles.uploadPillText}>Upload Image</Text>
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR EXPLORE STYLES</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Categories Grid */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionHeading}>Choose a Category</Text>
          <View style={styles.grid}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={styles.gridCard}
                onPress={() =>
                  setSelectedGarment({
                    id: cat.id,
                    title: `${cat.title} Collection`,
                    image: cat.image,
                  })
                }
                activeOpacity={0.85}
              >
                <Image source={{ uri: cat.image }} style={styles.gridCardImage} resizeMode="cover" />
                <View style={styles.gridCardOverlay} />
                <Text style={styles.gridCardTitle}>{cat.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Selected Item Preview Bar */}
        <View style={styles.selectedPreviewCard}>
          <View style={styles.selectedPreviewLeft}>
            <Image source={{ uri: selectedGarment.image }} style={styles.selectedThumb} />
            <View>
              <Text style={styles.selectedLabel}>SELECTED ITEM</Text>
              <Text style={styles.selectedTitle}>{selectedGarment.title}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={handleUploadGarment} activeOpacity={0.7}>
            <Text style={styles.changeBtnText}>Change</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Fixed Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.continueBtn} onPress={handleContinue} activeOpacity={0.85}>
          <Text style={styles.continueBtnText}>Continue</Text>
          <ArrowRight size={20} color="#ff2d78" />
        </TouchableOpacity>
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
    fontSize: 16,
    fontWeight: '700',
    color: '#e8e0f0',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 110,
  },
  stepperContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  stepTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#a098b0',
    letterSpacing: 2,
    marginBottom: 6,
  },
  stepLabelsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepCheckRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  completedStepText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#00ffcc',
  },
  activeStepText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#ff2d78',
  },
  inactiveStepText: {
    fontSize: 12,
    color: '#a098b0',
  },
  uploadCard: {
    backgroundColor: '#141422',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.35)',
    padding: 28,
    alignItems: 'center',
    marginBottom: 20,
  },
  hangerCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#1e1e30',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.25)',
    marginBottom: 16,
  },
  uploadCardTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#e8e0f0',
    marginBottom: 6,
  },
  uploadCardSub: {
    fontSize: 13,
    color: '#a098b0',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 20,
    maxWidth: 260,
  },
  uploadPillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#28283e',
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.5)',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
    gap: 8,
  },
  uploadPillText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#ff2d78',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#302840',
  },
  dividerText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#a098b0',
    letterSpacing: 1.5,
  },
  categoriesSection: {
    marginVertical: 12,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: '#e8e0f0',
    marginBottom: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridCard: {
    width: '48%',
    aspectRatio: 4 / 5,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#141422',
  },
  gridCardImage: {
    width: '100%',
    height: '100%',
  },
  gridCardOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(10, 10, 18, 0.45)',
  },
  gridCardTitle: {
    position: 'absolute',
    bottom: 14,
    left: 14,
    fontSize: 18,
    fontWeight: '800',
    color: '#ff2d78',
  },
  selectedPreviewCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#141422',
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: '#302840',
    marginTop: 16,
  },
  selectedPreviewLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  selectedThumb: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#1e1e30',
  },
  selectedLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: '#a098b0',
    letterSpacing: 1,
    marginBottom: 2,
  },
  selectedTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#e8e0f0',
  },
  changeBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#00ffcc',
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
    marginBottom: Platform.OS === 'ios' ? 75 : 62,
    backgroundColor: '#0a0a12',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 45, 120, 0.3)',
  },
  continueBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 45, 120, 0.15)',
    borderWidth: 1,
    borderColor: '#ff2d78',
    paddingVertical: 16,
    borderRadius: 32,
    gap: 8,
  },
  continueBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#ff2d78',
  },
});
