// 🇫🇷 Ce fichier gère la deuxième étape pour les modifications profile (Nom, Numéro de téléphone, Date de naissance, Email, Gestion des options d'ajout d'amis). (FrameFigma016A FrameFigma016C)
// 🇬🇧 This file handles the second step for profile modifications (Last Name, Phone Number, Date of Birth, Email, Manage Friend Options). (FrameFigma016A FrameFigma016C)
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationProp, ParamListBase, useNavigation,useRoute } from '@react-navigation/native';
import SwitchBtn from '../../../../components/ButtonSection/SwitchButton/Code';
import { Vectors } from '../../../../constants/Vectors';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import { useError } from '../../../../contexts/ErrorContext';
import CustomDatePicker from '../../../../components/PickerSection/DateWheelPicker/Code';
import PhonePicker from '../../../../components/PickerSection/PhonePicker/Code';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import { userServices } from '../../../../services/user/UserServices';
import UserSlice from '../../../../redux/Features/Users/userSlice';
import { nanoid } from '@reduxjs/toolkit';
import BottomWhiteNav from '../../../../components/NavigatorSection/BottomNavigator/BottomWhiteNavigator/Code';
import { countries as COUNTRY_CODES } from 'country-codes-flags-phone-codes';
import MyModal from '../../../../components//ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';
import EditMailModal from  '../../../../components/ModalPopUpModule/ModalSection/EditMailModal/Code';
// import type { CountryCode } from 'react-native-country-picker-modal'; 

// Import Styles

import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

interface EditProfileStep2ScreenProps {
  onNextStep: () => void;
}

// Define the interface for the expected route params
/*interface RouteParams {
  userFriendId: string;
  action: string;
  activityId: string;
}*/

interface FormData {
  lastName: string;
  phone: string;
  dateOfBirth: string;
  email: string;
  useMyPhone: boolean;
  useMyLastName: boolean;
  useMyBirthday?: boolean;
  useMyAge?: boolean;
}

interface IsSelected { //Used by the clickable button
  email: boolean;
  phone: boolean;
  lastName: boolean;
  birthday: boolean;
  memberNumber: boolean;
}

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};


