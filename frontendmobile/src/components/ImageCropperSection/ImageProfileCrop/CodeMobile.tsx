//FrameFigma014A FrameFigma014B FrameFigma013
import React, { useRef, useState, useEffect } from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import * as ImagePicker from 'react-native-image-picker';
import { Vectors } from '../../../constants/Vectors';
import { CroppedImage, ImageProfileCropMobileProps } from '../../../types/Activity/ImageTypes';
//import CropView from 'react-native-image-crop-tools';
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

// Import conditionnel pour éviter le crash sur le Web
let CropView: any = () => null;
CropView = require('react-native-image-crop-tools').CropView;

const getStyles = () => (Platform.OS === "ios" ? StylesIos : StylesAndroid);
const styles = getStyles();

const ImageProfileCropMobile: React.FC<ImageProfileCropMobileProps> = ({ uri, handleCroppedImage }) => {
  const cropViewRef = useRef<InstanceType<typeof CropView> | null>(null);
  const [imagePath, setImagePath] = useState<string>(uri);
  const [imageReady, setImageReady] = useState<boolean>(false);

  useEffect(() => {
    setImageReady(!!uri);
  }, [uri]);

  const openImagePicker = () => {
    ImagePicker.launchImageLibrary({ mediaType: 'photo' }, response => {
      if (response.assets && response.assets[0]?.uri) {
        setImagePath(response.assets[0].uri);
        setImageReady(true);
      }
    });
  };

  const saveImage = () => {
    console.log('saveImage called');
    if (cropViewRef.current && typeof cropViewRef.current.saveImage === 'function') {
      cropViewRef.current.saveImage();
    } else {
      console.warn("CropView ref non prêt ou méthode saveImage manquante.");
    }
  };

  const onImageCropped = async (res: { uri: string }) => {
    let imageUri = res.uri;
    if (!imageUri.startsWith('file://')) {
      imageUri = 'file://' + imageUri;
    }
    console.log("Image cropped with URI:", imageUri);

    try {
      const response = await fetch(imageUri);
      const blob = await response.blob();
      const file = new File([blob], imageUri.split('/').pop() || 'cropped.jpg', {
        type: blob.type,
        lastModified: Date.now(),
      });

      const croppedImage: CroppedImage = {
        file,
        imageUrl: imageUri,
      };
      handleCroppedImage(croppedImage);
    } catch (error) {
      console.warn("Erreur lors du fetch de l'image cropée :", error);
    }
  };

  return (
    <View style={styles.container}>
      <Pressable style={styles.choosePhoto} onPress={openImagePicker}>
        <View style={styles.btnChoose}>
          <View style={styles.field}>
            <Vectors.IconUpload />
          </View>
          <Text style={styles.btnChooseText}>Choose Another Image</Text>
        </View>
      </Pressable>

      {Platform.OS !== 'web' && (
        <CropView
          ref={cropViewRef}
          sourceUrl={imagePath}
          style={{ width: 500, height: 500 }}
          keepAspectRatio
          aspectRatio={{ width: 1, height: 1 }}
          onImageCrop={onImageCropped}
        />
      )}

      {imageReady && (
        <Pressable onPress={saveImage} style={styles.saveButton}>
          <Vectors.CheckSignGeneralColor width={40} height={40} />
        </Pressable>
      )}
    </View>
  );
};

export default ImageProfileCropMobile;
