// FR Button avec style différents selon disable (FrameFigma031,FrameFigma032A,FrameFigma035A,FrameFigma036,FrameFigma037A,FrameFigma031,FrameFigma035A,FrameFigma035B,FrameFigma036,FrameFigma038A,FrameFigma038B,FrameFigma039)
// EN A button with different styles based on its disabled state (FrameFigma031,FrameFigma032A,FrameFigma035A,FrameFigma036,FrameFigma037A,FrameFigma031,FrameFigma035A,FrameFigma035B,FrameFigma036,FrameFigma038A,FrameFigma038B,FrameFigma039)

import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

interface ButtonNextProps{
    conditionNeed?:boolean, handleNextStep:()=>void, btnText:string
}

import styles from "./Styles/Web";

const ButtonNext = ({conditionNeed, handleNextStep, btnText}:ButtonNextProps) => {
    return (
        <TouchableOpacity
            style={[
                styles.btnNext,
                conditionNeed == null ? "" : !conditionNeed && { backgroundColor: 'grey' }
            ]} // Appliquer le style grisé si conditionNeed est faux
            onPress={handleNextStep}
        >
            <Text style={styles.btnText}>{btnText}</Text>
        </TouchableOpacity>
    )
}
export default ButtonNext