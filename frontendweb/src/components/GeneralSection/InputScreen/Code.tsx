// 🇫🇷 Écran de saisie et validation utilisateur.(FrameFigma014A,FrameFigma016A)
// 🇬🇧 Input screen for user entry and validation.  (FrameFigma014A,FrameFigma016A)

import React, {ReactNode, useEffect, useState} from 'react';
import {Pressable, Text, TextInput, View} from 'react-native';
import Step2ConfirmationScreen from '../../ModalPopUpModule/AddFriendPopUpSection/Step2ConfirmationScreen/Code';
// import PhoneNumberInput from '../../PickerSection/PhoneWebPicker/Code';
import PhonePicker from '../../PickerSection/PhonePicker/Code';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import {userServices} from '../../../services/user/UserServices';
import {User} from '../../../redux/Features/Users/userTypes';;
import UserSlice from '../../../redux/Features/Users/userSlice';
import CustomDatePicker from '../../PickerSection/DateWheelPicker/Code';
import {useNavigation, NavigationProp, ParamListBase} from '@react-navigation/native';
import {countries as COUNTRY_CODES} from 'country-codes-flags-phone-codes';

// import styles
import styles from './Styles/Web';

interface InputScreenProps {
  icon: ReactNode;
  currentUser: User;
  onClose: () => void;
  placeholder: string;
  validationKey: string;
  initialValue: string;
  isDate?: boolean;
  isPhone?: boolean;
}

