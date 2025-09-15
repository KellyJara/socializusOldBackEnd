//FR permet à l'utilisateur de sélectionner une image depuis sa galerie, puis de la recadrer en forme de cercle. (FrameFigma037A,FrameFigma037E,FrameFigma012B,FrameFigma014A FrameFigma014B)
//EN Allow the user to select an image from their gallery, then crop it into a circular shape (FrameFigma037A,FrameFigma037E,FrameFigma012B,FrameFigma014A FrameFigma014B)

// Import modules

import React, { useState } from 'react';
import { Platform } from 'react-native';
import { View, Text, Pressable, Image } from 'react-native';
import CropImagePicker from 'react-native-image-crop-picker'; // Bibliothèque pour la gestion de l'image et le crop

// Import Vectors
import { ImageUrlProps } from '../../../../types/Others/FilesTypes';


import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";
const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

//Import conditionnel
let RNFS: RNFSModule;
if (Platform.OS !== 'web') {
  RNFS = require('react-native-fs');
}

type RNFSModule = {
  readFile: (_path: string, _encoding: 'utf8' | 'base64') => Promise<string>;
  writeFile: (_path: string, _content: string, _encoding: 'utf8' | 'base64') => Promise<void>;
  mkdir: (_path: string, _options?: { NSURL: string }) => Promise<void>;
  exists: (_path: string) => Promise<boolean>;
  unlink: (_path: string) => Promise<void>;
};



//Definir le type des props
interface ImageCropperMobileProps {
  activityImage: string | ImageUrlProps | undefined, 
  handleCroppedImage: (_croppedImage: CropperImage | ImageUrlProps) => void,
  modalController : React.Dispatch<React.SetStateAction<boolean>>,// GB, Enable us to close the modal for the crop 
  imgType?: string, hideToggleAspect?: boolean
}

interface CropperImage {
  imageUrl: string,
  mime?: string,
  file?: {
    base64: string;
    mime: string;
}
}

//GB, This component is used to crop a file already chosen by the user or select and crop one;
/* GB, Ce composant est utilitisé pour recadrer un fichichier déjà choisi par 
  l'utilisateur ou en selectionner un nouveau (et encore recadrer) */

const ImageCropperMobile = ({ activityImage, handleCroppedImage, modalController }: ImageCropperMobileProps) => {
  const [image, setImage] = useState<(string | ImageUrlProps | undefined)>(activityImage);
  const [cropedImage, setCropedImage] = useState<CropperImage>();
  
  const openImagePicker = async () => {
    try {
      const pickedImage = await CropImagePicker.openPicker({
        width: 300,
        height: 300,
        cropping: true,
        cropperCircleOverlay: true,
        compressImageQuality: 0.7,
        includeBase64: true,
      });
      setImage({ imageUrl: pickedImage.path, mime: pickedImage.mime });
    } catch (error) {
      console.error('Error picking the image: ', error);
    }
  };

  const cropImage = async () => {
    try {
      /*GB, resolving the image cropping when it comes from the device (mobile),
      that's is to say the image is different from undifined or a 
      string (which represent here a http link sent by the serveur and updated in the activityImage property
      of currentActivity) */

      /*FR,  Resolution d'une image lorsqu'elle vient du l'appareil (mobile),
        c'est-à-dire que l'image est differente d'une valeur undifined ou d'un string (qui represente
        ici un lien http envoyé par le serveur and mise à jour dans la propriété activityImage de currentActivity)
      */

      if (typeof image !== "string" && image) {
        const tempCropedImage = await CropImagePicker.openCropper({
          mediaType: 'photo',
          path: image.imageUrl,
          includeBase64: true,
          width: 800,
          height: 400,
          cropping: true,
          multiple: false,
          writeTempFile: false,
          enableRotationGesture: false,
        })
        setImage({ imageUrl: tempCropedImage.path, mime: tempCropedImage.mime });
        setCropedImage({ imageUrl: tempCropedImage.path, mime: tempCropedImage.mime});
      }
      /*GB, Here is when we have in reality a http link inside the the activityImage prop wich will be regarded
        as a string object
      */
      /*FR,  Ici, il s'agit de quand nous avons en realité un lien http à l'interieur de la propriété 
        activityImage qui sera considérée comme une objet string 
      */
      else if (typeof image === "string" && image){
        //TODO: implementation
      }
      /*GB, Here is the logic when activityImage is undifined
      */
      /*FR,  Ici, nous avons la logique quand activityImage est undifined 
      */
      else{
         //TODO: implementation
      }
    } catch (error) {
      console.error('Error picking the image: ', error);
    }
  }

  const saveImage = async () => {
    try{
      if (cropedImage && typeof image != "string" && Platform.OS !== "web") {
        //GB, the file has been imported and cropped by the user
        //FR, le ficher a été importé et récadré par l'utilisateur 
        const fileInBase64 = await RNFS.readFile(cropedImage.imageUrl, "base64")
        handleCroppedImage({ file: {
          base64: fileInBase64,
          mime: cropedImage.mime || ''
        }, imageUrl: cropedImage.imageUrl })
      }
      else if(typeof image !== "string" && image && Platform.OS !== "web"){
        //GB, The image has been imported but not cropped
        //GB, L'image a été importée mais, mais pas recadrée

        const fileInBase64 = await RNFS.readFile(image.imageUrl, "base64")
        console.log({ 
          file: {
            base64: fileInBase64,
            mime: image.mime
          },
          imageUrl: image.imageUrl
        })
        handleCroppedImage({ 
          file: {
            base64: fileInBase64,
            mime: image.mime || ''
          },
          imageUrl: image.imageUrl
        })
      }
      else{
        //GB, an image has neither been imported nor cropped (so we have a http link)
        //FR, une image n'a jamais été importé ni recadrée (alors nous avons un lien http)
         //TODO: implementation
      }
      modalController(false)
    }
    catch(err){
      console.warn("Something wrong happen while sending the image (mobile): " + err)
    }
  }

  return (
    <View style={styles.container}>
      <Pressable style={styles.button} onPress={openImagePicker}>
        <Text style={styles.buttonText}>Select A New Image</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={cropImage}>
        <Text style={styles.buttonText}>Crop Image</Text>
      </Pressable>
      {image && (
        <View style={styles.imageContainer}>
          <Image source={{ uri: typeof activityImage !=="string" ? activityImage?.imageUrl : activityImage }} style={styles.image} />
        </View>
      )}

      <Pressable style={styles.button} onPress={saveImage}>
        <Text style={styles.buttonText}>Save Image</Text>
      </Pressable>
    </View>
  );
};

export default ImageCropperMobile;
