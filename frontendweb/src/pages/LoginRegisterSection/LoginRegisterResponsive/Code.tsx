import React, { useState } from 'react';
import { Linking, Pressable, useWindowDimensions, View, Text } from 'react-native';
import EmailScreen from '../EmailScreen/Code';
import { CommonActions, NavigationProp, ParamListBase, useNavigation } from '@react-navigation/native';
import ButtonNext from '../../../components/ButtonSection/NextButton/Code';
import Vectors from '../../../constants/Vectors';
import stylesDesktop from './Styles/StyleDesktop';
import stylesTablet from './Styles/StyleTablet';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import * as Yup from 'yup';
import TextInputCustomComponent from '../../../components/GeneralSection/TextInputCustom/Code';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useError } from '../../../contexts/ErrorContext';
import { userServices } from '../../../services/user/UserServices';
import { TranslationObject } from '../../../redux/Features/Language/TranslationsType';
import { nanoid } from '@reduxjs/toolkit';
import AuthSlice from '../../../redux/Features/Auth/authSlice';
import UserSlice from '../../../redux/Features/Users/userSlice';
import { setToken } from '../../../services/Axios/AxiosService';
import { LoginResponse } from '../../../types/User/IUser';
import {User} from '../../../redux/Features/Users/userTypes'
import { hostname } from '../../../../hostName/hostName';
import SponsorshipSwitch from '../../../components/ButtonSection/SponsorshipSwitchButton/Code';
import { syncUserWithChatService } from '../../../services/ChatIntegrationService';
import {login} from '../../../redux/Features/Auth/authSlice'

const emailRegex = /^[\s\w.!#$%&'*+/=?^`{|}~-]+@\w+(\.\w+)+$/;

// 🇫🇷 Liste des domaines bloqués
// 🇬🇧 List of blocked domains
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

// 🇫🇷 Vérification du domaine
// 🇬🇧 Domain verification
const isDisposableEmail = (domain: string) => {
  return blockedDomains.includes(domain);
};

const getEmailValidationSchema = (translations: TranslationObject) => {
  return Yup.object().shape({
    email: Yup.string()
      .required(translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailEmptyErrorMessage)
      .matches(emailRegex, translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailErrorMessage),
  });
};

const getPasswordValidationSchema = (translations: TranslationObject) => {
  return Yup.object().shape({
    password: Yup.string()
      .min(8, translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPasswordErrorMessageTooShort)
      .required(translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPasswordErrorMessageEmpty),
  });
};

const LoginResgisterResponsive = () => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const { translations } = useSelector((state: RootState) => state.language);
  const { width } = useWindowDimensions();
  const isMobile = width <= 425;
  const isDesktop = width >= 1024;
  const styles = isDesktop ? stylesDesktop : stylesTablet;
  const { error, setError } = useError();
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [hasSponsorship, setHasSponsorship] = useState(false);
  const [isPasswordVisible] = useState<boolean>(false);
  const dispatch = useDispatch();

  const updateUserState = (loginData: User) => {
    dispatch(UserSlice.actions.setUser({ id: nanoid(), value: loginData }));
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
          role: '',
        },
      }),
    );
    setToken(token);
  };

  const normalizeEmail = (email: string): string => {
    const [localPart, domain] = email.split('@');
    if (domain === 'gmail.com') {
      let cleanedLocal = localPart.replace(/\./g, '');
      cleanedLocal = cleanedLocal.split('+')[0];
      return `${cleanedLocal}@${domain}`;
    }
    return email;
  };

  const handleEmailChange = (text: string) => {
    const inputEmail = text.trim().toLowerCase();
    const newEmail = normalizeEmail(inputEmail);
    const domain = newEmail.split('@')[1];
    setEmail(inputEmail);
    setError('');

    if (newEmail === '') {
      setIsEmailValid(false);
      return;
    }

    function hasInnerSpaces(str: string): boolean {
      const trimmed = str.trim();
      return trimmed.includes(' ');
    }

    if (hasInnerSpaces(newEmail)) {
      console.log('Space detected');
      setIsEmailValid(false);
      setError(translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailNoSpaces);
      return;
    }

    if (newEmail.length > 100) {
      console.log('Too long');
      setIsEmailValid(false);
      setError(translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmail100Chars);
      return;
    }

    if (isDisposableEmail(domain)) {
      console.log('Disposable email');
      setIsEmailValid(false);
      setError(translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailErrorMessage);
      return;
    }

    getEmailValidationSchema(translations)
      .validate({ email: newEmail })
      .then(() => {
        if (!isDisposableEmail(domain)) {
          setIsEmailValid(true);
        }
      })
      .catch(() => {
        setIsEmailValid(false);
      });

    console.log('isValid? ', isEmailValid);
  };

  const handleTextChange = (text: string) => {
    setPassword(text);
    if (error) {
      setError('');
    }
  };

  const sendVerificationEmail = async () => {
    try {
      await fetch(`${hostname}/sendVerification`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      console.log('sendVerificationEmail: Verification email sent to', email);
    } catch (error) {
      console.error("Erreur lors de l'envoi de la demande de vérification par e-mail", error);
      setError("Erreur lors de l'envoi de l'email de vérification");
    }
  };

  const sendVerificationExistingEmail = async (email: string) => {
    try {
      await fetch(`${hostname}/sendVerificationExistingUser`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      console.log('sendVerificationExistingEmail: Verification email sent to', email);
    } catch (error) {
      console.error("Erreur lors de l'envoi de la demande de vérification par e-mail", error);
      setError("Erreur lors de l'envoi de l'email de vérification");
    }
  };

  const handleNext = async () => {
    const trimmedEmail = email.replace(/\s+/g, '');
    const domain = trimmedEmail.includes('@') ? trimmedEmail.split('@')[1] : '';
    if (!isEmailValid || isDisposableEmail(domain)) {
      setError(translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailErrorMessage);
      return;
    }

    try {
      console.log('HandleNext: Starting email validation for', trimmedEmail);
      const emailValidationSchema = getEmailValidationSchema(translations);
      await emailValidationSchema.validate({ email: trimmedEmail });
      const normalizedEmail = normalizeEmail(trimmedEmail);
      const responseData = await userServices.checkExistingEmail(normalizedEmail);
      console.log('HandleNext: checkExistingEmail response', responseData);
      await AsyncStorage.setItem('email', normalizedEmail);

      const passwordValidationSchema = getPasswordValidationSchema(translations);
      await passwordValidationSchema.validate({ password });
      await AsyncStorage.setItem('password', password);
      setError('');

      if (responseData.conflict) {
        console.log('HandleNext: Email exists, attempting login for', normalizedEmail);
        const loginResponse: LoginResponse | undefined = await userServices.logUser(normalizedEmail, password);

        if (!loginResponse) {
          setError('Login failed or response is undefined');
          return;
        }

        if (!loginResponse.request) {
          setError(loginResponse.error as unknown as string);
          return;
        } else {
          if (loginResponse.loginData) {
            console.log('HandleNext: Login successful, storing tokens', {
              authToken: loginResponse.loginData.authToken,
              userId: loginResponse.loginData.user._id,
            });
            await AsyncStorage.setItem('authToken', loginResponse.loginData.authToken);
            await AsyncStorage.setItem('userId', loginResponse.loginData.user._id);
            login(loginResponse.loginData.authToken, loginResponse.loginData.user);
            updateUserState(loginResponse.loginData.user);

            // 🇫🇷 Synchronisation avec le chat service pour les utilisateurs existants
            // 🇬🇧 Synchronization with chat service for existing users
            await syncUserWithChatService(loginResponse.loginData.user, loginResponse.loginData.authToken, dispatch);

            setTimeout(() => {
              navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [{ name: 'ConceptSlides' }],
                }),
              );
            }, 500);
            return;
          } else if (loginResponse.action === 'email') {
            console.log('HandleNext: Email verification required');
            await sendVerificationExistingEmail(normalizedEmail);
            await AsyncStorage.setItem('newPassword', password);
            navigation.navigate('VerifyEmailExistingUserScreen');
            return;
          } else if (loginResponse.loginData == null) {
            console.log('HandleNext: Login failed, no data');
            setError(translations.JsonHomeScreen.JsonConnectionIssues);
            return;
          } else if (loginResponse.action === 'connectionIssue') {
            console.log('HandleNext: Connection issue');
            setError(translations.JsonHomeScreen.JsonConnectionIssues);
            return;
          }
        }
      } else if (hasSponsorship === false) {
        console.log('HandleNext: New user, sending verification email');
        await sendVerificationEmail();
        navigation.navigate('VerifyEmail');
      } else {
        console.log('HandleNext: Navigating to Sponsorship');
        navigation.navigate('Sponsorship');
      }
    } catch (error) {
      console.error('HandleNext: Error during verification process:', error);
      setError(error instanceof Error ? error.message : 'An unknown error occurred');
    }
  };
