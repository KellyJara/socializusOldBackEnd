// 🇫🇷 Ce fichier gère la page qui vérifie le code de vérification envoyé à l'adresse e-mail spécifiée pour un utilisateur déjà présent, lui permet de changer de mot de passe de manière discrète. (FrameFigma007A FrameFigma007B FrameFigma007C)
// 🇬🇧 This file manages the page that checks the verification code sent to the specified email address. (FrameFigma007A FrameFigma007B FrameFigma007C)

import React, { useRef, useState, useEffect } from 'react';
import { View, Text, Platform, TextInput, TouchableOpacity, Pressable, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ParamListBase, NavigationProp } from '@react-navigation/native';
import * as Yup from 'yup';
import Clipboard from '@react-native-clipboard/clipboard';
import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import ButtonPrevious from '../../../../components/ButtonSection/PreviousButton/Code';
import { useError } from '../../../../contexts/ErrorContext';
import Vectors from '../../../../constants/Vectors';
import { hostname } from '../../../../../hostName/hostName';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import UserSlice from '../../../../redux/Features/Users/userSlice';
import { nanoid } from '@reduxjs/toolkit';
import AuthSlice from '../../../../redux/Features/Auth/authSlice';
import { userServices } from '../../../../services/user/UserServices';
import  { CodeVerificationResponse } from '../../../../types/User/IUser';
import {User} from '../../../../redux/Features/Users/userTypes'
import { setToken } from '../../../../services/Axios/AxiosService';

// Import Styles (Ios & Android)
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

//🇬🇧 Conditionally loads styles based on the platform (Ios or Android)
//🇫🇷 Conditionnellement charge les styles en fonction de la plateforme (Ios ou Android)

const getStyles = () => {
  return Platform.OS === 'ios' ? StylesIos : StylesAndroid;
};

const styles = getStyles();
interface VerifyEmailExistingUserScreenProps {
  navigation?: NavigationProp<ParamListBase>;
  route?: {
    params: {
      newPassword: string;
    };
  };
}

