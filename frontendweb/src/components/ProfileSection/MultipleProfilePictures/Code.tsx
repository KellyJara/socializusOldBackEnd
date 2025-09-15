//Composant permettant a l'utilisateur d'ajouter plusieur image de profile et definir son image principale,
// cependant il envoie dans la base de donnée un blob avec les donnée local et non une image URL de socializus

/*import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, Text, ScrollView, StyleSheet, Platform, Modal, Alert } from 'react-native';
import ProfileImagePickerModal from '../ImagePicker/ProfileImagePickerModal';
import { useLanguage } from '../../contexts/LanguageContext';
import { useUser } from '../../contexts/UserContext';
import ImageCropperWeb from '../ImageCropper/ImageActivityCrop/ImageCropperWeb';
import ImageCropperMobile from '../ImageCropper/ImageActivityCrop/ImageCropperMobile';
import ModalCropper from '../Modal/Modal';
import { useSelector } from 'react-redux';

const ImageCropper = Platform.OS === 'web' ? ImageCropperWeb : ImageCropperMobile;

const MultipleProfilePictures = ({ onBack, defaultProfileImage, profilePictureGallery }) => {
  const { user, updateUser, updateUserProfileImage, fetchUserDetails } = useUser();
  const [pictures, setPictures] = useState([]);
  const [mainProfilePicture, setMainProfilePicture] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [cropperModalVisible, setCropperModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [fullScreenImage, setFullScreenImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  // const { translations } = useLanguage();
  
  const {translations}=useSelector((state)=>state.language);

  useEffect(() => {
    if (profilePictureGallery && profilePictureGallery.length > 0) {
      setPictures(profilePictureGallery);
      setMainProfilePicture(defaultProfileImage || profilePictureGallery[0]);
    } else if (defaultProfileImage) {
      setPictures([defaultProfileImage]);
      setMainProfilePicture(defaultProfileImage);
    }
  }, [defaultProfileImage, profilePictureGallery]);

  const addPicture = (imageData) => {
    setSelectedImage(imageData);
    setCropperModalVisible(true);
  };

  const handleCroppedImage = (croppedImage) => {
    const newPictures = [...pictures, croppedImage];
    setPictures(newPictures);
    if (!mainProfilePicture) {
      setMainProfilePicture(croppedImage);
    }
    setCropperModalVisible(false);
  };

  const removePicture = (index) => {
    if (pictures.length <= 1) {
      Alert.alert("Cannot Remove", "You must have at least one profile picture.");
      return;
    }
    const newPictures = pictures.filter((_, i) => i !== index);
    setPictures(newPictures);
    if (pictures[index] === mainProfilePicture) {
      setMainProfilePicture(newPictures[0]);
    }
  };

  const setAsMainPicture = (picture) => {
    setMainProfilePicture(picture);
  };

  const handleSave = async () => {
    if (pictures.length === 0) {
      Alert.alert("Error", "You must have at least one profile picture.");
      return;
    }

    setIsLoading(true);

    try {
      // Ensure mainProfilePicture is set
      const mainPicture = mainProfilePicture || pictures[0];

      // Convert all pictures to strings (URLs) if they're not already
      const pictureUrls = pictures.map(pic => pic.imageUrl || pic);

      // Ensure mainPicture is included in pictureUrls
      if (!pictureUrls.includes(mainPicture)) {
        pictureUrls.unshift(mainPicture);
      }

      // Update the main profile image
      await updateUserProfileImage(user._id, mainPicture);

      // Update the user's profile picture gallery
      await updateUser(user._id, { profilePictureGallery: pictureUrls });

      // Refresh user details
      await fetchUserDetails();

      Alert.alert("Success", "Profile pictures updated successfully!");
      onBack(); // Go back to the previous screen
    } catch (error) {
      console.error('Error updating profile pictures:', error);
      Alert.alert("Error", "Failed to update profile pictures. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.picturesContainer}>
        {pictures.map((picture, index) => (
          <TouchableOpacity 
            key={index} 
            style={[styles.pictureWrapper, picture === mainProfilePicture && styles.mainPictureWrapper]}
            onPress={() => openFullScreenImage(picture)}
          >
            <Image source={{ uri: picture.imageUrl || picture }} style={styles.picture} />
            <TouchableOpacity 
              style={styles.removeButton} 
              onPress={() => removePicture(index)}
            >
              <Text style={styles.removeButtonText}>X</Text>
            </TouchableOpacity>
            {picture !== mainProfilePicture && (
              <TouchableOpacity 
                style={styles.setMainButton} 
                onPress={() => setAsMainPicture(picture)}
              >
                <Text style={styles.setMainButtonText}>Set as Main</Text>
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        ))}
        {pictures.length < 9 && (
          <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={onBack} disabled={isLoading}>
          <Text style={styles.buttonText}>{translations.JsonActivityPages.JsonActivityScreen.JsonCancel}</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.button, (pictures.length === 0 || isLoading) && styles.disabledButton]} 
          onPress={handleSave}
          disabled={pictures.length === 0 || isLoading}
        >
          <Text style={styles.buttonText}>
            {isLoading ? 'Saving...' : translations.JsonProfilePages.JsonEditProfileScreen.JsonSaveButton}
          </Text>
        </TouchableOpacity>
      </View>
      <ProfileImagePickerModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        onImageSelected={addPicture}
      />
      <ModalCropper modalVisible={cropperModalVisible} onClose={() => setCropperModalVisible(false)}>
        <View style={styles.cropperModalContent}>
          <ImageCropper 
            file={selectedImage?.file} 
            handleCroppedImage={handleCroppedImage} 
          />
        </View>
      </ModalCropper>
      <Modal visible={!!fullScreenImage} onRequestClose={() => setFullScreenImage(null)} animationType="fade" transparent={true}>
        <View style={styles.fullScreenContainer}>
          <Image source={{ uri: fullScreenImage?.imageUrl || fullScreenImage }} style={styles.fullScreenImage} />
          <TouchableOpacity style={styles.closeButton} onPress={() => setFullScreenImage(null)}>
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  picturesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: 10,
  },
  pictureWrapper: {
    width: '30%',
    aspectRatio: 1,
    marginBottom: 10,
    position: 'relative',
  },
  picture: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  removeButton: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: 'rgba(255, 0, 0, 0.7)',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  addButton: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  addButtonText: {
    fontSize: 30,
    color: '#888',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
  },
  disabledButton: {
    backgroundColor: '#cccccc',
  },
  button: {
    backgroundColor: '#59C09B',
    padding: 15,
    borderRadius: 5,
    width: '45%',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  fullScreenContainer: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    padding: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 5,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  mainPictureWrapper: {
    borderWidth: 2,
    borderColor: '#59C09B',
    borderRadius: 10,
  },
  setMainButton: {
    position: 'absolute',
    bottom: 5,
    left: 5,
    backgroundColor: 'rgba(89, 192, 155, 0.7)',
    borderRadius: 5,
    padding: 5,
  },
  setMainButtonText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
});

export default MultipleProfilePictures;*/
