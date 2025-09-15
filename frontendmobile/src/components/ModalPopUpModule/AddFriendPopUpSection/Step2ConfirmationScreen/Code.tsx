// 🇫🇷 Écran de confirmation pour l'étape 2 du processus ajouter utilisateur.  (FrameFigma075A)
// 🇬🇧 Confirmation screen for step 2 of the user add process.  (FrameFigma075A)


// Import Modules
import React from 'react';
import { Platform, Pressable, Text, View } from 'react-native';

// Import Contexts

// Import Vectors
import { Vectors } from "../../../../constants/Vectors";
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';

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

interface Step2ConfirmationScreenProps {
    verificationSuccess: boolean;
    onClose: () => void;
}

// Logique de component commence ici --------------------------------------------------
const Step2ConfirmationScreen: React.FC<Step2ConfirmationScreenProps> = ({ verificationSuccess, onClose }) => {
    // Contexts
    const {translations}=useSelector((state: RootState)=>state.language);
    const t = translations.JsonConfirmFriendshipPopup;

    return (
        <View style={styles.container}>
            {verificationSuccess ? (
                <View style={styles.innerContainer}>
                    <Vectors.Checkbox width={40} height={40} />
                    <Text>{t.JsonPopupCongratulations}</Text>
                    <Text>{t.JsonPopupYouAreNowFriend}</Text>
                </View>
            ) : (
                <View style={styles.innerContainer}>
                    <Vectors.CloseLargeRedSign width={40} height={40} />
                    <Text>{t.JsonPopupEmailErrorNotARealFriend}</Text>
                </View>
            )}
            <View>
                <Pressable onPress={onClose}>
                    <Text>{t.JsonButtonClose}</Text>
                </Pressable>
            </View>
        </View>
    );
}

export default Step2ConfirmationScreen;