console.log("Contenu de l'erreur :", error);


  return isMobile ? (
    <EmailScreen navigation={navigation} />
  ) : (
    <View>
      <View style={styles.content}>
         {error ? (
                <View style={styles.headerError}>
                  <Text style={styles.headerErrorText}>{error}</Text>
                </View>
              ) : null}
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.description}>{translations.JsonLoginRegisterPages.JsonEmailScreen.JsonPresentation}</Text>
          <Text style={styles.subtitle}>{translations.JsonLoginRegisterPages.JsonEmailScreen.JsonCreateOrConnectAccount}</Text>
        </View>
        <View style={styles.email}>
          <TextInputCustomComponent
            Icon={Vectors.ProfilesArobase}
            placeholderText={translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailPlaceholder}
            handleTextChange={handleEmailChange}
            value={email}
            isPlaceHolderTextAlignCenter={false}
            maxLength={100}
          />
        </View>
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
        <Text style={styles.forgotPassword}>{translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailResetPassword}</Text>
        <SponsorshipSwitch onPress={() => setHasSponsorship(!hasSponsorship)} hasSponsorship={hasSponsorship} />
        <View style={styles.condition}>
          <Text style={styles.terms}>{translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonDisclaimer}</Text>
          <Pressable onPress={() => Linking.openURL('https://www.termsandconditionsgenerator.com/live.php?token=lkCADkefwST3eZ61BvL6lZv3ppyMd3An')}>
            <Text style={styles.underline}>{translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonTermsAndConditions}</Text>
          </Pressable>
          <Pressable onPress={() => Linking.openURL('https://www.termsandconditionsgenerator.com/live.php?token=lkCADkefwST3eZ61BvL6lZv3ppyMd3An')}>
            <Text style={styles.underline}>{translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPrivacyPolicy}</Text>
          </Pressable>
        </View>
        <View style={styles.btnContainer}>
          <ButtonNext
            handleNextStep={handleNext}
            btnText={translations.JsonLoginRegisterPages.JsonEmailScreen.JsonNextButton}
            conditionNeed={isEmailValid && password.length >= 8}
          />
        </View>
      </View>
    </View>
  );
};

export default LoginResgisterResponsive;