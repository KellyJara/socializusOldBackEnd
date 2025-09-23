// 🇫🇷 Écran de saisie et validation utilisateur.(FrameFigma014A,FrameFigma016A)
// 🇬🇧 Input screen for user entry and validation.  (FrameFigma014A,FrameFigma016A)

import React, {ReactNode, useState} from 'react';
import {Platform, Pressable, Text, TextInput, View} from 'react-native';
import Step2ConfirmationScreen from '../../ModalPopUpModule/AddFriendPopUpSection/Step2ConfirmationScreen/Code';
// import PhoneNumberInput from '../../PickerSection/PhoneWebPicker/Code';
import PhonePicker from '../../PickerSection/PhonePicker/Code';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import {userServices} from '../../../services/user/UserServices';
import {User} from '../../../redux/Features/Users/userTypes';
import CustomDatePicker from '../../PickerSection/DateWheelPicker/Code';
import {
  useNavigation,
  NavigationProp,
  ParamListBase,
} from '@react-navigation/native';

// import styles
import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';

const getStyles = () => {
  if (Platform.OS === 'ios') {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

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

const InputScreen: React.FC<InputScreenProps> = ({
  icon,
  currentUser,
  onClose,
  placeholder,
  validationKey,
  initialValue,
  isDate,
  isPhone,
}) => {
  const {translations} = useSelector((state: RootState) => state.language);
  const {user} = useSelector((state: RootState) => state.user);
  const t = translations.JsonConfirmFriendshipPopup;
  const _dispatch = useDispatch();

  const [inputValue, setInputValue] = useState<string>(initialValue);
  const [buttonClicked, setButtonClicked] = useState<boolean>(false);
  const [verificationSuccess, setVerificationSuccess] =
    useState<boolean>(false);

  const [isOnline, setIsOnline] = useState<string | boolean>('');
  const [userFriend, setUserFriend] = useState<User>();
  const navigation: NavigationProp<ParamListBase> = useNavigation();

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
      const value =
        validationKey === 'dateOfBirth'
          ? currentUser[validationKey]?.toString().split('T')[0]
          : currentUser[validationKey];

      console.log('handleSubmit value', value);
      console.log('handleSubmit inputValue', inputValue);

      if (inputValue === value) {
        // 🇫🇷 Mettre à jour l'utilisateur côté backend
        // 🇬🇧 Update user on the backend
        setVerificationSuccess(true);

        //  🇫🇷 Permet d’ajouter des points à un utilisateur lorsqu’il est ajouté comme ami
        //  🇬🇧 Adds points to a user when they are added as a friend
        const userFriendData = await userServices.getUserById(currentUser._id);
        setUserFriend(userFriendData);
        const userFriendIsOnline =
          user._id === user._id ? 'online' : userFriend?.basicInfo.isShadowBannedstatus === 'online';
        setIsOnline(userFriendIsOnline);

        navigation.navigate('ProfileScreen', {
          userId: currentUser._id,
          status: isOnline,
        });
      }
    }
  };

  function handleSave(date: string): void {
    setInputValue(date); // Mettre à jour la valeur de l'input avec la nouvelle date;
  }

  return (
    <>
      {buttonClicked ? (
        <Step2ConfirmationScreen
          verificationSuccess={verificationSuccess}
          onClose={onClose}
        />
      ) : (
        <>
          <View>
            <Text style={styles.modalTitle}>
              {
                t[
                  `JsonPopupEnter${
                    validationKey.charAt(0).toUpperCase() +
                    validationKey.slice(1)
                  }`
                ]
              }
            </Text>
            {icon}
          </View>
          {isPhone ? (
            <PhonePicker
              value={inputValue}
              onPhoneNumberChange={handlePhoneChange}
              onCountryChange={handleCountryChange}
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
              style={[
                styles.confirmButton,
                {backgroundColor: inputValue ? '#59C09B' : '#6f6f6f'},
              ]}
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
