//🇫🇷 Ce fichier gère la page où on rentre notre email, il sert à détérminé la validité de l'email et s'il existe dans la base de donnée (FrameFigma004A)
//🇬🇧 This file manages the page where we enter our email, it is used to determine the validity of the email and if it exists in the database (FrameFigma004A)
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Linking,
  useWindowDimensions,
  Platform,
  Pressable,
} from 'react-native';
import {ParamListBase, NavigationProp} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Yup from 'yup';
import Vectors from '../../../constants/Vectors';
import TextInputCustomComponent from '../../../components/GeneralSection/TextInputCustom/Code';
import ButtonNext from '../../../components/ButtonSection/NextButton/Code';
import {useError} from '../../../contexts/ErrorContext';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import {userServices} from '../../../services/user/UserServices';

// Import Styles
import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';
import {TranslationObject} from '../../../redux/Features/Language/TranslationsType';
import SponsorshipSwitch from '../../../components/ButtonSection/SponsorshipSwitchButton/Code';

//🇬🇧 Conditionally loads styles based on the platform (Ios or Android)
//🇫🇷 Conditionnellement charge les styles en fonction de la plateforme (Ios ou Android)

const getStyles = () => {
  return Platform.OS === 'ios' ? StylesIos : StylesAndroid;
};

const styles = getStyles();

