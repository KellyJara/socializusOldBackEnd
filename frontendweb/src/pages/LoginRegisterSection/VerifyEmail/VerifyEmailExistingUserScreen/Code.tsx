import React, { useRef, useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Pressable, Alert } from 'react-native';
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
import {User} from '../../../../redux/Features/Users/userTypes';
import { setToken } from '../../../../services/Axios/AxiosService';
import { syncUserWithChatService } from '../../../../services/ChatIntegrationService';
// Import Styles
import StylesWeb from './Styles/Web';
const getStyles = () => {
  return StylesWeb;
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
const VerifyEmailExistingUserScreen = ({ navigation }: VerifyEmailExistingUserScreenProps) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const { error, setError } = useError();
  const [newPassword, setNewPassword] = useState<string | undefined>(undefined);
  useEffect(() => {
    AsyncStorage.getItem("newPassword").then(password => password ? setNewPassword(password) : console.log("⚠️ newPassword param is missing in storage"))
  });
  const dispatch = useDispatch();
  const updateUserState = (loginData: User) => {
    dispatch(UserSlice.actions.setUser({ id: nanoid(), value: loginData }));
  };
  const login = async (token: string, userData: User) => {
    dispatch(
      AuthSlice.actions.login({
        id: nanoid(),
        value: {
          token,
          userData,
          isAuthenticated: false,
          user: null,
          userId: '',
          profileImage: '',
          userName: '',
          userToken: '',
          authToken: '',
          loginTimestamp: '',
          role: userData && (userData as any).role ? (userData as any).role : '', // Add role property
        },
      }),
    );
    setToken(token);
    await AsyncStorage.setItem("newPassword", '');
    await syncUserWithChatService(userData, token, dispatch); // ajouté ici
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
    const rootElement = document.getElementById('root');
    if (rootElement) {
      rootElement.style.width = '100%';
      rootElement.style.maxWidth = 'none';
    }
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
    console.log('handleVerification: Starting verification with code:', verificationCode);
    await verificationSchema.validate({ verificationCode });
    const response = await userServices.VerifyCode(verificationCode);
    console.log('VerifyCode response:', response);

    if (!response) {
      setError('Verification failed or response is undefined');
      return;
    }

    if (!response.request) {
      setError(typeof response.error === 'string' ? response.error : translations.JsonLoginRegisterPages.JsonVerificationCode.JsonCodeError);
      return;
    }

    if (response.verif && response.data && response.data.user) {
      console.log('Verification successful:', response.data);
      const responseData = response.data;

      // Update password if newPassword exists
      if (newPassword) {
        await updatePassword(email, newPassword);
        // Re-fetch user data if needed
        responseData.user = await userServices.getUserById(responseData.user._id) || responseData.user;
      }

      // Update global auth state
      login(responseData.authToken, responseData.user);
      updateUserState(responseData.user);

      // Store tokens
      await AsyncStorage.setItem('authToken', responseData.authToken);
      await AsyncStorage.setItem('userId', responseData.user._id);

      console.log('------------------------------------Existing');
      console.log('Navigating to CalendarResponsive');
      console.log('------------------------------------');

      // Navigate to CalendarResponsive
      if (navigation) {
        navigation.navigate('CalendarResponsive', { userId: responseData.user._id });
      }
      setError('');
    } else {
      setError(translations.JsonLoginRegisterPages.JsonVerificationCode.JsonCodeError);
    }
  } catch (error) {
    console.error('handleVerification: Error:', error);
    setError(
      error instanceof Error
        ? error.message
        : translations.JsonLoginRegisterPages.JsonVerificationCode.JsonUnexpectedError
    );
  }
};
  /**
     * 🇬🇧 Update password in the databse.
     * 🇫🇷 Mettre à jour le mot de passe dans la base de donnée.
     */
  const updatePassword = async (email: string, newPassword: string) => {
    try {
      console.log('📤 Envoi de la requête avec :', { email, newPassword });
      const response = await fetch(`${hostname}/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword }),
      });
      const responseData = await response.json();
      if (response.ok) {
        console.log('✅ Mot de passe mis à jour avec succès.');
      } else {
        console.error('❌ Échec de la mise à jour du mot de passe :', responseData);
      }
      //console.log('Password update response:', responseData);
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
                ref={ref => {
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
            <ButtonPrevious
              onPrevStep={() => navigation!.navigate('Password')}
              btnText={translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton}
            />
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