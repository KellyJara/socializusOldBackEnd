import React, {useState} from 'react';
import {Modal, Platform, Pressable, Text, View} from 'react-native';
import UnsplashPicker from '../UnsplashPicker/Code';
import ProfileImagePickerAndroid from '../ImagePicker/ImagePickerAndroid';
import ProfileImagePickerIOS from '../ImagePicker/ImagePickerIOS';
import Vectors from '../../../constants/Vectors';
import {useSelector} from 'react-redux';
import { ImagePicked } from '../../../types/Others/FilesTypes';
import { RootState } from '../../../redux/Store';
import { ProfileImagePickerProps } from '../ImagePicker/ProfileImagePickerModal';

// Import Styles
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



interface Props {
    modalVisible: boolean;
    setModalVisible: (_visible: boolean) => void;
    onImageSelected: (_imageData: ImagePicked) => void;
    selectedActivityTitle: string;
}

const ActivityImagePicker: React.FC<Props> = ({
                                                  modalVisible,
                                                  setModalVisible,
                                                  onImageSelected,
                                                  selectedActivityTitle
                                              }) => {
    const {translations} = useSelector((state: RootState) => state.language);
    const [modalUnsplashVisible, setModalUnsplashVisible] = useState(false);
    const [platformSpecificModalVisible, setPlatformSpecificModalVisible] = useState(false);

    const PlatformSpecificImagePicker = Platform.select<React.ComponentType<ProfileImagePickerProps>>({
        ios: ProfileImagePickerIOS,
        android: ProfileImagePickerAndroid,
    });

    const handleImageSelected = (imageUrl: string) => {
        if (onImageSelected) {
            onImageSelected({imageUrl: imageUrl, source: 'unsplash'});
        }
        setModalVisible(false);
        setModalUnsplashVisible(false);
        setPlatformSpecificModalVisible(false);
    };

    const openUnsplashPicker = () => {
        setModalVisible(false);
        setModalUnsplashVisible(true);
    };

    const openPlatformSpecificModal = () => {
        setModalVisible(false);
        setPlatformSpecificModalVisible(true);
    };

    const onImageSelectedHandler = (data: { file?: File; imageUrl?: string }) => {
        console.log('Selected image from Local Source file:', data.file);
        console.log('Selected image from Local Source imageUrl:', data.imageUrl);
        onImageSelected({...data, source: 'file', imageUrl: data.imageUrl || ''});
    };

    return (
        <View>
            <Modal animationType="slide" transparent={true} visible={modalVisible}
                   onRequestClose={() => setModalVisible(false)}>
                <View style={[styles.modalContainer, {justifyContent: 'flex-end'}]}>
                    <View style={styles.askModalView}>
                        <Pressable style={styles.askSourceBtn} onPress={() => setModalVisible(false)}>
                            <Text> X </Text>
                        </Pressable>
                        <Text style={styles.modalMsgTxt}>
                            {translations.JsonActivityPages.JsonCreateActivityImageModal.JsonPickPhotoFrom}
                        </Text>
                        <View style={styles.personalPicContainer}>
                            <View>
                                <Pressable style={styles.photoSourceIcon} onPress={openUnsplashPicker}>
                                    <Vectors.GeneralBlackAndWhiteUnsplashFill/>
                                </Pressable>
                                <Text style={styles.modalImgTitle}>
                                    {translations.JsonActivityPages.JsonCreateActivityImageModal.JsonPickPhotoFromUnsplash}
                                </Text>
                            </View>
                            <View>
                                <Pressable style={styles.photoSourceIcon} onPress={openPlatformSpecificModal}>
                                    <Vectors.GeneralBlackAndWhiteImageGallery/>
                                </Pressable>
                                <Text style={styles.modalImgTitle}>
                                    {translations.JsonActivityPages.JsonCreateActivityImageModal.JsonPickPhotoFromLibrary}
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>
            <UnsplashPicker
                modalVisible={modalUnsplashVisible}
                setModalVisible={setModalUnsplashVisible}
                onImageSelected={handleImageSelected}
                searchTermInitial={selectedActivityTitle}
            />

            {PlatformSpecificImagePicker && (
                <PlatformSpecificImagePicker
                    onImageSelected={onImageSelectedHandler}
                    modalVisible={platformSpecificModalVisible}
                    setModalVisible={setPlatformSpecificModalVisible}
                />
            )}
        </View>
    );
};

export default ActivityImagePicker;
