import React, { useState, useEffect } from 'react';
import { View, Text, Linking, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ParamListBase, NavigationProp } from '@react-navigation/native';
import * as Yup from 'yup';
import Vectors from '../../../../constants/Vectors';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import ButtonPrevious from '../../../../components/ButtonSection/PreviousButton/Code';
import { useError } from '../../../../contexts/ErrorContext';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import { requestResetPassword } from '../../../../redux/Features/Auth/authSlice';
import StylesWeb from './Styles/Web';

// Types
interface ResetExistingUserPasswordScreenProps {
  navigation: NavigationProp<ParamListBase>;
}

// Styles
const getStyles = () => StylesWeb;
const styles = getStyles();

const ResetExistingUserPasswordScreen: React.FC<ResetExistingUserPasswordScreenProps> = ({ navigation }) => {
  const { translations, language } = useSelector((state: RootState) => state.language);
  const auth = useSelector((state: RootState) => state.auth); // Accès à state.auth
  const { error: contextError, setError } = useError();
  const [isPasswordVisible] = useState<boolean>(false);
  const [password, setPassword] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const dispatch = useDispatch();

  // Schéma de validation Yup pour le mot de passe
  const validationSchema = Yup.object().shape({
    password: Yup.string()
      .min(8, translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPasswordErrorMessageTooShort)
      .required(translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPasswordErrorMessageEmpty),
  });

  // Récupérer l'email depuis AsyncStorage au montage du composant
  useEffect(() => {
    const getEmailFromStorage = async () => {
      try {
        const storedEmail = await AsyncStorage.getItem('email');
        if (storedEmail) {
          console.log('Email retrieved from storage:', storedEmail);
          setEmail(storedEmail);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération de l'email depuis AsyncStorage :", error);
        setError(translations.JsonHomeScreen.JsonConnectionIssues);
      }
    };
    getEmailFromStorage();
  }, [setError, translations]);

  // Gestion du clic sur le bouton "Suivant"
  const handleNext = async () => {
    try {
      // Valider le mot de passe
      await validationSchema.validate({ password });

      if (!email) {
        setError(translations.JsonHomeScreen.JsonConnectionIssues);
        return;
      }

      // Dispatcher l'action de demande de réinitialisation de mot de passe
      await dispatch(requestResetPassword({ email, newPassword: password })).unwrap();

      // Si la requête réussit, stocker le nouveau mot de passe et naviguer
      await AsyncStorage.setItem('newPassword', password);
      navigation.navigate('VerifyEmailExistingUserScreen');
      setError('');
    } catch (error: unknown) {
      const err = error as { message?: string; status?: number; action?: string };
      console.error('Erreur lors de la réinitialisation:', err);
      setError(err.message || translations.JsonHomeScreen.JsonConnectionIssues);
    }
  };

  // Gestion du changement de texte du mot de passe
  const handleTextChange = (text: string) => {
    setPassword(text);
    if (contextError || auth.error) {
      setError('');
    }
  };

  return (
    <View key={language} style={styles.container}>
      {(contextError || auth.error) ? (
        <View style={styles.headerError}>
          <Text style={styles.headerErrorText}>{contextError || auth.error}</Text>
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
          <Pressable
            onPress={() =>
              Linking.openURL(
                'https://www.termsandconditionsgenerator.com/live.php?token=lkCADkefwST3eZ61BvL6lZv3ppyMd3An',
              )
            }
          >
            <Text style={styles.underline}>
              {translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonTermsAndConditions}
            </Text>
          </Pressable>
          <Pressable
            onPress={() =>
              Linking.openURL(
                'https://www.termsandconditionsgenerator.com/live.php?token=lkCADkefwST3eZ61BvL6lZv3ppyMd3An',
              )
            }
          >
            <Text style={styles.underline}>
              {translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonPrivacyPolicy}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default ResetExistingUserPasswordScreen;