const InputScreen: React.FC<InputScreenProps> = ({icon, currentUser, onClose, placeholder, validationKey, initialValue, isDate, isPhone}) => {
  const {translations} = useSelector((state: RootState) => state.language);
  const {user} = useSelector((state: RootState) => state.user);
  const t = translations.JsonConfirmFriendshipPopup;
  const dispatch = useDispatch();

  const [inputValue, setInputValue] = useState<string>(initialValue);
  const [buttonClicked, setButtonClicked] = useState<boolean>(false);
  const [verificationSuccess, setVerificationSuccess] = useState<boolean>(false);

  const [country, setCountry] = useState<string>('FR'); // Default country code

  const [isOnline, setIsOnline] = useState<string | boolean>('');
  const [userFriend, setUserFriend] = useState<User>();
  const navigation: NavigationProp<ParamListBase> = useNavigation();

  const phoneRegexDialCode = /^\+\d{2,4}[1-9]\d{8}$/; // ex : +33612345678
  const phoneRegexZero = /^0[1-9]\d{8}$/; // ex : 0612345678
  const phoneRegexNoZero = /^[1-9]\d{8}$/; // ex : 612345678

  const detectCountryFromPhone = (phone: string) => {
    // 🇫🇷 Supprimer les espaces pour éviter les faux négatifs
    // 🇬🇧 Remove spaces to avoid false negatives
    const cleaned = phone.replace(/\s+/g, '');

    // 🇫🇷 Rechercher un dialCode qui correspond au début du numéro
    // 🇬🇧 Search for a dialCode that matches the beginning of the number
    const matchedCountry = COUNTRY_CODES.find(country => cleaned.startsWith(country.dialCode));

    if (matchedCountry) {
      return matchedCountry.code; // ex: "FR"
    }

    return null;
  };

  const handlePhoneNumberChange = (input?: string | '') => {
    const sanitized = (input || '')
      .replace(/[^0-9+]/g, '') // Supprimer tout sauf les chiffres et le "+"
      .replace(/(?!^)\+/g, '') // Supprimer tous les "+" sauf celui du début
      .trim(); // Supprimer les espaces en début et fin

    input = sanitized;

    const cleanedInput = input.replace(/\s+/g, '');

    // 🇫🇷 1. Vérifier si un indicatif de pays est détecté
    // 🇬🇧 1. Check if a country code is detected
    const detectedCountry = detectCountryFromPhone(cleanedInput);
    if (detectedCountry) {
      setCountry(detectedCountry);
      // setCountryDialCode(COUNTRY_CODES.find(c => c.code === detectedCountry)?.dialCode || '+33'); // 🇫🇷 Si le pays n'est pas trouvé, utiliser la France par défaut

      const matchedCountry = COUNTRY_CODES.find(c => c.code === detectedCountry);

      // 🇫🇷 Si le pays détecté ne correspond pas au pays sélectionné, supprimer l'indicatif du début
      if (matchedCountry && matchedCountry.code !== country) {
        // 🇫🇷 Supprimer uniquement l'indicatif du début
        // 🇬🇧 Remove only the beginning dial code
        const withoutDialCode = cleanedInput.slice(matchedCountry.dialCode.length);
        input = withoutDialCode;
      }
    }

    //🇫🇷 2. Mettre à jour le champ
    //🇬🇧 2. Update the field
    handleInputChange(input || '');
  };

  useEffect(() => {
    const cleanedInput = (inputValue || '').replace(/\s+/g, '');
    // 🇫🇷 1. Vérifier si un indicatif de pays est détecté
    // 🇬🇧 1. Check if a country code is detected
    const detectedCountry = detectCountryFromPhone(cleanedInput);
    if (detectedCountry) {
      setCountry(detectedCountry);
      console.log('Country detected:', detectedCountry);
      //setpreviousDialCode(COUNTRY_CODES.find(c => c.code === detectedCountry)?.dialCode || '+33'); // 🇫🇷 Si le pays n'est pas trouvé, utiliser la France par défaut
    }
  }, [inputValue]);

  const handleInputChange = (value: string) => {
    if (isDate) {
      setInputValue(new Date(value).toISOString());
    } else {
      setInputValue(value);
    }
  };

  const handlePhoneChange = (phone?: string | undefined) => {
    setInputValue(phone || '');
  };

  const handleCountryChange = (_countryCode: string) => {
    // Utilisez cette fonction si nécessaire
  };

  const handleSubmit = async () => {
    setButtonClicked(true);
    if (
      validationKey === 'email' ||
      validationKey === 'phone' ||
      validationKey === 'dateOfBirth' ||
      validationKey === 'lastName' ||
      validationKey === 'memberId'
    ) {
      const value = validationKey === 'dateOfBirth' ? currentUser[validationKey]?.toString().split('T')[0] : currentUser[validationKey];

      console.log('handleSubmit value', value);
      console.log('handleSubmit inputValue', inputValue);

      if (validationKey === 'phone') {
        // If the phone number is invalid then return an error message
        let newPhoneInput = inputValue.replace(/ /g, ''); // Remove spaces from the phone number
        if (newPhoneInput.length > 0) {
          if (!phoneRegexDialCode.test(newPhoneInput) && !phoneRegexZero.test(newPhoneInput) && !phoneRegexNoZero.test(newPhoneInput)) {
            setError(translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonPhoneNumberCharLimit);
            return;
          }

          // We first remove the dial code from the phone number if it is present
          if (newPhoneInput.startsWith('+')) {
            const countryDialCode = COUNTRY_CODES.find(c => c.code === country);
            console.log('countryDialCode', countryDialCode);
            console.log('countryDialCode.dialCode', countryDialCode?.dialCode);

            if (countryDialCode) newPhoneInput = newPhoneInput.slice(countryDialCode.dialCode.length);
          }

          if (phoneRegexZero.test(newPhoneInput)) {
            newPhoneInput = newPhoneInput.slice(1); // We remove the first 0
          }

          // We add the dial code to the phone number if it is not already present
          if (!newPhoneInput.startsWith('+')) {
            // Rechercher un dialCode qui correspond au début du numéro
            const countryDialCode = COUNTRY_CODES.find(c => c.code === country);
            newPhoneInput = countryDialCode?.dialCode + newPhoneInput;
          }
        }
      }

      if (inputValue === value) {
        // 🇫🇷 Mettre à jour l'utilisateur côté backend
        // 🇬🇧 Update user on the backend
        setVerificationSuccess(true);
        const success = await userServices.addFriendPostRequest(user._id, currentUser._id);

        //  🇫🇷 Permet d’ajouter des points à un utilisateur lorsqu’il est ajouté comme ami
        //  🇬🇧 Adds points to a user when they are added as a friend
        const userFriendData = await userServices.getUserById(currentUser._id);
        setUserFriend(userFriendData);
        const userFriendIsOnline = user?._id === user?._id ? 'online' : userFriend?.basicInfo.status === 'online';
        setIsOnline(userFriendIsOnline);

        navigation.navigate('ProfileScreen', {userId: currentUser._id, status: isOnline});

        // 🇫🇷 Mettre à jour l'état local de l'utilisateur
        // 🇬🇧 Update User Local State
        if (success) {
          const updatedUser = await userServices.getUserById(user?._id);
          dispatch(
            UserSlice.actions.updateUser({
              value: updatedUser,
              id: user?._id,
            }),
          );
        }
      }
    }
  };

  function handleSave(date: string): void {
    setInputValue(date); // Mettre à jour la valeur de l'input avec la nouvelle date;
  }

  console.log('InputScreen currentUser', currentUser);

  return (
    <>
      {buttonClicked ? (
        <Step2ConfirmationScreen verificationSuccess={verificationSuccess} onClose={onClose} />
      ) : (
        <>
          <View>
            <Text style={styles.modalTitle}>{t[`JsonPopupEnter${validationKey.charAt(0).toUpperCase() + validationKey.slice(1)}`]}</Text>
            {icon}
          </View>
          {isPhone ? (
            <PhonePicker
              value={inputValue}
              onPhoneNumberChange={handlePhoneNumberChange}
              onCountryChange={handleCountryChange}
              country={country}
              onPhoneVerification={handlePhoneChange}
            />
          ) : isDate ? (
            <CustomDatePicker
              handleSave={handleSave}
              onDateChange={date => {
                setInputValue(date); // ou un autre format
              }}
            />
          ) : (
            <View style={styles.inputContainer}>
              <TextInput
                value={inputValue}
                style={styles.input}
                onChangeText={handleInputChange}
                placeholder={placeholder}
                placeholderTextColor={'#C3BDBD'}
              />
            </View>
          )}
          <View>
            <Pressable
              style={[styles.confirmButton, {backgroundColor: inputValue ? '#59C09B' : '#6f6f6f'}]}
              disabled={!inputValue}
              onPress={handleSubmit}>
              <Text style={styles.buttonText}>{t.JsonButtonConfirm}</Text>
            </Pressable>
          </View>
        </>
      )}
    </>
  );
};

export default InputScreen;
function setError(JsonPhoneNumberCharLimit: number) {
  console.error(JsonPhoneNumberCharLimit);
}
