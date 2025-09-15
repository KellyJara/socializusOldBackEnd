// 🇫🇷 demande a utilisateur de saisir son mot de passe pour fermer son compte (FrameFigma111C)
// 🇬🇧  The component asks the user to enter their password to close their account. (FrameFigma111C)

// Import Modules
import React, { useState } from "react";
import { Modal, View, Text, Pressable, Platform, TouchableOpacity } from "react-native";

// Import Contexts
import { hostname } from "../../../../hostName/hostName";
import {NavigationProp, ParamListBase, useNavigation} from "@react-navigation/native";

// Import Vectors
import { Vectors } from "../../../constants/Vectors";

// Import Components
import TextInputCustomComponent from '../../../components/GeneralSection/TextInputCustom/Code'
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/Store";

interface ConfirmationModalProps {
    showConfirmation: boolean,
    setShowConfirmation: (_showConfirmation: boolean) => void,
    formData: {
        userId: string,
    }
}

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

const ConfirmationModal = ({ showConfirmation, setShowConfirmation, formData }: ConfirmationModalProps) => {

    // 🇫🇷 Récupération des traductions depuis le store Redux
    // 🇬🇧 Retrieving translations from the Redux store
    const {translations}=useSelector((state: RootState)=>state.language);
    const navigation: NavigationProp<ParamListBase> = useNavigation();
    const { user } = useSelector((state: RootState) => state.user);
    const {userToken}=useSelector((state: RootState)=>state.auth);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleNext = async () => {
        try {
            if (password === '') {
                setError(translations.PasswordConfirmationModal.JsonPasswordPlaceholder);
                return
            }
            const email = user?.email;

            const response = await fetch(`${hostname}/login`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${userToken}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email,
                    password,
                }),
            });

            const responseData = await response.json();

            if (responseData.authToken && responseData.user) {
                setShowConfirmation(!showConfirmation)
                navigation.navigate('DeleteAccountStep2', formData)
            }
        } catch (validationError) {
            console.error("Error during password validation:", validationError);
            setError(translations.PasswordConfirmationModal.JsonPasswordError);        }
    }

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={showConfirmation}
            onRequestClose={() => {
                setShowConfirmation(!showConfirmation);
            }}
        >
            <View style={styles.container}>
                <View style={styles.modal}>
                    <Pressable onPress={() => setShowConfirmation(!showConfirmation)}>
                        <Vectors.LeftArrowGreen width={30} height={30} />
                    </Pressable>
                    <View style={styles.AlignCenter}>
                        <Text style={styles.TextBold}>{translations.PasswordConfirmationModal.JsonPasswordModalTitle}</Text>
                        <TextInputCustomComponent
                            Icon={Vectors.ProfilesPasswordPadLock}
                            placeholderText={translations.PasswordConfirmationModal.JsonPasswordInputPlaceholder}
                            value={password}
                            handleTextChange={text => { 
                                setPassword(text);
                                setError('');
                            }}
                            isPlaceHolderTextAlignCenter={false}
                            isPassword={true}
                        />
                        {error && <Text style={styles.err}>{error}</Text>}
                    </View>
                    <View style={styles.deleteCancelButtonRow}>
                        <TouchableOpacity style={[styles.cancelButton, styles.btnSelectedGreen]} onPress={() => setShowConfirmation(!showConfirmation)}>
                            <Text style={[styles.buttonBigSize, styles.TextBold, styles.buttonTextWhite]}>{translations.PasswordConfirmationModal.JsonCancelButton}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.deleteButton}
                            onPress={() => handleNext()}
                        >
                            <Text style={[styles.buttonBigSize, styles.TextBold]}>{translations.PasswordConfirmationModal.JsonDeleteButton}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    )
}

export default ConfirmationModal;
