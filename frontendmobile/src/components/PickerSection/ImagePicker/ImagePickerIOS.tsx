// 🇫🇷 Ce composant permet à l'utilisateur de sélectionner une image en prenant une photo avec la caméra ou en choisissant une image depuis la bibliothèque. Il gère également les permissions nécessaires pour accéder à la caméra et à la bibliothèque de photos sur iOS. (FrameFigma013)
// 🇬🇧 This component allows the user to select an image by taking a photo with the camera or choosing an image from the library. It also handles the necessary permissions to access the camera and photo library on iOS. (FrameFigma013)


import React from 'react';
import { View, Modal, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { launchCamera, launchImageLibrary, ImagePickerResponse } from 'react-native-image-picker';
import { checkCameraPermissionIOS, checkPhotoLibraryPermissionIOS } from '../../GeneralSection/Permissions/PermissionIOS';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';

interface SelectedImageType {
  file?: File;
  imageUrl?: string;
  [key: string]: unknown;
}

interface ProfileImagePickerProps {
  onImageSelected: (_data: SelectedImageType) => void;
  modalVisible: boolean;
  setModalVisible: (_visible: boolean) => void;
}

const ProfileImagePickerIOS: React.FC<ProfileImagePickerProps> = ({ onImageSelected, modalVisible, setModalVisible }) => {
  const { translations } = useSelector((state: RootState) => state.language);

  const handleTakePhoto = async () => {
    const hasCameraPermission = await checkCameraPermissionIOS();
    if (!hasCameraPermission) {
      Alert.alert('Permission refusée', 'La permission de caméra est nécessaire pour prendre une photo.');
      return;
    }

    launchCamera({ mediaType: 'photo' }, (response: ImagePickerResponse) => {
      if (response.didCancel) {
        Alert.alert('Annulé');
      } else if (response.errorCode) {
        Alert.alert('Erreur de la caméra', response.errorMessage || 'Une erreur inconnue est survenue.');
      } else if (response.assets && response.assets[0].uri) {
        onImageSelected({ imageUrl: response.assets[0].uri });
      }
    });
  };

  const handleChooseFromLibrary = async () => {
    const hasStoragePermission = await checkPhotoLibraryPermissionIOS();
    if (!hasStoragePermission) {
      Alert.alert('Permission refusée', 'La permission de lire le stockage est nécessaire pour choisir une photo.');
      return;
    }

    launchImageLibrary({ mediaType: 'photo' }, (response: ImagePickerResponse) => {
      if (response.didCancel) {
        Alert.alert('Annulé');
      } else if (response.errorCode) {
        Alert.alert('Erreur de la bibliothèque', response.errorMessage || 'Une erreur inconnue est survenue.');
      } else if (response.assets && response.assets[0].uri) {
        onImageSelected({ imageUrl: response.assets[0].uri });
      }
    });
  };

  return (
      <View style={{ marginVertical: 10 }}>
        <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(!modalVisible)}>
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <TouchableOpacity
                  style={styles.button}
                  onPress={() => {
                    handleTakePhoto();
                    setModalVisible(!modalVisible);
                  }}>
                <Text style={styles.textStyle}>{translations.JsonImagePickerModal.JsonTakePicture}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                  style={styles.button}
                  onPress={() => {
                    handleChooseFromLibrary();
                    setModalVisible(!modalVisible);
                  }}>
                <Text style={styles.textStyle}>{translations.JsonImagePickerModal.JsonLibrary}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.button} onPress={() => setModalVisible(!modalVisible)}>
                <Text style={styles.textStyle}>{translations.JsonActivityPages.JsonActivityScreen.JsonCancel}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
    backgroundColor: '#2196F3',
    marginBottom: 10,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default ProfileImagePickerIOS;
