// 🇫🇷 Un bouton switch qui permet de changer l'état entre "ON" et "OFF", avec une option pour le désactiver et appeler une fonction de rappel. (FrameFigma024B)
// 🇬🇧 A switch button that toggles between "ON" and "OFF" states, with an option to disable it and trigger a callback function. (FrameFigma024B)

import React from 'react';
import { View, Pressable, Platform, ViewStyle } from 'react-native';

//import { RootState } from '../../../redux/Store';

// import styles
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

interface SwitchBtnProps {
    state: boolean;
    setState: (_state: boolean) => void;
    disabled?: boolean;
    callBack?: (_state: boolean) => void;
}

const SwitchBtn: React.FC<SwitchBtnProps> = ({ state, setState, disabled, callBack }) => {
   // const {translations}=useSelector((state: RootState)=>state.language);
   // const t = translations.JsonActivityPages.JsonActivityScreen.JsonActivitySwitchButton     
    return (
        <Pressable
            style={[
                styles.container as ViewStyle,
                {
                    backgroundColor: state ? '#2ecc71' : '#C4C4C4',
                    opacity: disabled ? 0.5 : 1,
                },
            ]}
            onPress={() => {
                setState(!state);
                callBack && callBack(state);
            }}
            disabled={disabled}
        >
            <View style={[styles.circle as ViewStyle, { marginLeft: state ? 23 : 2 }]} />
        </Pressable>
    );
};

export default SwitchBtn;
