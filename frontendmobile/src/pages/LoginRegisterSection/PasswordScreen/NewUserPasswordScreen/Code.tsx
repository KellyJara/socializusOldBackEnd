//🇫🇷 Le fichier JSON (front-mobile/assets/json) permet d'afficher les différentes variables avec différentes langues, voir le dossier src/json/En.json
//🇬🇧 The JSON file (front-mobile/assets/json) allowing you to display the different variables with different languages is in the src/json/En.json folder
// 🇫🇷  Ce fichier gère la page de rédaction d'un mot de passe pour un nouveau compte (User) (FrameFigma006B)
// 🇬🇧 This file manage the page for writing a password for a new account (User). (FrameFigma006B)

import React, {useState, useEffect} from 'react';
import {View, Text, Pressable, Linking, Platform, useWindowDimensions} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {ParamListBase,  NavigationProp } from '@react-navigation/native';
import * as Yup from 'yup';
import Vectors from '../../../../constants/Vectors';
import {hostname} from '../../../../../hostName/hostName';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import {useError} from '../../../../contexts/ErrorContext';
import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import ButtonPrevious from '../../../../components/ButtonSection/PreviousButton/Code';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';

// Import Styles (Ios & Android)
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

//🇬🇧 Conditionally loads styles based on the platform (Ios or Android)
//🇫🇷 Conditionnellement charge les styles en fonction de la plateforme (Ios ou Android)

const getStyles = () => {
  return Platform.OS === 'ios' ? StylesIos : StylesAndroid;
};

const styles = getStyles();
interface NewUserPasswordScreen {
  navigation:NavigationProp<ParamListBase>;
}

const NewUserPasswordScreen= ({navigation}:NewUserPasswordScreen) => {
  const {translations, language}=useSelector((state: RootState)=>state.language);
  const {error, setError} = useError();

  /**
   * 🇬🇧 Validation schema using Yup to ensure password format and requirement.
   * 🇫🇷 Schéma de validation utilisant Yup pour garantir le format et l'exigence du mot de passe.
   */
  const validationSchema = Yup.object().shape({
    password: Yup.string()
      .min(8, translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPasswordErrorMessageTooShort)
      .required(translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPasswordErrorMessageEmpty),
  });

  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    getEmailFromStorage();
  }, []);

  const { width } = useWindowDimensions();
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;

  /**
   * 🇬🇧 Retrieve email from storage and set it in the state.
   * 🇫🇷 Récupérer l'e-mail du stockage et le définir dans l'état.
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
   * 🇬🇧 Handle the 'Next' button press, validate the password, store it temporarily,
   * send a verification email, and navigate to the verification screen.
   * 🇫🇷 Gérer l'appui sur le bouton 'Suivant', valider le mot de passe, le stocker temporairement,
   * envoyer un e-mail de vérification et naviguer vers l'écran de vérification.
   */
  const handleNext = async () => {
    try {
      console.log("HandleNext");
      // Validate the password against the schema
      await validationSchema.validate({password});

      /**
       * 🇬🇧 WARNING - The password is stored in plain text.
       * 🇫🇷 ATTENTION - Le mot de passe est stocké en texte brut.
       */
      await AsyncStorage.setItem('password', password);

      // Call the function to send the verification email
      sendVerificationEmail();

      // Navigate to the email verification screen
      navigation.navigate('VerifyEmail');

      // Reset the password error
      // setError('');
    } catch (validationError: unknown) {
      // Set the validation error message to the state
      if (validationError instanceof Error) {
        setError(validationError.message);
        console.log(error)
      } else {
        setError('An unknown error occurred.');
      }
    }
  };

  /**
   * 🇬🇧 Send verification email to the provided email address.
   * 🇫🇷 Envoyer un e-mail de vérification à l'adresse e-mail fournie.
   */
  const sendVerificationEmail = async () => {
    try {
      await fetch(`${hostname}/sendVerification`, {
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
  // Met à jour le mot de passe
  setPassword(text);

  // Réinitialise l'erreur s'il y en avait une
  if (error) {
    setError('');
  }

  // Vérifie si le mot de passe est trop court
  if (text.length < 8) {
    setError(translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPasswordErrorMessageTooShort);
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
      <View style={[
            styles.passwordContent,
            {
              marginTop: isDesktop ? "20%" : isTablet ? "20%" : "10%",
              width: isDesktop ? "85%" : isTablet ? "85%" : "100%",
            },
          ]}>
        <TextInputCustomComponent
          Icon={Vectors.ProfilesPasswordPadLock}
          placeholderText={translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPasswordPlaceholder}
          value={password}
          handleTextChange={handleTextChange}
          isPlaceHolderTextAlignCenter={false}
          isPassword={true}
        />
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

export default NewUserPasswordScreen;
