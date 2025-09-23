// FR  affiche une interface utilisateur pour la confirmation de la suppression du compte (FrameFigma112)
// GB This code displays a user interface for confirming the deletion of the account (FrameFigma112)

import { View, Text, TouchableOpacity, ScrollView, Platform } from 'react-native';
import React, { } from 'react';
import { userServices } from '../../../services/user/UserServices';
import { RootState } from '../../../redux/Store';
import { useDispatch, useSelector } from 'react-redux';
import UserSlice from '../../../redux/Features/Users/userSlice';
import AuthSlice from '../../../redux/Features/Auth/AuthSlice';



interface RouteParams {
    params: {
        userId: string;
        email: string;
        password: string;

    };
}

interface Props {
    route?: RouteParams;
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

const DeleteAccountStep2: React.FC<Props> = ({ route }) => {
      const { translations } = useSelector((state: RootState) => state.language);
    
   
    const { user } = useSelector((state: RootState) => state.user);
    // const { userToken } = useSelector((state: RootState) => state.auth);
    const dispatch = useDispatch();
    const { deleteUserAccount } = userServices
    const deleteAccount = async (formData: { userId: string; email: string; password: string; }) => {
        await deleteUserAccount(formData, user._id);
        dispatch(UserSlice.actions.logout())
        dispatch(AuthSlice.actions.logout())
    }
    const formData = route!.params;
    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.textContainer}>
                <Text style={styles.bold}>{translations.DeleteAccountStep2.JsonFinalWarning}</Text>
                <Text style={styles.textNormal}>{translations.DeleteAccountStep2.JsonDataLossWarning}</Text>
                <Text style={styles.textNormal}>{translations.DeleteAccountStep2.JsonLostDataDetails}</Text>
                <Text style={styles.textNormal}>{translations.DeleteAccountStep2.JsonIrreversibleAction}</Text>
                <Text style={styles.textNormal}>{translations.DeleteAccountStep2.JsonSupportSuggestion}</Text>
                <Text style={styles.textNormal}>{translations.DeleteAccountStep2.JsonPrivacyInfo}</Text>
                <Text style={styles.textNormal}>{translations.DeleteAccountStep2.JsonEmailUnusable}</Text>
                <Text style={styles.bold}>{translations.DeleteAccountStep2.JsonConfirmQuestion}</Text>
            </View>
            <View style={styles.deleteCancelButtonRow}>
                <TouchableOpacity style={styles.cancelButton} onPress={() => { 
                    // Todo
                }}>
                    <Text style={[styles.buttonBigSize, styles.bold]}>{translations.DeleteAccountStep2.JsonCancel}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.deleteButton, styles.btnSelectedRed]}
                    onPress={() => deleteAccount(formData)} // Utilisation de la fonction de suppression
                    >
                    <Text style={[styles.buttonBigSize, styles.bold, styles.buttonTextWhite]}>{translations.DeleteAccountStep2.JsonDelete}</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default DeleteAccountStep2;
