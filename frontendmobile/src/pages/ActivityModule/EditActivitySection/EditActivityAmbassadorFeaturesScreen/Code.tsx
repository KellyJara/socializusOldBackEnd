import {Platform, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import ButtonPrevious from '../../../../components/ButtonSection/PreviousButton/Code';
import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import Vectors from '../../../../constants/Vectors';
import {useError} from '../../../../contexts/ErrorContext';
import ProgressBar from '../../../../components/ProgressBarSection/Code';

//Import type des props
import { EditActivityAmbassadorFeaturesScreenProps } from '../../../../types/Activity/EditActivityTypes';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';

// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();


const EditActivityAmbassadorFeaturesScreen = ({onNextStep, onPrevStep, setHeaderTitle}:EditActivityAmbassadorFeaturesScreenProps) => {
  const {translations}=useSelector((state: RootState)=>state.language);
  const [whatsappGroupLink, setWhatsappGroupLink] = useState('');
  const [facebookGroupLink, setFacebookGroupLink] = useState('');
  const [facebookLink, setFacebookLink] = useState('');
  const [meetupLink, setMeetupLink] = useState('');
  const [telegramLink, setTelegramLink] = useState('');
  const [blogLink, setBlogLink] = useState('');
  const {error, setError} = useError();
  const urlRegex = /^(https?:\/\/(?:www\.|(?!www))[^\s.]+\.[^\s]{2,}|www\.[^\s]+\.[^\s]{2,})$/;

  useEffect(() => {
    setHeaderTitle('Ambassador features');
  }, []);

  const handleTextChange = (name:string, value:string) => {
    switch (name) {
      case 'Whatsapp':
        setWhatsappGroupLink(value);
        break;
      case 'Facebook Group':
        setFacebookGroupLink(value);
        break;
      case 'Facebook':
        setFacebookLink(value);
        break;
      case 'Meetup':
        setMeetupLink(value);
        break;
      case 'Telegram':
        setTelegramLink(value);
        break;
      case 'Blog':
        setBlogLink(value);
        break;
      default:
        break;
    }

    setInputData(prevInputData =>
      prevInputData.map(input => (input.name === name ? {...input, value: value, errorInput: value !== '' && !urlRegex.test(value)} : input)),
    );
  };

  const [inputData, setInputData] = useState([
    {
      icon: Vectors.Whatsapp,
      placeholderText: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonWhatsapp,
      value: whatsappGroupLink,
      handleTextChange: (value:string) => handleTextChange('Whatsapp', value),
      errorInput: false,
      name: 'Whatsapp',
    },
    {
      icon: Vectors.SocialNetworksFbGroup,
      placeholderText: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonFbGroup,
      value: facebookGroupLink,
      handleTextChange: (value:string) => handleTextChange('Facebook Group', value),
      errorInput: false,
      name: 'Facebook Group',
    },
    {
      icon: Vectors.SocialNetworksFbPage,
      placeholderText: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonFbPage,
      value: facebookLink,
      handleTextChange: (value:string) => handleTextChange('Facebook', value),
      errorInput: false,
      name: 'Facebook',
    },
    {
      icon: Vectors.SocialNetworksMeetup,
      placeholderText: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonMeetup,
      value: meetupLink,
      handleTextChange: (value:string) => handleTextChange('Meetup', value),
      errorInput: false,
      name: 'Meetup',
    },
    {
      icon: Vectors.SocialNetworksTelegram,
      placeholderText: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonTelegram,
      value: telegramLink,
      handleTextChange: (value:string) => handleTextChange('Telegram', value),
      errorInput: false,
      name: 'Telegram',
    },
    {
      icon: Vectors.SocialNetworksOtherLink,
      placeholderText: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonOtherLink,
      value: blogLink,
      handleTextChange: (value:string) => handleTextChange('Blog', value),
      errorInput: false,
      name: 'Blog',
    },
  ]);

  const handleNextStep = () => {
    const hasError = inputData.some(input => input.value !== '' && !urlRegex.test(input.value));
    const errorMessage = hasError
      ? translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonOnlineErrorMessage
      : '';

    setError(errorMessage);
    if (!hasError) {
      onNextStep();
    }
  };

  /*const handlePrevStep = () => {
    const hasError = inputData.some(input => input.value !== '' && !urlRegex.test(input.value));
    const errorMessage = hasError
      ? translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonOnlineErrorMessage
      : '';

    setError(errorMessage);
    if (!hasError) {
      onPrevStep();
    }
  };*/

  useEffect(() => {
    setError('');
  }, [whatsappGroupLink, facebookGroupLink, facebookLink, meetupLink, telegramLink, blogLink]);
  return (
    <View>
      <ProgressBar currentStepIndex={5}/>
      {error && (
        <View style={styles.headerError}>
          <Text style={styles.headerErrorText}>{error}</Text>
        </View>
      )}
      <View style={styles.container}>
        <Text style={styles.textDescription}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonOptionalFeatures}
        </Text>
        <View style={styles.inputContainer}>
          {inputData.map((input, i) => (
            <TextInputCustomComponent
              Icon={input.icon}
              placeholderText={input.placeholderText}
              isPlaceHolderTextAlignCenter
              value={input.value}
              handleTextChange={input.handleTextChange}
              key={i}
              errorInput={input.errorInput}
            />
          ))}
        </View>
        <View style={styles.btnContainer}>
          <ButtonPrevious onPrevStep={onPrevStep} btnText={translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton} />
          <ButtonNext
            handleNextStep={handleNextStep}
            btnText={translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton}
            conditionNeed={
              whatsappGroupLink != '' ||
              facebookGroupLink != '' ||
              facebookLink != '' ||
              meetupLink != '' ||
              telegramLink != '' ||
              blogLink != '' ||
              true
            }
          />
        </View>
        {/* <BottomWhiteNav
              items={[
              {label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: () => handlePrevStep()},
              {label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: () => handleNextStep()
                //, disabled: !conditionNeedRef.current
              }
              ]}
            /> */}
      </View>
    </View>
  );
};

export default EditActivityAmbassadorFeaturesScreen;
