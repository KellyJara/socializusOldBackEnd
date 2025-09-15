import React, {useState, useRef, useEffect, SyntheticEvent} from 'react';
import {View, Pressable, Animated} from 'react-native';
import ReactCrop, {centerCrop, makeAspectCrop, PercentCrop, PixelCrop} from 'react-image-crop';
// import 'react-image-crop/dist/ReactCrop.css';

//Import Vectors
import {Vectors} from '../../../constants/Vectors';

//Import Styles
import styles from './Styles/Web';

// Helper function to center and aspect crop
function centerAspectCrop(mediaWidth: number, mediaHeight: number, aspect: number) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: '%',
        width: 100,
      },
      aspect,
      mediaWidth,
      mediaHeight,
    ),
    mediaWidth,
    mediaHeight,
  );
}

interface ImageProfileCropProp {
  file: File | undefined;
  handleCroppedImage: (_croppedImage: {file: File; imageUrl: string}) => void;
}

const ImageProfileCrop = ({file, handleCroppedImage}: ImageProfileCropProp) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgSrc, setImgSrc] = useState('');
  const [crop, setCrop] = useState<PercentCrop>();
  const [completedCrop, setCompletedCrop] = useState<PercentCrop | PixelCrop>();
  const [scale] = useState(1);
  const [rotate] = useState(0);
  const aspect = 1; // Square aspect ratio
  const handleFile = () => {
    if (file instanceof File) {
      setCrop(undefined); // Makes crop preview update between images
      const reader = new FileReader();
      reader.addEventListener('load', () => {
        setImgSrc(reader.result?.toString() || '');
      });
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    handleFile();
  }, [file]);

  function onImageLoad(e: SyntheticEvent<{width: number; height: number}>) {
    const {width, height} = e.currentTarget;
    setCrop(centerAspectCrop(width, height, aspect));
  }

  const saveCropClick = async (): Promise<void> => {
    const image: CanvasImageSource | null = imgRef.current;
    if (!image || !completedCrop?.width || !completedCrop?.height) {
      throw new Error('Crop canvas does not exist or crop is not completed');
    }

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    const offscreen = new OffscreenCanvas(completedCrop.width * scaleX, completedCrop.height * scaleY);
    const ctx = offscreen.getContext('2d');
    if (!ctx) {
      throw new Error('No 2d context');
    }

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

    const imageUrl = URL.createObjectURL(blob);
    console.info('Image URL:', imageUrl);

    const fileNameWithoutExtension = file?.name.split('.').slice(0, -1).join('.');
    const croppedFileName = `${fileNameWithoutExtension}_cropped.jpeg`;

    const croppedImageFile = new File([blob], croppedFileName, {type: 'image/jpeg', lastModified: Date.now()});

    handleCroppedImage({file: croppedImageFile, imageUrl});
  };

  const backgroundColorAnim = useRef(new Animated.Value(0)).current;

  const handleHoverIn = () => {
    Animated.timing(backgroundColorAnim, {
      toValue: 1,
      duration: 100,
      useNativeDriver: false,
    }).start();
  };

  const handleHoverOut = () => {
    Animated.timing(backgroundColorAnim, {
      toValue: 0,
      duration: 100,
      useNativeDriver: false,
    }).start();
  };

  const interpolatedColor = backgroundColorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(251, 251, 251, 1)', 'rgba(47, 95, 68, 1)'],
  });

  return (
    <View style={styles.container}>
      {!!imgSrc && (
        <ReactCrop crop={crop} onChange={(_, percentCrop) => setCrop(percentCrop)} onComplete={c => setCompletedCrop(c)} aspect={aspect}>
          <img
            ref={imgRef}
            alt="Crop me"
            src={imgSrc}
            style={{
              transform: `scale(${scale}) rotate(${rotate}deg)`,
              maxWidth: '100%', // Constrain image width
              maxHeight: '80vh', // Constrain image height to 80% of viewport height
            }}
            onLoad={onImageLoad}
          />
        </ReactCrop>
      )}
      <Pressable
        onPress={async () => {
          await saveCropClick();
        }}
        onHoverIn={handleHoverIn}
        onHoverOut={handleHoverOut}>
        <Animated.View style={[styles.saveButton, {backgroundColor: interpolatedColor}]}>
          <Vectors.CheckSignGeneralColor width={40} height={40} />
        </Animated.View>
      </Pressable>
    </View>
  );
};

export default ImageProfileCrop;
