import React from 'react';
import {Text, Pressable, ViewStyle} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';

import StylesWeb from './Styles/Web'; // Chemin vers les styles globaux ou dédiés

interface SeeMoreButtonProps {
  onPress: () => void; // Callback pour gérer le clic
  style?: ViewStyle;
}

const getStyles = () => {
  return StylesWeb;
};

const SeeMoreButton: React.FC<SeeMoreButtonProps> = ({onPress, style}) => {
  const styles = getStyles();
  const {translations} = useSelector((state: RootState) => state.language);

  return (
    <Pressable style={[styles.actionButton, styles.seeMoreButton, style]} onPress={onPress}>
      <Text style={styles.buttonText} adjustsFontSizeToFit={true}>
        {translations.JsonActivityPages.JsonActivityScreen.JsonActivityDescriptionScreen.JsonReadMore}
      </Text>
    </Pressable>
  );
};

export default SeeMoreButton;
