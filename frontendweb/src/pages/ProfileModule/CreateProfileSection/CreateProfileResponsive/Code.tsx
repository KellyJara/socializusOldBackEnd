import React, {useEffect, useState} from 'react';
import {useWindowDimensions, View, Text} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {NavigationProp, ParamListBase, useNavigation} from '@react-navigation/native';
import {nanoid} from '@reduxjs/toolkit';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import AuthSlice from '../../../../redux/Features/Auth/authSlice';
import UserSlice from '../../../../redux/Features/Users/userSlice';

import {User} from '../../../../redux/Features/Users/userTypes';

import {userServices} from '../../../../services/user/UserServices';
import {setToken} from '../../../../services/Axios/AxiosService';
import {getCityLocation} from '../../../../services/googleMapsApi/GeoLocationUtils';
import {getCurrentLocation} from '../../../../services/Location/LocationService';
import LocationSlice from '../../../../redux/Features/Location/LocationSlice';
import {syncUserWithChatService} from '../../../../services/ChatIntegrationService';
import {useError} from '../../../../contexts/ErrorContext';

import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import CreateProfileScreen from '../CreateProfileNavigator';
import Vectors from '../../../../constants/Vectors';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import {generateUsername, generateUsernameSuggestions, verifyExistingUserName} from '../../../../components/ProfileSection/UniqueUserName/Code';
import AddressAutoPicker from '../../../../components/PickerSection/AdressAutoProfilePicker/Code';
import AccountTypeSelector from '../../../../components/ButtonSection/AccountTypeSelector/Code';
import LocationTypeSelector from '../../../../components/ButtonSection/LocationTypeSelector/Code';
import GenderSelector from '../../../../components/ButtonSection/ProfileGenderSelector/Code';
import ProfilePicturePicker from '../../../../components/PickerSection/ProfilePicturePicker/Code';

import styleDesktop from './Styles/StyleDesktop';
import styleTablet from './Styles/StyleTablet';

type UserDataType = {
  _id: string;
  email: string;
  user: User;
  userId: string;
  profileImage: string;
  userName: string;
  userToken: string;
  authToken: string;
  loginTimestamp: string;
  appDisplayLanguages: string;
};

interface SelectedImageType {
  file?: File;
  imageUrl?: string;
}

interface userLocationType {
  location: {
    latitude: number;
    longitude: number;
  };
  locationType: string;
}

