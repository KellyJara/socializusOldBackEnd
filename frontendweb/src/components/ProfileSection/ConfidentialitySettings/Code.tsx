import React from 'react';
import SwitchBtn from '../../../components/ButtonSection/SwitchButton/Code';
import Vectors from '../../../constants/Vectors';
import {View, Text} from 'react-native';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';

interface ConfidentialitySettingsProps {
  type: 'showAge' | 'shareMemberNumber' | 'addFriendBirthday' | 'addFriendEmail' | 'addFriendPhone' | 'addFriendLastname';
  isSelected: boolean;
  toggleSelection: (_value: boolean) => void;
  style?: object | object[];
  textStyle?: object;
  iconStyle?: object;
  disabled: boolean;
}

const ConfidentialitySettings = ({type, isSelected, toggleSelection, style, textStyle, iconStyle, disabled}: ConfidentialitySettingsProps) => {
  const {translations} = useSelector((state: RootState) => state.language);
  let Icon, Desc;
  switch (type) {
    case 'showAge':
      Icon = <Vectors.ProfilesBirthday style={iconStyle} />;
      Desc = translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonAgeDisplayed;
      break;
    case 'shareMemberNumber':
      Icon = <Vectors.ProfilesMemberNumber style={iconStyle} />;
      Desc = translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonMemberShipPlaceHolder;
      break;
    case 'addFriendBirthday':
      Icon = <Vectors.ProfilesBirthday style={iconStyle} />;
      Desc = translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonBirthdayPlaceholder;
      break;
    case 'addFriendEmail':
      Icon = <Vectors.ProfilesEmail style={iconStyle} />;
      Desc = translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonEmailPlaceholder;
      break;
    case 'addFriendLastname':
      Icon = <Vectors.ProfilesLastName style={iconStyle} />;
      Desc = translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonLastnamePlaceholder;
      break;
    case 'addFriendPhone':
      Icon = <Vectors.ProfilesPhone style={iconStyle} />;
      Desc = translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonPhoneNumberPlaceholder;
      break;
    default:
      Icon = null;
      Desc = '';
      break;
  }

  return (
    <View style={style}>
      {Icon}
      <Text style={textStyle}>{Desc}</Text>
      <SwitchBtn state={isSelected} setState={toggleSelection} disabled={disabled} />
    </View>
  );
};

export default ConfidentialitySettings;