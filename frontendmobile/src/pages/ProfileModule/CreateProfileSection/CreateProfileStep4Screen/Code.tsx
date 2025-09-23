// 🇫🇷 L'écran de la quatrième et dernière étape de la création de profile (FrameFigma013)
// 🇬🇧 The forth and final step screen of a multi-step registration process (FrameFigma013)

// Import de React
import React, { useState, useEffect } from 'react';
import { View, Pressable, Platform, Text, Image } from 'react-native';

// Import de API
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, ParamListBase, NavigationProp } from '@react-navigation/native';

// Import des components
import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import ProgressBar from '../../../../components/ProfileSection/ProgressBar/Code';
import ImageCropperMobile from '../../../../components/ImageCropperSection/ImageProfileCrop/CodeMobile';
import ProfileImagePickerModal from '../../../../components/PickerSection/ImagePicker/ProfileImagePickerModal';
import Modal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/Code';

// Import des constants et contexts
import Vectors from '../../../../constants/Vectors';
import { useError } from '../../../../contexts/ErrorContext';

// Import services 
import { setToken } from '../../../../services/Axios/AxiosService';
import {getCityLocation} from '../../../../services/googleMapsApi/GeoLocationUtils'

// Import Redux et Types
import { nanoid } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import { userServices } from '../../../../services/user/UserServices';
import UserSlice from '../../../../redux/Features/Users/userSlice';
import AuthSlice from '../../../../redux/Features/Auth/authSlice';
import {User} from '../../../../redux/Features/Users/userTypes';

// Import Styles

import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

interface SelectedImageType {
  file?: File;
  imageUrl?: string;
}

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};

