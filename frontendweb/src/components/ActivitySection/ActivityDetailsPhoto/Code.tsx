import React, {useState, Dispatch, SetStateAction} from 'react';
import {View, Text, Pressable, Platform, Image} from 'react-native';
import Vectors from '../../../constants/Vectors';
import ActivityImagePicker from '../../../components/PickerSection/ActivityImagePicker/Code';
import Modal from '../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/Code';
import ImageCropperWeb from '../../../components/ImageCropperSection/ImageActivityCrop/Code';

// Import Styles
import styles from './Styles/Web';

//import utils
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import ActivitiesSlice from '../../../redux/Features/Activities/AtivitiesSlice';
import {CropperImage, ImagePicked, ImageUrlProps} from '../../../types/Others/FilesTypes';
import IActivity from '../../../types/Activity/IActivity';
import {CroppedImage} from '../../../types/Activity/ImageTypes';
import { ActivityImage } from '../../../services/activities/ActivityCRUD';

type Props = {
  setIsPhoto: Dispatch<SetStateAction<boolean>>;
  setActivityImage: Dispatch<SetStateAction<ActivityImage>>;
  activityImage: ActivityImage
};

const ActivityDetailsPhoto: React.FC<Props> = ({setIsPhoto, setActivityImage, activityImage}) => {
  const {translations} = useSelector((state: RootState) => state.language);
  const {currentActivity} = useSelector((state: RootState) => state.activities);
  const [modalVisible, setModalVisible] = useState(false);

  // Handle Cropped Image
  const handleCroppedImage = (croppedImage: ImageUrlProps | CroppedImage | CropperImage) => {
    if ('file' in croppedImage && croppedImage.file) {
      if (croppedImage.file instanceof File) {
        if ('file' in croppedImage && croppedImage.file instanceof File) {
          setActivityImage(croppedImage as CroppedImage);
        } else if ('imageUrl' in croppedImage) {
          setActivityImage(croppedImage as ImageUrlProps);
        } else {
          console.error('Invalid croppedImage type');
        }
      } else {
        console.error('Invalid file type in croppedImage');
      }
    } else {
      setActivityImage(croppedImage as ImageUrlProps);
    }
    setCropperModalVisible(false);
  };
  const openIllustrationModal = () => {
    setModalVisible(true);
  };
  const CropperComponent = Platform.select({
    default: () => (
      <ImageCropperWeb
        file={typeof activityImage === 'object' && 'file' in activityImage && activityImage.file instanceof File ? activityImage.file : undefined}
        imageUrl={typeof activityImage === 'string' ? activityImage : activityImage?.imageUrl}
        handleCroppedImage={handleCroppedImage}
      />
    ),
  });
  const [cropperModalVisible, setCropperModalVisible] = useState(false);
  const dispatch = useDispatch();
  const setCurrentActivity = (data: IActivity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  };
  //Fonction pour ajouter dans le context le lien de l'image
  const handleActivityImagePicker = (image: ImagePicked) => {
    if (image.imageUrl) {
      if (Platform.OS === 'web') {
        setIsPhoto(true);
        setActivityImage(image);
        setCurrentActivity({...currentActivity, activityImage: image.imageUrl} as IActivity);
      } else {
        setIsPhoto(true);
        setActivityImage(image);
        setCurrentActivity({...currentActivity, activityImage: image.imageUrl} as IActivity);
      }
      if (image.source == 'file')
        // image selectionnée depuis la bibliothèque de l'utilisateur
        setIsPhoto(true);
        setCropperModalVisible(true);
    }
  };

  return (
    <View>
      <Text style={styles.titleText}>
        Customize your event with a cover photo, but use an automatic illustration based on your subject if necessary.
      </Text>
      {activityImage ? (
        // Appeler l'Image Cropper si Image Uploaded
        <>
          <Modal modalVisible={cropperModalVisible} onClose={() => setCropperModalVisible(false)}>
            <CropperComponent />
          </Modal>
          <Pressable onPress={openIllustrationModal}>
            <Pressable onPress={() => setCropperModalVisible(true)} style={styles.cropBtn}>
              <Text style={styles.cropBtnText}>
                {translations.JsonActivityPages.JsonActivityManagement.JsonExplainYourActivityScreen.JsonEditButton}
              </Text>
              <Vectors.ProfilesEdit />
            </Pressable>
            {/* // activityImage.imageUrl pour image choisis depuis le bibliotheque, activityImage pour unsplash/cropped image */}
            <Image source={{uri: typeof activityImage !== 'string' ? activityImage?.imageUrl : activityImage}} style={styles.imageStyle} />
          </Pressable>
        </>
      ) : (
        <Pressable style={styles.choosePhoto} onPress={openIllustrationModal}>
          <View style={styles.btnChoose}>
            <View style={styles.cercleGris}>
              <View style={styles.cercleBlanc}>
                <Vectors.GeneralColorsUpload />
              </View>
            </View>
            <Text>{translations.JsonActivityPages.JsonCreateActivityImageModal.JsonAddImageMessage}</Text>
          </View>
        </Pressable>
      )}
      <ActivityImagePicker
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        // ouvrir crop image automatiquement pour image local library
        onImageSelected={handleActivityImagePicker}
        selectedActivityTitle={currentActivity.activityTopicTitle || ''}
      />
    </View>
  );
};

export default ActivityDetailsPhoto;
