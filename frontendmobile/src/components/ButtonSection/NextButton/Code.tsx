// FR Button avec style différents selon disable (FrameFigma031,FrameFigma032A,FrameFigma035A,FrameFigma036,FrameFigma037A,FrameFigma031,FrameFigma035A,FrameFigma035B,FrameFigma036,FrameFigma038A,FrameFigma038B,FrameFigma039)
// EN A button with different styles based on its disabled state (FrameFigma031,FrameFigma032A,FrameFigma035A,FrameFigma036,FrameFigma037A,FrameFigma031,FrameFigma035A,FrameFigma035B,FrameFigma036,FrameFigma038A,FrameFigma038B,FrameFigma039)
// FR : Button avec style selon état (désactivé ou non) - Version mobile uniquement

import { Text, TouchableOpacity, Platform } from 'react-native';
import React from 'react';

interface ButtonNextProps {
  conditionNeed?: boolean;
  handleNextStep: () => void;
  btnText: string;
}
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

const ButtonNext = ({ conditionNeed, handleNextStep, btnText }: ButtonNextProps) => {

  return (
    <TouchableOpacity
      style={[
        styles.btnNext,
        conditionNeed == null ? null : !conditionNeed && { backgroundColor: 'grey' }
      ]}
      onPress={handleNextStep}
      disabled={conditionNeed === false}
    >
      <Text style={styles.btnText}>{btnText}</Text>
    </TouchableOpacity>
  );
};

export default ButtonNext;
