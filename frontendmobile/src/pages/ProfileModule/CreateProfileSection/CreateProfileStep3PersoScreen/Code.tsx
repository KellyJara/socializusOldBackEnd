//FR Cette page affiche la troisième étape de la création du profil avec la ville FrameFigma012B
//EN This page displays the third step of profile creation with the city FrameFigma012B

import React, { useState, useEffect } from 'react';
import {View, Text,Platform,  Keyboard,  KeyboardEvent} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AddressAutoPicker from '../../../../components/PickerSection/AdressAutoProfilePicker/Code';
import { generateUsername } from '../../../../components/ProfileSection/UniqueUserName/Code';
import { useError } from '../../../../contexts/ErrorContext';
import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import ButtonPrevious from '../../../../components/ButtonSection/PreviousButton/Code';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';


import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

interface StepThreePersonalScreenProps {
  onNextStep?: () => void
  onPrevStep?: () => void
}

const getStyles = () => {
  if (Platform.OS === "ios") return StylesIos;
  return StylesAndroid;
};

const StepThreePersonalScreen = ({ onNextStep, onPrevStep }: StepThreePersonalScreenProps) => {
  const styles = getStyles();
  const { translations } = useSelector((state: RootState) => state.language);
  const { error, setError } = useError();

  const [selectedAddress, setSelectedAddress] = useState('');
  const [generatedUserName, setGeneratedUserName] = useState('');
  const [_validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});
  const [_keyboardOffset, setKeyboardOffset] = useState(0);

  useEffect(() => {
    const generateAndSetUsername = async () => {
      try {
        const username = await generateUsername();
        setGeneratedUserName(username);
        await AsyncStorage.setItem('userName', username);
      } catch (error) {
        console.error('Error generating username:', error);
        setError(error instanceof Error ? error.message : 'Error generating username');
      }
    };

    generateAndSetUsername();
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

  const handleNextStep = async () => {
    if (selectedAddress.trim() === '' || generatedUserName.trim() === '') {
      setError(translations.JsonProfilePages.JsonEditProfileScreen.JsonErrorMessage.JsonCityMissing);
      return;
    }
    setValidationErrors({});
    onNextStep?.();
  };

  const handleAddressSelect = (address: string) => {
    const addressTrimed =address.trim();
    setSelectedAddress(addressTrimed);
    AsyncStorage.setItem('city', address);
    setError('');
  };
    return (
      <View style={styles.container}>
        {error && (
          <View style={styles.headerError}>
            <Text style={styles.headerErrorText}>{error}</Text>
          </View>
        )}
      <View style={styles.content}>
        <View style={styles.addressContent}>
          <AddressAutoPicker
            onAddressSelect={handleAddressSelect}
            selectedAddress={selectedAddress}
            setSelectedAddress={setSelectedAddress}
            placeholder={translations.JsonCreateProfilePages.JsonCityPlaceholder}
          />
        </View>
        <View style={styles.btnContainer}>
          <ButtonPrevious
            onPrevStep={onPrevStep ?? (() => {/*Todo*/})}   
            btnText={translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton}
          />
          <ButtonNext
            conditionNeed={selectedAddress !== ''}
            handleNextStep={handleNextStep}
            btnText={translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonNextButton}
          />
        </View>
        </View>
      </View>
    );
};

export default StepThreePersonalScreen;
