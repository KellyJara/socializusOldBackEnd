//Fr Cette page affiche la deuxième étape de la création du profil avec le nom de famille et le prénom FrameFigma011
//En This page displays the second step of profile creation with first name and last name FrameFigma011
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Platform,
  Keyboard,
  KeyboardEvent,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as yup from 'yup';
import Vectors from '../../../../constants/Vectors';
import { useError } from '../../../../contexts/ErrorContext';
import ButtonPrevious from '../../../../components/ButtonSection/PreviousButton/Code';
import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import { RootState } from '../../../../redux/Store';
import { useSelector } from 'react-redux';

// Styles

import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';

const { height } = Dimensions.get('window');

interface Step2ScreenProps {
  onNextStep?: () => void;
  onPrevStep?: () => void;
}

const getStyles = () => {
  if (Platform.OS === 'ios') return StylesIos;
  return StylesAndroid;
};

const Step2Screen = ({ onNextStep, onPrevStep }: Step2ScreenProps) => {
  const styles = getStyles();
  const { translations } = useSelector((state: RootState) => state.language);
  const { error, setError } = useError();

  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [keyboardOffset, setKeyboardOffset] = useState(0);

  useEffect(() => {
    const retrieveData = async () => {
      try {
        const fname = await AsyncStorage.getItem('firstname');
        const lname = await AsyncStorage.getItem('lastname');
        setFirstname(fname ?? '');
        setLastname(lname ?? '');
      } catch (e) {
        console.error('Erreur lors de la récupération des données:', e);
      }
    };

    retrieveData();
  }, []);

  useEffect(() => {
    const onKeyboardShow = (e: KeyboardEvent) => {
      setKeyboardOffset(e.endCoordinates.height / 2);
    };
    const onKeyboardHide = () => setKeyboardOffset(0);

    const showSub = Keyboard.addListener('keyboardDidShow', onKeyboardShow);
    const hideSub = Keyboard.addListener('keyboardDidHide', onKeyboardHide);

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const validationSchema = yup.object().shape({
    firstname: yup
      .string()
      .min(2, translations.JsonCreateProfilePages.JsonErrorNameMinLength)
      .max(30, translations.JsonCreateProfilePages.JsonErrorNameMaxLength),
    lastname: yup
      .string()
      .min(2, translations.JsonCreateProfilePages.JsonErrorNameMinLength)
      .max(30, translations.JsonCreateProfilePages.JsonErrorNameMaxLength),
  });

  const handleNextStep = async () => {
    try {
      await validationSchema.validate({ firstname, lastname }, { abortEarly: false });
      const firstnameTrimed = firstname.replace(/^ +| +$/g, '');  // 🇫🇷: Supprime les espaces en début et fin du champs firstname.   🇬🇧: Trim whitespace from the start and end of firstname field
      const lastnameTrimed = lastname.replace(/^ +| +$/g, '');  // 🇫🇷: Supprime les espaces en début et fin du champs  lastname.   🇬🇧: Trim whitespace from the start and end of  lastname field
      await AsyncStorage.setItem('firstname', firstnameTrimed);
      await AsyncStorage.setItem('lastname', lastnameTrimed);
      setError('');
      onNextStep?.();
    } catch (err) {
      if (err instanceof yup.ValidationError) {
        const messages = err.inner.map(e => {
          if (e.path === 'firstname') {
            return `${translations.JsonCreateProfilePages.JsonFirstNamePlaceholder} ${e.message}`;
          }
          if (e.path === 'lastname') {
            return `${translations.JsonCreateProfilePages.JsonLastNamePlaceholder} ${e.message}`;
          }
          return e.message;
        });
        setError(messages.join('\n'));
      }
    }
  };

  const handleTextChange = (text: string, setter: (_val: string) => void) => {
    text = text
      .replace(/[^a-zA-ZÀ-ÿ'\-\s]/g, '')  // 🇫🇷: Supprime tous les caractères non alphabétiques, à l'exception des accents, espaces, apostrophes ' et tirets -.    🇬🇧: Remove all non-alphabetic characters, except accents, spaces, apostrophes ('), and hyphens (-).
      .replace(/^[\s'-]+/, '')            // 🇫🇷: Supprime les espaces, apostrophes et tirets au début du texte.    🇬🇧: Remove  spaces, apostrophes ('), and hyphens (-) from the beginning of the text.   
      .replace(/[\s'-]{2,}/g, match => match[0])  // 🇫🇷: Remplace toutes les séquences de 2 caractères ou plus composées d’espaces, tirets ou apostrophes, par un seul caractère de la séquence    🇬🇧: Condense any repeated sequences (2+ characters) of spaces, hyphens, or apostrophes into a single instance of that character.
      .replace(/([^\s'-][A-ZÀ-Ÿ])/g, match => match.toLowerCase()) // 🇫🇷:  Si une majuscule est mal placée (pas après un espace, tiret ou apostrophe), elle est transformée en minuscule. Ça évite par exemple JeAN ou duRAND.   🇬🇧: If a capital letter is misplaced (not after a space, hyphen, or apostrophe), it is converted to lowercase. This prevents cases like JeAN or duRAND.
      .replace(/(?:^|[\s'-])([a-zà-ÿ])/g, match => match.toUpperCase()); // 🇫🇷: Met en majuscule la première lettre après un espace, apostrophe ou tiret, ou au début du mot   🇬🇧: Capitalize the first letter after a space, apostrophe, or hyphen, or at the beginning of the word.

    setter(text);
    setError('');
  };

  return(
     <View style={styles.container}>
        {error && (
          <View style={styles.headerError}>
            <Text style={styles.headerErrorText}>{error}</Text>
          </View>
        )}
        <View style={styles.nameContent}>

          <View style={styles.firstName}>
            <TextInputCustomComponent
              Icon={Vectors.ProfilesLastName}
              placeholderText={translations.JsonCreateProfilePages.JsonFirstNamePlaceholder}
              value={firstname}
              handleTextChange={text => handleTextChange(text, setFirstname)}
              isPlaceHolderTextAlignCenter={false}
            />
          </View>
          
            <View style={styles.lastName}>
              <TextInputCustomComponent
                Icon={Vectors.ProfilesLastName}
                placeholderText={translations.JsonCreateProfilePages.JsonLastNamePlaceholder}
                value={lastname}
                handleTextChange={text => handleTextChange(text, setLastname)}
                isPlaceHolderTextAlignCenter={false}
              />
            </View>
            <Text style={styles.comment}>
              {translations.JsonCreateProfilePages.JsonSecretNameMessage}
            </Text>
        
          <View style={[styles.btnContainer, { marginBottom: keyboardOffset || height * 0.035 }]}>
            <ButtonPrevious
              onPrevStep={onPrevStep ?? (() => {/*Todo*/})} //TODO
              btnText={translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton}
            />
            <ButtonNext
              conditionNeed={firstname.length >= 2 && lastname.length >= 2}
              handleNextStep={handleNextStep}
              btnText={translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonNextButton}
            />
          </View>
          </View>
      </View>
  );
};

export default Step2Screen;
