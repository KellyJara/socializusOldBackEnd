import React, { useEffect, useState } from 'react';
import { useWindowDimensions, View, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationProp, ParamListBase, useNavigation } from '@react-navigation/native';
import { nanoid } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import { setUser as setAuthUser, login as authLogin } from '../../../../redux/Features/Auth/authSlice';
import { User } from '../../../../redux/Features/Auth/authTypes';

import { userServices } from '../../../../services/user/UserServices';
import { setToken } from '../../../../services/Axios/AxiosService';
import { getCityLocation } from '../../../../services/googleMapsApi/GeoLocationUtils';
import { getCurrentLocation } from '../../../../services/Location/LocationService';
import { syncUserWithChatService } from '../../../../services/ChatIntegrationService';
import { useError } from '../../../../contexts/ErrorContext';

import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import CreateProfileScreen from '../CreateProfileNavigator';
import Vectors from '../../../../constants/Vectors';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import { generateUsername, generateUsernameSuggestions, verifyExistingUserName } from '../../../../components/ProfileSection/UniqueUserName/Code';
import AddressAutoPicker from '../../../../components/PickerSection/AdressAutoProfilePicker/Code';
import AccountTypeSelector from '../../../../components/ButtonSection/AccountTypeSelector/Code';
import LocationTypeSelector from '../../../../components/ButtonSection/LocationTypeSelector/Code';
import GenderSelector from '../../../../components/ButtonSection/ProfileGenderSelector/Code';
import ProfilePicturePicker from '../../../../components/PickerSection/ProfilePicturePicker/Code';

import styleDesktop from './Styles/StyleDesktop';
import styleTablet from './Styles/StyleTablet';

interface SelectedImageType {
  file?: File;
  imageUrl?: string;
}

interface UserLocationType {
  location: {
    latitude: number;
    longitude: number;
  };
  locationType: string;
}