const Step4Screen = () => {
  const styles = getStyles();

  const { translations } = useSelector((state: RootState) => state.language);
  const { error, setError } = useError(); // Initialize error and setError from useError hook
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isImageSelected, setIsImageSelected] = useState<boolean>(false);
  const { user: _user } = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();
  const setUser = (user: User) => {
    dispatch(UserSlice.actions.setUser({ id: nanoid(), value: user }));
  };
  type UserDataType = {
    _id : string;
    email : string;
    user: User;
    userId: string;
    profileImage: string;
    userName: string;
    userToken: string;
    authToken: string;
    loginTimestamp: string;
  };

  const login = (token: string, userData: UserDataType) => {
    dispatch(AuthSlice.actions.login({ id: nanoid(), value: {
      token, userData,
      isLoggedIn: false,
      user: null,
      userId: '',
      profileImage: '',
      userName: '',
      userToken: '',
      authToken: '',
      loginTimestamp: ''
    } }));
    setToken(token);
  };
  interface userLocationType {
    location: {
        latitude: number;
        longitude: number;
    };
    locationType: string;
  } 

  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<SelectedImageType | null>(null);
  const [sexe, setSexe] = useState<string>('');
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [accountType, setAccountType] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isVerified, setIsVerified] = useState<string>('');
  const [userName, setUserName] = useState<string>('');
  const [progress, setProgress] = useState<number>(0);
  const [cropperModalVisible, setCropperModalVisible] = useState<boolean>(false);
  const {location, locationType} = useSelector((state: RootState) => state.location)
  const [userLocation, setUserLocation] = useState<userLocationType>({location : {latitude : 0, longitude : 0}, locationType : "approximate"});

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const savedSexe = await AsyncStorage.getItem('sexe') as string; //From CreateProfileSection (Step1)
        const savedFirstName = await AsyncStorage.getItem('firstname') as string; //From CreateProfileSection (Step2)
        const savedLastName = await AsyncStorage.getItem('lastname') as string; //From CreateProfileSection (Step2)
        const savedCity = await AsyncStorage.getItem('city') as string; //From CreateProfileSection (Step3)
        const savedAccountType = await AsyncStorage.getItem('accountType') as string; //From CreateProfileSection (Step1)
        const savedEmail = await AsyncStorage.getItem('email') as string; //From LoginRegisterSection (EmailScreen)
        const savedPassword = await AsyncStorage.getItem('password') as string; //From LoginRegisterSection (NewUserPasswordScreen)
        const savedIsVerified = await AsyncStorage.getItem('isVerified') as string; //From LoginRegisterSection (VerifyEmailScreen)
        const savedUserName = await AsyncStorage.getItem('userName') as string; //From CreateProfileSection (Step3)

        setSexe(savedSexe || '');
        setFirstName(savedFirstName || '');
        setLastName(savedLastName || '');
        setCity(savedCity || '');
        setAccountType(savedAccountType || '');
        setEmail(savedEmail || '');
        setPassword(savedPassword || '');
        setIsVerified(savedIsVerified || '');
        setUserName(savedUserName || '');

        if(location){
          setUserLocation({location, locationType})
        }else if(savedCity){
          const cityLocation = await getCityLocation(savedCity)
          const latitude =  cityLocation?.latitude;
          const longitude =  cityLocation?.longitude;
          setUserLocation({...userLocation, location : {latitude, longitude}})
        }
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Error fetching user details from AsyncStorage');
      }
    };

    fetchUserDetails();
  }, []);

  const openImagePickerModal = () => {
    setModalVisible(true);
  };

  const saveProfile = async () => {
    // Validate image selection
    if (!isImageSelected) {
      //console.log('Please select an image before continuing.');
      setError(translations.JsonCreateProfilePages.JsonFakeUserMessage); // Set error using setError from useError hook
      return;
    }

    setIsLoading(true); 

    try {
      // Validate username existence
      if (!userName) {
        setError("Username is not defined.");
        console.error("Username is not defined.");
        setIsLoading(false);
        return;
      }

      // Retrieve additional data from AsyncStorage
      const sponsorId = await AsyncStorage.getItem('sponsorId'); //From LoginRegisterSection (Sponsorship)
      // Create FormData object for multipart/form-data submission
      const formDataToSend = new FormData();

      // Prepare user data object
      const userData = {
        sexe: sexe,
        firstName: firstName,
        lastName: lastName,
        city: city,
        email: email,
        password: password,
        isVerified: isVerified,
        userName: userName,
        accountType: accountType,
        locationType: userLocation.locationType,
        ...(sponsorId && { sponsorId: sponsorId }), // Conditionally add sponsorId if it exists
      };

      // Append user data to FormData
      Object.keys(userData).forEach(key => {
        const value = userData[key as keyof typeof userData];
        if (value !== undefined) {
          formDataToSend.append(key, value as string);
        }
      });

      // Append profile image if selected
      if (selectedImage && selectedImage.file) {
          formDataToSend.append('profileImage', {
            uri: 'file://' + selectedImage.imageUrl,
            name: selectedImage.file.name,
            type: selectedImage.file.type,
          } as unknown as Blob);
      }


      // Append geolocation data
      formDataToSend.append('location[type]', 'Point');
      formDataToSend.append('location[coordinates][0]', userLocation.location.longitude.toString());
      formDataToSend.append('location[coordinates][1]', userLocation.location.latitude.toString());

      // Send POST request to create user profile
      const responseData = await userServices.addUser(formDataToSend);

      if (responseData) {

        // Perform login with received token and user data
        login(responseData.token, {
          _id: responseData.user._id,
          email: responseData.user.email,
          userName: responseData.user.userName,
          profileImage: responseData.user.profileImage,
          user: {} as User,
          userId: '',
          userToken: '',
          authToken: '',
          loginTimestamp: ''
        });

        // Navigate to Home screen upon successful profile creation
        if (navigation) {
          const user = await userServices.getUserById(responseData.user._id);
          setUser(user);
          navigation.navigate('ConceptSlides');
        } else {
          console.error('Navigation object is not defined.');
        }
      } else {
        // Handle server errors
        setError(`Failed to save profile on server`);
      }
    } catch (error) {
      // Handle general errors
      setError(`Error saving profile: ${error}`);
      console.log('Error saving profile:', error);
    } finally {
      setIsLoading(false); // Reset loading state
    }
  };


  const onImageSelectedHandler = (data: SelectedImageType) => {
    console.log("the image selected ", data);
    setSelectedImage(data);
    setIsImageSelected(true);
    setCropperModalVisible(true);
  };

  // Handle Cropped Image
  const handleCroppedImage = (croppedImage: SelectedImageType) => {
    setError('');
    setSelectedImage(croppedImage);
    setCropperModalVisible(false);
    simulateProgress();
  };

  // 🇫🇷 Le simulate progress ne représente pas les calcul éfféctuer dans le back-end, mais on ma explicitement demander de le laisser
  // 🇬🇧 The simulate progress does not represent the calculations carried out in the back-end, but I was explicitly asked to leave it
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


  return (
    <View style={styles.profile}>
      {error && (
        <View style={styles.headerError}>
          <Text style={styles.headerErrorText}>{error}</Text>
        </View>
      )}

      <View style={styles.mainView}>
        <View style={styles.ProfilView}>

          <View style={styles.picture}>
            <Pressable onPress={openImagePickerModal}>
              {selectedImage ? (
                <Image
                  source={{ uri: selectedImage?.imageUrl || selectedImage?.file?.toString() || '' }}
                  style={styles.image}
                />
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
              {
                  selectedImage?.imageUrl ? (
                    <ImageCropperMobile 
                      uri={selectedImage.imageUrl} 
                      handleCroppedImage={handleCroppedImage} 
                    />
                  ) : null
              }
            </Modal>

          )}
          {modalVisible && (
            <ProfileImagePickerModal
              onImageSelected={onImageSelectedHandler}
              modalVisible={modalVisible}
              setModalVisible={setModalVisible}
            />
          )}
        </View>

        <View style={styles.btnContainer}>
          <ButtonNext
            conditionNeed={isImageSelected && !isLoading}
            handleNextStep={saveProfile}
            btnText={translations.JsonCreateProfilePages.JsonSaveButton}
          />
        </View>
      </View>
    </View>
  );
};

export default Step4Screen;