const CreateProfileResponsive = () => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const {language} = useSelector((state: RootState) => state);
  const {translations} = useSelector((state: RootState) => state.language);
  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const isTablet = width <= 1024 && !isMobile;
  const styles = isTablet ? styleTablet : styleDesktop;
  const {error, setError} = useError();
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
  const {location, locationType} = useSelector((state: RootState) => state.location);
  const [selectedAddress, setSelectedAddress] = useState('');
  const [userLocation, setUserLocation] = useState<userLocationType>({location: {latitude: 0, longitude: 0}, locationType: 'approximate'});
  const [validationErrors, setValidationErrors] = useState<{[key: string]: string}>({});
  const [usernameSuggestions, setUsernameSuggestions] = useState<string[]>([]);
  const dispatch = useDispatch();

  const setUser = (user: User) => {
    dispatch(UserSlice.actions.setUser({id: nanoid(), value: user}));
  };

  const login = (token: string, userData: UserDataType) => {
    dispatch(
      AuthSlice.actions.login({
        id: nanoid(),
        value: {
          token,
          userData,
          isAuthenticated: true,
          user: userData.user,
          userId: userData._id,
          profileImage: userData.profileImage || '',
          userName: userData.userName || '',
          userToken: token,
          authToken: token,
          loginTimestamp: new Date().getTime().toString(),
          role: userData.user?.basicInfo.roleApp || 'basicUser',
        },
      }),
    );
    setToken(token);
  };

  const getUserCurrentLocation = async (type: string) => {
    const userLocation = await getCurrentLocation(type);
    if (userLocation) {
      dispatch(LocationSlice.actions.setLocation({id: nanoid(), value: userLocation}));
    }
  };

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const savedEmail = (await AsyncStorage.getItem('email')) as string;
        const savedPassword = (await AsyncStorage.getItem('password')) as string;
        const savedIsVerified = (await AsyncStorage.getItem('isVerified')) as string;
        setEmail(savedEmail || '');
        setPassword(savedPassword || '');
        setIsVerified(savedIsVerified || '');
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Error fetching user details from AsyncStorage');
      }
    };
    fetchUserDetails();
  }, []);

  const generateAndSetUsername = async () => {
    try {
      const username = await generateUsername();
      setUsername(username);
      await AsyncStorage.setItem('userName', username);
    } catch (error) {
      console.error('Error generating username:', error);
      setError(error instanceof Error ? error.message : 'Error generating username');
    }
  };

  const handleGenderPress = async (option: string) => {
    console.log('handleGenderPress called with:', option);
    setSelectedGender(option);
  };

  const handleAccountPress = async (option: string) => {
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

  const handleCroppedImage = (croppedImage: SelectedImageType) => {
    setSelectedImage(croppedImage);
    setCropperModalVisible(false);
    simulateProgress();
  };

  const handleTextChangeFirstname = async (text: string, setter: (_val: string) => void) => {
    text = text
      .replace(/[^a-zA-ZÀ-ÿ'\-\s]/g, '')
      .replace(/^[\s'-]+/, '')
      .replace(/[\s'-]{2,}/g, match => match[0])
      .replace(/([^\s'-][A-ZÀ-Ÿ])/g, match => match.toLowerCase())
      .replace(/(?:^|[\s'-])([a-zà-ÿ])/g, match => match.toUpperCase());
    setter(text);
    await AsyncStorage.setItem('firstname', text);
    setError('');
  };

  const handleTextChangeLastname = async (text: string, setter: (_val: string) => void) => {
    text = text
      .replace(/[^a-zA-ZÀ-ÿ'\-\s]/g, '')
      .replace(/^[\s'-]+/, '')
      .replace(/[\s'-]{2,}/g, match => match[0])
      .replace(/([^\s'-][A-ZÀ-Ÿ])/g, match => match.toLowerCase())
      .replace(/(?:^|[\s'-])([a-zà-ÿ])/g, match => match.toUpperCase());
    setter(text);
    await AsyncStorage.setItem('lastname', text);
    setError('');
  };

  const handleNicknameChange = async (text: string) => {
    text = text
      .replace(/[^\p{L}0-9.-]/gu, '')
      .replace(/^[.-]+/, '')
      .replace(/[.-]{2,}/g, match => match[0]);
    setError('');
    setUsername(text);
    const isTaken = await verifyExistingUserName(text);
    if (isTaken) {
      setValidationErrors({nickname: translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonUserNameTaken});
      setUsernameSuggestions(await generateUsernameSuggestions(text));
    } else {
      setValidationErrors({});
      setUsernameSuggestions([]);
      await AsyncStorage.setItem('userName', text);
    }
  };

  const onImageSelectedHandler = (data: SelectedImageType) => {
    console.log('the image selected ', data);
    setSelectedImage(data);
    setIsImageSelected(true);
    setCropperModalVisible(true);
  };

  const handleAddressSelect = async (address: string) => {
    const addressTrimed = address.trim();
    setSelectedAddress(addressTrimed);
    if (location) {
      setUserLocation({location, locationType});
    } else if (addressTrimed) {
      const cityLocation = await getCityLocation(addressTrimed);
      const latitude = cityLocation?.latitude || 0;
      const longitude = cityLocation?.longitude || 0;
      setUserLocation({...userLocation, location: {latitude, longitude}});
    }
    await AsyncStorage.setItem('city', addressTrimed);
  };

  const handleSelectLocationType = async (type: 'exact' | 'approximate') => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      await getUserCurrentLocation(type);
    } catch (error) {
      console.error('Erreur lors de la sélection du type de localisation :', error);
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
        console.error('Username is not defined.');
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
        ...(sponsorId && {sponsorId: sponsorId}),
      };
      Object.keys(userData).forEach(key => {
        const value = userData[key as keyof typeof userData];
        if (value !== undefined) {
          formDataToSend.append(key, value as string);
        }
      });
      if (selectedImage && selectedImage.file) {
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
          console.error('Échec de la récupération des données utilisateur:', responseData.user._id);
          setIsLoading(false);
          return;
        }
        try {
          await syncUserWithChatService(user, responseData.token, dispatch);
          setTimeout(() => {
            login(responseData.token, {
              _id: responseData.user._id,
              email: responseData.user.email,
              userName: responseData.user.userName,
              profileImage: responseData.user.profileImage,
              user: user,
              userId: responseData.user._id,
              userToken: responseData.token,
              authToken: responseData.token,
              loginTimestamp: new Date().getTime().toString(),
              appDisplayLanguages: language.bigram,
            });
            setUser(user);
            if (navigation) {
              (async () => {
                const user = await userServices.getUserById(responseData.user._id);
                setUser(user);
                navigation.navigate('ConceptSlides');
              })();
            } else {
              console.error('Navigation object is not defined.');
            }
          }, 500);
        } catch (chatError) {
          setError('Échec de la synchronisation avec le service de chat');
          console.error('Chat sync error:', chatError);
          setIsLoading(false);
          return;
        }
      } else {
        setError('Failed to save profile on server');
      }
    } catch (error) {
      setError(`Error saving profile: ${error}`);
      console.error('Error saving profile:', error);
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
    <View style={{flex: 1}}>
      {error ? (
        <View style={styles.headerError}>
          <Text style={styles.headerErrorText}>{error}</Text>
        </View>
      ) : null}
      <View style={styles.layout}>
        <View style={[styles.leftPanel, width <= 900 ? {flexDirection: 'column-reverse'} : {flexDirection: 'row'}]}>
          <View style={{justifyContent: 'center'}}>
            <GenderSelector selectedSexe={selectedGender} handleSwitch={handleGenderPress} />
            <LocationTypeSelector isLoading={isLoading} locationType={locationType} handleSwitch={() => handleSelectLocationType} />
          </View>
          <View style={{justifyContent: 'center'}}>
            <View style={[styles.containerAccount, isTablet ? {} : {marginTop: 0}]}>
              <AccountTypeSelector selectedAccountType={selectedAccount} onAccountTypeChange={handleAccountPress} />
            </View>
            <View style={[styles.nameContent, width <= 900 ? {maxWidth: 880} : {maxWidth: 425}]}>
              <View style={styles.firstName}>
                <TextInputCustomComponent
                  Icon={Vectors.ProfilesLastName}
                  placeholderText={translations.JsonCreateProfilePages.JsonFirstNamePlaceholder}
                  value={firstname}
                  handleTextChange={text => handleTextChangeFirstname(text, setFirstname)}
                  isPlaceHolderTextAlignCenter={false}
                />
              </View>
              <View style={[styles.lastName, width <= 768 ? {marginTop: '2%'} : {marginTop: '8%'}]}>
                <TextInputCustomComponent
                  Icon={Vectors.ProfilesLastName}
                  placeholderText={translations.JsonCreateProfilePages.JsonLastNamePlaceholder}
                  value={lastname}
                  handleTextChange={text => handleTextChangeLastname(text, setLastname)}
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
