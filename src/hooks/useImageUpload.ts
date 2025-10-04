import { useState } from 'react';
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export interface SelectedImage {
  uri: string;
  id: string;
}

export const useImageUpload = () => {
  const [selectedImages, setSelectedImages] = useState<SelectedImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({ current: 0, total: 0 });

  const requestPermissions = async () => {
    try {
      console.log('Requesting permissions...');
      const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
      const { status: mediaStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      console.log('Permission status - Camera:', cameraStatus, 'Media:', mediaStatus);
      
      if (cameraStatus !== 'granted' || mediaStatus !== 'granted') {
        let message = 'Nous avons besoin des permissions pour accéder à ';
        if (cameraStatus !== 'granted' && mediaStatus !== 'granted') {
          message += 'votre caméra et à votre galerie.';
        } else if (cameraStatus !== 'granted') {
          message += 'votre caméra.';
        } else {
          message += 'votre galerie.';
        }
        
        Alert.alert('Permissions requises', message, [{ text: 'OK' }]);
        return false;
      }
      return true;
    } catch (error) {
      console.error('Error requesting permissions:', error);
      Alert.alert('Erreur', 'Impossible de demander les permissions.');
      return false;
    }
  };

  const pickImageFromGallery = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      console.log('Launching image library...');
      console.log('ImagePicker object:', Object.keys(ImagePicker));
      console.log('MediaTypeOptions:', ImagePicker.MediaTypeOptions);
      
      const result = await ImagePicker.launchImageLibraryAsync({
        allowsMultipleSelection: true,
        quality: 0.8,
        allowsEditing: false,
      });

      console.log('Image picker result:', result);

      if (!result.canceled && result.assets) {
        const newImages: SelectedImage[] = result.assets.map((asset, index) => ({
          uri: asset.uri,
          id: `gallery_${Date.now()}_${index}`,
        }));
        setSelectedImages(prev => [...prev, ...newImages]);
        console.log('Images added successfully:', newImages.length);
      } else {
        console.log('Image selection was canceled or no assets found');
      }
    } catch (error) {
      console.error('Error picking images from gallery:', error);
      Alert.alert('Erreur', `Impossible de sélectionner les images de la galerie. Détails: ${error.message || error}`);
    }
  };

  const takePhoto = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const continuePhotoSession = async () => {
      try {
        console.log('Launching camera for multiple photos...');
        const result = await ImagePicker.launchCameraAsync({
          quality: 0.8,
          allowsEditing: false,
        });

        console.log('Camera result:', result);

        if (!result.canceled && result.assets && result.assets[0]) {
          const newImage: SelectedImage = {
            uri: result.assets[0].uri,
            id: `camera_${Date.now()}`,
          };
          setSelectedImages(prev => [...prev, newImage]);
          console.log('Photo added successfully');
          
          // Ask if user wants to take another photo
          Alert.alert(
            'Photo ajoutée',
            'Voulez-vous prendre une autre photo ?',
            [
              { text: 'Terminer', style: 'cancel' },
              { 
                text: 'Continuer', 
                onPress: () => {
                  // Small delay to prevent camera conflicts
                  setTimeout(() => {
                    continuePhotoSession();
                  }, 500);
                }
              }
            ]
          );
        } else {
          console.log('Photo capture was canceled or no asset found');
        }
      } catch (error) {
        console.error('Error taking photo:', error);
        Alert.alert('Erreur', `Impossible de prendre une photo. Détails: ${error.message || error}`);
      }
    };

    // Start the photo session
    continuePhotoSession();
  };

  const removeImage = (imageId: string) => {
    setSelectedImages(prev => prev.filter(img => img.id !== imageId));
  };

  const clearAllImages = () => {
    Alert.alert(
      'Supprimer toutes les images',
      'Êtes-vous sûr de vouloir supprimer toutes les images sélectionnées ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Supprimer', 
          style: 'destructive',
          onPress: () => setSelectedImages([])
        }
      ]
    );
  };

  const uploadImages = async (onSuccess?: () => void) => {
    if (selectedImages.length === 0) {
      Alert.alert('Aucune image', 'Veuillez sélectionner au moins une image à télécharger.');
      return;
    }

    setUploading(true);
    setUploadProgress({ current: 0, total: selectedImages.length });

    try {
      console.log(`Starting upload of ${selectedImages.length} images in single request...`);
      
      // Create FormData for all images
      const formData = new FormData();
      
      // Add all images to FormData with the same field name "image"
      selectedImages.forEach((image, index) => {
        console.log(`Adding image ${index + 1} to FormData: ${image.id}`);
        formData.append('image', {
          uri: image.uri,
          type: 'image/jpeg',
          name: `image_${index + 1}.jpg`,
        } as any);
      });

      console.log('Sending POST request with all images to webhook...');
      
      // Send single POST request with all images
      const response = await fetch('http://192.168.11.202:5678/webhook/send-image', {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      console.log('Response status:', response.status);
      
      if (response.ok) {
        console.log('All images uploaded successfully');
        Alert.alert(
          'Succès',
          `${selectedImages.length} image(s) téléchargée(s) avec succès !`,
          [
            {
              text: 'OK',
              onPress: () => {
                setSelectedImages([]);
                onSuccess?.();
              }
            }
          ]
        );
      } else {
        const errorText = await response.text().catch(() => 'Unknown error');
        console.error('Failed to upload images:', response.status, response.statusText, errorText);
        Alert.alert(
          'Erreur',
          `Échec du téléchargement des images. Code: ${response.status}`
        );
      }
      
    } catch (error) {
      console.error('Error uploading images:', error);
      Alert.alert('Erreur', `Échec du téléchargement des images: ${error.message || error}`);
    } finally {
      setUploading(false);
      setUploadProgress({ current: 0, total: 0 });
    }
  };

  return {
    // State
    selectedImages,
    uploading,
    uploadProgress,
    
    // Actions
    pickImageFromGallery,
    takePhoto,
    removeImage,
    clearAllImages,
    uploadImages,
    
    // Utility
    setSelectedImages,
  };
};
