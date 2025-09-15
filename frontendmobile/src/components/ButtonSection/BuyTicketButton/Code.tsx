import React from 'react';
import { Text, Pressable, ViewStyle, Platform } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { Vectors } from '../../../constants/Vectors';
import StylesAndroid from './Styles/Android'; // Chemin vers les styles globaux ou dédiés
import StylesIOS from './Styles/IOS'; // Chemin vers les styles globaux ou dédiés

interface BuyTicketButtonProps {
  onPress: () => void; // Callback pour gérer le clic
  style?: ViewStyle;
}


const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIOS;
  } else {
    return StylesAndroid;
  }
};
const BuyTicketButton: React.FC<BuyTicketButtonProps> = ({ onPress, style }) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const styles = getStyles();

  return (
    <Pressable style={[styles.actionButton, styles.buyTicketButton, style]} onPress={onPress}>
      <Text style={styles.buttonText} adjustsFontSizeToFit={true}>
        {translations.JsonActivityPages.JsonActivityScreen.JsonActivityAddressScreen.JsonBuyTicket}{'  '}
      </Text>
      <Vectors.GeneralColorsTicket width={35} height={35} />
    </Pressable>
  );
};

export default BuyTicketButton;