import React from 'react';
import ProfileImagePickerWeb from './ImagePickerWeb';

interface SelectedImageType {
  file?: File;
  imageUrl?: string;
  [key: string]: unknown;
}

export interface ProfileImagePickerProps {
  onImageSelected: (_data: SelectedImageType) => void;
  modalVisible: boolean;
  setModalVisible: (_visible: boolean) => void;
}

const ProfileImagePickerComponent = ProfileImagePickerWeb;

const ProfileImagePickerModal: React.FC<ProfileImagePickerProps> = ({modalVisible, setModalVisible, onImageSelected}) => {
  if (!ProfileImagePickerComponent) {
    return null;
  }

  return <ProfileImagePickerComponent onImageSelected={onImageSelected} modalVisible={modalVisible} setModalVisible={setModalVisible} />;
};

export default ProfileImagePickerModal;
