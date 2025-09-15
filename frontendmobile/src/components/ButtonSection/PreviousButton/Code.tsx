// FR Button avec style différents selon disable (FrameFigma031,FrameFigma032A,FrameFigma035A,FrameFigma036,FrameFigma037A,FrameFigma031,FrameFigma035A,FrameFigma035B,FrameFigma036,FrameFigma038A,FrameFigma038B,FrameFigma039)
// EN A button with different styles based on its disabled state (FrameFigma031,FrameFigma032A,FrameFigma035A,FrameFigma036,FrameFigma037A,FrameFigma031,FrameFigma035A,FrameFigma035B,FrameFigma036,FrameFigma038A,FrameFigma038B,FrameFigma039)

import { Text, TouchableOpacity, Platform } from 'react-native';
import React from 'react';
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

interface ButtonPreviousProps{
    onPrevStep:()=>void, btnText:string
}

const ButtonPrevious = ({onPrevStep, btnText}:ButtonPreviousProps) => {
    return (
        <TouchableOpacity
            style={
                styles.btnPrevious
            } 
            onPress={onPrevStep}
        >
            <Text style={styles.btnText}>{btnText}</Text>
        </TouchableOpacity>
    )
}
export default ButtonPrevious