const emailRegex = /^[\s\w.!#$%&'*+/=?^`{|}~-]+@\w+(\.\w+)+$/;

//🇫🇷 Liste des domaines bloqué
//🇬🇧 List of blocked domains

const blockedDomains = [
 'mailinator.com',
  'mailinator.net',
  'mailinator.org',
  '10minutemail.com',
  'guerrillamail.com',
  'guerrillamail.net',
  'guerrillamail.org',
  'grr.la',
  'sharklasers.com',
  'tempmail.com',
  'trashmail.com',
  'fakeinbox.com',
  'maildrop.cc',
  'mohmal.com',
  'emailondeck.com',
  'internxt.com',
  'yopmail.com',
  'yopmail.fr',
  'yopmail.net',
  'throwawaymail.com',
  'temp-mail.org',
  'temp-mail.io',
  'dispostable.com',
  'getnada.com',
  'burnermail.io',
  'mailnesia.com',
  '33mail.com',
  'anonbox.net',
  'mytrashmail.com',
  'mailcatch.com',
  'koszmail.pl',
  'spamgourmet.com',
  'mailpoof.com',
  'tempr.email',
  'mail.tm',
  'fakemail.net',
  'mailgen.biz',
  'harakirimail.com',
  'inboxkitten.com',
  'maildu.de',
  'spambox.us',
  'spamstack.net',
  'byom.de',
  'crazymailing.com',
  'dodsi.com',
  'junkmail.com',
  'owlymail.com',
  'simplemail.in',
  'tmail.ws',
  'zmail.org',
];

//🇫🇷  Vérification du domaine
//🇬🇧 Domain verification
const isDisposableEmail = (domain: string) => {
  return blockedDomains.includes(domain);
};

interface EmailScreenProps {
  navigation: NavigationProp<ParamListBase>;
}

const getValidationSchema = (translations: TranslationObject) => {
  return Yup.object().shape({
    email: Yup.string()
      .required(translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailEmptyErrorMessage)
      .matches( emailRegex,translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailErrorMessage),
  });
};

const EmailScreen = ({navigation}: EmailScreenProps) => {
  const {translations} = useSelector((state: RootState) => state.language);
  const {error, setError} = useError();

  const [email, setEmail] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [hasSponsorship, setHasSponsorship] = useState(false);

  const {width} = useWindowDimensions();
  const isTablet = width >= 600 && width < 1024;
  const isDesktop = width >= 1024;

  const normalizeEmail = (email: string): string => {
    const [localPart, domain] = email.split('@');

    if (domain === 'gmail.com') {
      // Supprime les points
      let cleanedLocal = localPart.replace(/\./g, '');
      // Supprime le + et ce qui suit
      cleanedLocal = cleanedLocal.split('+')[0];
      return `${cleanedLocal}@${domain}`;
    }

    return email;
  };

  const handleEmailChange = (text: string) => {
    const inputEmail = text.trim().toLowerCase(); // 🇫🇷: évite un espace avant et après l'Email   🇬🇧: Avoid Space before and after the Email

    const newEmail = normalizeEmail(inputEmail);
    const domain = newEmail.split('@')[1];

    console.log(inputEmail);
    console.log(newEmail);

    setEmail(inputEmail);
console.log('handleEmailChange called with:', text);

    // Réinitialise toujours l'erreur dès qu'on modifie le texte
    setError('');

    // Si le champ est vide, pas de validation
    if (newEmail === '') {
      setIsEmailValid(false);
      return;
    }

    function hasInnerSpaces(str: string): boolean {
      const trimmed = str.trim();
      return trimmed.includes(' ');
    }

    if (hasInnerSpaces(newEmail)) {
      setIsEmailValid(false);
      setError(
        translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailNoSpaces,
      );
      return;
    }

    if (newEmail.length > 100) {
      setIsEmailValid(false);
      setError(
        translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmail100Chars,
      );      console.log('Error set to:', translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailNoSpaces);

      return;
    }

    if (isDisposableEmail(domain)) {
      setIsEmailValid(false);
            setError(translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailErrorMessage);

            return;
    }

    // Validation seulement si le champ n'est pas vide
    getValidationSchema(translations)
      .validate({email: newEmail})
      .then(() => {
        if (!isDisposableEmail(domain)) {
          setIsEmailValid(true);
        }
      })
        .catch((validationError) => {
  setIsEmailValid(false);
  setError(validationError.message || 'Email invalide');
        // Ne pas afficher d'erreur ici pour qu'elle disparaisse immédiatement
      });
  };

  /**
   * Handles the navigation logic based on email validation and user status.
   *
   * This function performs the following steps:
   * 1. Validates the email using a validation schema.
   * 2. Checks if the email already exists in the system by calling `userServices.checkExistingEmail`.
   * 3. Stores the email in AsyncStorage for later use.
   * 4. Navigates to the appropriate screen based on the response and user state:
   *    - If the email exists (`responseData.conflict` is true), navigates to the "Password" screen.
   *    - If the user does not have sponsorship (`hasSponsorship` is false), navigates to the "NewUserPassword" screen.
   *    - Otherwise, navigates to the "Sponsorship" screen.
   *
   * If validation fails, it catches the error, logs it, and sets the error message.
   *
   * @async
   * @function handleNext
   * @throws {Error} Throws a validation error if the email is invalid.
   */
  const handleNext = async () => {
    // Trim leading spaces from email
    const trimmedEmail = email.replace(/\s+/g, '');

    // Empêche la suite si déjà invalide
    const domain = trimmedEmail.includes('@') ? trimmedEmail.split('@')[1] : '';
    if (!isEmailValid || isDisposableEmail(domain)) {
           setError(translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailErrorMessage);
      return;
    }

    try {
      const validationSchema = getValidationSchema(translations);
      await validationSchema.validate({email: trimmedEmail});

      const normalizedEmail = normalizeEmail(trimmedEmail);
      const responseData = await userServices.checkExistingEmail(
        normalizedEmail,
      );
      console.log('handle next', trimmedEmail);
      await AsyncStorage.setItem('email', normalizedEmail);
      console.log('handle next', normalizedEmail);

      setError('');

      if (responseData.conflict) {
        navigation.navigate('Password');
      } else if (hasSponsorship === false) {
        navigation.navigate('NewUserPassword');
      } else {
        navigation.navigate('Sponsorship');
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

  return (
    <View style={styles.container}>
      {error ? (
        <View style={styles.headerError}>
          <Text style={styles.headerErrorText}>{error}</Text>
        </View>
      ) : null}

      <View style={styles.content}>
        <View style={{alignItems: 'center'}}>
          <Text
            style={[
              styles.description,
              {
                fontSize: isDesktop ? 18 : isTablet ? 14 : 16,
                textAlign: 'center',
              },
            ]}>
            {
              translations.JsonLoginRegisterPages.JsonEmailScreen
                .JsonPresentation
            }
          </Text>

          <Text
            style={[
              styles.subtitle,
              {
                fontSize: isDesktop ? 22 : isTablet ? 18 : 20,
              },
            ]}>
            {
              translations.JsonLoginRegisterPages.JsonEmailScreen
                .JsonCreateOrConnectAccount
            }
          </Text>
        </View>

        <View
          style={[
            styles.email,
            {
              width: isDesktop ? '75%' : isTablet ? '95%' : '90%',
            },
          ]}>
          <TextInputCustomComponent
            Icon={Vectors.ProfilesArobase}
            placeholderText={
              translations.JsonLoginRegisterPages.JsonEmailScreen
                .JsonEmailPlaceholder
            }
            handleTextChange={handleEmailChange}
            value={email}
            isPlaceHolderTextAlignCenter={false}
            maxLength={100}
          />
        </View>

        <Text
          style={[
            styles.forgotPassword,
            {
              fontSize: isDesktop ? 16 : isTablet ? 14 : 14,
            },
          ]}>
          {
            translations.JsonLoginRegisterPages.JsonEmailScreen
              .JsonEmailResetPassword
          }
        </Text>

        <View style={styles.sponsorship}>
          <SponsorshipSwitch
            onPress={() => setHasSponsorship(!hasSponsorship)}
            hasSponsorship={hasSponsorship}
          />
        </View>

        <View style={styles.condition}>
          <Text style={styles.terms}>
            {
              translations.JsonLoginRegisterPages.JsonPasswordScreen
                .JsonDisclaimer
            }
          </Text>
          <Pressable
            onPress={() =>
              Linking.openURL(
                'https://www.termsandconditionsgenerator.com/live.php?token=lkCADkefwST3eZ61BvL6lZv3ppyMd3An',
              )
            }>
            <Text style={styles.underline}>
              {
                translations.JsonLoginRegisterPages.JsonPasswordScreen
                  .JsonTermsAndConditions
              }
            </Text>
          </Pressable>
          <Pressable
            onPress={() =>
              Linking.openURL(
                'https://www.termsandconditionsgenerator.com/live.php?token=lkCADkefwST3eZ61BvL6lZv3ppyMd3An',
              )
            }>
            <Text style={styles.underline}>
              {
                translations.JsonLoginRegisterPages.JsonPasswordScreen
                  .JsonPrivacyPolicy
              }
            </Text>
          </Pressable>
        </View>

        <View style={styles.btnContainer}>
          <ButtonNext
            handleNextStep={handleNext}
            btnText={
              translations.JsonLoginRegisterPages.JsonEmailScreen.JsonNextButton
            }
            conditionNeed={isEmailValid}
          />
        </View>
      </View>
    </View>
  );
};

export default EmailScreen;
