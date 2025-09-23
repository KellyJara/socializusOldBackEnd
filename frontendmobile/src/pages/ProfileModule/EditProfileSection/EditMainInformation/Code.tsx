// 🇬🇧 This file handles the first step for profile modification (Image, First Name, Nickname, Native Language, Application Language). (FrameFigma014A FrameFigma014B)
// 🇫🇷 Ce fichier gère la première étape pour les modifications profile (Image, Prenom, Surnom,Langue Maternelle,Langue d'Application). (FrameFigma014A FrameFigma014B)
import React, { useState, useEffect } from 'react';
import { View, ScrollView, Image, TouchableOpacity, Text, Pressable, Platform, ImageStyle } from 'react-native';
import { useNavigation, NavigationProp, ParamListBase } from '@react-navigation/native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useError } from '../../../../contexts/ErrorContext';
import { verifyExistingUserName, generateUsernameSuggestions } from '../../../../components/ProfileSection/UniqueUserName/Code';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code'
import countriesListSquareFlags from '../../../../components/GeneralSection/LanguagesFlags/LanguagesFlagsSquare';
import ProgressBar from '../../../../components/ProfileSection/ProgressBar/Code';
import ProfileImagePickerModal from '../../../../components/PickerSection/ImagePicker/ProfileImagePickerModal';
import ImageCropperMobile from '../../../../components/ImageCropperSection/ImageProfileCrop/CodeMobile';
import Modal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/Code';
import AddressAutoPicker from '../../../../components/PickerSection/AdressAutoProfilePicker/Code';
//import MultipleProfilePictures from '../../..ImageCropper/../components/MultipleProfilePictures/MultipleProfilePictures'; Le composant permettant a l'utilisateur d'ajouter plusieur image de profile, non fonctionnelle pour le moment
import Vectors from '../../../../constants/Vectors';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import LanguageSlice from '../../../../redux/Features/Language/LanguagesSlice';
import { nanoid } from '@reduxjs/toolkit';
import { userServices } from '../../../../services/user/UserServices';
import UserSlice from '../../../../redux/Features/Users/userSlice';
import BottomWhiteNav from '../../../../components/NavigatorSection/BottomNavigator/BottomWhiteNavigator/Code';
import {User} from '../../../../redux/Features/Users/userTypes';


import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";
import LanguageSelector from '../../../../components/ProfileSection/LanguageSelector/Code';

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};


interface EditProfileStep1ScreenProps {
  onNextStep: () => void
}

interface FormData {
  profileImage: string;
  //profilePictureGallery: [string]; Tableau d'image non encore implementer
  accountType: string;
  firstName: string;
  userName: string;
  city: string;
  nativeLanguage: string;
  appDisplayLanguages: string;
}

interface SelectedImageType {
  file?: File;
  imageUrl?: string;
}

