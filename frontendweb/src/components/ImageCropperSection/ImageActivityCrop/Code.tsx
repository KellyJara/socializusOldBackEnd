import React, {useState, useRef, useEffect, SyntheticEvent} from 'react';
import {View, Text, Pressable} from 'react-native';
import ReactCrop, {centerCrop, makeAspectCrop, convertToPixelCrop, PercentCrop} from 'react-image-crop';
import {Vectors} from '../../../constants/Vectors';
import styles from './Styles/Web';

import 'react-image-crop/dist/ReactCrop.css';

function centerAspectCrop(mediaWidth: number, mediaHeight: number, aspect: number) {
  return centerCrop(makeAspectCrop({unit: '%', width: 100}, aspect, mediaWidth, mediaHeight), mediaWidth, mediaHeight);
}

interface ImageCropperWebProps {
  file?: File;
  imageUrl?: string;
  handleCroppedImage: (_croppedImage: {file: File; imageUrl: string}) => void;
  imgType?: string;
  hideToggleAspect?: boolean;
}

const ImageCropperWeb = ({file, imageUrl, handleCroppedImage, imgType, hideToggleAspect}: ImageCropperWebProps) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgSrc, setImgSrc] = useState<string>('');
  const [crop, setCrop] = useState<PercentCrop | undefined>();
  const [completedCrop, setCompletedCrop] = useState<{x: number; y: number; width: number; height: number}>();
  const [aspect, setAspect] = useState<number | undefined>(16 / 9);

  useEffect(() => {
    if (imgType === 'profileImage') setAspect(1);

    if (file instanceof File) {
      const reader = new FileReader();
      reader.onload = () => setImgSrc(reader.result?.toString() || '');
      reader.readAsDataURL(file);
    } else if (typeof imageUrl === 'string') {
      setImgSrc(imageUrl);
    }
  }, [file, imageUrl]);

  const onImageLoad = (e: SyntheticEvent<{width: number; height: number}>) => {
    if (aspect) {
      const {width, height} = e.currentTarget;
      setCrop(centerAspectCrop(width, height, aspect));
    }
  };

  const saveCropClick = async (): Promise<{file: File; imageUrl: string} | undefined> => {
    const image: CanvasImageSource | null = imgRef.current;
    console.log('the image ', image);
    if (!image || !completedCrop?.width || !completedCrop?.height) {
      console.error('Crop canvas does not exist or crop is not completed');
      return;
    }

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    // Utilisez OffscreenCanvas si supporté, sinon fallback à un canvas normal
    const offscreen = new OffscreenCanvas(completedCrop.width * scaleX, completedCrop.height * scaleY);
    const ctx = offscreen.getContext('2d');
    if (!ctx) {
      console.error('No 2D context');
      return;
    }

    // Logging for debugging
    //console.log('Drawing image with scale factors:', { scaleX, scaleY });
    //console.log('Crop details:', completedCrop);

    // Drawing the cropped area
    ctx.drawImage(
      image,
      completedCrop.x * scaleX,
      completedCrop.y * scaleY,
      completedCrop.width * scaleX,
      completedCrop.height * scaleY,
      0,
      0,
      completedCrop.width * scaleX,
      completedCrop.height * scaleY,
    );

    // Convert the final canvas to a blob
    const blob = await offscreen.convertToBlob({type: 'image/jpeg'});

    if (!blob) {
      console.error('Failed to create blob from the canvas');
      return;
    }

    const imageUrl = URL.createObjectURL(blob);
    //console.info('Image URL:', imageUrl);

    const fileNameWithoutExtension = file && file.name.split('.').slice(0, -1).join('.');
    const croppedFileName = `${fileNameWithoutExtension}_cropped.jpeg`;

    const croppedImageFile: File = new File([blob], croppedFileName, {
      type: 'image/jpeg',
      lastModified: Date.now(),
    });

    console.info('Cropped Image File:', croppedImageFile);

    // handleCroppedImage({ file: croppedImageFile, imageUrl });
    return {file: croppedImageFile, imageUrl};
  };

  const handleToggleAspectClick = () => {
    if (aspect) {
      setAspect(undefined); // Freeform crop
    } else {
      setAspect(16 / 9); // Fixed aspect crop
      if (imgRef.current) {
        const {width, height} = imgRef.current;
        const newCrop = centerAspectCrop(width, height, 16 / 9);
        setCrop(newCrop);
        setCompletedCrop(convertToPixelCrop(newCrop, width, height));
      }
    }
  };
  return (
    <View style={styles.container}>
      {imgSrc && (
        <ReactCrop crop={crop} onChange={(_, percentCrop) => setCrop(percentCrop)} onComplete={c => setCompletedCrop(c)} aspect={aspect}>
          <img ref={imgRef} alt="Crop me" src={imgSrc} style={{transform: `scale(1) rotate(0deg)`}} onLoad={onImageLoad} crossOrigin="anonymous" />
        </ReactCrop>
      )}
      {!hideToggleAspect && (
        <View style={{transform: 'translateY(550%)', position: 'absolute'}}>
          <Pressable
            onPress={handleToggleAspectClick}
            disabled={imgType === 'profileImage'}
            style={[styles.toggleAspectButton, imgType === 'profileImage' && styles.toggleAspectButtonDisabled]}>
            {aspect ? (
              <Vectors.PadLock width={20} height={20} fill={imgType === 'profileImage' ? '#999' : '#000'} />
            ) : (
              <Vectors.PadLockOpen width={20} height={20} />
            )}
            <Text style={imgType === 'profileImage' ? styles.toggleAspectButtonDisabledText : styles.toggleAspectButtonText}>Toggle Aspect</Text>
          </Pressable>
        </View>
      )}
      <Pressable
        onPress={async () => {
          const croppedImageUrl = await saveCropClick();
          handleCroppedImage(croppedImageUrl as {file: File; imageUrl: string});
        }}
        style={styles.saveButton}>
        <Vectors.CheckSignGeneralColor width={40} height={40} />
      </Pressable>
    </View>
  );
};

export default ImageCropperWeb;
