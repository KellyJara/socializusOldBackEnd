import React from 'react';
import { Platform } from 'react-native';
import ProfileImagePickerIOS from './ImagePickerIOS';
import ProfileImagePickerAndroid from './ImagePickerAndroid';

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

const ProfileImagePickerComponent = Platform.select<React.ComponentType<ProfileImagePickerProps>>({
    ios: ProfileImagePickerIOS,
    android: ProfileImagePickerAndroid,
});

const ProfileImagePickerModal: React.FC<ProfileImagePickerProps> = ({
    modalVisible,
    setModalVisible,
    onImageSelected,
}) => {
    if (!ProfileImagePickerComponent) {
        return null;
    }

    return (
        <ProfileImagePickerComponent
            onImageSelected={onImageSelected}
            modalVisible={modalVisible}
            setModalVisible={setModalVisible}
        />
    );
};

export default ProfileImagePickerModal;
