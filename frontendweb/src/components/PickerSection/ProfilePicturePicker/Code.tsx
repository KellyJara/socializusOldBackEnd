//(FrameFigma014A)
import React from 'react';
import {View, Pressable, Image} from 'react-native';
import {ProgressBar} from 'react-native-paper';
import ImageCropperWeb from '../../../components/ImageCropperSection/ImageProfileCrop/Code';
import ProfileImagePickerModal from '../../../components/PickerSection/ImagePicker/ProfileImagePickerModal';
import Vectors from '../../../constants/Vectors';
import Modal from '../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/Code';
import StyleTablet from './Styles/StyleTablet';
import StyleDesktop from './Styles/StyleDesktop';

interface SelectedImageType {
  file?: File;
  imageUrl?: string;
}

interface CroppedImageType {
  file: File;
  imageUrl: string;
}

interface ProfilePicturePickerProps {
  isTablet: boolean;
  handleCroppedImage: (_croppedImage: SelectedImageType | CroppedImageType) => void;
  openImagePickerModal: () => void;
  closeImagePickerModal: () => void;
  handleCropperModalVisible: () => void;
  onImageSelectedHandler: (_data: SelectedImageType) => void;
  isImageSelected: boolean;
  imagePickerModalVisible: boolean;
  cropperModalVisible: boolean;
  isLoading: boolean;
  selectedImage: SelectedImageType | null;
  progress: number;
  width?: number;
  height?: number;
  widthIcon?: number;
  heightIcon?: number;
}

const ProfilePicturePicker = ({
  isTablet,
  isImageSelected,
  isLoading,
  selectedImage,
  openImagePickerModal,
  closeImagePickerModal,
  handleCroppedImage,
  handleCropperModalVisible,
  progress,
  cropperModalVisible,
  imagePickerModalVisible,
  onImageSelectedHandler,
  width,
  height,
  widthIcon,
  heightIcon
}: ProfilePicturePickerProps) => {
  const styles = isTablet ? StyleTablet : StyleDesktop;

  return (
    <View style={[styles.ProfilView, width !== undefined || height !== undefined ? {width: width, height: height} : {}]}>
      <View style={styles.picture}>
        <Pressable onPress={openImagePickerModal}>
          {selectedImage ? (
            <Image source={{uri: selectedImage?.imageUrl || selectedImage?.file?.toString() || ''}} style={[styles.image, width !== undefined || height !== undefined ? {width: width, height: height} : {}]} />
          ) : (
            <Vectors.ProfilesNoGender width={width} height={height} />
          )}
        </Pressable>
      </View>

      {isLoading && <ProgressBar progress={progress} />}
      <View style={styles.camera}>
        <Pressable onPress={openImagePickerModal}>
          <Vectors.ProfilesCamera width={widthIcon === undefined ? (!isTablet ? 40 : 30) : widthIcon} height={height === undefined ? (!isTablet ? 40 : 30) : heightIcon} viewBox="0 0 30 30" />
        </Pressable>
      </View>

      {isImageSelected && (
        <Modal modalVisible={cropperModalVisible} onClose={handleCropperModalVisible}>
          <ImageCropperWeb file={selectedImage?.file} handleCroppedImage={handleCroppedImage} />
        </Modal>
      )}
      {imagePickerModalVisible && (
        <ProfileImagePickerModal onImageSelected={onImageSelectedHandler} modalVisible={imagePickerModalVisible} setModalVisible={closeImagePickerModal} />
      )}
    </View>
  );
};

export default ProfilePicturePicker;