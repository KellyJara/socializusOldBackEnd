// FR afficher un message d'erreur à l'utilisateur (FrameFigma004,FrameFigma007C,FrameFigma013)
// EN Display an error message to the user  (FrameFigma004,FrameFigma007C,FrameFigma013)

import React from 'react';
import {Text, View, Platform} from 'react-native';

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
interface ErrorMessageProps {
    error: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({error}) => {
  if (!error) return null;

  return (
    <View style={styles.errorContainer}>
      <Text style={styles.error}>{error}</Text>
    </View>
  );
};



export default ErrorMessage;
