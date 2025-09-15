//Fr, FrameFigma025 - private chat list, Cette frame presente tous les messages recu par un utilisateurs
//GB, FrameFigma025 - private chat list, This frame show all the messages received by the user

import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import React from 'react';
import { Text, TouchableOpacity, View, useWindowDimensions} from 'react-native';

// import FetchUserBasics from "../../utils/Functions/FetchUserBasics";

import {Vectors} from '../../../constants/Vectors';

// Import Styles
import stylesMobile from './Styles/StyleMobile';
import stylesTablet from './Styles/StyleTablet';

const getStyles = (width: number) => {
  return width <= 425 ? stylesMobile : stylesTablet;
};

export default function InboxScreen(/*{navigation, onSelectChat}: InboxScreenProps*/) {
  //GB, Here, you have the state and the functions for update;
  //FR, ici tu as les etats et les fonctions pour la mise à jours
  const {translations} = useSelector((state: RootState) => state.language);
  const {width} = useWindowDimensions();
  const styles = getStyles(width);

  return (
    <View style={styles.mainContainer}>
      <View style={styles.unAvailableChatConatiner}>
        <Text style={styles.unAvailableChat}>{translations.JsonPrivateChatScreen.JsonNoAvailableChat}</Text>
      </View>
      <TouchableOpacity style={styles.floatingButtonAction}>
        <View>
          <Vectors.EditMessage />
        </View>
      </TouchableOpacity>
    </View>
  );
}