const EditProfileStep1Screen = ({ onNextStep }: EditProfileStep1ScreenProps) => {
  const [modalVisible, setModalVisible] = useState(false); //Utiliser pour l'affichage du cropper lorsque l'on clique sur l'image de profile
  const { user } = useSelector((state: RootState) => state.user);
  const { updateUser, updateUserProfileImage, getUserById } = userServices;
  const dispatch = useDispatch();
  const styles = getStyles();

  const { translations } = useSelector((state: RootState) => state.language);
  const changeLanguage = LanguageSlice.actions.changeLanguage;
  const { error, setError } = useError();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null);
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const [progress, setProgress] = useState(0);
  const [displayLanguage, setDisplayLanguage] = useState('');
  const [_selectedFlag, setSelectedFlag] = useState<React.JSX.Element | null>(null); // A vérifier si le type est correct
  const [isChanged, setIsChanged] = useState(false);
  const [formDataBefore, setFormDataBefore] = useState<FormData>({
    profileImage: '',
    accountType: '',
    firstName: '',
    userName: '',
    city: '',
    nativeLanguage: '',
    appDisplayLanguages: '',
  });
  const [isImageSelected, setIsImageSelected] = useState(false);
  const [selectedImage, setSelectedImage] = useState<SelectedImageType | null>(null);
  const [cropperModalVisible, setCropperModalVisible] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});
  const [usernameSuggestions, setUsernameSuggestions] = useState<string[]>([]);
  const [isUsernameTaken, setIsUsernameTaken] = useState(false);
  const [isUsernameRepeated, setIsUsernameRepeated] = useState(true);
  //const [showMultiplePictures, setShowMultiplePictures] = useState(false); setter modal d'image
  //const [profilePictureGallery, setProfilePictureGallery] = useState<string[]>([]); setter modal d'image


  /**
   * 🇬🇧 State for form variables
   * 🇫🇷 State pour les variable du formulaire
   */
  const [formData, setFormData] = useState<FormData>({
    //profilePictureGallery: user?.profilePictureGallery || [], Tableau d'image non encore implementer
    profileImage: '',
    accountType: '',
    firstName: '',
    userName: '',
    city: '',
    nativeLanguage: '',
    appDisplayLanguages: '',
  });

  /**
   * 🇬🇧 Loads user language preferences and profile data from AsyncStorage if available, otherwise from DB.
   * 🇫🇷 Charge les préférences linguistiques de l'utilisateur et les données de profil depuis AsyncStorage temporaire s'il existe, sinon depuis la DB.
   */
  useEffect(() => {

    // Load languages and data when user changes
    loadLanguagesAndData();
  }, [user]);


  const loadLanguagesAndData = async () => {
    // Retrieve user's selected display language from AsyncStorage
    const storedDisplayLanguage = await AsyncStorage.getItem('selectedLanguage');
    // Get the default language if no language is stored
    const defaultLanguage = countriesListSquareFlags[0];

    // Update form data with stored or default display language
    setFormData(prevFormData => ({
      ...prevFormData,
      appDisplayLanguages: storedDisplayLanguage || defaultLanguage.bigram,
    }));
    // Set selected flag based on default language
    setSelectedFlag(defaultLanguage.FlagComponent);
    // Set display language based on stored or default language
    setDisplayLanguage(storedDisplayLanguage || defaultLanguage.language);

    // Retrieve user's profile data from AsyncStorage
    const storedData = await AsyncStorage.getItem('profileData1');
    if (storedData) {
      // Parse stored profile data
      const parsedData = JSON.parse(storedData);
      // Update form data with stored profile data
      setFormData(parsedData);
      setFormDataBefore(parsedData);
      setIsChanged(JSON.stringify(parsedData) !== JSON.stringify(formDataBefore));
    } else if (user) {
      // If no stored data, use user's data from context
      const initialFormData = {
        profileImage: user.profile.mainProfileImageUrl || '',
        //profilePictureGallery: user.profilePictureGallery || [],
        accountType: user.profile.accountType || '',
        firstName: user.profile.firstName || '',
        userName: user.basicInfo.pseudo || '',
        city: user.profile.city || '',
        nativeLanguage: user.preferences.nativeLanguage || '',
        appDisplayLanguages: user.preferences.appDisplayLanguages || user.preferences.nativeLanguage || '',
      };
      // Set initial form data
      setFormData(initialFormData);
      // Set form data before changes
      setFormDataBefore(initialFormData);
      //setProfilePictureGallery(user.profilePictureGallery || []);
    }
  };

  /*useEffect(() => { //Utiliser par le profilePictureGallery
    if (user) {
      setProfilePictureGallery(user.profilePictureGallery || []);
    }
  }, [user]);*/


  /**
   * 🇬🇧 Checks if the form data has been modified and updates the IsChanged setter.
   * The IsChanged setter is used to determine if the left button should be a save or cancel.
   * 🇫🇷 Vérifie si les données du formulaire ont été modifiées et met a jour le setter IsChanged,
   * Le setter IsChanged qui permet de détérminer si le bouton de gauche sera un sauvegarder ou un cancel.
   */
  const checkIsChanged = (updatedFormData: FormData) => {
    const isFormChanged = Object.keys(updatedFormData).some(
      key => updatedFormData[key as keyof FormData] !== formDataBefore[key as keyof FormData]
    );
    setIsChanged(isFormChanged);
  };

  /**
   * 🇬🇧 When you click on the profile picture it open the modal that allow you to change profile picture
   * 🇫🇷 Lorsque vous cliquez sur la photo de profil, la fenêtre modale s'ouvre et vous permet de changer la photo de profil.
   */
  const openImagePickerModal = () => {
    setModalVisible(true);
    //setShowMultiplePictures(true); Mettre en commentaire l'autre code si on veut utiliser celui-ci
  };

  /**
   * 🇬🇧 When a picture is selected the cropper is called
   * 🇫🇷 Lorsqu'une image est sélectionnée, le recadrage est appelé
   */
  const onImageSelectedHandler = (data: SelectedImageType) => {
    setSelectedImage(data);
    setIsImageSelected(true);
    setCropperModalVisible(true);
  };
  /**
    * 🇬🇧 When the picture has been cropped, this new cropped image gets a URL and replace the former image, a simulated progress bar is shown but doesn't represent anything
    * 🇫🇷 Lorsque l'image a été recadrée, cette nouvelle image recadrée reçoit une URL et remplace l'ancienne image, une barre de progression simulée est affichée mais ne représente rien.
    */


  type CroppedImage = {
    file: File; 
    imageUrl: string;
  };
  

  const handleCroppedImage = (croppedImage: CroppedImage) => {
    setError('');
    setSelectedImage(croppedImage);
    setCropperModalVisible(false);

      setFormData(prevFormData => ({
        ...prevFormData,
        profileImage: croppedImage.imageUrl,
      }));

    setProfileImageFile(croppedImage.file);
    setIsChanged(true);
    simulateProgress();
  };

  /**
   * 🇬🇧 A simulated progress bar that doesn't represent any calculation
   * 🇫🇷 Une barre de progression simulée qui ne représente aucun calcul
   */
  const simulateProgress = () => {
    setProgress(0);
    setIsLoading(true);
    const interval = setInterval(() => {
      setProgress(currentProgress => {
        const newProgress = currentProgress + 0.1;
        if (newProgress >= 1) {
          clearInterval(interval);
          setIsLoading(false);
          return 1;
        }
        return newProgress;
      });
    }, 100);
  };

  /**
   * 🇬🇧 Saves updated form data to temporary AsyncStorage storage.
   * 🇫🇷 Enregistre les données du formulaire mises à jour dans le stockage temporaire AsyncStorage.
   */
  const saveTemporaryData = async (updatedFormData: Partial<FormData>) => {
    try {
      await AsyncStorage.setItem('profileData1', JSON.stringify(updatedFormData));
    } catch (error) {
      console.error('Error during verification process:', error);
      setError(error instanceof Error ? error.message : 'An unknown error occurred');
    }
  }

  /**
   * 🇬🇧 Handles input changes by updating form data and saving it to AsyncStorage.
   * 🇫🇷 Gère les changements de saisie en mettant à jour les données du formulaire et en les sauvegardant dans AsyncStorage.
   */
  const handleInputChange = async (key: keyof FormData, value: string) => {
    const updatedFormData = {
      ...formData,
      [key]: value,
    };
    setFormData(updatedFormData);
    setError(''); // Réinitialiser les erreurs
    checkIsChanged(updatedFormData);

    // Save updated formData to AsyncStorage
    await saveTemporaryData(updatedFormData);
  };

  /**
   * 🇬🇧 Filter character input for names to match given limitation
   * 🇫🇷 Filtre l'entrée des caractère pour les nom pour quelle soit conforme au limitation donnée
   */
  const handleTextChange = (key: keyof FormData, value: string) => {
    value = value.replace(/[^a-zA-ZÀ-ÿ'\-\s]/g, '') // Filtrer les caractères non autorisés (autres que lettres, accents, espaces, apostrophes et tirets)
      .replace(/^[\s'-]+/, '')     // Filtrer les espaces, tirets et apostrophes en début de chaîne
      .replace(/[\s'-]{2,}/g, match => match[0])     // Remplacer les répétitions de caractères spéciaux par un seul
      .replace(/([^\s'-][A-ZÀ-Ÿ])/g, match => match.toLowerCase())     // Convertir les majuscules qui ne sont pas au début d'un bloc en minuscules
      .replace(/(?:^|[\s'-])([a-zà-ÿ])/g, match => match.toUpperCase());     // Assurer que chaque bloc commence par une majuscule, si nécessaire
    handleInputChange(key, value);
    setError('');
  };

  const handleNicknameChange = async (text: string) => {
    // Filter out unauthorized characters
    text = text.replace(/[^\p{L}0-9.-]/gu, '')
      .replace(/^[.-]+/, '') // Remove leading dots and dashes
      .replace(/[.-]{2,}/g, match => match[0]); // Replace consecutive dots and dashes with a single one

    // Check if username has changed
    setIsUsernameTaken(text === formDataBefore.userName); // Update isUsernameTaken state before verification
    setIsUsernameRepeated(true);
    setValidationErrors({});
    setError('');

    // Update form data immediately
    handleInputChange('userName', text);

    // Check if the new username is already taken
    if (text !== formDataBefore.userName) {
      setIsUsernameRepeated(false);
      const isTaken = await verifyExistingUserName(text);
      if (isTaken) {
        setValidationErrors({ nickname: translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonUserNameTaken });
        const suggestions = await generateUsernameSuggestions(text);
        setUsernameSuggestions(suggestions);
      } else {
        setValidationErrors({});
        setUsernameSuggestions([]);
      }
    }
  };


  /**
   * 🇬🇧 Handle the change of user's native language.
   * 🇫🇷 Gérer le changement de langue maternelle de l'utilisateur.
   */
  const handleNativeLanguageChange = async (language: string) => {
    const updatedFormData = {
      ...formData,
      nativeLanguage: language,
    };
    setFormData(updatedFormData);
    checkIsChanged(updatedFormData);
    try {
      //await AsyncStorage.setItem('nativeLanguage', language);
      await AsyncStorage.setItem('profileData1', JSON.stringify(updatedFormData));
    } catch (error) {
      console.error('Error during verification process:', error);
      setError(error instanceof Error ? error.message : 'An unknown error occurred');
    }
  };

  /**
   * 🇬🇧 Handle the change of app display language.
   * 🇫🇷 Gérer le changement de langue d'affichage de l'application.
   */
  const handleDisplayLanguageChange = async (language: string) => {
    const updatedFormData = {
      ...formData,
      appDisplayLanguages: language,
    };
    setFormData(updatedFormData);
    checkIsChanged(updatedFormData);
    try {
       // Vérifie si la langue d'affichage a changé
    // if (language !== formDataBefore.appDisplayLanguages) {
      await AsyncStorage.setItem('selectedLanguage', language);
      await AsyncStorage.setItem('profileData1', JSON.stringify(updatedFormData));
      setDisplayLanguage(language);
      dispatch(
        LanguageSlice.actions.changeLanguage({
          id: nanoid(),
          value: language, 
        })
      );
      simulateProgress();
    // } 
  } catch (error) {
    console.error('Error during verification process:', error);
    setError(error instanceof Error ? error.message : 'An unknown error occurred');
  }
  };

  /**
   * 🇬🇧 Get the flag component for the selected native language.
   * 🇫🇷 Obtenir le composant de drapeau pour la langue maternelle sélectionnée.
   */
  const selectedNativeLanguageFlag = countriesListSquareFlags.find(lang => lang.bigram === formData.nativeLanguage)?.FlagComponent;

  /**
   * 🇬🇧 Get the flag component for the selected display language.
   * 🇫🇷 Obtenir le composant de drapeau pour la langue d'affichage sélectionnée.
   */
  const selectedDisplayLanguageFlag = countriesListSquareFlags.find(lang => lang.bigram === displayLanguage)?.FlagComponent;

  /**
   * 🇬🇧 Handle form submission.
   * 🇫🇷 Gérer la soumission du formulaire.
   */
  const handleSubmit = async () => {
    // Check if required fields are empty
    if (!formData.firstName || !formData.userName || !formData.city) {
      setError(translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonMissingFields);
      return;
    }
    // Check if the first name is of minimum length
    if (formData.firstName.length < 2) {
      setError(translations.JsonCreateProfilePages.JsonFirstNamePlaceholder + ' ' + translations.JsonCreateProfilePages.JsonErrorNameMinLength);
      return;
    }
    if (validationErrors.nickname) {
      setError(translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonUserNameTaken);
      return;
    }
    // If no changes, navigate back to profile screen and delete the temp storage
    if (!isChanged) {
      try {
        await AsyncStorage.removeItem('profileData1');
        await AsyncStorage.removeItem('profileData2');
        await AsyncStorage.removeItem('profileData3');
        //console.log('Temp data removed)')
      } catch (error) {
        console.error('Error during verification process:', error);
        setError(error instanceof Error ? error.message : 'An unknown error occurred');
      }
      navigation.navigate('MyProfileScreen', { userData: user, userId: user._id });
      return;
    }
    setIsLoading(true);
    try {
      // Update user information without profile image
      const updated = await updateUser(user._id, formData);
      const submitData: Partial<User> = {
        ...formData,
        accountType: formData.accountType === "personal" || formData.accountType === "professional" ? formData.accountType : undefined,
        };
  
      if (updated) dispatch(UserSlice.actions.updateUserProperties({ id: nanoid(), value: submitData }));

      // Update profile image separately if an image is selected
      if (profileImageFile) {
        const image = {
          // Create a file object-like structure
          uri: 'file://' + formData.profileImage,
          name: profileImageFile.name,
          type: profileImageFile.type,
        } as unknown as File;
        await updateUserProfileImage(user._id, image);
      }
      //console.log('User updated successfully');
      // Refresh user information
      getUserById(user._id);

      // Change app language
      changeLanguage({ id: nanoid(), value: formData.appDisplayLanguages });
      try {
        // Remove temporary form data from AsyncStorage
        await AsyncStorage.removeItem('profileData1');
        await AsyncStorage.removeItem('profileData2');
        await AsyncStorage.removeItem('profileData3');
        //console.log('Temp data removed)')
      } catch (error) {
        console.error('Error during verification process:', error);
        setError(error instanceof Error ? error.message : 'An unknown error occurred');
      }
      // Navigate back to profile screen
      navigation.navigate('MyProfileScreen', { userData: user, userId: user._id });
    } catch (error) {
      console.error('Error during verification process:', error);
      setError(error instanceof Error ? error.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
      setIsChanged(false);
    }
  };

  /**
   * 🇬🇧 Handle the change of account type. (There is no difference between the accounts yet)
   * 🇫🇷 Gérer le changement du type de compte. (Il n'y a pas encore de difference entre les comptes)
   */
  const handleAccountTypeChange = async (accountType: string) => {
    setFormData(prevFormData => ({
      ...prevFormData,
      accountType: accountType,
    }));
    setIsChanged(accountType !== formDataBefore.accountType);
    await saveTemporaryData({
      ...formData,
      accountType: accountType,
    });
  };

  /**
   * 🇬🇧 Handle the continue button press.
   * 🇫🇷 Gérer l'appui sur le bouton de continuer.
   */
  const handleContinue = async () => {
    // Reset error state
    setError('');
    // If no changes, remove temporary form data and proceed to next step
    if (!isChanged) {
      try {
        await AsyncStorage.removeItem('profileData1');
      } catch (error) {
        setError(error instanceof Error ? error.message : 'An unknown error occurred');
      }
    }
    onNextStep(); // Proceed to next step
  };

  /**
   * 🇬🇧 Select appropriate image cropper component based on platform.
   * 🇫🇷 Sélectionner le composant de recadrage d'image approprié en fonction de la plateforme.
   */
  /**
   * 🇬🇧 Check if the form is complete.
   * 🇫🇷 Vérifier si le formulaire est complet.
   */
  const isFormComplete =
    formData.firstName.length >= 2 &&
    formData.userName &&
    formData.city &&
    (!isUsernameTaken || isUsernameRepeated)

/**
   * EN Handles user profile interactions for
   * 🇫🇷 Gère l'interaction de l'image de profil de l'utilisateur pour le changement de photo de profil
   */

  return (
    <View style={styles.container}>
    <ScrollView style={styles.editProfileContainer}>
      {error ? (
        <View style={styles.headerError}>
          <Text style={styles.headerErrorText}>{error}</Text>
        </View>
      ) : null}
      {/*showMultiplePictures ? ( //L'affichage du modal qui permet d'ajouter plusieur image de profile doit remplacer celui qui ne fait que remplacer l'image de profile
        <MultipleProfilePictures
          onBack={() => setShowMultiplePictures(false)}
          defaultProfileImage={formData.profileImage}
          profilePictureGallery={profilePictureGallery}
        />
      ) : (
      <View style={styles.profileImageContainer}>
      <View style={styles.profileImageContainer}>
        <View>
        <View style={styles.profileImageContainer}>
        <View>
          <Pressable onPress={openImagePickerModal}>
            {formData.profileImage ? (
              <Image key={formData.profileImage} source={{ uri: formData.profileImage }} style={styles.image as import('react-native').ImageStyle} />
            ) : (
              <Vectors.ProfilesNoGender />
            )*/}
      <View style={styles.profileImageContainer}>
        <View>
          <Pressable onPress={openImagePickerModal}>
            {formData.profileImage ? (
              <Image key={formData.profileImage} source={{ uri: formData.profileImage }} style={styles.image as ImageStyle}  />
            ) : (
              <Vectors.ProfilesNoGender />
            )}
          </Pressable>
        </View>
        {isLoading && <ProgressBar progress={progress} />}
        <View style={styles.camera}>
          <Pressable onPress={openImagePickerModal}>
            <Vectors.ProfilesCamera />
          </Pressable>
        </View>
        {isImageSelected && (
          <Modal modalVisible={cropperModalVisible} onClose={() => setCropperModalVisible(false)}>
             <ImageCropperMobile uri={selectedImage?.imageUrl ?? ''} handleCroppedImage={handleCroppedImage} />
          </Modal>
        )}
      </View>
      { <ProfileImagePickerModal onImageSelected={onImageSelectedHandler} modalVisible={modalVisible} setModalVisible={setModalVisible} /> }
      <View style={styles.compte}>
        <TouchableOpacity
          onPress={() => handleAccountTypeChange('personal')}
          style={[styles.ButtonPerso, formData.accountType === 'personal' && { backgroundColor: '#59C09B' }]}>
          <Text style={styles.textButtonPersoPro}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonPersonal}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleAccountTypeChange('professional')}
          style={[styles.ButtonPro, formData.accountType === 'professional' && { backgroundColor: '#59C09B' }]}>
          <Text style={styles.textButtonPersoPro}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonPro}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.userForm}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonFirstName}</Text>
          <TextInputCustomComponent
            Icon={Vectors.ProfilesLastName}
            placeholderText={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonFirstName}
            value={formData.firstName}
            handleTextChange={text => handleTextChange('firstName', text)}
            isPlaceHolderTextAlignCenter={false}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonNickname}</Text>
          <TextInputCustomComponent
            Icon={Vectors.ProfilesLastName}
            placeholderText={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonNickname}
            value={formData.userName}
            handleTextChange={text => handleNicknameChange(text)}
            isPlaceHolderTextAlignCenter={false}
          />
        </View>
        {validationErrors.nickname && (
          <View>
            <Text style={styles.errorText}>{validationErrors.nickname}</Text>
            <View style={styles.suggestionsContainer}>
              {usernameSuggestions.map((suggestion, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.suggestionButton}
                  onPress={() => handleNicknameChange(suggestion)}
                >
                  <Text>{suggestion}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonActivityAroundYourCity}</Text>
          <AddressAutoPicker 
            //onAddressSelect
            selectedAddress={user?.profile.city}
            setSelectedAddress={(text: string) => handleInputChange('city', text)}
            placeholder={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonActivityAroundYourCity}
          //addressType
          />
        </View>
        <LanguageSelector nativeLanguage={formData.nativeLanguage} onNativeLanguageChange={handleNativeLanguageChange} selectedNativeLanguageFlag={selectedNativeLanguageFlag} displayLanguage={displayLanguage} onDisplayLanguageChange={handleDisplayLanguageChange} selectedDisplayLanguageFlag={selectedDisplayLanguageFlag} />
      </View>
      </ScrollView>
      <BottomWhiteNav 
        items={[
          {label: ((isChanged || !isFormComplete)) ? translations.JsonProfilePages.JsonEditProfileScreen.JsonSaveButton : translations.JsonProfilePages.JsonEditProfileScreen.JsonCancelButton, onPress: () => handleSubmit()},
          {label: translations.JsonProfilePages.JsonEditProfileScreen.JsonContinueButton, onPress: () => handleContinue()},
        ]}
      />
    </View>
  );
};

export default EditProfileStep1Screen;
