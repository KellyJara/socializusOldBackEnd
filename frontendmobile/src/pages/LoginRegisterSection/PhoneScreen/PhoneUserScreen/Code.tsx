// 🇫🇷 Ce fichier gère la page où on rentre notre numéro de téléphone (FrameFigma008)
// 🇬🇧 This file manages the page where we enter our phone number (FrameFigma008).
// ! NON IMPLEMENTER dans le back-end
import React, { useState } from 'react';
import { View, Platform, Text } from 'react-native';
import {ParamListBase,  NavigationProp } from '@react-navigation/native';
import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import PhonePicker from '../../../../components/PickerSection/PhonePicker/Code';
import { useError } from '../../../../contexts/ErrorContext';
import ButtonPrevious from '../../../../components/ButtonSection/PreviousButton/Code'; // Adjust import if needed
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


interface PhoneExistingUserScreenProps {
  navigation:NavigationProp<ParamListBase>;
}

const PhoneExistingUserScreen = ({ navigation }:PhoneExistingUserScreenProps) => {
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('FR'); // Assuming 'FR' is the default country code
  const { setError, error } = useError(); // UseError context
  const {translations}=useSelector((state: RootState)=>state.language);

  const handlePhoneNumberChange = (phone?: string | undefined) => {
    setPhoneNumber(phone || ''); // Set phone number or empty string if undefined
    setError(''); // Clear error when phone number changes
  };

  const handleNext = () => {
    if (!phoneNumber.trim()) {
      setError("Numéro de téléphone vide !");
      return;
    }
    //Send to the verification page the phone number & the country code
    navigation.navigate('VerifyPhoneExistingUserScreen', { phoneNumber, countryCode });
  };

  return (
    <View style={styles.container}>
      {error ? (
        <View style={styles.headerError}>
          <Text style={styles.headerErrorText}>{error}</Text>
        </View>
      ) : null}
      <View style={styles.content}>
      <View style={styles.verification}>
        <Text style={styles.boldText}>Please enter your phone number to receive a verification code</Text>
        <Text style={styles.underText}>We will send you the 4 digit verification code</Text>
        <View style={styles.container}>
          <View style={styles.inputContainer}>
            <PhonePicker
              value={phoneNumber}
              onPhoneNumberChange={handlePhoneNumberChange}
              onCountryChange={(countryCode: string) => setCountryCode(countryCode)}
              country={countryCode.toLowerCase()} 
              onPhoneVerification={handlePhoneNumberChange}
            />
          </View>
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <ButtonPrevious onPrevStep={() => navigation.navigate('NewUserPassword')} btnText={'Precedent'} />
        <ButtonNext
          handleNextStep={handleNext}
          btnText={translations.JsonLoginRegisterPages.JsonEmailScreen.JsonNextButton}
          conditionNeed={phoneNumber.length !== 0} // Disable button if phoneNumber is empty
        />
      </View>
    </View>
    </View>
  );
};

export default PhoneExistingUserScreen;