const CreateProfileResponsive = () => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const { language } = useSelector((state: RootState) => state);
  const { translations } = useSelector((state: RootState) => state.language);
  const { width } = useWindowDimensions();
  const isMobile = width <= 480;
  const isTablet = width <= 1024 && !isMobile;
  const styles = isTablet ? styleTablet : styleDesktop;
  const { error, setError } = useError();

  const [selectedGender, setSelectedGender] = useState('');
  const [selectedAccount, setSelectedAccount] = useState<'personal' | 'professional'>('personal');
  const [cropperModalVisible, setCropperModalVisible] = useState<boolean>(false);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [isImageSelected, setIsImageSelected] = useState<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<SelectedImageType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [username, setUsername] = useState('null');
  const [isVerified, setIsVerified] = useState<string>('');
  const { location, locationType } = useSelector((state: RootState) => state.maps);
  const [selectedAddress, setSelectedAddress] = useState('');
  const [userLocation, setUserLocation] = useState<UserLocationType>({
    location: { latitude: 0, longitude: 0 },
    locationType: 'approximate',
  });
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [usernameSuggestions, setUsernameSuggestions] = useState<string[]>([]);
  const dispatch = useDispatch();

  const setUser = (user: User) => {
    dispatch(setAuthUser(user));
  };

  const login = (token: string, userData: User) => {
    dispatch(
      authLogin.fulfilled(
        {
          message: 'Login successful',
          action: 'login',
          data: {
            authToken: token,
            refreshToken: '',
            user: userData,
          },
        },
        nanoid(),
        { email: userData.email, password: '' }
      )
    );
    setToken(token);
  };

  const getUserCurrentLocation = async (type: string) => {
    const userLoc = await getCurrentLocation(type);
    if (userLoc) {
      setUserLocation({ location: userLoc.location, locationType: userLoc.locationType });
    }
  };

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const savedEmail = await AsyncStorage.getItem('email');
        const savedPassword = await AsyncStorage.getItem('password');
        const savedIsVerified = await AsyncStorage.getItem('isVerified');
        setEmail(savedEmail || '');
        setPassword(savedPassword || '');
        setIsVerified(savedIsVerified || '');
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Error fetching user details from AsyncStorage');
        }
      }
    };
    fetchUserDetails();
  }, []);

  const generateAndSetUsername = async () => {
    try {
      const generated = await generateUsername();
      setUsername(generated);
      await AsyncStorage.setItem('userName', generated);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Error generating username');
      }
    }
  };

  const handleGenderPress = (option: string) => {
    setSelectedGender(option);
  };

  const handleAccountPress = (option: string) => {
    const accountType = option === 'personal' ? 'personal' : 'professional';
    setSelectedAccount(accountType);
  };

  const openImagePickerModal = () => {
    setModalVisible(true);
  };

  const simulateProgress = () => {
    setIsLoading(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((currentProgress) => {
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

  const handleCroppedImage = (croppedImage: SelectedImageType) => {
    setSelectedImage(croppedImage);
    setCropperModalVisible(false);
    simulateProgress();
  };

  const handleTextChangeFirstname = async (text: string, setter: (_val: string) => void) => {
    const formatted = text
      .replace(/[^a-zA-ZÀ-ÿ'\-\s]/g, '')
      .replace(/^[\s'-]+/, '')
      .replace(/[\s'-]{2,}/g, (match) => match[0])
      .replace(/([^\s'-][A-ZÀ-Ÿ])/g, (match) => match.toLowerCase())
      .replace(/(?:^|[\s'-])([a-zà-ÿ])/g, (match) => match.toUpperCase());
    setter(formatted);
    await AsyncStorage.setItem('firstname', formatted);
    setError('');
  };

  const handleTextChangeLastname = async (text: string, setter: (_val: string) => void) => {
    const formatted = text
      .replace(/[^a-zA-ZÀ-ÿ'\-\s]/g, '')
      .replace(/^[\s'-]+/, '')
      .replace(/[\s'-]{2,}/g, (match) => match[0])
      .replace(/([^\s'-][A-ZÀ-Ÿ])/g, (match) => match.toLowerCase())
      .replace(/(?:^|[\s'-])([a-zà-ÿ])/g, (match) => match.toUpperCase());
    setter(formatted);
    await AsyncStorage.setItem('lastname', formatted);
    setError('');
  };

  const handleNicknameChange = async (text: string) => {
    const formatted = text
      .replace(/[^\p{L}0-9.-]/gu, '')
      .replace(/^[.-]+/, '')
      .replace(/[.-]{2,}/g, (match) => match[0]);
    setError('');
    setUsername(formatted);
    const isTaken = await verifyExistingUserName(formatted);
    if (isTaken) {
      setValidationErrors({
        nickname: translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonUserNameTaken,
      });
      setUsernameSuggestions(await generateUsernameSuggestions(formatted));
    } else {
      setValidationErrors({});
      setUsernameSuggestions([]);
      await AsyncStorage.setItem('userName', formatted);
    }
  };

  const onImageSelectedHandler = (data: SelectedImageType) => {
    setSelectedImage(data);
    setIsImageSelected(true);
    setCropperModalVisible(true);
  };

  const handleAddressSelect = async (address: string) => {
    const addressTrimed = address.trim();
    setSelectedAddress(addressTrimed);
    if (location) {
      setUserLocation({ location, locationType });
    } else if (addressTrimed) {
      const cityLocation = await getCityLocation(addressTrimed);
      const latitude = cityLocation?.latitude || 0;
      const longitude = cityLocation?.longitude || 0;
      setUserLocation({ ...userLocation, location: { latitude, longitude } });
    }
    await AsyncStorage.setItem('city', addressTrimed);
  };

  const handleSelectLocationType = async (type: 'exact' | 'approximate') => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      await getUserCurrentLocation(type);
    } catch (err) {
      console.error('Erreur lors de la sélection du type de localisation :', err);
    } finally {
      setIsLoading(false);
    }
  };

  const saveProfile = async () => {
    if (!isImageSelected) {
      setError(translations.JsonCreateProfilePages.JsonFakeUserMessage);
      return;
    }
    setIsLoading(true);
    try {
      if (!username || username === 'null') {
        await generateAndSetUsername();
      }
      const finalUsername = await AsyncStorage.getItem('userName');
      if (!finalUsername) {
        setError('Username is not defined.');
        setIsLoading(false);
        return;
      }
      const sponsorId = await AsyncStorage.getItem('sponsorId');
      const formDataToSend = new FormData();
      const userData = {
        sexe: selectedGender,
        firstName: firstname,
        lastName: lastname,
        city: selectedAddress,
        email: email,
        password: password,
        isVerified: isVerified,
        userName: finalUsername,
        accountType: selectedAccount,
        locationType: userLocation.locationType,
        appDisplayLanguages: language.bigram,
        ...(sponsorId ? { sponsorId } : {}),
      };

      (Object.keys(userData) as (keyof typeof userData)[]).forEach((key) => {
        const value = userData[key];
        if (value !== undefined) {
          formDataToSend.append(key, value as string | Blob);
        }
      });

      if (selectedImage?.file) {
        formDataToSend.append('profileImage', selectedImage.file);
      }
      formDataToSend.append('location[type]', 'Point');
      formDataToSend.append('location[coordinates][0]', userLocation.location.longitude.toString());
      formDataToSend.append('location[coordinates][1]', userLocation.location.latitude.toString());

      const responseData = await userServices.addUser(formDataToSend);
      if (responseData) {
        await AsyncStorage.setItem('authToken', responseData.token);
        const user = await userServices.getUserById(responseData.user._id);
        if (!user) {
          setError('Échec de la récupération des données utilisateur');
          setIsLoading(false);
          return;
        }
        try {
          await syncUserWithChatService(user, responseData.token, dispatch);
          setTimeout(() => {
            login(responseData.token, user);
            setUser(user);
            if (navigation) {
              navigation.navigate('ConceptSlides');
            }
          }, 500);
        } catch {
          setError('Échec de la synchronisation avec le service de chat');
          setIsLoading(false);
          return;
        }
      } else {
        setError('Failed to save profile on server');
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(`Error saving profile: ${err.message}`);
      } else {
        setError('Error saving profile');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const isComplete =
    selectedAccount === 'professional'
      ? isImageSelected && !isLoading && selectedGender !== '' && firstname.length >= 2 && lastname.length >= 2 && selectedAddress !== '' && username !== 'null' && username !== ''
      : isImageSelected && !isLoading && selectedGender !== '' && firstname.length >= 2 && lastname.length >= 2 && selectedAddress !== '';

  return isMobile ? (
    <CreateProfileScreen />
  ) : (
    <View style={{ flex: 1 }}>
      {error ? (
        <View style={styles.headerError}>
          <Text style={styles.headerErrorText}>{error}</Text>
        </View>
      ) : null}
      <View style={styles.layout}>
        <View style={[styles.leftPanel, width <= 900 ? { flexDirection: 'column-reverse' } : { flexDirection: 'row' }]}>
          <View style={{ justifyContent: 'center' }}>
            <GenderSelector selectedSexe={selectedGender} handleSwitch={handleGenderPress} />
            <LocationTypeSelector isLoading={isLoading} locationType={locationType} handleSwitch={() => handleSelectLocationType} />
          </View>
          <View style={{ justifyContent: 'center' }}>
            <View style={[styles.containerAccount, isTablet ? {} : { marginTop: 0 }]}>
              <AccountTypeSelector selectedAccountType={selectedAccount} onAccountTypeChange={handleAccountPress} />
            </View>
            <View style={[styles.nameContent, width <= 900 ? { maxWidth: 880 } : { maxWidth: 425 }]}>
              <View style={styles.firstName}>
                <TextInputCustomComponent
                  Icon={Vectors.ProfilesLastName}
                  placeholderText={translations.JsonCreateProfilePages.JsonFirstNamePlaceholder}
                  value={firstname}
                  handleTextChange={(text) => handleTextChangeFirstname(text, setFirstname)}
                  isPlaceHolderTextAlignCenter={false}
                />
              </View>
              <View style={[styles.lastName, width <= 768 ? { marginTop: '2%' } : { marginTop: '8%' }]}>
                <TextInputCustomComponent
                  Icon={Vectors.ProfilesLastName}
                  placeholderText={translations.JsonCreateProfilePages.JsonLastNamePlaceholder}
                  value={lastname}
                  handleTextChange={(text) => handleTextChangeLastname(text, setLastname)}
                  isPlaceHolderTextAlignCenter={false}
                />
              </View>
              <Text style={styles.comment}>{translations.JsonCreateProfilePages.JsonSecretNameMessage}</Text>
              {selectedAccount === 'professional' ? (
                <View style={styles.nicknameContainer}>
                  <View style={styles.nickName}>
                    <TextInputCustomComponent
                      Icon={Vectors.ProfilesLastName}
                      placeholderText={translations.JsonCreateProfilePages.JsonNickName}
                      value={username === 'null' ? '' : username}
                      handleTextChange={handleNicknameChange}
                      isPlaceHolderTextAlignCenter={false}
                    />
                  </View>
                  <Text style={styles.nickNameMessage}>{translations.JsonCreateProfilePages.JsonNickNameMessage}</Text>
                  {validationErrors.nickname && (
                    <View>
                      <Text style={styles.errorText}>{validationErrors.nickname}</Text>
                      <View style={styles.suggestionsContainer}>
                        {usernameSuggestions.map((suggestion, index) => (
                          <Text key={index} style={styles.suggestionText} onPress={() => handleNicknameChange(suggestion)}>
                            {suggestion}
                          </Text>
                        ))}
                      </View>
                    </View>
                  )}
                </View>
              ) : null}
            </View>
            <View style={styles.addressContent}>
              <AddressAutoPicker
                onAddressSelect={handleAddressSelect}
                selectedAddress={selectedAddress}
                setSelectedAddress={setSelectedAddress}
                placeholder={translations.JsonCreateProfilePages.JsonCityPlaceholder}
              />
            </View>
          </View>
        </View>
        <View style={styles.rightPanel}>
          <ProfilePicturePicker
            isTablet={isTablet}
            handleCroppedImage={handleCroppedImage}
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
            width={!isTablet ? Math.min(120 * (width / 1024), 260) : 120}
            height={!isTablet ? Math.min(120 * (width / 1024), 260) : 120}
            widthIcon={!isTablet ? Math.min(30 * (width / 1024), 40) : 30}
            heightIcon={!isTablet ? Math.min(30 * (width / 1024), 40) : 30}
          />
        </View>
      </View>
      <View style={styles.btnContainer}>
        <ButtonNext conditionNeed={isComplete} handleNextStep={saveProfile} btnText={translations.JsonCreateProfilePages.JsonSaveButton} />
      </View>
    </View>
  );
};

export default CreateProfileResponsive;
