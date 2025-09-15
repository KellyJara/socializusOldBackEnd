// Import Modules
import React from 'react';
import {Modal, Platform, Text, View} from 'react-native';


// Import Vectors
import {Vectors} from '../../../../constants/Vectors';
import ButtonNext from "../../../ButtonSection/NextButton/Code";
import {useSelector} from "react-redux";
import {RootState} from "../../../../redux/Store";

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

interface OnlyFriendsChatModal {
    onClose: () => void,
    isVisible?: boolean
}

// Logique de component commence ici --------------------------------------------------
export const OnlyFriendsChatModal: React.FC<OnlyFriendsChatModal> = ({onClose, isVisible}) => {
    const { translations } = useSelector((state: RootState) => state.language);

    return (
        <Modal animationType="fade" transparent={true} visible={isVisible} onRequestClose={onClose}>
            <View style={styles.container}>
                <View style={styles.modal}>
                    <View>
                        <Vectors.ProfilesConfidential />
                    </View>
                    <View>
                        <Text style={styles.modalTitle}>{translations.JsonPrivateChatScreen.JsonPrivateMessageOnlyToFriends}</Text>
                    </View>
                    <View style={styles.innerContainer}>
                        <ButtonNext handleNextStep={onClose} btnText={translations.JsonConfirmFriendshipPopup.JsonButtonClose}/>
                    </View>
                </View>
            </View>
        </Modal>
    );
};
