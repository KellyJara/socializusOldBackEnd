// 🇫🇷 Composant affichant une barre de progression avec un pourcentage.
// 🇬🇧 Component displaying a progress bar with a percentage.

import React from 'react';
import { View,  Text, Platform } from 'react-native';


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




interface ProgressBarProps {
  progress: number;
}



const ProgressBar = ({ progress }:ProgressBarProps) => (
  <View style={styles.progressBarContainer}>
    <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
    <Text style={styles.progressText}>{`${Math.floor(progress*100)}%`}</Text>
  </View>
);

export default ProgressBar;
