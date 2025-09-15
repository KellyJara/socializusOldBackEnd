import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import styles from './Styles/Web';

interface SeeMoreButtonProps {
  onPress: () => void;
  hasSponsorship: boolean;
}

const SponsorshipSwitch: React.FC<SeeMoreButtonProps> = ({onPress, hasSponsorship}) => {
  const {translations} = useSelector((state: RootState) => state.language);

  return (
    <View style={styles.sponsorship}>
      <TouchableOpacity onPress={onPress} style={[styles.buttonSponsorshipAccount, hasSponsorship === true && {backgroundColor: '#59C09B'}]}>
        <Text style={styles.textButtonSponsorshipAccount}>{translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailWithSponsorship}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onPress} style={[styles.buttonNoSponsorshipAccount, hasSponsorship === false && {backgroundColor: '#59C09B'}]}>
        <Text style={styles.textButtonSponsorshipAccount}>{translations.JsonLoginRegisterPages.JsonEmailScreen.JsonEmailWithOutSponsorship}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SponsorshipSwitch;
