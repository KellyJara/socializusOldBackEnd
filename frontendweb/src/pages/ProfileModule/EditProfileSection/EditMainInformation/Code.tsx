// 🇫🇷 Ce fichier gère la première étape pour les modifications profile (Image, Prenom, Surnom,Langue Maternelle,Langue d'Application). (FrameFigma014A FrameFigma014B)
// 🇬🇧 This file handles the first step for profile modification (Image, First Name, Nickname, Native Language, Application Language). (FrameFigma014A FrameFigma014B)
import React, {useState, useEffect} from 'react';
import {View, ScrollView, TouchableOpacity, Text, useWindowDimensions} from 'react-native';
import {useNavigation, NavigationProp, ParamListBase, useRoute} from '@react-navigation/native'; // Ajout de useRoute
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useError} from '../../../../contexts/ErrorContext';
import {verifyExistingUserName, generateUsernameSuggestions} from '../../../../components/ProfileSection/UniqueUserName/Code';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import countriesListSquareFlags from '../../../../components/GeneralSection/LanguagesFlags/LanguagesFlagsSquare';
import AddressAutoPicker from '../../../../components/PickerSection/AdressAutoProfilePicker/Code';
import {Vectors} from '../../../../constants/Vectors'; // Importation de Vectors depuis le premier fichier
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import LanguageSlice from '../../../../redux/Features/Language/LanguagesSlice';
import {nanoid} from '@reduxjs/toolkit';
import {userServices} from '../../../../services/user/UserServices';
import UserSlice from '../../../../redux/Features/Users/userSlice';
import BottomWhiteNavigator from '../../../../navigation/BottomNavigator/BottomWhiteNavigator/Code';
import {User} from '../../../../redux/Features/Users/userTypes';
import AccountTypeSelector from '../../../../components/ButtonSection/AccountTypeSelector/Code';
import LanguageSelector from '../../../../components/ProfileSection/LanguageSelector/Code';

import CustomDatePicker from '../../../../components/PickerSection/DateWheelPicker/Code';
import PhonePicker from '../../../../components/PickerSection/PhonePicker/Code';
import {countries as COUNTRY_CODES} from 'country-codes-flags-phone-codes';

import StyleDesktop from './Styles/StyleDesktop';
import StyleMobile from './Styles/StyleMobile';
import StyleTablet from './Styles/StyleTablet';
import ProfilePicturePicker from '../../../../components/PickerSection/ProfilePicturePicker/Code';
import ConfidentialitySettings from '../../../../components/ProfileSection/ConfidentialitySettings/Code';

interface IsSelected {
  email: boolean;
  phone: boolean;
  lastName: boolean;
  birthday: boolean;
  memberNumber: boolean;
}

interface EditProfileStep1ScreenProps {
  onNextStep: () => void;
}

interface FormData {
  profileImage: string;
  accountType: 'personal' | 'professional';
  firstName: string;
  lastname:string;
  userName: string;
  city: string;
  nativeLanguage: string;
  appDisplayLanguages: string;
  lastName: string;
  phone: string;
  dateOfBirth: string;
  email: string;
  useMyPhone: boolean;
  useMyLastName: boolean;
  useMyBirthday?: boolean;
  useMyAge?: boolean;
}

interface SelectedImageType {
  file?: File;
  imageUrl?: string;
}

const MIN_AGE = 18; // Constante du premier fichier

