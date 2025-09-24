// 🇫🇷 Ce fichier gère la page où on rentre notre mot de passe lors du login/register si l'email rentré est un email qui existe dans la base de donnée (FrameFigma006c)
// 🇬🇧 This file manages the page where we enter our password during login/register if the email entered is an email that exists in the database (FrameFigma006c)
import React, {useState, useEffect} from 'react';
import {View, Text, Linking, Pressable} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ParamListBase, NavigationProp} from '@react-navigation/native';
import * as Yup from 'yup';
import Vectors from '../../../../constants/Vectors';
import {hostname} from '../../../../../hostName/hostName';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import ButtonPrevious from '../../../../components/ButtonSection/PreviousButton/Code';
import {useError} from '../../../../contexts/ErrorContext';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import {nanoid} from '@reduxjs/toolkit';
import UserSlice from '../../../../redux/Features/Users/userSlice';
import AuthSlice from '../../../../redux/Features/Auth/authSlice';
import {setToken} from '../../../../services/Axios/AxiosService';
import {User} from '../../../../redux/Features/Users/userTypes';
import { updateUser } from '../../../../redux/Features/Auth/authSlice';
import {login} from '../../../../redux/Features/Auth/authSlice'

// Import Styles
import StylesWeb from './Styles/Web';
const getStyles = () => {
  return StylesWeb;
};
const styles = getStyles();
interface ResetExistingUserPasswordScreenProps {
  navigation: NavigationProp<ParamListBase>;
}

const ResetExistingUserPasswordScreen = ({navigation}: ResetExistingUserPasswordScreenProps) => {
  const {translations, language} = useSelector((state: RootState) => state.language);
  const {error, setError} = useError();
  const [isPasswordVisible] = useState(false);
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const dispatch = useDispatch();
  const updateUserState = (loginData: User) => {
    dispatch(updateUser({id: nanoid(), value: loginData}));
  };
  const login = (token: string, userData: User) => {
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
          role: userData?.basicInfo.roleApp ?? '', // Add role property, fallback to empty string if not present
        },
      }),
    );
    setToken(token);
  };

  useEffect(() => {
    getEmailFromStorage();
  }, []);

  /**
   * 🇬🇧 Retrieve email from storage and set it in the state.
   * 🇫🇷 Récupérer l'e-mail du stockage et le définir dans l'état.
   */

  const getEmailFromStorage = async () => {
    try {
      // Retrieve email from AsyncStorage that we put from the emailscreen page
      const storedEmail = await AsyncStorage.getItem('email');
      if (storedEmail) {
        console.log('Email retrieved from storage:', storedEmail);
        setEmail(storedEmail);
      }
    } catch (error) {
      console.error("Erreur lors de la récupération de l'email depuis AsyncStorage :", error);
    }
  };

  /**
   * 🇬🇧 Validation schema using Yup to ensure password format and requirement.
   * 🇫🇷 Schéma de validation utilisant Yup pour garantir le format et l'exigence du mot de passe.
   */
  const validationSchema = Yup.object().shape({
    password: Yup.string()
      .min(8, translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPasswordErrorMessageTooShort)
      .required(translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPasswordErrorMessageEmpty),
  });

  /**
   * 🇬🇧 Handle next button press, validate password, and process login or send verification email.
   * 🇫🇷 Gérer l'appui sur le bouton suivant, valider le mot de passe et traiter la connexion ou envoyer un e-mail de vérification.
   */
  const handleNext = async () => {
    try {
      // Validate the password against the schema
      await validationSchema.validate({password});
      console.log('Email for login:', email);

      // Attempt to log in with the provided email and password
      const loginResponse = await fetch(`${hostname}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      // Handle the response from the login attempt
      if (loginResponse.ok) {
        const loginData = await loginResponse.json();
        console.log('Login response data:', loginData);

        // If the login is successful, store the user data and navigate to the Activities screen
        if (loginData.authToken && loginData.user) {
          await AsyncStorage.setItem('authToken', loginData.authToken);
          await AsyncStorage.setItem('userData', JSON.stringify(loginData.user));
          await AsyncStorage.setItem('userId', loginData.user._id);
          await AsyncStorage.setItem('userEmail', loginData.user.email);
          await AsyncStorage.setItem('profileImage', loginData.user.profileImage);
          await AsyncStorage.setItem('userName', loginData.user.userName);

          login(loginData.authToken, loginData.user);
          updateUserState(loginData.user);
          console.log('just before navigate');
          navigation.navigate('Activities', {userId: loginData.user._id});
          setError('');
        } else {
          setError(translations.JsonHomeScreen.JsonConnectionIssues);
        }
      } else if (loginResponse.status === 401) {
        await sendVerificationEmail(email);

        // 🇬🇧 Sends the password to the state for security purposes
        // 🇫🇷 Envoie du password dans le state pour la sécurité
        await AsyncStorage.setItem('newPassword', password);
        navigation.navigate('VerifyEmailExistingUserScreen');
      } else {
        setError(translations.JsonHomeScreen.JsonConnectionIssues);
      }
    } catch (validationError: unknown) {
      console.log('Validation error:', validationError);
      if (validationError instanceof Error) {
        setError(validationError.message);
      } else {
        setError('An unknown error occurred.');
      }
    }
  };

  /**
   * 🇬🇧 Send verification email to the provided email address.
   * 🇫🇷 Envoyer un e-mail de vérification à l'adresse e-mail fournie.
   */
  const sendVerificationEmail = async (email: string) => {
    try {
      //console.log('Sending verification email to:', email);
      await fetch(`${hostname}/sendVerificationExistingUser`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({email}),
      });
    } catch (error) {
      console.error("Erreur lors de l'envoi de la demande de vérification par e-mail", error);
    }
  };

  /**
   * 🇬🇧 Handle password text change and reset error if any.
   * 🇫🇷 Gérer le changement de texte du mot de passe et réinitialiser le message d'erreur s'il y en a.
   */
  const handleTextChange = (text: string) => {
    setPassword(text);
    if (error) {
      setError('');
    }
  };

  return (
    <View key={language} style={styles.container}>
      {error ? (
        <View style={styles.headerError}>
          <Text style={styles.headerErrorText}>{error}</Text>
        </View>
      ) : null}

      <View style={styles.content}>
        <View style={styles.passwordContent}>
          <TextInputCustomComponent
            Icon={Vectors.ProfilesPasswordPadLock}
            placeholderText={translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPasswordPlaceholder}
            value={password}
            handleTextChange={handleTextChange}
            isPlaceHolderTextAlignCenter={false}
            isPassword={!isPasswordVisible}
          />
        </View>
        <View style={styles.buttonContainer}>
          <ButtonPrevious
            onPrevStep={() => navigation.navigate('Password')}
            btnText={translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton}
          />
          <ButtonNext
            handleNextStep={handleNext}
            btnText={translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonNextButton}
            conditionNeed={password.length >= 8}
          />
        </View>
        <View style={styles.condition}>
          <Text style={styles.terms}>{translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonDisclaimer}</Text>
          <Pressable onPress={() => Linking.openURL('https://www.termsandconditionsgenerator.com/live.php?token=lkCADkefwST3eZ61BvL6lZv3ppyMd3An')}>
            <Text style={styles.underline}>{translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonTermsAndConditions}</Text>
          </Pressable>
          <Pressable onPress={() => Linking.openURL('https://www.termsandconditionsgenerator.com/live.php?token=lkCADkefwST3eZ61BvL6lZv3ppyMd3An')}>
            <Text style={styles.underline}>{translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPrivacyPolicy}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default ResetExistingUserPasswordScreen;
