// Fr Cette page affiche l'étape 5 du formulaire pour modifier une activité (FrameFigma037A)
// En This page displays the FIFTH step of the form to edit an activity (FrameFigma037A)

import React, { useState } from 'react';
import { ScrollView, View, Text, Pressable, Platform, Image, TouchableWithoutFeedback } from 'react-native';
import Vectors from '../../../../constants/Vectors';
import ActivityImagePicker from '../../../../components/PickerSection/ActivityImagePicker/Code';
import { NavigationProp, ParamListBase, useNavigation } from '@react-navigation/native';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import Modal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/Code';
import ImageCropperMobile from '../../../../components/ImageCropperSection/ImageActivityCrop/ImageActivityMobile/ImageCropperMobile';
import BottomWhiteNav from '../../../../components/NavigatorSection/BottomNavigator/BottomWhiteNavigator/Code';
import ProgressBar from '../../../../components/ProgressBarSection/Code';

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

//import utils
import { ActivityCRUD, ActivityImage } from '../../../../services/activities/ActivityCRUD';
import { CreateActivityDescriptionScreenProps } from '../../../../types/Activity/CreateActivityTypes';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import ActivitiesSlice, { CurrentActivityDate, CurrentActivitySwitch } from '../../../../redux/Features/Activities/AtivitiesSlice';
import { nanoid } from '@reduxjs/toolkit';
import { ActivityServices } from '../../../../services/activities/ActivityServices';
import { CropperImage, ImagePicked, ImageUrlProps } from '../../../../types/Others/FilesTypes';
import IUser from '../../../../types/User/IUser';
import IActivity from '../../../../types/Activity/IActivity';
import { CroppedImage } from '../../../../types/Activity/ImageTypes';

//Definir le type des props



const CreateActivityDescriptionScreen = ({ onPrevStep, onNextStep, setHeaderTitle }: CreateActivityDescriptionScreenProps) => {

  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  const { translations } = useSelector((state: RootState) => state.language);
  const { user } = useSelector((state: RootState) => state.user);
  const { currentActivity } = useSelector((state: RootState) => state.activities);
  const dispatch = useDispatch();
  const setCurrentActivity = (data: IActivity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  };
  const setCurrentActivityDate = (data: CurrentActivityDate) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivityDate({
        ...data,
    }
  ));
  };
  const setCurrentActivitySwitch = (data: CurrentActivitySwitch) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivitySwitch({
        ...data,
    }));
};

  const [modalVisible, setModalVisible] = useState(false);
  const [cropperModalVisible, setCropperModalVisible] = useState(false);
  // const [activityImage, setActivityImage] = useState<string | ImageUrlProps>(currentActivity?.activityImage ? currentActivity.activityImage : ''); // Ajouté pour gérer l'image sélectionnée
  const initialActivityImage: ActivityImage = currentActivity?.activityImage
  ? typeof currentActivity.activityImage === 'string'
    ? currentActivity.activityImage
    : {
        file: currentActivity.activityImage.file
          ? { uri: URL.createObjectURL(currentActivity.activityImage.file), mime: currentActivity.activityImage.file.type }
          : undefined,
        imageUrl: currentActivity.activityImage.imageUrl,
      }
  : '';