const EditProfileStep2Screen = ({ onNextStep }: EditProfileStep2ScreenProps) => {
  const styles = getStyles();
  const { user, allUsers } = useSelector((state: RootState) => state.user);
  const { updateUser, getUserByFilter } = userServices;
  const { translations } = useSelector((state: RootState) => state.language);
  const { error, setError } = useError();
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const [_isLoading, setIsLoading] = useState<boolean>(false);
  const [isChanged, setIsChanged] = useState<boolean>(false);
  const [formDataBefore, setFormDataBefore] = useState<FormData | null>(null);
  const dispatch = useDispatch();
  const [editMailModalVisible,setEditMailModalVisible]=useState<boolean>(false);

  const route = useRoute();
  const  userFriendId  = route.params;
  const  activityId  = route.params;
  const action = route.params;

useEffect(() => {console.log("route params",route.params);},[route.params]); 

  /**
   * 🇬🇧 State for form variables
   * 🇫🇷 State pour les variable du formulaire
   */

  const fetchUser = () => {
    getUserByFilter(allUsers, user._id);
    console.log(user._id);
  };

  const [formData, setFormData] = useState<FormData>({
    lastName: '',
    phone: '',
    dateOfBirth: '',
    email: '',
    useMyPhone: false,
    useMyLastName: false,
  });

  /**
   * 🇬🇧 State for the “Choose how members can add you as a friend:” button.
   * 🇫🇷 State pour les bouton du "Choisis comment les membres peuvent t'ajouter en tant qu'ami:"
   */
  const [isSelected, setIsSelected] = useState<IsSelected>({
    email: true,
    phone: false,
    lastName: false,
    birthday: false,
    memberNumber: true,
  });
  const [addAsFriend, setAddAsFriend] = useState<boolean>(false);
  //const [isVisible, setIsVisible] = useState<boolean>(false);
  const [country, setCountry] = useState<string>('FR'); // Default country code
  const [previousDialCode, setpreviousDialCode] = useState<string>('+33'); // Default country code
  const emailRegex = /^[\w.!#$%&'*+/=?^`{|}~-]+@\w+(\.\w+)+$/;
  const phoneRegexDialCode = /^\+\d{2,4}[1-9]\d{8}$/; // ex : +33612345678
  const phoneRegexZero = /^0[1-9]\d{8}$/; // ex : 0612345678
  const phoneRegexNoZero = /^[1-9]\d{8}$/; // ex : 612345678



  /**
   * 🇬🇧 Loads user information and profile data from temporary AsyncStorage if available, otherwise from DB and initial values, (sponsorship and email cannot be unchecked).
   * 🇫🇷 Charge les information de l'utilisateur et les données de profil depuis AsyncStorage temporaire s'il existe, sinon depuis la DB et les valeur initiale, (le sponsorship et email ne peuvent etre decocher).
   */
  useEffect(() => {
    const loadData = async () => {
      const storedData = await AsyncStorage.getItem('profileData2');

      const initialFormData: FormData = {
        lastName: user.profile.lastName || '',
        phone: user.profile.phone || '',
        dateOfBirth: user.profile.dateOfBirth ? new Date(user.profile.dateOfBirth).toISOString().split('T')[0] : '',
        email: user.basicInfo.email || '',
        useMyPhone: user.preferences.useMyPhone || false,
        useMyLastName: user.preferences.useMyLastName || false,
        useMyBirthday: user.preferences.useMyBirthday || false,
        useMyAge: user.preferences.useMyAge || false,
      };

      if (storedData) {
        const parsedData: FormData = JSON.parse(storedData);
        setFormData(parsedData);
        setFormDataBefore(initialFormData);
        setIsSelected({
          phone: parsedData.useMyPhone || false,
          lastName: parsedData.useMyLastName || false,
          birthday: parsedData.useMyBirthday || false,
          email: true,
          memberNumber: true,
        });
        // Save the integrity of the save/cancel button state
        setIsChanged(JSON.stringify(parsedData) !== JSON.stringify(formDataBefore));
      } else if (user) {
        setFormData(initialFormData);
        setFormDataBefore(initialFormData);
        setIsSelected({
          phone: user.preferences.useMyPhone || false,
          lastName: user.preferences.useMyLastName || false,
          birthday: user.preferences.useMyBirthday || false,
          email: true,
          memberNumber: true,
        });
      }
    };

    // 🇫🇷 Charger le pays du numéro de téléphone s'il existe
      const cleanedInput = (user.profile.phone || '').replace(/\s+/g, '');
    
      // 🇫🇷 1. Vérifier si un indicatif de pays est détecté
      // 🇬🇧 1. Check if a country code is detected
      const detectedCountry = detectCountryFromPhone(cleanedInput);
      if ((detectedCountry)){
        setCountry(detectedCountry);
        setpreviousDialCode(COUNTRY_CODES.find(c => c.code === detectedCountry)?.dialCode || '+33'); // 🇫🇷 Si le pays n'est pas trouvé, utiliser la France par défaut
      }

    loadData();
  }, [user]);

  /**
   * 🇬🇧 Handles input changes by updating form data and saving it to AsyncStorage.
   * 🇫🇷 Gère les changements de saisie en mettant à jour les données du formulaire et en les sauvegardant dans AsyncStorage.
   */
  const handleInputChange = async (name: keyof FormData, value: string | boolean | {length: number, width: number}) => {
    setFormData(prevState => {
      const processedValue = name === 'email' && typeof value === 'string' ? value.trim() : value;
      let updatedFormData = { ...prevState, [name]: processedValue };
      if (name === 'phone' && typeof value === 'string' && value.length === 0) {
        updatedFormData = { ...updatedFormData, useMyPhone: false };
        setIsSelected(updatedFormData => ({ ...updatedFormData, phone: false }));
      }
      setIsChanged(JSON.stringify(updatedFormData) !== JSON.stringify(formDataBefore));
      AsyncStorage.setItem('profileData2', JSON.stringify(updatedFormData));
      return updatedFormData;
    });
  };

  /**
   * 🇬🇧 Filter character input for names to match given limitation
   * 🇫🇷 Filtre l'entrée des caractère pour les nom pour quelle soit conforme au limitation donnée
   */
  const handleNameChange = (key: keyof FormData, value: string) => {
    value = value.replace(/[^a-zA-ZÀ-ÿ'\-\s]/g, '') // Filtrer les caractères non autorisés (autres que lettres, accents, espaces, apostrophes et tirets)
      .replace(/^[\s'-]+/, '')     // Filtrer les espaces, tirets et apostrophes en début de chaîne
      .replace(/[\s'-]{2,}/g, match => match[0])     // Remplacer les répétitions de caractères spéciaux par un seul
      .replace(/([^\s'-][A-ZÀ-Ÿ])/g, match => match.toLowerCase())     // Convertir les majuscules qui ne sont pas au début d'un bloc en minuscules
      .replace(/(?:^|[\s'-])([a-zà-ÿ])/g, match => match.toUpperCase());     // Assurer que chaque bloc commence par une majuscule, si nécessaire
    handleInputChange(key, value);
    setError('');
  };

    /**
   * 🇬🇧 Handles phone number modifications. 
   * 🇫🇷 Gère les modifications du numéro de téléphone
   */
  const detectCountryFromPhone = (phone: string) => {
    // 🇫🇷 Supprimer les espaces pour éviter les faux négatifs
    // 🇬🇧 Remove spaces to avoid false negatives
    const cleaned = phone.replace(/\s+/g, '');
  
    // 🇫🇷 Rechercher un dialCode qui correspond au début du numéro
    // 🇬🇧 Search for a dialCode that matches the beginning of the number
    const matchedCountry = COUNTRY_CODES.find(country =>
      cleaned.startsWith(country.dialCode)
    );
  
    if (matchedCountry) {
      return matchedCountry.code; // ex: "FR"
    }
  
    return null;
  };

    /**
   * 🇬🇧 Handles phone number modifications. 
   * 🇫🇷 Gère les modifications du numéro de téléphone
   */
    const handlePhoneNumberChange = (input?: string | '') => {
      const cleanedInput = (input || '').replace(/\s+/g, '');
    
      // 🇫🇷 1. Vérifier si un indicatif de pays est détecté
      // 🇬🇧 1. Check if a country code is detected
      const detectedCountry = detectCountryFromPhone(cleanedInput);
      if ((detectedCountry)) {
        setCountry(detectedCountry);
        // setCountryDialCode(COUNTRY_CODES.find(c => c.code === detectedCountry)?.dialCode || '+33'); // 🇫🇷 Si le pays n'est pas trouvé, utiliser la France par défaut
    
        const matchedCountry = COUNTRY_CODES.find(c => c.code === detectedCountry);

        // 🇫🇷 Si le pays détecté ne correspond pas au pays sélectionné, supprimer l'indicatif du début
        if (matchedCountry && (matchedCountry.code !== country)) {
          // 🇫🇷 Supprimer uniquement l'indicatif du début
          // 🇬🇧 Remove only the beginning dial code
          const withoutDialCode = cleanedInput.slice(matchedCountry.dialCode.length);
          input = withoutDialCode;
        }
      }
  
    //🇫🇷 2. Mettre à jour le champ
    //🇬🇧 2. Update the field
    handleInputChange('phone', input || '');
  };  
    
    /**
   * 🇬🇧 Handles changes in the selected country.
   * 🇫🇷 Gère les changements dans le pays sélectionné.
   */
  const handleCountryChange = (country : string) => {
    setIsChanged(true);
    console.log('previousDialCode', previousDialCode);
    formData.phone = formData.phone.slice(previousDialCode.length); 
    setCountry(country);
    const newDialCode = COUNTRY_CODES.find(c => c.code === country)?.dialCode || '+33';
    setpreviousDialCode(newDialCode);
    const updatedPhone = `${newDialCode}${formData.phone}`;
    setFormData(prevState => ({ ...prevState, phone: updatedPhone }));
  };

  /**
   * 🇬🇧 Handles saving date of birth.
   * 🇫🇷 Gère la sauvegarde de la date de naissance.
   */
  const handleSave = (date: string) => {
    handleInputChange('dateOfBirth', date);
  };

  /**
   * 🇬🇧 Toggles the selection state of a specific key and updates the button data accordingly.
   * 🇫🇷 Bascule l'état de sélection d'une clé spécifique et met à jour les données des boutons en conséquence.
   */
  const toggleSelection = (key: keyof IsSelected) => {
    setIsSelected(prevState => ({ ...prevState, [key]: !prevState[key] }));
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
      /*case 'age':
        handleInputChange('useMyAge', !formData.useMyAge);
        break;*/
      default:
        throw new Error(`Invalid key: ${key}`);
    }
  };

  /**
   * 🇬🇧 Handles form submission.
   * 🇫🇷 Gère la soumission du formulaire.
   */
  const handleSubmit = async () => {
    // If the email is invalid then return an error message
    if (!emailRegex.test(formData.email)) {
      setError(translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailErrorMessage);
      return;
    }

    // If the phone number is invalid then return an error message
    formData.phone = formData.phone.replace(/ /g, ""); // Remove spaces from the phone number
    if (formData.phone.length > 0) {
    if (!phoneRegexDialCode.test(formData.phone) && !phoneRegexZero.test(formData.phone) && !phoneRegexNoZero.test(formData.phone)) {
      setError(translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonPhoneNumberCharLimit);
      return;
    }

    // We first remove the dial code from the phone number if it is present
    if(formData.phone.startsWith('+')) {
    const countryDialCode = COUNTRY_CODES.find(c => c.code === country);
    console.log('countryDialCode', countryDialCode);
    console.log('countryDialCode.dialCode', countryDialCode?.dialCode);
    console.log('formData.phone before slice', formData.phone);

    if (countryDialCode)
      formData.phone = formData.phone.slice(countryDialCode.dialCode.length);
      console.log('formData.phone after slice', formData.phone);
    }

    if (phoneRegexZero.test(formData.phone)) {
      formData.phone = formData.phone.slice(1); // We remove the first 0
    }

    // We add the dial code to the phone number if it is not already present
    if (!formData.phone.startsWith('+')) {
    // Rechercher un dialCode qui correspond au début du numéro
    const countryDialCode = COUNTRY_CODES.find(c => c.code === country);
    formData.phone = countryDialCode?.dialCode + formData.phone;
    }
}
    // If the name doesn't respect the appropriate length then return an error message
    if (formData.lastName.length < 2) {
      setError(translations.JsonCreateProfilePages.JsonLastNamePlaceholder + ' ' + translations.JsonCreateProfilePages.JsonErrorNameMinLength);
      return;
    }
    // If there is no change, then delete the temporary storage and return to the profile screen
    if (!isChanged) {
      try {
        await AsyncStorage.removeItem('profileData1');
        await AsyncStorage.removeItem('profileData2');
        await AsyncStorage.removeItem('profileData3');
      } catch (error) {
        console.error('Failed to remove form data from AsyncStorage', error);
      }
        // 🇫🇷 Bouton "Cancel" — permet d’annuler l’action en cours et de revenir en arrière.
      // 🇬🇧 "Cancel" button — allows the user to cancel the current action and go back
      const actionObj = action as { action?: string };
      const userFriendIdObj = userFriendId as { userFriendId?: string };
      let userFriend;
      if (userFriendIdObj.userFriendId) {
          userFriend = await userServices.getUserById(userFriendIdObj.userFriendId);
      }
      const isOnline = userFriend?._id  === user._id ? 'online' : userFriend?.status === 'online';
      if (actionObj.action === "createActivity") {
        navigation.navigate('CreateActivity');
      }else if (actionObj.action === "participateActivity"){
        navigation.navigate('Activity', { activityId: activityId });
      }else if (actionObj.action === "addFriend" && userFriend?._id !== user._id ){
        navigation.navigate('ProfileScreen', {
            userId: userFriend?._id,
            status: isOnline,
          });
      }
      else {
      // 
        navigation.navigate('MyProfileScreen', { userId: user._id });
      }
    
      return;
    }
    // Apply the change, delete the temporary storage and return to the profile screen
    setIsLoading(true);
    const userFetch = await userServices.getUserById(user._id);
      if (!userFetch) throw new Error('User not found');
    const updatedUserData = {
       ...userFetch,
      ...formData,
    };   

    try {
      const updated = await updateUser(user._id, updatedUserData);
      if (updated) dispatch(UserSlice.actions.updateUserProperties({ id: nanoid(), value: updatedUserData }));
      await AsyncStorage.removeItem('profileData1');
      await AsyncStorage.removeItem('profileData2');
      await AsyncStorage.removeItem('profileData3');
      fetchUser();

        // 🇫🇷 Bouton "Save" — gère l'enregistrement et la redirection après la sauvegarde.
      // 🇬🇧 "Save" button — handles saving and redirects after completion.
      const actionObj = action as { action?: string };
      const userFriendIdObj = userFriendId as { userFriendId?: string };
      let userFriend;
      if (userFriendIdObj.userFriendId) {
          userFriend = await userServices.getUserById(userFriendIdObj.userFriendId);
      }
      const isOnline = userFriend?._id  === user._id ? 'online' : userFriend?.status === 'online';
      if (actionObj.action === "createActivity") {
        await AsyncStorage.setItem('isAdded', 'true');
        navigation.navigate('CreateActivity');
      }else if (actionObj.action === "participateActivity"){
        await AsyncStorage.setItem('isAdded', 'true');
        navigation.navigate('Activity', { activityId: activityId });
      }else if (actionObj.action === "addFriend" && userFriend?._id !== user._id ){
        navigation.navigate('ProfileScreen', {
            userId: userFriend?._id,
            status: isOnline,
          });
      }
      else {
        navigation.navigate('MyProfileScreen', { userId: user._id });
      }

    } catch (error) {
      console.error('Error updating user:', error);
    } finally {
      setIsLoading(false);
      setIsChanged(false);
    }
  };

  /**
   * 🇬🇧 Handles the continuation to the next step.
   * 🇫🇷 Gère la poursuite vers l'étape suivante.
   */
  const handleContinue = async () => {
    setError('');
    if (!isChanged) {
      try {
        await AsyncStorage.removeItem('profileData2');
      } catch (error) {
        console.error('Failed to remove form data from AsyncStorage', error);
      }
    }

    if(userFriendId){
  try {
    await AsyncStorage.setItem('userFriendId', JSON.stringify(userFriendId));
    await AsyncStorage.setItem('action', JSON.stringify(action));
    await AsyncStorage.setItem('activityId', JSON.stringify(activityId));
  } catch (error) {
    console.error('Failed to store userFriendId in AsyncStorage', error);
  }
    }
    onNextStep();
  };

  /**
   * 🇬🇧 Toggles the state of adding a friend.
   * 🇫🇷 Bascule l'état de l'ajout d'un ami.
   */

  const isFormComplete = formData.lastName.length >= 2 && emailRegex.test(formData.email);

  function splitMemberId(memberId: string) : string {
    const regex = /^(\d+)([A-Z]+)$/;
    const match = memberId.match(regex);
    return match ? `${match[1]} ${match[2]}` : '';
  }

  const handleContactAdmin= ()=>{
      // à completer avec la redirection vers le groupe whatsapp
      navigation.navigate('ContactUs');
  }



  return (
    <View style={styles.container}>
      {<MyModal modalVisible={editMailModalVisible} onClose={() => setEditMailModalVisible(false)} w={400} bR={20}  borderColor={"#59C09B"}>
        <EditMailModal action={handleContactAdmin} setModalVisible={setEditMailModalVisible}/>
      </MyModal>}
      {error ? (
        <View style={styles.headerError}>
          <Text style={styles.headerErrorText}>{error}</Text>
        </View>
      ) : null}

      <ScrollView style={styles.scrollViewContainer}>

        <View style={styles.logoConfidentiality}>
          <Vectors.ProfilesConfidential/>
          <Text style={styles.textConfidential}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonWarning}</Text>
        </View>

        <View style={styles.label}>
          <Text style={styles.labelText}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonYourMembershipIs}</Text>
          <Text style={styles.memberId}> {splitMemberId(user?.basicInfo.memberId)} </Text>
        </View>

        <View style={styles.elementContainer}>

         <View style={styles.input}>

         <Text style={styles.labelTextDesc}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonLastnamePlaceholder}</Text>

         <TextInputCustomComponent
              Icon={Vectors.ProfilesLastName}
              value={formData.lastName}
              handleTextChange={text => handleNameChange('lastName', text)}
              isPlaceHolderTextAlignCenter={false}
            />
          </View> 
          
        <View style={styles.numberContainer}>
            
          <Text style={styles.labelTextDesc}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonPhoneNumberDescription}</Text>
          <PhonePicker
              placeholder={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonPhoneNumberPlaceholder}
              value={formData.phone}
              onPhoneNumberChange={handlePhoneNumberChange}
              onCountryChange={handleCountryChange}
              country={country}
              onPhoneVerification={handlePhoneNumberChange}
           />
        </View>

          <View style={styles.input}>
            <CustomDatePicker
              handleSave={handleSave}
              initialDate={formData.dateOfBirth}
            />
          </View>

          <View style={styles.input}>

            <TextInputCustomComponent
              Icon={Vectors.ProfilesArobase}
              placeholderText={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonEmailPlaceholder}
              value={formData.email}
              handleTextChange={_text => {}}
              isPlaceHolderTextAlignCenter={false}
              editable={false}
              cb={() => setEditMailModalVisible(true)}
            />
          </View>
          
          <View style={styles.Confidentiality}>
            <Text style={[styles.labelText, { color: (!formData?.dateOfBirth) ? 'grey' : 'black'}]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonAgeDisplayed}</Text>
            <SwitchBtn state={formData?.useMyAge ?? false} setState={(value: boolean) => handleInputChange('useMyAge', value)} disabled={!formData?.dateOfBirth} />
          </View>
          <View style={styles.Confidentiality}>
            <Text style={[styles.labelText, {maxWidth:'70%'}]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonChooseMember}</Text>
            <SwitchBtn state={addAsFriend} setState={setAddAsFriend} disabled={false}/>
          </View>
        </View>
        {addAsFriend ? (
          <View style={styles.containerBottom}>
            <View style={styles.buttonSponsorsContainer}>
              <TouchableOpacity style={[styles.buttonSponsors, styles.buttonSelected]}>
                <View style={styles.VectorsContainer}>
                  <Vectors.ProfilesMemberNumber style={styles.Vectors} />
                </View>
                <Text style={[styles.buttonTextTitle, isSelected.memberNumber ? {color:'white'} : {color:'black'}]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonMemberShip}</Text>
                <Text style={[styles.buttonText, isSelected.memberNumber ? {color:'white'} : {color:'black'} ]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonPrivateForEveryone}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.buttonRowContainer}>
              <TouchableOpacity style={[styles.button, styles.buttonSelected]}>
                <View style={styles.VectorsContainer}>
                  <Vectors.ProfilesEmail style={styles.Vectors} />
                </View>
                <Text style={[styles.buttonTextTitle, isSelected.email ? {color:'white'} : {color:'black'}]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonEmail}</Text>
                <Text style={[styles.buttonText, isSelected.email ? {color:'white'} : {color:'black'}]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonPrivateForEveryone}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => toggleSelection('phone')}
                disabled={!formData.phone}
                style={[
                  styles.button,
                  isSelected.phone ? styles.buttonSelected : styles.buttonNotSelected,
                  (!formData.phone) && styles.buttonNotSelected,
                ]}>
                <View style={styles.VectorsContainer}>
                  <Vectors.ProfilesPhone style={styles.Vectors} />
                </View>
                <Text style={[styles.buttonTextTitle, isSelected.phone ? {color:'white'} : {color:'black'}]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonPhoneNumber}</Text>
                <Text style={[styles.buttonText, isSelected.phone ? {color:'white'} : {color:'black'}]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonPrivateForEveryone}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.buttonRowContainer}>
              <TouchableOpacity 
                onPress={() => toggleSelection('lastName')} 
                style={[styles.button, 
                  isSelected.lastName ? styles.buttonSelected : styles.buttonNotSelected,
                  (!formData.lastName) && styles.buttonNotSelected,
                ]}>
                <View style={styles.VectorsContainer}>
                  <Vectors.ProfilesLastName style={styles.Vectors} />
                </View>
                <Text style={[styles.buttonTextTitle, isSelected.lastName ? {color:'white'} : {color:'black'}]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonLastname}</Text>
                <Text style={[styles.buttonText, isSelected.lastName ? {color:'white'} : {color:'black'} ]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonPrivateForEveryone}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => toggleSelection('birthday')}
                disabled={!formData.dateOfBirth}
                style={[styles.button, 
                isSelected.birthday ? styles.buttonSelected : styles.buttonNotSelected,
                (!formData.dateOfBirth) && styles.buttonNotSelected,
                ]}>
                <View style={styles.VectorsContainer}>
                  <Vectors.ProfilesBirthday style={styles.Vectors} />
                </View>
                <Text style={[styles.buttonTextTitle, isSelected.birthday ? {color:'white'} : {color:'black'}]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonBirthday}</Text>
                <Text style={[styles.buttonText, isSelected.birthday ? {color:'white'} : {color:'black'}]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonPrivateForEveryone}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}
      </ScrollView>
      <BottomWhiteNav 
        items={[
          {label: isChanged || !isFormComplete ? translations.JsonProfilePages.JsonEditProfileScreen.JsonSaveButton : translations.JsonProfilePages.JsonEditProfileScreen.JsonCancelButton, onPress: () => handleSubmit()},
          {label: translations.JsonProfilePages.JsonEditProfileScreen.JsonContinueButton, onPress: () => handleContinue()},
        ]}
      />

    </View>
  );
};

export default EditProfileStep2Screen;
