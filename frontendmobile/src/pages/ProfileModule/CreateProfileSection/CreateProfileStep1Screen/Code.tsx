//FR Cette page affiche la premiere étape pour créer son profil (FrameFigma009 FrameFigma010)
//EN This page displays the first step to create your profile FrameFigma010
import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Vectors from '../../../../constants/Vectors';
import ButtonNext from "../../../../components/ButtonSection/NextButton/Code";
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import { getCurrentLocation } from '../../../../services/Location/LocationService';
import LocationSlice from '../../../../redux/Features/Location/LocationSlice';
import { nanoid } from '@reduxjs/toolkit';

// En commentaire = pour le moment, on ne gère pas la localisation

import { useError } from '../../../../contexts/ErrorContext';


// Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";
import LocationModal from '../../../../components/ModalPopUpModule/ModalSection/LocationPermissionModal/Code';

interface StepOneScreenProps {
  onNextStep?: () => void;
}

const getStyles = () => {
  if (Platform.OS === "ios") return StylesIos;
  return StylesAndroid;
};


const StepOneScreen = ({ onNextStep }: StepOneScreenProps) => {
  const styles = getStyles();
  const { error, setError } = useError();

  const { translations } = useSelector((state: RootState) => state.language);
 const { location, locationType } = useSelector((state: RootState) => state.location);
  const dispatch = useDispatch();

  const [selectedSexe, setSelectedSexe] = useState<string | null>(null);
  const [selectedAccount, setSelectedAccount] = useState('personal');
  const [showModal, setShowModal] = useState(true);

  useEffect(() => {
    console.log("modal visible:", showModal);
  }, [showModal]);

  const getUserCurrentLocation = async (type: string) => {
    const userLocation = await getCurrentLocation(type);
    if (userLocation) {
      dispatch(LocationSlice.actions.setLocation({ id: nanoid(), value: userLocation }));
    }
  };

  const handleNextStep = async () => {
    console.log("handleNextStep called");
    console.log("selectedSexe value:", selectedSexe);  // Vérifie la valeur de selectedSexe
  
    if (!selectedSexe) {
      setError(translations.JsonCreateProfilePages.JsonCompleteAllBeforeContinuingMessage);
      console.log("Error set: ", translations.JsonCreateProfilePages.JsonCompleteAllBeforeContinuingMessage);
      return;
    }
  
    setError('');  // Réinitialise l'erreur si tout va bien
    console.log("Proceeding to next step...");
    onNextStep?.();
  };
  

  // 🧽 Nettoyage de l'erreur lorsqu'on sélectionne un sexe
  const handleSexePress = async (option: string) => {
    console.log("handleSexePress called with:", option);  // Ajoute un log ici
    setSelectedSexe(option);
    setError('');
    try {
      await AsyncStorage.setItem('sexe', option);
      console.log("Sexe saved to AsyncStorage:", option);
    } catch (error) {
      console.error('Error saving sexe:', error);
    }
  };
  
  useEffect(() => {

    const retrieveData = async () => {
      await AsyncStorage.removeItem('sexe');

      try {
        
        const accountTypeValue = await AsyncStorage.getItem('accountType');
        // const modalState = await AsyncStorage.getItem('modalState');
        const modalState = 'true';
  
        
  
        if (accountTypeValue !== null) {
          setSelectedAccount(accountTypeValue);
        } else {
          // Valeur par défaut si rien n'est stocké
          await AsyncStorage.setItem('accountType', 'personal');
          setSelectedAccount('personal');
        }
  
        if (modalState !== null) {
          setShowModal(modalState === 'true');
        }
      } catch (error) {
        console.error('Error retrieving data:', error);
      }
    };
    
    retrieveData();
  }, []);
  


  const handleAccountPress = async (option: string) => {
    const accountType = option === 'isPersonalAccount' ? 'personal' : 'professional';
    try {
      await AsyncStorage.setItem('accountType', accountType);
      setSelectedAccount(accountType);
    } catch (error) {
      console.error('Error saving account type:', error);
    }
  };

 const _getLocationButtonText = () => {
    return location ? translations.JsonLocationModal.JsonLocationReceived : translations.JsonLocationModal.JsonLocationButton;
  };

  const handleShowModal = async (state: boolean) => {
    setShowModal(state);
    try {
      await AsyncStorage.setItem('modalState', state.toString());
    } catch (error) {
      console.error('Error saving modal state:', error);
    }
  };

  const handleSelectLocationType = async (type: 'exact' | 'approximate') => {
    await getUserCurrentLocation(type);
    handleShowModal(false);
  };

/*  const handleGetLocationButtonPress = async () => {
    setShowGetLocationButton(true);
    await getUserCurrentLocation('exact');
  };*/
  console.log("ButtonNext conditionNeed:", selectedSexe !== null)

  return (

    <View style={styles.container}>
      {error ? (
        <View style={styles.headerError}>
          <Text style={styles.headerErrorText}>{error}</Text>
        </View>
      ) : null}

    <View style={styles.content}>

        {/* Sexe */}
        <View style={styles.containerSexe}>

          <Pressable style={() => [styles.pressableMale, selectedSexe === 'Male' && styles.activePressable]} onPress={() => handleSexePress('Male')}>
            <View style={styles.male}>
              <View style={styles.icon}>
                <Vectors.ProfilesMaleSign />
              </View>
              <View style={styles.textBtn}>
                <Text style={styles.textSexe}>{translations.JsonCreateProfilePages.JsonMale}</Text>
              </View>
            </View>
          </Pressable>

          <Pressable style={() => [styles.pressableFemale, selectedSexe === 'Female' && styles.activePressable]} onPress={() => handleSexePress('Female')}>
            <View style={styles.female}>
              <View style={styles.icon}>
                <Vectors.ProfilesFemaleSign />
              </View>
              <View style={styles.textBtnF}>
                <Text style={styles.textSexe}>{translations.JsonCreateProfilePages.JsonFemale}</Text>
              </View>
            </View>
          </Pressable>
          
        </View>

        {/* Compte */}
        <View style={styles.containerAccount}>
          <Pressable style={() => [styles.personal, selectedAccount === 'personal' && styles.activeAccount]} onPress={() => handleAccountPress('isPersonalAccount')}>
            <Text style={styles.textAccount}>{translations.JsonCreateProfilePages.JsonPersonal}</Text>
          </Pressable>

          <Pressable style={() => [styles.pro, selectedAccount === 'professional' && styles.activeAccount]} onPress={() => handleAccountPress('isProAccount')}>
            <Text style={styles.textAccount}>{translations.JsonCreateProfilePages.JsonProfessional}</Text>
          </Pressable>
        </View>

        {/* Suivant */}
        <View style={styles.btnContainer}>
        <ButtonNext
          conditionNeed={selectedSexe !== null}
          handleNextStep={handleNextStep}
          btnText={translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonNextButton}/>
        </View>
        <LocationModal
          visible={showModal}
          locationType={locationType}
          onRequestClose={() => handleShowModal(false)}
          onSelectLocationType={handleSelectLocationType}
        />
      </View>
    </View>
  );
};

export default StepOneScreen;
