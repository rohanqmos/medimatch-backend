import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';

import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../../constants/theme';
import { UserApi } from '../../api/endpoints';
import { useAuth } from '../../hooks/useAuth';

const { width } = Dimensions.get('window');

type PickedAsset = {
  uri: string;
  fileName?: string | null;
  mimeType?: string | null;
};

const MAX_PHOTOS = 12;

const PhotoUploadScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { updateProfile } = useAuth();

  const [pickedAssets, setPickedAssets] = useState<PickedAsset[]>([]);
  const [uploading, setUploading] = useState(false);

  const canUpload = useMemo(() => pickedAssets.length > 0, [pickedAssets.length]);

  const requestPermission = async () => {
    const res = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!res.granted) {
      Alert.alert('Permission required', 'Media library permission is required to upload photos.');
      return false;
    }
    return true;
  };

  const pickMultiple = async () => {
    const ok = await requestPermission();
    if (!ok) return;

    // Expo ImagePicker supports selecting multiple assets.
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 0.8,
    });

    if (result.canceled) return;

    // result.assets is returned with expo-image-picker.
const nextAssets: PickedAsset[] = (result.assets || []).map((a) => ({
      uri: a.uri,
      fileName: a.fileName ?? undefined,
      mimeType: a.mimeType ?? undefined,
    }));

    setPickedAssets((prev) => {
      const merged = [...prev, ...nextAssets];
      // De-dupe by uri
      const uniqueByUri = Array.from(new Map(merged.map((x) => [x.uri, x])).values());
      return uniqueByUri.slice(0, MAX_PHOTOS);
    });
  };

  const removeAt = (idx: number) => {
    setPickedAssets((prev) => prev.filter((_, i) => i !== idx));
  };

  const buildFormData = (assets: PickedAsset[]) => {
    const formData = new FormData();

    assets.forEach((asset, i) => {
      const file: any = {
        uri: asset.uri,
        name: asset.fileName || `photo_${Date.now()}_${i}.jpg`,
        type: asset.mimeType || 'image/jpeg',
      };
      formData.append('photos', file as any);
    });

    return formData;
  };

  const handleSkip = () => {
    // expo-router: navigate to main tabs
    navigation.navigate('(tabs)' as any);
  };

  const handleComplete = async () => {
    try {
      if (uploading) return;

      if (!canUpload) {
        // If user didn't pick any photos, just complete (acts like skip).
        navigation.navigate('(tabs)' as any);
        return;
      }

      setUploading(true);

      const formData = buildFormData(pickedAssets);
      const res = await UserApi.uploadPhotos(formData);

      const photoUrls = res.data?.photoUrls || [];

      // Store on user profile if backend doesn't handle it automatically.
      // If backend is unreachable (dev/web), we still let the user proceed.
      if (photoUrls.length > 0) {
        try {
          await updateProfile({
            photos: photoUrls,
          });
        } catch (e) {
          // Proceed even if profile update fails.
        }
      }

      navigation.navigate('Main');
    } catch (err) {
      Alert.alert('Upload failed', 'Could not upload photos. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Photo Upload</Text>
        <Text style={styles.stepText}>6 of 6</Text>
      </View>

      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: '100%' }]} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.description}>
            Add multiple photos to improve your profile. You can also skip for now.
          </Text>

          <TouchableOpacity style={styles.uploadButton} onPress={pickMultiple} disabled={uploading}>
            <Text style={[styles.uploadButtonText, uploading ? styles.buttonTextDisabled : undefined]}>
              Upload photos
            </Text>
          </TouchableOpacity>

          <Text style={styles.helperText}>Selected: {pickedAssets.length}/{MAX_PHOTOS}</Text>

          {pickedAssets.length > 0 && (
            <View style={styles.grid}>
              {pickedAssets.map((asset, idx) => (
                <View key={asset.uri} style={styles.photoTile}>
                  <Image source={{ uri: asset.uri }} style={styles.photoThumb} />
                  <TouchableOpacity
                    style={styles.removePill}
                    onPress={() => removeAt(idx)}
                    disabled={uploading}
                  >
                    <Text style={styles.removePillText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          <View style={{ height: SPACING.XL }} />
        </View>
      </ScrollView>

      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip} disabled={uploading}>
          <Text style={styles.skipButtonText}>Skip now</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.completeButton, canUpload ? styles.completeButtonActive : styles.completeButtonInactive]}
          onPress={handleComplete}
          disabled={uploading}
        >
          {uploading ? (
            <ActivityIndicator color={COLORS.WHITE} />
          ) : (
            <Text style={styles.completeButtonText}>Complete Profile</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.WHITE,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.XL,
    paddingTop: SPACING.SM,
    paddingBottom: SPACING.MD,
  },
  backArrow: {
    fontSize: 24,
    color: COLORS.BLACK,
  },
  backButton: {
    padding: SPACING.MD,
    marginTop: SPACING.SM,
  },
  headerTitle: {
    fontSize: FONT_SIZES.LG,
    fontWeight: '600',
    color: COLORS.BLACK,
  },
  stepText: {
    fontSize: FONT_SIZES.SM,
    color: COLORS.GRAY_500,
  },
  progressBarContainer: {
    height: 4,
    backgroundColor: '#F0F0F0',
    width: '100%',
    marginTop: SPACING.SM,
  },
  progressBar: {
    height: '100%',
    backgroundColor: COLORS.PRIMARY,
  },
  content: {
    paddingHorizontal: SPACING.XL,
    paddingVertical: SPACING.LG,
  },
  description: {
    fontSize: FONT_SIZES.BASE,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    marginBottom: SPACING.LG,
    lineHeight: 22,
  },
  uploadButton: {
    height: 54,
    borderRadius: BORDER_RADIUS.MD,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    borderWidth: 1.5,
    borderColor: COLORS.PRIMARY,
    marginHorizontal: SPACING.XL,
    marginBottom: SPACING.MD,
  },
  uploadButtonText: {
    fontSize: FONT_SIZES.LG,
    fontWeight: '600',
    color: COLORS.PRIMARY,
  },
  buttonTextDisabled: {
    opacity: 0.7,
  },
  helperText: {
    fontSize: FONT_SIZES.SM,
    color: COLORS.GRAY_500,
    marginBottom: SPACING.MD,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  photoTile: {
    flexBasis: '48%',
    maxWidth: '48%',
    aspectRatio: 1,
    borderRadius: BORDER_RADIUS.MD,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    backgroundColor: '#F9F9F9',
    marginBottom: SPACING.SM,
  },
  photoThumb: {
    width: '100%',
    height: '100%',
  },
  removePill: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  removePillText: {
    color: COLORS.WHITE,
    fontSize: FONT_SIZES.XS,
    fontWeight: '600',
  },
  bottomActions: {
    paddingHorizontal: SPACING.XL,
    paddingVertical: SPACING.MD,
    gap: SPACING.SM,
  },
  skipButton: {
    height: 48,
    borderRadius: BORDER_RADIUS.MD,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#EAEAEA',
  },
  skipButtonText: {
    fontSize: FONT_SIZES.LG,
    fontWeight: '600',
    color: COLORS.GRAY_500,
  },
  completeButton: {
    height: 54,
    borderRadius: BORDER_RADIUS.MD,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completeButtonActive: {
    backgroundColor: COLORS.PRIMARY,
  },
  completeButtonInactive: {
    backgroundColor: '#CCCCCC',
  },
  completeButtonText: {
    fontSize: FONT_SIZES.LG,
    fontWeight: '600',
    color: COLORS.WHITE,
  },
});

export default PhotoUploadScreen;

