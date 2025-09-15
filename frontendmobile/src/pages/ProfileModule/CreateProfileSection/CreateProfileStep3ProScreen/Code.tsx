import React, { useState, useEffect } from 'react';
import { View, Text, Platform, Keyboard, KeyboardEvent} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AddressAutoPicker from '../../../../components/PickerSection/AdressAutoProfilePicker/Code';
import { generateUsername, verifyExistingUserName, generateUsernameSuggestions } from '../../../../components/ProfileSection/UniqueUserName/Code';
import { useError } from '../../../../contexts/ErrorContext';
import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import ButtonPrevious from '../../../../components/ButtonSection/PreviousButton/Code';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import Vectors from '../../../../constants/Vectors';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';

// Import Styles

import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

interface StepThreeProScreenProps {
  onNextStep?: () => void;
  onPrevStep?: () => void;
}

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};

const StepThreeProScreen = ({ onNextStep, onPrevStep }: StepThreeProScreenProps) => {
  const styles = getStyles();

  const { translations, language: _language } = useSelector((state: RootState) => state.language);
  const { error, setError } = useError();

  const [selectedAddress, setSelectedAddress] = useState<string>('');
  const [generatedUserName, setGeneratedUserName] = useState<string>('');
  const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});
  const [usernameSuggestions, setUsernameSuggestions] = useState<string[]>([]);
  const [_keyboardOffset, setKeyboardOffset] = useState(0);
  

  useEffect(() => {
    const setupUsername = async () => {
      try {
        const storedUserName = await AsyncStorage.getItem('userName');
        if (!storedUserName) {
          const username = await generateUsername();
          setGeneratedUserName(username);
          await AsyncStorage.setItem('userName', username);
        } else {
          setGeneratedUserName(storedUserName);
        }

        const storedCity = await AsyncStorage.getItem('city');
        if (storedCity) {
          setSelectedAddress(storedCity);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération ou de la définition du userName:', error);
        setError(error instanceof Error ? error.message : 'Erreur lors de la récupération ou de la définition du userName');
      }

    };

    setupUsername();
  }, []);

  useEffect(() => {
      //const MAX_KEYBOARD_OFFSET = height * 0.3;
  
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
    if (selectedAddress.trim() === '') {
      setError(translations.JsonProfilePages.JsonEditProfileScreen.JsonErrorMessage.JsonCityMissing);
      return;
    }
    if (generatedUserName.trim() === '') {
      setError(translations.JsonProfilePages.JsonEditProfileScreen.JsonErrorMessage.JsonNicknameMissing);
      return;
    }
    if (validationErrors.nickname) {
      setError(translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonUserNameTaken);
      return;
    }
    setValidationErrors({});
    setError('');
    if (onNextStep) {
      onNextStep();
}
  };

  const handleAddressSelect = (address: string) => {
    setSelectedAddress(address);
    AsyncStorage.setItem('city', address);
    setError('');
  };

  const handleNicknameChange = async (text: string) => {
    text = text.replace(/[^\p{L}0-9.-]/gu, '') // Filter out unwanted characters
      .replace(/^[.-]+/, '') // Remove dots and dashes at the beginning
      .replace(/[.-]{2,}/g, match => match[0]); // Replace repeated special characters with a single one

    setError('');
    setGeneratedUserName(text);

    const isTaken = await verifyExistingUserName(text);
    if (isTaken) {
      setValidationErrors({ nickname: translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonUserNameTaken });
      setUsernameSuggestions(await generateUsernameSuggestions(text));
    } else {
      setValidationErrors({});
      setUsernameSuggestions([]);
      await AsyncStorage.setItem('userName', text);
    }
  };
{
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

      <View style={styles.nicknameContainer}>
       
          <Text style={styles.nickNameMessage}>{translations.JsonCreateProfilePages.JsonNickNameMessage}</Text>

        <View style={styles.nickName}>
          <TextInputCustomComponent
            Icon={Vectors.ProfilesLastName}
            placeholderText={translations.JsonCreateProfilePages.JsonNickName}
            value={generatedUserName}
            handleTextChange={handleNicknameChange}
            isPlaceHolderTextAlignCenter={false}
          />
        </View>
        
        {validationErrors.nickname && (
          <View>
            <Text style={styles.errorText}>{validationErrors.nickname}</Text>
            <View style={styles.suggestionsContainer}>
              {usernameSuggestions.map((suggestion, index) => (
                <Text
                  key={index}
                  style={styles.suggestionText}
                  onPress={() => handleNicknameChange(suggestion)}
                >
                  {suggestion}
                </Text>
              ))}
            </View>
          </View>
        )}
      </View>

      <View style={styles.btnContainer}>
        <ButtonPrevious
          onPrevStep={onPrevStep ?? (() => {/*Todo*/})}  
          btnText={translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton}
        />
        <ButtonNext
          conditionNeed={selectedAddress !== '' && generatedUserName !== '' && !validationErrors.nickname}
          handleNextStep={handleNextStep}
          btnText={translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonNextButton}
        />
      </View>
      </View>
    </View>
  );
}
};

export default StepThreeProScreen;
