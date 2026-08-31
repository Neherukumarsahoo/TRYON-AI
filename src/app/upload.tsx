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
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import {
  ArrowLeft,
  ArrowRight,
  Image as ImageIcon,
  Camera,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Lock,
  User,
  Plus,
} from 'lucide-react-native';
import { BottomNavMenu } from '@/components/BottomNavMenu';

export default function UploadPhotoScreen() {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const pickImageFromGallery = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert('Permission Required', 'Permission to access gallery is required!');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [3, 4],
        quality: 0.9,
      });

      if (!result.canceled && result.assets[0].uri) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error) {
      console.log('Error picking image:', error);
    }
  };

  const takePhotoWithCamera = async () => {
    try {
      const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert('Permission Required', 'Permission to access camera is required!');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [3, 4],
        quality: 0.9,
      });

      if (!result.canceled && result.assets[0].uri) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error) {
      console.log('Error taking photo:', error);
    }
  };

  const handleContinue = () => {
    const photoToPass =
      selectedImage ||
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80';
    // Navigate to Step 2 (Select Clothing / Style)
    router.push({
      pathname: '/select-style',
      params: { userPhoto: photoToPass },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a12" />

      {/* Top App Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtn}
          activeOpacity={0.7}
        >
          <ArrowLeft size={22} color="#a098b0" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Upload Your Photo</Text>

        <Text style={styles.brandBadge}>TRYON AI</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Step Indicator */}
        <View style={styles.stepperContainer}>
          <Text style={styles.stepTitle}>STEP 1 OF 3</Text>
          <View style={styles.stepLabelsRow}>
            <Text style={styles.activeStepText}>Your Photo</Text>
            <ArrowRight size={12} color="#a098b0" />
            <Text style={styles.inactiveStepText}>Clothing</Text>
            <ArrowRight size={12} color="#a098b0" />
            <Text style={styles.inactiveStepText}>Result</Text>
          </View>
          <View style={styles.progressBarTrack}>
            <View style={styles.progressBarFill} />
          </View>
        </View>

        {/* Upload Drop Zone Card */}
        <TouchableOpacity
          style={styles.uploadCard}
          onPress={pickImageFromGallery}
          activeOpacity={0.9}
        >
          {selectedImage ? (
            <View style={styles.previewContainer}>
              <Image source={{ uri: selectedImage }} style={styles.previewImage} resizeMode="cover" />
              <View style={styles.changeBadge}>
                <Text style={styles.changeBadgeText}>Change Photo</Text>
              </View>
            </View>
          ) : (
            <View style={styles.uploadInner}>
              <View style={styles.uploadIconCircle}>
                <Plus size={36} color="#ff2d78" />
              </View>
              <Text style={styles.cardHeading}>Add Your Photo</Text>
              <Text style={styles.cardSubheading}>Upload a clear photo of yourself</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.primaryActionBtn}
            onPress={pickImageFromGallery}
            activeOpacity={0.8}
          >
            <ImageIcon size={20} color="#ff2d78" />
            <Text style={styles.primaryActionText}>Upload from Gallery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryActionBtn}
            onPress={takePhotoWithCamera}
            activeOpacity={0.8}
          >
            <Camera size={20} color="#00ffcc" />
            <Text style={styles.secondaryActionText}>Take a Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Guidelines Card */}
        <View style={styles.guidelinesCard}>
          <View style={styles.guidelinesTitleRow}>
            <Lightbulb size={18} color="#ffe04a" />
            <Text style={styles.guidelinesTitle}>FOR THE BEST RESULTS</Text>
          </View>

          <View style={styles.guideList}>
            <View style={styles.guideItem}>
              <CheckCircle2 size={16} color="#00ffcc" />
              <Text style={styles.guideText}>Use a clear, well-lit photo</Text>
            </View>

            <View style={styles.guideItem}>
              <CheckCircle2 size={16} color="#00ffcc" />
              <Text style={styles.guideText}>Keep your full or upper body visible</Text>
            </View>

            <View style={styles.guideItem}>
              <CheckCircle2 size={16} color="#00ffcc" />
              <Text style={styles.guideText}>Face the camera naturally</Text>
            </View>

            <View style={styles.guideItem}>
              <XCircle size={16} color="#ff4444" />
              <Text style={styles.guideText}>Avoid heavy shadows or harsh lighting</Text>
            </View>

            <View style={styles.guideItem}>
              <CheckCircle2 size={16} color="#00ffcc" />
              <Text style={styles.guideText}>Use a simple background</Text>
            </View>
          </View>
        </View>

        {/* Privacy Note */}
        <View style={styles.privacyRow}>
          <Lock size={14} color="#a098b0" />
          <Text style={styles.privacyText}>
            Your photo is securely processed and never shared.
          </Text>
        </View>
      </ScrollView>

      {/* Fixed Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.continueBtn}
          onPress={handleContinue}
          activeOpacity={0.85}
        >
          <Text style={styles.continueBtnText}>
            {selectedImage ? 'Continue to Step 2' : 'Continue with Sample Photo'}
          </Text>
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
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 30) + 12 : 24,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(48, 40, 64, 0.4)',
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#e8e0f0',
  },
  brandBadge: {
    fontSize: 12,
    fontWeight: '900',
    color: '#ff2d78',
    letterSpacing: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  stepperContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  stepTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#ff2d78',
    letterSpacing: 2,
    marginBottom: 6,
  },
  stepLabelsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  activeStepText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#e8e0f0',
  },
  inactiveStepText: {
    fontSize: 12,
    color: '#a098b0',
  },
  progressBarTrack: {
    width: '100%',
    height: 4,
    backgroundColor: '#1e1e30',
    borderRadius: 2,
    marginTop: 10,
    overflow: 'hidden',
  },
  progressBarFill: {
    width: '33.3%',
    height: '100%',
    backgroundColor: '#ff2d78',
  },
  uploadCard: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderRadius: 24,
    backgroundColor: '#141422',
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.4)',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  uploadInner: {
    alignItems: 'center',
    padding: 24,
  },
  uploadIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1e1e30',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.3)',
    marginBottom: 16,
  },
  cardHeading: {
    fontSize: 20,
    fontWeight: '800',
    color: '#e8e0f0',
    marginBottom: 6,
  },
  cardSubheading: {
    fontSize: 13,
    color: '#a098b0',
  },
  previewContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  changeBadge: {
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
    backgroundColor: 'rgba(10, 10, 18, 0.85)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.5)',
  },
  changeBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#ff2d78',
  },
  actionsContainer: {
    gap: 12,
    marginBottom: 20,
  },
  primaryActionBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f0f1a',
    borderWidth: 1,
    borderColor: 'rgba(255, 45, 120, 0.5)',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 10,
  },
  primaryActionText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#ff2d78',
  },
  secondaryActionBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#141422',
    borderWidth: 1,
    borderColor: 'rgba(48, 40, 64, 0.6)',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 10,
  },
  secondaryActionText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#e8e0f0',
  },
  guidelinesCard: {
    backgroundColor: '#111118',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(48, 40, 64, 0.4)',
    marginBottom: 16,
  },
  guidelinesTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  guidelinesTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#ffe04a',
    letterSpacing: 1.5,
  },
  guideList: {
    gap: 12,
  },
  guideItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  guideText: {
    fontSize: 13,
    color: '#a098b0',
  },
  privacyRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    opacity: 0.7,
    marginTop: 4,
  },
  privacyText: {
    fontSize: 11,
    color: '#a098b0',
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
  continueBtnDisabled: {
    backgroundColor: '#141422',
    borderColor: 'rgba(48, 40, 64, 0.5)',
    opacity: 0.5,
  },
  continueBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#ff2d78',
  },
  continueBtnTextDisabled: {
    color: '#5a5068',
  },
});
