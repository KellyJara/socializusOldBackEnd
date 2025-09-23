// 🇫🇷 Ce fichier gère la page où on rentre notre mot de passe lors du login/register si l'email rentré est un email qui existe dans la base de donnée (FrameFigma006a)
// 🇬🇧 This file manages the page where we enter our password during login/register if the email entered is an email that exists in the database (FrameFigma006a)
import React, { useState, useEffect } from 'react';
import { View, Text, Linking, Platform, TouchableOpacity, Pressable } from 'react-native';
import { ParamListBase, NavigationProp, CommonActions } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Yup from 'yup';
import Vectors from '../../../../constants/Vectors';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import ButtonPrevious from '../../../../components/ButtonSection/PreviousButton/Code';
import { hostname } from '../../../../../hostName/hostName';
import { useError } from '../../../../contexts/ErrorContext';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import { nanoid } from '@reduxjs/toolkit';
import UserSlice from '../../../../redux/Features/Users/userSlice';
import AuthSlice from '../../../../redux/Features/Auth/AuthSlice';
import { userServices } from '../../../../services/user/UserServices';
import { setToken } from '../../../../services/Axios/AxiosService';
import { LoginResponse } from '../../../../types/User/IUser';
import {User} from '../../../../redux/Features/Users/userTypes'
import {TranslationObject} from '../../../../redux/Features/Language/TranslationsType';
// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

//🇬🇧 Conditionally loads styles based on the platform (Ios or Android)
//🇫🇷 Conditionnellement charge les styles en fonction de la plateforme (Ios ou Android)

const getStyles = () => {
  return Platform.OS === 'ios' ? StylesIos : StylesAndroid;
};

const styles = getStyles();

interface ExistingUserPasswordScreenProps {
  navigation: NavigationProp<ParamListBase>;
}

const ExistingUserPasswordScreen = ({ navigation }: ExistingUserPasswordScreenProps) => {
  const { translations, language } = useSelector((state: RootState) => state.language);
  const { error, setError } = useError();
  const [isPasswordVisible] = useState<boolean>(false);
  const [password, setPassword] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const dispatch = useDispatch();

  const updateUserState = (loginData: User) => {
    dispatch(UserSlice.actions.setUser({ id: nanoid(), value: loginData }));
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

  const validationSchema = (translations: TranslationObject) => Yup.object().shape({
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

      console.log("HandleNext");
      // Validate the password against the schema
      await validationSchema({ password });
      console.log('Email for login:', email);

      // Attempt to log in with the provided email and password

      const loginResponse: LoginResponse | undefined = await userServices.logUser(email, password);
      // Check if loginResponse is undefined
      if (!loginResponse) {
        setError('Login failed or response is undefined');
        return;
      }

      if (!loginResponse.request) {
        setError(loginResponse.error as unknown as string);
        return;
      }
      else {
        if (loginResponse.loginData) {

          // supprimer les deux lignes userToken
          console.log("stokage du token et de l'id ", loginResponse.loginData.authToken, loginResponse.loginData.user._id)
          await AsyncStorage.setItem('authToken', loginResponse.loginData.authToken);
          await AsyncStorage.setItem('userToken', loginResponse.loginData.authToken);
          await AsyncStorage.setItem('userId', loginResponse.loginData.user._id);


          console.log("verification ok the login data ", loginResponse.loginData.user);
          login(loginResponse.loginData.authToken, loginResponse.loginData.user);
          updateUserState(loginResponse.loginData.user);
            // 🇬🇧 Adds a delay before navigation to allow the state time to update
            // 🇫🇷 Ajout d'un délai avant la navigation pour laisser le temps à l'état de se mettre à jour
          setTimeout(() => {
            navigation.dispatch(
              CommonActions.reset({
                 index: 0,
                 routes: [{ name: 'ConceptSlides' }],
               })
            );
          }, 500);  

          return;
        }
        else if (loginResponse.action === 'email') {
          console.log("email to send")
          await sendVerificationEmail(email);
          navigation.navigate('VerifyEmailExistingUserScreen', { newPassword: password });
          return;
        } else if (loginResponse.loginData == null) {
          console.log("login sans data")
          setError(translations.JsonHomeScreen.JsonConnectionIssues);
          return;
        } else if (loginResponse.action === 'connectionIssue') {
          console.log("login error")
          setError(translations.JsonHomeScreen.JsonConnectionIssues);
          return;
        }

      }

    } catch (error) {
      console.error('Error during verification process:', error);
      setError(error instanceof Error ? error.message : 'An unknown error occurred');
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
        body: JSON.stringify({ email }),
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
    // Vérifie si le mot de passe est trop court
  if (text.length < 8) {
    setError(translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPasswordErrorMessageTooShort);
};
  };

  return (
    <View key={language} style={styles.container}>
      <View style={styles.content}>
         {error ? (
                <View style={styles.headerError}>
                  <Text style={styles.headerErrorText}>{error}</Text>
                </View>
              ) : null}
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

      <View style={styles.forgotPassword}>
        <Text style={styles.forgotTxt}>{translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonForgotPassword}</Text>
        <View style={styles.btnForgotContainer}>
          <TouchableOpacity style={styles.btnForgot} onPress={() => navigation.navigate('ResetPassword')}>
            <Text style={styles.btnTextForgot}>{translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonResetPasswordButton}</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.buttonContainer}>
         <ButtonPrevious onPrevStep={() => navigation.navigate('Email')} btnText={translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton} />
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

export default ExistingUserPasswordScreen;
