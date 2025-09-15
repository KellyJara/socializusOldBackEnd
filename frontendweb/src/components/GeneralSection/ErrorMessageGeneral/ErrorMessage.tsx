// FR afficher un message d'erreur à l'utilisateur (FrameFigma004,FrameFigma007C,FrameFigma013)
// EN Display an error message to the user  (FrameFigma004,FrameFigma007C,FrameFigma013)

import React from 'react';
import {Text, View} from 'react-native';

// Import Styles
import styles from "./Styles/Web";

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
