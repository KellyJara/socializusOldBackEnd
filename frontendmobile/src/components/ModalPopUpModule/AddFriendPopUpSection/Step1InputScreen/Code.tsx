// 🇫🇷 Écran de saisie pour l'étape 1 du profil utilisateur.  (FrameFigma073A)
// 🇬🇧 Input screen for step 1 of the user profile.  (FrameFigma073A)

// Import Modules
import React from 'react';
import {Platform, Pressable, View} from 'react-native';

// Import Components
import EmailInputScreen from '../EmailInputScreen/Code';
import MemberNumberInputScreen from '../MemberNumberInputScreen/Code';
import PhoneInputScreen from '../PhoneInputScreen/Code';
import BirthdayInputScreen from '../BirthdayInputScreen/Code';
import LastNameInputScreen from '../LastNameInputScreen/Code';

// Import Vectors
import {Vectors} from '../../../../constants/Vectors';
import {User} from '../../../../redux/Features/Users/userTypes';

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

interface Step1InputScreenProps {
    selectedButton: {
        id: number;
        icon: React.JSX.Element;
    };
    onBack: () => void;
    onClose: () => void;
    currentUser: User; // Adjust this type according to your currentUser object structure
}

// Logique de component commence ici --------------------------------------------------
export const Step1InputScreen: React.FC<Step1InputScreenProps> = ({selectedButton, onBack, onClose, currentUser}) => {
    return (
        <>
            <View style={styles.iconRow}>
                <Pressable onPress={onBack}>
                    <Vectors.LeftArrow width={20} height={20}/>
                </Pressable>
                {selectedButton.icon}
            </View>
            {selectedButton.id === 1 && <EmailInputScreen currentUser={currentUser} onClose={onClose}/>}
            {selectedButton.id === 2 && <MemberNumberInputScreen currentUser={currentUser} onClose={onClose}/>}
            {selectedButton.id === 3 && <PhoneInputScreen currentUser={currentUser} onClose={onClose}/>}
            {selectedButton.id === 4 && <BirthdayInputScreen currentUser={currentUser} onClose={onClose}/>}
            {selectedButton.id === 5 && <LastNameInputScreen currentUser={currentUser} onClose={onClose}/>}
        </>
    );
};