const [activityImage, setActivityImage] = useState<ActivityImage>(initialActivityImage);

  const [description, setDescription] = useState(currentActivity.description ?? '');
  const [howToFind, setHowToFind] = useState(currentActivity.howToFind ?? '');
  // const {selectedActivityTitle, switchBtnUnlimitted = false} = currentActivity; //Avec la destructuration je recupère ces deux valeurs
  const [isSavingActivity, setIsSavingActivity] = useState(false);

  const fetchActivitiesData = async () => {
    const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser") ;
    const activitiesData = await ActivityServices.getActivities(user._id,isAdmin);
    if (activitiesData) {
      dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));
      dispatch(ActivitiesSlice.actions.setUserOrganisedActivities({ id: nanoid(), value: activitiesData.userOrganisedActivities }));
      dispatch(ActivitiesSlice.actions.setUserCoOrganisedActivities({ id: nanoid(), value: activitiesData.userCoOrganisedActivities }));
      dispatch(ActivitiesSlice.actions.setNetworkUsers(        
        activitiesData.networkUsers.map((user: IUser) => ({ id: user._id, name: user.userName, ...user }))
      ));

    }
    // dispatch(ActivitiesSlice.actions.setStateValue({ id: nanoid(), value: { activities: activitiesData.activities } }));
    else console.log("failed to fetch activities data");
  };

  const openIllustrationModal = () => {
    setModalVisible(true);
  };
  // Handle Cropped Image
  const handleCroppedImage = (croppedImage: ImageUrlProps | CroppedImage | CropperImage) => {
    if ('file' in croppedImage && croppedImage.file) {
      if (croppedImage.file instanceof File) {
        if ('file' in croppedImage && croppedImage.file instanceof File) {
          setActivityImage(croppedImage as CroppedImage);
        } else if ('imageUrl' in croppedImage) {
          setActivityImage(croppedImage as ImageUrlProps);
        } else {
          console.error("Invalid croppedImage type");
        }
      } else {
        console.error("Invalid file type in croppedImage");
      }
    } else {
      setActivityImage(croppedImage as ImageUrlProps);
    }
    setCropperModalVisible(false);
    setIsError(false);
    resetHeader();
  };
  
  //Fonction pour ajouter dans le context le lien de l'image
  const handleActivityImagePicker = (image: ImagePicked) => {
    if (image.imageUrl) {
      if (Platform.OS === 'web') {
        setActivityImage(image);
        setCurrentActivity({ ...currentActivity, activityImage: image.imageUrl } as IActivity);
      } else {
        setActivityImage(image);
        setCurrentActivity({ ...currentActivity, activityImage: image.imageUrl } as IActivity);
      }
      if (image.source == 'file') // image selectionnée depuis la bibliothèque de l'utilisateur
        setCropperModalVisible(true);
      resetHeader();
    }
  };

  // 🇫🇷 fonction qui permet d'obtenir le type de l'image
  const getImageType = (uri: string): string => {
    const extension = uri.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'png':
        return 'image/png';
      case 'gif':
        return 'image/gif';
      default:
        return 'image/jpeg'; // par défaut
    }
  };

  const saveActivity = async () => {
    setIsSavingActivity(true);
    try {
      const activityImageFile = (activityImage as { file: File, imageUrl: string }).file;
      const activityImageUrl = (activityImage as { file: File, imageUrl: string }).imageUrl;
  
      let image = null;
      if (Platform.OS === "web") {
        image = activityImageFile;
      } else {
        // 🇫🇷 Extraction du nom de fichier depuis l'URI
        const fileName = activityImageUrl.split('/').pop();
        // 🇫🇷 Détermination du type de l'image
        const fileType = getImageType(activityImageUrl);
        
        image = {
          uri: activityImageUrl,
          name: fileName || `activity_${Date.now()}.jpg`,
          type: fileType || 'image/jpeg',
        };
      }
  
      const formattedImage: ActivityImage = typeof image === 'object' && 'uri' in image
        ? { file: undefined, imageUrl: image.uri }
        : { file: image as File, imageUrl: '' };

      // const newActivity = await ActivityCRUD.CreateActivity(currentActivity, formattedImage);

    // ✅ Récupérer les utilisateurs bloqués
    const listBlockedUsers = user.blockList || [];

    // ✅ Ajouter ces utilisateurs à la liste unApprovedUsers de l'activité
    const initialUnapproved = currentActivity.unApprovedUsers || [];

    const updatedUnapprovedUsers = [
      ...new Set([...initialUnapproved.map(String), ...listBlockedUsers.map(String)])
    ];

    // ✅ Préparer une nouvelle version de l'activité avec la liste à jour
    const activityWithBlocked = {
      ...currentActivity,
      unApprovedUsers: updatedUnapprovedUsers
    };

    // ✅ Créer l'activité
    const newActivity = await ActivityCRUD.CreateActivity(activityWithBlocked, formattedImage);

      if (newActivity) {
        await fetchActivitiesData();
        //Vider le context
        setCurrentActivity({} as IActivity);
        setCurrentActivityDate({
          date: '',
          endTime: '',
          selectedDate: '',
          switchBtn: false,
          id: '',
          _id: ''
        });
        setCurrentActivitySwitch({
          date: undefined,
          endTime: '',
          price: false,
          switchBtn: false,
          butLoc: '',
          googleResponse: undefined,
          switchMetroBtn: false,
          conditionNeedLoc: false,
          switchBtn18: false,
          switchBtn17: false,
          switchBtn16: false,
          switchBtn15: false,
          switchBtn14: false,
          switchBtn7: false,
          switchBtn8: false,
          switchBtn9: false,
          switchBtn10: false,
          switchBtn11: false,
          switchBtn12: false,
          switchBtn13: false,
          switchBtn6: false,
          switchBtn5: false,
          switchBtn4: false,
          switchBtn3: false,
          switchBtn2: false,
          switchBtn1: false,
          switchBtnOption: false,
          switchBtnUnlimitted: false,
          guestWithFriends: false,
          ageRestriction: false,
          manageParityIsSelected: false,
          id: '',
          _id: '',
          repeatEvent: false,
        });
        navigation.goBack();
      } else {
        console.error('Échec de la sauvegarde de l activité sur le serveur:');
        showErrorInHeader('failed to create activity');
        setIsError(true)
      }
    } catch (error) {
      console.error('Erreur lors de la sauvegarde de l activité:', error);
    } finally {
      setIsSavingActivity(false);
    }
  };

  //Permet de gérer l'affichage des erreurs
  const [isError, setIsError] = useState<boolean>(false);

  const resetHeader = () => {
      setHeaderTitle('');
      setTimeout(() => {
          setHeaderTitle('Activity description');
          setIsError(false);
      }, 10);        
  };

  const showErrorInHeader = (errorMessage: string) => {
      navigation.setOptions({
          headerTitle: () => (
              <Text
                style={{
                  fontSize: 20, 
                  color: 'white',
                  fontWeight:'bold',
                  flexWrap: 'wrap', 
                  textAlign:'center',
                }}
              >
                {errorMessage}
              </Text>
            ),
        headerStyle: { backgroundColor: 'red' },
        headerLeft: false,
      });
  };

  const handlePrevState = () => {
    setHeaderTitle('Activity Topic')
    onPrevStep();
  };

  const handleNextStep = async () => {
    // Vérifiez si les champs obligatoires sont remplis
    if (!activityImage) {
      setIsError(true);
      showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonExplainYourActivityScreen.JsonImageErrorMessage);
    } else if (description.trim().length === 0) {
      setIsError(true);
      showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonExplainYourActivityScreen.JsonDescriptionErrorMessage);
    } else if (howToFind.trim().length === 0 && !currentActivity.infoLine) {
      setIsError(true);
      showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonExplainYourActivityScreen.JsonHowToFindMeErrorMessage);
    } else {
      setIsError(false);
      await saveActivity();// Enregistrez d'abord les données de l'activité
      onNextStep();// Passez à l'étape suivante une fois que les données sont enregistrées
    }
  };

  function toImageUrlProps(activityImage: ActivityImage): string | ImageUrlProps | undefined {
    if (typeof activityImage === "string") {
      return activityImage;
    }
    
    if (activityImage && activityImage.file instanceof File) {
      return { file: activityImage.file, imageUrl: '' };
    }
  
    return undefined;
  }  


  //Fonction pour recuper la description
  const handleDescriptionText = (text: string) => {
    if (text.length > 7500) {
      text = text.slice(0, 7500);
    }
    setDescription(text);
    setIsError(false);
    setCurrentActivity({
      ...currentActivity,
      description: text,
    } as IActivity);
  };

  //Fonction pour recuperer le text howToFind
  const handleHowToFindText = (text: string) => {
    if (text.length > 7500) {
      text = text.slice(0, 7500);
    }
    setHowToFind(text);
    setIsError(false);
    setCurrentActivity({
      ...currentActivity,
      howToFind: text,
    } as IActivity);
  };
  return (
    <TouchableWithoutFeedback onPress={resetHeader} disabled={!isError}>
      <View style={styles.container}>
        <ProgressBar currentStepIndex={7}/>
        <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollContainer}>
           <View style={styles.contentStack}>
            <Text style={styles.titleText}>
              {translations.JsonActivityPages.JsonActivityManagement.JsonExplainYourActivityScreen.JsonExplainYourActivityMessage}
            </Text>
            {activityImage ? (
              // Appeler l'Image Cropper si Image Uploaded
              <>
                <Modal modalVisible={cropperModalVisible} onClose={() => setCropperModalVisible(false)}>
                  <ImageCropperMobile 
                    activityImage={toImageUrlProps(activityImage)}
                    handleCroppedImage={handleCroppedImage}
                    modalController={setCropperModalVisible}
                  />
                </Modal>
                <Pressable onPress={openIllustrationModal}>
                  <Pressable onPress={() => setCropperModalVisible(true)} style={styles.cropBtn}>
                    <Text style={styles.cropBtnText}>
                      {translations.JsonActivityPages.JsonActivityManagement.JsonExplainYourActivityScreen.JsonEditButton}
                    </Text>
                    <Vectors.ProfilesEdit />
                  </Pressable>
                  {/* // activityImage.imageUrl pour image choisis depuis le bibliotheque, activityImage pour unsplash/cropped image */}
                  <Image source={{ uri: typeof activityImage !=="string" ? activityImage?.imageUrl : activityImage }} style={styles.imageStyle} />
                </Pressable>
              </>
            ) : (
              <Pressable style={styles.choosePhoto} onPress={openIllustrationModal}>
                <View style={styles.btnChoose}>
                  <Vectors.GeneralColorsUpload />
                  <Text>{translations.JsonActivityPages.JsonCreateActivityImageModal.JsonAddImageMessage}</Text>
                </View>
              </Pressable>
            )}
            <ActivityImagePicker
              modalVisible={modalVisible}
              setModalVisible={setModalVisible}
              // ouvrir crop image automatiquement pour image local library
              onImageSelected={handleActivityImagePicker}
              selectedActivityTitle={currentActivity.activityTopicTitle || ""}
            />
            <View style={styles.inputContainer}>
              <TextInputCustomComponent
                  placeholderText={translations.JsonActivityPages.JsonActivityManagement.JsonExplainYourActivityScreen.JsonDescriptionPlaceholder}
                  handleTextChange={handleDescriptionText}
                  value={description}
                  multiline={true}
                  numberOfLines={12}
                  isPlaceHolderTextAlignCenter={false}
                />
              </View>
              <View style={styles.inputContainer}>
                <TextInputCustomComponent
                  placeholderText={translations.JsonActivityPages.JsonActivityManagement.JsonExplainYourActivityScreen.JsonHowToFindMePlaceholder}
                  handleTextChange={handleHowToFindText}
                  value={howToFind}
                  multiline={true}
                  numberOfLines={12}
                  isPlaceHolderTextAlignCenter={false}
                />
            </View>
          </View>
            <View style={styles.spaceBottom}/>
        </ScrollView>
        <BottomWhiteNav 
              items={[
                {label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: () => handlePrevState()},
                {label: translations.JsonActivityPages.JsonActivityManagement.JsonPublishButton, onPress: () => { if (!isSavingActivity) handleNextStep(); }, disabled:!activityImage || description.trim().length === 0 || howToFind.trim().length === 0}
              ]}
            />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default CreateActivityDescriptionScreen;


