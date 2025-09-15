// 🇫🇷 Ce fichier gère la page non bloquante où on l'on peut rentrer un code de parrainage (FrameFigma005)
// 🇬🇧 This file manages the non-blocking page where one can enter a referral code (FrameFigma008).

import React, {useState} from 'react';
import {Text, View, Alert, useWindowDimensions} from 'react-native';
import {ParamListBase, NavigationProp} from '@react-navigation/native';
import {hostname} from '../../../../hostName/hostName';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TextInputCustomComponent from '../../../components/GeneralSection/TextInputCustom/Code';
import ButtonNext from '../../../components/ButtonSection/NextButton/Code';
import ButtonPrevious from '../../../components/ButtonSection/PreviousButton/Code';
import {useError} from '../../../contexts/ErrorContext';
import Vectors from '../../../constants/Vectors';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';

// Import Styles
import StylesWeb from './Styles/Web';

const getStyles = () => {
  return StylesWeb;
};
const styles = getStyles();

interface SponsorshipScreenProps {
  navigation: NavigationProp<ParamListBase>;
}

const Sponsorship = ({navigation}: SponsorshipScreenProps) => {
  const [displaySponsorshipNumber, setDisplaySponsorshipNumber] = useState('');
  const [sponsorshipNumber, setSponsorshipNumber] = useState('');
  const [isButtonActive, setIsButtonActive] = useState(true);
  const {width} = useWindowDimensions();
  const isMobile = width <= 425;
  const {translations} = useSelector((state: RootState) => state.language);
  const {error, setError} = useError();
  const [email, setEmail] = useState('');

  // 🇬🇧 Function to format the sponsorship number (ex :111-XX)
  // 🇫🇷 Fonction pour formater le numéro de parrainage (ex :111-XX)
  const formatSponsorshipNumber = (text: string) => {
    // Réinitialiser l'erreur dès que l'utilisateur commence à taper
    if (error) {
      setError('');
    }

    // Convertir en majuscules et nettoyer le texte
    const upperText = text.toUpperCase().replace(/[^0-9A-Z]/g, '');

    // Extraire les 3 premiers chiffres
    const digits = upperText.slice(0, 3).replace(/[^0-9]/g, '');
    // Extraire les 2 lettres suivantes en majuscule, s'assurant qu'elles sont des lettres
    const letters = upperText
      .slice(digits.length)
      .replace(/[^A-Z]/g, '')
      .slice(0, 2);
    const formattedDisplayNumber = digits + (digits.length === 3 && letters ? ' ' : '') + letters;

    // Mise à jour pour l'affichage avec espace
    setDisplaySponsorshipNumber(formattedDisplayNumber);

    // Garder une version sans espace pour l'envoi
    setSponsorshipNumber(digits + letters);

    // Activer le bouton si le format est correct ou si le champ est vide
    setIsButtonActive((digits.length === 3 && letters.length === 2) || upperText.length === 0);
  };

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
  getEmailFromStorage();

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
   * 🇬🇧 Verify the sponsorship code, store validation state and sponsor ID if valid, and navigate to the password screen.
   * 🇫🇷 Vérifier le code de parrainage, stocker l'état de validation et l'ID du parrain si valide, et naviguer vers l'écran de mot de passe.
   */
  const verifySponsorshipCode = async () => {
    if (!sponsorshipNumber.trim()) {
      setError('le champ ne doit pas être vide');
      return;
    }

    try {
      // Faire une requête POST pour vérifier le code de parrainage
      const response = await fetch(`${hostname}/verifySponsorshipCode`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({memberId: sponsorshipNumber}),
      });

      const data = await response.json();

      if (data.isValid) {
        // Stocker l'état de validité et l'ID du parrain dans AsyncStorage si le code est valide
        await AsyncStorage.setItem('isSponsorshipCodeValid', 'true');
        if (data.sponsorId) {
          await AsyncStorage.setItem('sponsorId', data.sponsorId);
        }

        // Naviguer vers l'écran de création de mot de passe avec l'état de validité du code de parrainage
        if (isMobile) navigation.navigate('NewUserPassword', {sponsorshipNumberValid: true});
        else {
          sendVerificationEmail();
          navigation.navigate('VerifyEmail');
        }
      } else {
        // Stocker l'état invalide dans AsyncStorage et définir le message d'erreur si le code est invalide
        await AsyncStorage.setItem('isSponsorshipCodeValid', 'false');
        setError(translations.JsonLoginRegisterPages.JsonSponsorshipCode.JsonSponsorshipInvalid);
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', translations.JsonLoginRegisterPages.JsonSponsorshipCode.JsonSponsorshipError);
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
        <Text style={styles.title}>{translations.JsonLoginRegisterPages.JsonSponsorshipCode.JsonSponsorshipInformation}</Text>

        <View style={styles.containerInput}>
          <TextInputCustomComponent
            Icon={() => <Vectors.WireGreen width={25} height={25} />}
            placeholderText={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonMemberShip}
            value={displaySponsorshipNumber}
            handleTextChange={formatSponsorshipNumber}
            isPlaceHolderTextAlignCenter={false}
          />
        </View>

        <View style={styles.buttonContainer}>
          <ButtonPrevious
            onPrevStep={() => navigation.navigate('Email')}
            btnText={translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton}
          />
          <ButtonNext
            handleNextStep={verifySponsorshipCode}
            btnText={translations.JsonLoginRegisterPages.JsonEmailScreen.JsonNextButton}
            conditionNeed={isButtonActive}
          />
        </View>
      </View>
    </View>
  );
};

export default Sponsorship;