const VerifyEmailExistingUserScreen = ({ navigation, route }: VerifyEmailExistingUserScreenProps) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const { error, setError } = useError();
  const { newPassword } = route!.params;
  const dispatch = useDispatch();
  const updateUserState = (loginData: User) => {
    dispatch(UserSlice.actions.setUser({id: nanoid(), value: loginData}));
  };
  const login = (token: string, userData: User) => {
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
    } }))
    setToken(token);
  };

  // Refs for the pin input fields
  const pinRefs = useRef<(TextInput | null)[]>([]);

  const [pins, setPins] = useState<string[]>(Array(6).fill(''));
  const [email, setEmail] = useState<string>('');
  const [resendDisabled, setResendDisabled] = useState<boolean>(false);
  const [countdown, setCountdown] = useState<number>(180);

  // Fetch email from storage when the component mounts
  useEffect(() => {
    getEmailFromStorage();
      }, []);

  // Countdown timer for resend button
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prevCountdown => {
        if (prevCountdown === 0) {
          clearInterval(timer);
          setResendDisabled(false);
        }
        return prevCountdown === 0 ? 0 : prevCountdown - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown]);

  

  /**
   * 🇬🇧 Validation schema for verification code using Yup.
   * 🇫🇷 Schéma de validation pour le code de vérification utilisant Yup.
   */
  const verificationSchema = Yup.object().shape({
    verificationCode: Yup.string()
      .matches(/^[0-9]+$/, translations.JsonProfilePages.JsonEditProfileScreen.JsonErrorMessage.JsonPhoneNotValid)
      .length(6, translations.JsonLoginRegisterPages.JsonVerificationCode.JsonShortMessage)
      .required(translations.JsonLoginRegisterPages.JsonVerificationCode.JsonEnterVerificationCode),
  });

  /**
   * 🇬🇧 Retrieve email from AsyncStorage and set it in the state.
   * 🇫🇷 Récupérer l'e-mail depuis AsyncStorage et le définir dans l'état.
   */
  const getEmailFromStorage = async () => {
    try {
      const storedEmail = await AsyncStorage.getItem('email');
      if (storedEmail) {
        setEmail(storedEmail);
      }
    } catch (error) {
      console.error("Erreur lors de la récupération de l'e-mail depuis le AsyncStorage", error);
    }
  };

  /**
   * 🇬🇧 Format countdown timer as MM:SS.
   * 🇫🇷 Formater le minuteur de compte à rebours en MM:SS.
   */
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  /**
   * 🇬🇧 Send verification email and start countdown timer.
   * 🇫🇷 Envoyer un e-mail de vérification et démarrer le minuteur de compte à rebours.
   */
  const sendVerificationEmail = async () => {
    setResendDisabled(true);
    setCountdown(180);
    try {
      const response = await fetch(`${hostname}/sendVerificationExistingUser`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        //console.log('Verification email sent successfully');
      } else {
        console.error('Failed to send verification email');
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi de la demande de vérification par e-mail", error);
    }
  };

  /**
   * 🇬🇧 Handle verification code submission and user login process.
   * 🇫🇷 Gérer la soumission du code de vérification et le processus de connexion de l'utilisateur.
   */
  const handleVerification = async () => {
    const verificationCode = pins.join('');
    if (!verificationCode) {
      setError(translations.JsonLoginRegisterPages.JsonVerificationCode.JsonEnterVerificationCode);
      return;
    }
    try {
      await verificationSchema.validate({ verificationCode });

      const response = await userServices.VerifyCode(verificationCode) as CodeVerificationResponse | undefined;
    // Check if CodeVerificationResponse is undefined
    if (!response) {
      setError('Verification failed or response is undefined');
      return;
    }
     
    if (!response.request) {
        setError(response.error as string);
        return;
      }
      else if (response.verif && response .data) {
        const responseData = response.data;

      
        // Update password after successful verification
        await updatePassword(email, newPassword);

        // Store auth token and user data
        // await AsyncStorage.setItem('authToken', responseData.authToken);
        // await AsyncStorage.setItem('userData', JSON.stringify(responseData.user));
        // await AsyncStorage.setItem('userId', responseData.user._id);
        // await AsyncStorage.setItem('userEmail', responseData.user.email);
        // await AsyncStorage.setItem('profileImage', responseData.user.profileImage);
        // await AsyncStorage.setItem('userName', responseData.user.userName);

        // Update global auth state
        login(responseData.authToken, responseData.user);
        updateUserState(responseData.user);

        // supprimer les deux lignes
        await AsyncStorage.setItem('authToken', responseData.authToken);
        await AsyncStorage.setItem('userId', responseData.user._id);

        // Navigate to activities
        if (navigation) {
          navigation.navigate('Activities', { userId: responseData.user._id });
        }
        setError('');
        return;
      } else if (!response.verif) {
        setError(translations.JsonLoginRegisterPages.JsonVerificationCode.JsonCodeError);
        return;
      } else {
        setError(translations.JsonLoginRegisterPages.JsonVerificationCode.JsonCodeError);
        return;
      }

    } catch (error) { 
      console.error('Error during verification process:', error);
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('An unknown error occurred');
      }
    }
  };

  /**
   * 🇬🇧 Update password in the databse.
   * 🇫🇷 Mettre à jour le mot de passe dans la base de donnée.
   */
  const updatePassword = async (email: string, newPassword: string) => {
    try {
      const response = await fetch(`${hostname}/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword }),
      });
      const responseData = await response.json();
      console.log('Password update response:', responseData);
    } catch (error) {
      console.error('Error updating password:', error);
    }
  };

  /**
   * 🇬🇧 Handle paste event for PIN input fields, only allow numeric values.
   * 🇫🇷 Gérer l'événement de collage pour les champs de saisie PIN, autoriser uniquement les valeurs numériques.
   */
  const handlePasteText = async () => {
    try {
      const text = await Clipboard.getString();
      const filteredText = text.replace(/[^\d]/g, '');
      const textArray = filteredText.slice(0, 6).split('');
      setPins(pins.map((_, index) => textArray[index] || ''));
    } catch (error) {
      console.error('Error pasting text:', error);
      Alert.alert('Error', 'Failed to paste text');
    }
  };

  /**
   * 🇬🇧 Update the value of a specific PIN input field and handle focus.
   * 🇫🇷 Mettre à jour la valeur d'un champ de saisie PIN spécifique et gérer le focus.
   */
  const handleTextChange = (index: number, value: string) => {
    if (/^\d$/.test(value)) {
      const newPins = [...pins];
      newPins[index] = value;
      setPins(newPins);
      setError('');
  
      // Focus sur le champ suivant après avoir saisi un chiffre valide
      if (index < 5) {
        pinRefs.current[index + 1]?.focus();
      }
    } else if (value === '') {
      const newPins = [...pins];
      newPins[index] = '';
      setPins(newPins);
      setError('');
  
      // Si on efface un chiffre, on déplace le focus vers le champ précédent
      if (index > 0) {
        pinRefs.current[index - 1]?.focus();
      }
    } else {
      setError(translations.JsonLoginRegisterPages.JsonVerificationCode.JsonOnlyNumbersAllowed);
    }
  };
  
  

  return (
    <View style={styles.verification}>
      {error ? (
        <View style={styles.headerError}>
          <Text style={styles.headerErrorText}>{error}</Text>
        </View>
      ) : null}
       <View style={styles.content}>
      <View style={styles.container}>
        <Text style={styles.verificationText}>{translations.JsonLoginRegisterPages.JsonVerificationCode.JsonEnterVerificationCode}</Text>
        <TouchableOpacity style={styles.pasteContainer} onPress={handlePasteText}>
          <Vectors.Paste style={styles.paste} />
        </TouchableOpacity>
        <View style={styles.inputs}>
          {pins.map((pin, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                pinRefs.current[index] = ref;
              }}
              style={[styles.opt, error ? styles.optError : null]}
              keyboardType={'number-pad'}
              maxLength={1}
              value={pin}
              onChangeText={value => handleTextChange(index, value)}
            />
          ))}
        </View>
        <View style={styles.btnContainer}>
          <ButtonPrevious onPrevStep={() => navigation!.navigate('Password')} btnText={translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton} />
          <ButtonNext
            handleNextStep={handleVerification}
            btnText={translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonNextButton}
            conditionNeed={pins.join('').length === 6}
          />
        </View>
        <View style={styles.resend}>
          <Text style={styles.resendText}>{translations.JsonLoginRegisterPages.JsonVerificationCode.JsonCodeNotReceved}</Text>
        </View>
        <View style={styles.btnResendContainer}>
          <Pressable onPress={sendVerificationEmail} disabled={resendDisabled}>
            <Text style={[styles.btnTextResend, resendDisabled && styles.btnTextDisabled]}>
              {resendDisabled ? formatTime(countdown) : translations.JsonLoginRegisterPages.JsonVerificationCode.JsonResendButton}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
    </View>
  );
};

export default VerifyEmailExistingUserScreen;