const EditProfileStep1Screen = ({onNextStep}: EditProfileStep1ScreenProps) => {
  const [modalVisible, setModalVisible] = useState(false); //Utiliser pour l'affichage du cropper lorsque l'on clique sur l'image de profile
  const {user} = useSelector((state: RootState) => state.user); // allUsers ajouté
  const {updateUser, updateUserProfileImage, getUserById} = userServices; // getUserByFilter ajouté
  const dispatch = useDispatch();

  const {translations} = useSelector((state: RootState) => state.language);
  const changeLanguage = LanguageSlice.actions.changeLanguage;
  const {error, setError} = useError();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null);
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const [progress, setProgress] = useState(0);
  const [displayLanguage, setDisplayLanguage] = useState('');
  const [_selectedFlag, setSelectedFlag] = useState<React.JSX.Element | null>(null);
  const [isChanged, setIsChanged] = useState(false);
  const [formDataBefore, setFormDataBefore] = useState<FormData>({
    profileImage: '',
    accountType: 'personal',
    firstName: '',
    lastname: '',
    userName: '',
    city: '',
    nativeLanguage: '',
    appDisplayLanguages: '',
    lastName: '',
    phone: '',
    dateOfBirth: '',
    email: '',
    useMyPhone: false,
    useMyLastName: false,
  });
  const [isImageSelected, setIsImageSelected] = useState(false);
  const [selectedImage, setSelectedImage] = useState<SelectedImageType | null>({imageUrl: user?.profile.mainProfileImageUrl});
  const [cropperModalVisible, setCropperModalVisible] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{[key: string]: string}>({});
  const [usernameSuggestions, setUsernameSuggestions] = useState<string[]>([]);
  const [isUsernameTaken, setIsUsernameTaken] = useState(false);
  const [isUsernameRepeated, setIsUsernameRepeated] = useState(true);
  const [formData, setFormData] = useState<FormData>({
    profileImage: '',
    accountType: 'personal',
    firstName: '',
    lastname: '',
    userName: '',
    city: '',
    nativeLanguage: '',
    appDisplayLanguages: '',
    lastName: '',
    phone: '',
    dateOfBirth: '',
    email: '',
    useMyPhone: false,
    useMyLastName: false,
    useMyBirthday: false, // Ajouté avec valeur par défaut
    useMyAge: false, // Ajouté avec valeur par défaut
  });

  const route = useRoute();

  const [isSelected, setIsSelected] = useState<IsSelected>({
    email: true,
    phone: false,
    lastName: false,
    birthday: false,
    memberNumber: true,
  });
  const [country, setCountry] = useState<string>('FR'); // Default country code
  const [previousDialCode, setpreviousDialCode] = useState<string>('+33'); // Default country code

  const {width} = useWindowDimensions();
  const isMobile = width <= 480; // Pour les téléphones
  const isTablet = width >= 480 && width < 1024; // Pour les tablettes

  let styles;  // Choix des styles en fonction de la largeur
  if (isMobile) {
    styles = StyleMobile;
  } else if (isTablet) {
    styles = StyleTablet; // Utilise tes styles de tablette ici
  } else {
    styles = StyleDesktop;
  }

  useEffect(() => {
    console.log('route params', route.params);
  }, [route.params]);

  useEffect(() => {
    const loadAllData = async () => {
      const storedDataStep1 = await AsyncStorage.getItem('profileData1'); // Charger les données de la première étape
      const storedDataStep2 = await AsyncStorage.getItem('profileData2'); // Charger les données de la deuxième étape

      const initialFormData: FormData = {
        profileImage: user?.profile.mainProfileImageUrl || '',
        accountType: user?.profile.accountType || 'personal',
        firstName: user?.profile.firstName || '',
        lastname: user?.profile.lastName || '',
        userName: user?.basicInfo.pseudo || '',
        city: user?.profile.city || '',
        nativeLanguage: user?.preferences.nativeLanguage || '',
        appDisplayLanguages: user?.preferences.appDisplayLanguages || user?.preferences.nativeLanguage || '',
        lastName: user?.profile.lastName || '',
        phone: user?.profile.phone || '',
        dateOfBirth: user?.profile.dateOfBirth ? new Date(user.profile.dateOfBirth).toISOString().split('T')[0] : '',
        email: user?.basicInfo.email || '',
        useMyPhone: user?.preferences.useMyPhone || false,
        useMyLastName: user?.preferences.useMyLastName || false,
        useMyBirthday: user?.preferences.useMyBirthday || false,
        useMyAge: user?.preferences.useMyAge || false,
      };

      let currentFormData = {...initialFormData};

      if (storedDataStep1) {
        const parsedData1: Partial<FormData> = JSON.parse(storedDataStep1);
        currentFormData = {...currentFormData, ...parsedData1};
      }

      if (storedDataStep2) {
        const parsedData2: Partial<FormData> = JSON.parse(storedDataStep2);
        currentFormData = {...currentFormData, ...parsedData2};
      }

      setFormData(currentFormData);
      setFormDataBefore(initialFormData); // formDataBefore est la version avant les modifs du user

      setIsSelected({
        phone: currentFormData.useMyPhone || false,
        lastName: currentFormData.useMyLastName || false,
        birthday: currentFormData.useMyBirthday || false,
        email: true,
        memberNumber: true,
      });

      setIsChanged(JSON.stringify(currentFormData) !== JSON.stringify(initialFormData));

      const cleanedInput = (currentFormData.phone || '').replace(/\s+/g, ''); // Use currentFormData.phone here

      const detectedCountry = detectCountryFromPhone(cleanedInput);
      if (detectedCountry) {
        setCountry(detectedCountry);
        setpreviousDialCode(COUNTRY_CODES.find(c => c.code === detectedCountry)?.dialCode || '+33');
      }
    };
    
    loadLanguagesAndData();
    loadAllData(); // Call loadAllData once inside useEffect
  }, [user]); // Dependencies: user

  const handleInputChange = async (name: keyof FormData, value: string | boolean | {length: number; width: number}) => {
    setFormData(prevState => {
      const processedValue = name === 'email' && typeof value === 'string' ? value.trim() : value;
      let updatedFormData = {...prevState, [name]: processedValue};

      if (name === 'phone' && typeof value === 'string' && value.length === 0) {
        updatedFormData = {...updatedFormData, useMyPhone: false};
        setIsSelected(prevSelected => ({...prevSelected, phone: false}));
      }
      const storageKey = ['lastName', 'phone', 'dateOfBirth', 'email', 'useMyPhone', 'useMyLastName', 'useMyBirthday', 'useMyAge'].includes(
        name as string,
      ) ? 'profileData2' : 'profileData1'; // Sauvegarder dans profileData1 ou profileData2 en fonction du champ

      AsyncStorage.setItem(storageKey, JSON.stringify(updatedFormData));
      setIsChanged(JSON.stringify(updatedFormData) !== JSON.stringify(formDataBefore)); // Comparaison avec formDataBefore
      return updatedFormData;
    });
    setError(''); // Réinitialiser les erreurs lors de la saisie
  };

  const detectCountryFromPhone = (phone: string) => {
    const cleaned = phone.replace(/\s+/g, '');
    const matchedCountry = COUNTRY_CODES.find(country => cleaned.startsWith(country.dialCode));
    if (matchedCountry) {
      return matchedCountry.code;
    }
    return null;
  };

  const handlePhoneNumberChange = (input?: string | '') => {
    const cleanedInput = (input || '').replace(/\s+/g, '');

    const detectedCountry = detectCountryFromPhone(cleanedInput);
    if (detectedCountry) {
      setCountry(detectedCountry);
      const matchedCountry = COUNTRY_CODES.find(c => c.code === detectedCountry);

      if (matchedCountry && matchedCountry.code !== country) {
        const withoutDialCode = cleanedInput.slice(matchedCountry.dialCode.length);
        input = withoutDialCode;
      }
    }
    handleInputChange('phone', input || '');
  };

  const handleCountryChange = (country: string) => {
    setIsChanged(true);
    console.log('previousDialCode', previousDialCode);
    formData.phone = formData.phone.slice(previousDialCode.length);
    setCountry(country);
    const newDialCode = COUNTRY_CODES.find(c => c.code === country)?.dialCode || '+33';
    setpreviousDialCode(newDialCode);
    const updatedPhone = `${newDialCode}${formData.phone}`;
    setFormData(prevState => ({...prevState, phone: updatedPhone}));
  };

  const calculateAge = (dateString: string): number | null => {
    if (!dateString) return null;
    const today = new Date();
    const birthDate = new Date(dateString);
    if (isNaN(birthDate.getTime())) return null;
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };
  const handleSaveDateOfBirth = (date: string) => {
    setError('');
    const age = calculateAge(date);
    if (age === null) {
      setError('Invalid Date');
      return;
    }
    if (age < MIN_AGE) {
      setError(
        translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonMinAgeError ||
          `Vous devez avoir au moins ${MIN_AGE} ans pour utiliser l'application.`,
      );
      return;
    }
    handleInputChange('dateOfBirth', date);
  };

  function splitMemberId(memberId: string): string {
    const regex = /^(\d+)([A-Z]+)$/;
    const match = memberId.match(regex);
    return match ? `${match[1]} ${match[2]}` : '';
  }
  const toggleSelection = (key: keyof IsSelected) => {
    setIsSelected(prevState => ({...prevState, [key]: !prevState[key]}));
    switch (key) {
      case 'phone':
        handleInputChange('useMyPhone', !formData.useMyPhone);
        break;
      case 'lastName':
        handleInputChange('useMyLastName', !formData.useMyLastName);
        break;
      case 'birthday':
        handleInputChange('useMyBirthday', !formData.useMyBirthday);
        break;
      case 'memberNumber':
        console.log("memberNumber selected")
        break;
      default:
        throw new Error(`Invalid key: ${key}`);
    }
  };

  const loadLanguagesAndData = async () => {
    const storedDisplayLanguage = await AsyncStorage.getItem('selectedLanguage'); // Retrieve user's selected display language from AsyncStorage
    const defaultLanguage = countriesListSquareFlags[0]; // Get the default language if no language is stored

    setFormData(prevFormData => ({ // Update form data with stored or default display language
      ...prevFormData,
      appDisplayLanguages: storedDisplayLanguage || defaultLanguage.bigram,
    }));
    setSelectedFlag(defaultLanguage.FlagComponent); // Set selected flag based on default language
    setDisplayLanguage(storedDisplayLanguage || defaultLanguage.language); // Set display language based on stored or default language

    const storedDataStep1 = await AsyncStorage.getItem('profileData1'); // Retrieve user's profile data from AsyncStorage
    const storedDataStep2 = await AsyncStorage.getItem('profileData2');

    const initialFormDataFromUser: FormData = {// Create a complete initialFormData object from user data
      profileImage: user?.profile.mainProfileImageUrl || '',
      accountType: user?.profile.accountType === 'personal' || user?.profile.accountType === 'professional' ? user.profile.accountType : 'personal',
      firstName: user?.profile.firstName || '',
      lastname: user?.profile.lastName|| '',
      userName: user?.basicInfo.pseudo || '',
      city: user?.profile.city || '',
      nativeLanguage: user?.preferences.nativeLanguage || '',
      appDisplayLanguages: user?.preferences.appDisplayLanguages || user?.preferences.nativeLanguage || '',
      lastName: user?.profile.lastName || '', // Include from secret
      phone: user?.profile.phone || '', // Include from secret
      dateOfBirth: user?.profile.dateOfBirth ? new Date(user.profile.dateOfBirth).toISOString().split('T')[0] : '', // Include from secret
      email: user?.basicInfo.email || '', // Include from secret
      useMyPhone: user?.preferences.useMyPhone || false, // Include from secret
      useMyLastName: user?.preferences.useMyLastName || false, // Include from secret
      useMyBirthday: user?.preferences.useMyBirthday || false, // Include from secret
      useMyAge: user?.preferences.useMyAge || false, // Include from secret
    };

    let currentLoadedData = {...initialFormDataFromUser}; // Start with full user data

    if (storedDataStep1) {
      const parsedData1: Partial<FormData> = JSON.parse(storedDataStep1);
      currentLoadedData = {...currentLoadedData, ...parsedData1}; // Merge stored step1
    }
    if (storedDataStep2) {
      const parsedData2: Partial<FormData> = JSON.parse(storedDataStep2);
      currentLoadedData = {...currentLoadedData, ...parsedData2}; // Merge stored step2
    }

    setFormData(currentLoadedData); // Set the formData and formDataBefore with the fully merged data
    setFormDataBefore(initialFormDataFromUser); // formDataBefore should always represent the original user data from DB

    setIsChanged(JSON.stringify(currentLoadedData) !== JSON.stringify(initialFormDataFromUser));

    setIsSelected({ // Update isSelected based on currentLoadedData
      phone: currentLoadedData.useMyPhone || false,
      lastName: currentLoadedData.useMyLastName || false,
      birthday: currentLoadedData.useMyBirthday || false,
      email: true, // Email is always true
      memberNumber: true, // MemberNumber is always true
    });

    const cleanedInput = (currentLoadedData.phone || '').replace(/\s+/g, ''); // Detect country from phone number loaded
    const detectedCountry = detectCountryFromPhone(cleanedInput);
    if (detectedCountry) {
      setCountry(detectedCountry);
      setpreviousDialCode(COUNTRY_CODES.find(c => c.code === detectedCountry)?.dialCode || '+33');
    }
  };

  // 🇬🇧 Checks if the form data has been modified and updates the IsChanged setter. The IsChanged setter is used to determine if the left button should be a save or cancel.
  // 🇫🇷 Vérifie si les données du formulaire ont été modifiées et met a jour le setter IsChanged. Le setter IsChanged qui permet de détérminer si le bouton de gauche sera un sauvegarder ou un cancel.
  const checkIsChanged = (updatedFormData: FormData) => {
    const isFormChanged = Object.keys(updatedFormData).some(key => updatedFormData[key as keyof FormData] !== formDataBefore[key as keyof FormData]);
    setIsChanged(isFormChanged);
  };

  // 🇬🇧 When you click on the profile picture it open the modal that allow you to change profile picture
  // 🇫🇷 Lorsque vous cliquez sur la photo de profil, la fenêtre modale s'ouvre et vous permet de changer la photo de profil.
  const openImagePickerModal = () => {
    setModalVisible(true);
  };
  const handleGoBack = async () => {
    try {// Supprime les données temporaires, quelle que soit la navigation
      await AsyncStorage.removeItem('profileData1');
      await AsyncStorage.removeItem('profileData2');
      await AsyncStorage.removeItem('profileData3');
    } catch (error) {
      console.error('Failed to remove form data from AsyncStorage', error);
    }
  };

  // 🇬🇧 When a picture is selected the cropper is called
  // 🇫🇷 Lorsqu'une image est sélectionnée, le recadrage est appelé
  const onImageSelectedHandler = (data: SelectedImageType) => {
    setSelectedImage(data);
    setIsImageSelected(true);
    setCropperModalVisible(true);
  };

  // 🇬🇧 When the picture has been cropped, this new cropped image gets a URL and replace the former image, a simulated progress bar is shown but doesn't represent anything
  // 🇫🇷 Lorsque l'image a été recadrée, cette nouvelle image recadrée reçoit une URL et remplace l'ancienne image, une barre de progression simulée est affichée mais ne représente rien.
  type CroppedImage = {
    file: File;
    imageUrl: string;
  };

  const handleCroppedImage = (croppedImage: CroppedImage) => {
    setError('');
    setSelectedImage(croppedImage);
    setCropperModalVisible(false);
    const imageUrl = URL.createObjectURL(croppedImage.file);
    setFormData(prevFormData => ({
      ...prevFormData,
      profileImage: imageUrl,
    }));
    setProfileImageFile(croppedImage.file);
    setIsChanged(true);
    simulateProgress();
  };

  // 🇬🇧 A simulated progress bar that doesn't represent any calculation
  // 🇫🇷 Une barre de progression simulée qui ne représente aucun calcul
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

  // 🇬🇧 Saves updated form data to temporary AsyncStorage storage.
  // 🇫🇷 Enregistre les données du formulaire mises à jour dans le stockage temporaire AsyncStorage.
  const saveTemporaryData = async (updatedFormData: Partial<FormData>) => {
    try {
      await AsyncStorage.setItem('profileData1', JSON.stringify(updatedFormData));
    } catch (error) {
      console.error('Error during verification process:', error);
      setError(error instanceof Error ? error.message : 'An unknown error occurred');
    }
  };

  // 🇬🇧 Filter character input for names to match given limitation
  // 🇫🇷 Filtre l'entrée des caractère pour les nom pour quelle soit conforme au limitation donnée
  const handleTextChange = (key: keyof FormData, value: string) => {
    value = value
      .replace(/[^a-zA-ZÀ-ÿ'\-\s]/g, '') // Filtrer les caractères non autorisés (autres que lettres, accents, espaces, apostrophes et tirets)
      .replace(/^[\s'-]+/, '') // Filtrer les espaces, tirets et apostrophes en début de chaîne
      .replace(/[\s'-]{2,}/g, match => match[0]) // Remplacer les répétitions de caractères spéciaux par un seul
      .replace(/([^\s'-][A-ZÀ-Ÿ])/g, match => match.toLowerCase()) // Convertir les majuscules qui ne sont pas au début d'un bloc en minuscules
      .replace(/(?:^|[\s'-])([a-zà-ÿ])/g, match => match.toUpperCase()); // Assurer que chaque bloc commence par une majuscule, si nécessaire
    handleInputChange(key, value);
    setError('');
  };

  const handleNicknameChange = async (text: string) => {
    text = text // Filter out unauthorized characters
      .replace(/[^\p{L}0-9.-]/gu, '')
      .replace(/^[.-]+/, '') // Remove leading dots and dashes
      .replace(/[.-]{2,}/g, match => match[0]); // Replace consecutive dots and dashes with a single one

    setIsUsernameTaken(text === formDataBefore.userName); // Update isUsernameTaken state before verification
    setIsUsernameRepeated(true);
    setValidationErrors({});
    setError('');

    handleInputChange('userName', text); // Update form data immediately

    if (text !== formDataBefore.userName) { // Check if the new username is already taken
      setIsUsernameRepeated(false);
      const isTaken = await verifyExistingUserName(text);
      if (isTaken) {
        setValidationErrors({nickname: translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonUserNameTaken});
        const suggestions = await generateUsernameSuggestions(text);
        setUsernameSuggestions(suggestions);
      } else {
        setValidationErrors({});
        setUsernameSuggestions([]);
      }
    }
  };

  // 🇬🇧 Handle the change of user's native language.
  // 🇫🇷 Gérer le changement de langue maternelle de l'utilisateur.
  const handleNativeLanguageChange = async (language: string) => {
    const updatedFormData = {
      ...formData,
      nativeLanguage: language,
    };
    setFormData(updatedFormData);
    checkIsChanged(updatedFormData);
    try {
      await AsyncStorage.setItem('profileData1', JSON.stringify(updatedFormData));
    } catch (error) {
      console.error('Error during verification process:', error);
      setError(error instanceof Error ? error.message : 'An unknown error occurred');
    }
  };

  // 🇬🇧 Handle the change of app display language.
  // 🇫🇷 Gérer le changement de langue d'affichage de l'application.
  const handleDisplayLanguageChange = async (language: string) => {
    const updatedFormData = {
      ...formData,
      appDisplayLanguages: language,
    };
    setFormData(updatedFormData);
    checkIsChanged(updatedFormData);
    try {
      await AsyncStorage.setItem('selectedLanguage', language);
      await AsyncStorage.setItem('profileData1', JSON.stringify(updatedFormData));
      setDisplayLanguage(language);
      dispatch(
        LanguageSlice.actions.changeLanguage({
          id: nanoid(),
          value: language,
        }),
      );
      simulateProgress();
    } catch (error) {
      console.error('Error during verification process:', error);
      setError(error instanceof Error ? error.message : 'An unknown error occurred');
    }
  };

  // 🇬🇧 Get the flag component for the selected native language.
  // 🇫🇷 Obtenir le composant de drapeau pour la langue maternelle sélectionnée.
  const selectedNativeLanguageFlag = countriesListSquareFlags.find(lang => lang.bigram === formData.nativeLanguage)?.FlagComponent;

  // 🇬🇧 Get the flag component for the selected display language.
  // 🇫🇷 Obtenir le composant de drapeau pour la langue d'affichage sélectionnée.
  const selectedDisplayLanguageFlag = countriesListSquareFlags.find(lang => lang.bigram === displayLanguage)?.FlagComponent;

  // 🇬🇧 Handle form submission.
  // 🇫🇷 Gérer la soumission du formulaire.
  const handleSubmit = async () => {
    if (!formData.firstName || !formData.userName || !formData.city) { // Check if required fields are empty
      setError(translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonMissingFields);
      return;
    }
    if (formData.firstName.length < 2) { // Check if the first name is of minimum length
      setError(translations.JsonCreateProfilePages.JsonFirstNamePlaceholder + ' ' + translations.JsonCreateProfilePages.JsonErrorNameMinLength);
      return;
    }
     // If the name doesn't respect the appropriate length then return an error message
    if (formData.lastName.length < 2) {
      setError(translations.JsonCreateProfilePages.JsonLastNamePlaceholder + ' ' + translations.JsonCreateProfilePages.JsonErrorNameMinLength);
      return;
    }
    if (validationErrors.nickname) {
      setError(translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonUserNameTaken);
      return;
    }
    if (!isChanged) { // If no changes, navigate back to profile screen and delete the temp storage
      try {
        await AsyncStorage.removeItem('profileData1');
        await AsyncStorage.removeItem('profileData2');
        await AsyncStorage.removeItem('profileData3');
      } catch (error) {
        console.error('Error during verification process:', error);
        setError(error instanceof Error ? error.message : 'An unknown error occurred');
      }
      navigation.navigate('MyProfileScreen', {userData: user, userId: user?._id});
      return;
    }
    setIsLoading(true);

    if (!user?._id) {
    setError('User ID is missing.');
    return;
}
    try {
      const updated = await updateUser(user?._id, formData); // Update user information without profile image
      const submitData: Partial<User> = {
        ...formData,
        accountType: formData.accountType === 'personal' || formData.accountType === 'professional' ? formData.accountType : undefined,
      };

      if (updated) dispatch(UserSlice.actions.updateUserProperties({id: nanoid(), value: submitData}));

      if (profileImageFile) { // Update profile image separately if an image is selected
        const image = profileImageFile;
        await updateUserProfileImage(user?._id, image);
      }
  
      getUserById(user?._id); // Refresh user information

      // Change app language
      changeLanguage({id: nanoid(), value: formData.appDisplayLanguages});
      try { // Remove temporary form data from AsyncStorage
        await AsyncStorage.removeItem('profileData1');
        await AsyncStorage.removeItem('profileData2');
        await AsyncStorage.removeItem('profileData3');
      } catch (error) {
        console.error('Error during verification process:', error);
        setError(error instanceof Error ? error.message : 'An unknown error occurred');
      }
      navigation.navigate('MyProfileScreen', {userData: user, userId: user?._id}); // Navigate back to profile screen
    } catch (error) {
      console.error('Error during verification process:', error);
      setError(error instanceof Error ? error.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
      setIsChanged(false);
    }
  };

  // 🇬🇧 Handle the change of account type. (There is no difference between the accounts yet)
  // 🇫🇷 Gérer le changement du type de compte. (Il n'y a pas encore de difference entre les comptes)
  const handleAccountTypeChange = async (accountType: string) => { // Ensure the incoming `accountType` string is cast to the correct union type. This check is crucial to satisfy TypeScript
    const newAccountType: 'personal' | 'professional' = accountType === 'personal' || accountType === 'professional' ? accountType : 'personal'; // Provide a default if somehow an invalid string is passed
    setFormData(prevFormData => ({
      ...prevFormData,
      accountType: newAccountType, // Use the type-safe value
    }));
    setIsChanged(newAccountType !== formDataBefore.accountType); // Compare with newAccountType

    await saveTemporaryData({
      ...formData, // Spread existing formData
      accountType: newAccountType, // Override with the type-safe value
    });
  };

  // 🇬🇧 Handle the continue button press.
  // 🇫🇷 Gérer l'appui sur le bouton de continuer.
  const handleContinue = async () => {
    setError(''); // Reset error state
    if (!isChanged) { // If no changes, remove temporary form data and proceed to next step
      try {
        await AsyncStorage.removeItem('profileData1');
      } catch (error) {
        setError(error instanceof Error ? error.message : 'An unknown error occurred');
      }
    }
    onNextStep(); // Proceed to next step
  };

  // 🇬🇧 Check if the form is complete.
  // 🇫🇷 Vérifier si le formulaire est complet.
  const isFormComplete = formData.firstName.length >= 2 && formData.userName && formData.city && (!isUsernameTaken || isUsernameRepeated);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={true}>
        {error ? (
          <View style={styles.headerError}>
            <Text style={styles.headerErrorText}>{error}</Text>
          </View>
        ) : null}
        <View style={styles.logoConfidentiality}>
          <Vectors.ProfilesConfidential />
          <Text style={styles.textConfidential}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonWarning}</Text>
          <Text style={styles.textSecurity}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonSecretInfoText}</Text>
        </View>
        {/* Partie du "Step 1" (Gestion de l'image de profil et type de compte) */}
        <View style={styles.topSectionRow}>
          <View style={styles.imageColumn}>
            <ProfilePicturePicker
              isTablet={isTablet}
              handleCroppedImage={handleCroppedImage as (_croppedImage: SelectedImageType) => void}
              openImagePickerModal={openImagePickerModal}
              closeImagePickerModal={() => setModalVisible(false)}
              handleCropperModalVisible={() => setCropperModalVisible}
              onImageSelectedHandler={onImageSelectedHandler}
              isImageSelected={isImageSelected}
              imagePickerModalVisible={modalVisible}
              cropperModalVisible={cropperModalVisible}
              isLoading={isLoading}
              selectedImage={selectedImage}
              progress={progress}
            />
          </View>

          <View style={styles.formColumn}>
            <View style={styles.compte}>
              <AccountTypeSelector selectedAccountType={formData.accountType} onAccountTypeChange={handleAccountTypeChange} />
            </View>
            <View style={styles.userForm}>
              <View style={styles.inputContainer}>
                <TextInputCustomComponent
                  Icon={Vectors.ProfilesLastName}
                  placeholderText={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonFirstName}
                  value={formData.firstName}
                  handleTextChange={text => handleTextChange('firstName', text)}
                  isPlaceHolderTextAlignCenter={false}
                />
              </View>

              <View style={styles.inputContainer}>                        
                <TextInputCustomComponent
                  Icon={Vectors.ProfilesLastName}
                  placeholderText={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonLastName}
                  value={formData.lastName}
                  handleTextChange={text => handleTextChange('lastName', text)}
                  isPlaceHolderTextAlignCenter={false}
                />
                </View>
          <Text style={styles.label}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonNickname}</Text>

              <View style={styles.inputContainer}>
                <TextInputCustomComponent
                  Icon={Vectors.ProfilesLastName}
                  placeholderText={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonNickname}
                  value={formData.userName}
                  handleTextChange={text => handleNicknameChange(text)}
                  isPlaceHolderTextAlignCenter={false}
                  maxLength={15}
                />
              </View>
              {validationErrors.nickname && (
                <View>
                  <Text style={styles.errorText}>{validationErrors.nickname}</Text>
                  <View style={styles.suggestionsContainer}>
                    {usernameSuggestions.map((suggestion, index) => (
                      <TouchableOpacity key={index} style={styles.suggestionButton} onPress={() => handleNicknameChange(suggestion)}>
                        <Text>{suggestion}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}

              <View style={styles.inputContainer}>
                <AddressAutoPicker
                  selectedAddress={user?.profile.city}
                  setSelectedAddress={(text: string) => handleInputChange('city', text)}
                  placeholder={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonActivityAroundYourCity}
                />
              </View>
            </View>
          </View>
        </View>
        <View style={styles.secondSectionRow}>
          <LanguageSelector
            nativeLanguage={formData.nativeLanguage}
            onNativeLanguageChange={handleNativeLanguageChange}
            selectedNativeLanguageFlag={selectedNativeLanguageFlag}
            displayLanguage={displayLanguage}
            onDisplayLanguageChange={handleDisplayLanguageChange}
            selectedDisplayLanguageFlag={selectedDisplayLanguageFlag}
          />
          <View style={styles.rightSecondColumn}>
            <View style={styles.columnPair}>
              <View style={styles.input}>
                <CustomDatePicker handleSave={handleSaveDateOfBirth} initialDate={formData.dateOfBirth} />
              </View>
              <View style={styles.numberContainer}>
                <Text style={styles.labelTextDesc}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonPhoneNumberDescription}</Text>
                <PhonePicker
                  placeholder={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonPhoneNumber}
                  value={formData.phone}
                  onPhoneNumberChange={handlePhoneNumberChange}
                  onCountryChange={handleCountryChange}
                  country={country}
                  onPhoneVerification={handlePhoneNumberChange}
                />
              </View>
            </View>
            <View style={styles.columnPair2}>
              <View style={styles.input}>
                <TextInputCustomComponent
                  Icon={Vectors.ProfilesArobase}
                  placeholderText={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonEmail}
                  value={formData.email}
                  handleTextChange={text => handleInputChange('email', text)}
                  isPlaceHolderTextAlignCenter={false}
                />
              </View>

              <View style={styles.label}>
                <Text style={styles.labelText}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonYourMembershipIs}</Text>
                <Text style={styles.memberId}> {splitMemberId(user?.basicInfo.memberId)} </Text>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.ButtonSelection}>
          <ConfidentialitySettings style={styles.Confidentiality} iconStyle={styles.logoBirthday} textStyle={styles.labelText} type="showAge" isSelected={formData.useMyAge ?? false} toggleSelection={(value: boolean) => handleInputChange('useMyAge', value)} disabled={!formData.dateOfBirth}
          />
          <ConfidentialitySettings style={styles.Confidentiality} iconStyle={styles.logoBirthday} textStyle={styles.labelText} type="addFriendPhone" isSelected={isSelected.phone} toggleSelection={() => toggleSelection('phone')} disabled={!formData.phone}
          />
          <ConfidentialitySettings style={styles.Confidentiality} iconStyle={styles.logoBirthday} textStyle={styles.labelText} type="addFriendLastname" isSelected={isSelected.lastName} toggleSelection={() => toggleSelection('lastName')} disabled={!formData.lastName}
          />
          <ConfidentialitySettings style={styles.Confidentiality} iconStyle={styles.logoBirthday} textStyle={styles.labelText} type="addFriendBirthday" isSelected={isSelected.birthday} toggleSelection={() => toggleSelection('birthday')} disabled={!formData.dateOfBirth}
          />
        </View>
        {/* Barre de navigation inférieure (commune aux deux "étapes" */}
        <BottomWhiteNavigator
          items={[
            {
              label: isChanged
                ? translations.JsonProfilePages.JsonEditProfileScreen.JsonSaveButton
                : translations.JsonProfilePages.JsonEditProfileScreen.JsonCancelButton,
              onPress: isChanged ? () => handleSubmit() : () => handleGoBack(),
              disabled: isChanged && !isFormComplete,
            },
            {
              label: translations.JsonProfilePages.JsonEditProfileScreen.JsonContinueButton,
              onPress: () => handleContinue(),
              disabled: !isFormComplete,
            },
          ]}
        />
      </ScrollView>
    </View>
  );
};

export default EditProfileStep1Screen;