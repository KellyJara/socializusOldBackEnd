// FR Ce code affiche une interface utilisateur pour la confirmation de la suppression du compte (FrameFigma112)
// GB This code displays a user interface for confirming the deletion of the account (FrameFigma112)

import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native'; // Import Alert for user feedback
import React from 'react'; // No need for {} around React if you're not using specific hooks directly in the import
import { userServices } from '../../../services/user/UserServices';
import { RootState } from '../../../redux/Store';
import { useDispatch, useSelector } from 'react-redux';
import UserSlice from '../../../redux/Features/Users/userSlice';
import AuthSlice from '../../../redux/Features/Auth/authSlice';
import { useNavigation, NavigationProp, ParamListBase } from '@react-navigation/native';
import logout from '../../../redux/Features/Auth/authSlice'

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

// Import Styles Web
import StylesWeb from "./Styles/Web";

const getStyles = () => {
    return StylesWeb;
};
const styles = getStyles();

const DeleteAccountStep2: React.FC<Props> = ({ route }) => {
    const { translations } = useSelector((state: RootState) => state.language);
    const { user } = useSelector((state: RootState) => state.user);
    console.log('User object from Redux state:', user);
console.log('User ID from Redux (user._id):', user?._id); // Use optional chaining for safety
    const navigation: NavigationProp<ParamListBase> = useNavigation();
    const dispatch = useDispatch();
    const { deleteUserAccount } = userServices; // Destructure the function directly

    // Modifiez la fonction deleteAccount pour inclure les logs et la gestion d'erreur/navigation
    const deleteAccount = async (formData: { userId: string; email: string; password: string; }) => {
        // --- NOUVEAUX CONSOLE.LOG POUR DÉBOGAGE ---
        console.log('--- Début de la tentative de suppression de compte ---');
        console.log('FormData reçu dans DeleteAccountStep2:', formData);
        console.log('  Email:', formData.email);
        console.log('  Password:', formData.password);
        console.log('  UserID de l\'utilisateur Redux (currentUser._id):', user._id);
        console.log('--- Fin des logs FormData ---');
        // --- FIN NOUVEAUX CONSOLE.LOG ---

        // Vérification préliminaire des données (même si le backend valide, c'est mieux pour l'UX)
        if (!formData.email || !formData.password || !user._id) {
            console.error('Missing email, password, or user ID for deletion.');
            Alert.alert(
                translations.Error || 'Erreur',
                translations.DeleteAccountStep2.JsonMissingInfoError || 'Informations de suppression manquantes. Veuillez réessayer.'
            );
            return;
        }

        try {
            // Assurez-vous que deleteUserAccount est configuré pour lancer une erreur en cas d'échec
            // (comme suggéré dans les révisions de UserServices.ts)
            const deleteOptions = {
                email: formData.email,
                password: formData.password
            };
            await deleteUserAccount(deleteOptions, user._id);

            // Si la suppression est réussie (pas d'erreur lancée)
            console.log("Compte supprimé avec succès! Déconnexion...");
            dispatch(UserSlice.actions.logout());
            dispatch(AuthSlice.actions.logout());

            // Navigation essentielle après déconnexion : rediriger vers la page d'authentification
            navigation.reset({
                index: 0,
                routes: [{ name: 'AuthNavigator' }], // REMPLACEZ 'AuthNavigator' par le nom de votre navigateur d'authentification principal
            });

            Alert.alert(
                translations.Success || 'Succès',
                translations.DeleteAccountStep2.JsonDeletionSuccess || 'Votre compte a été supprimé avec succès.'
            );

        } catch (error:any) {
            console.error('Erreur lors de la suppression du compte:', error);

            let errorMessage = translations.DeleteAccountStep2.JsonGenericDeleteError || 'Une erreur est survenue lors de la suppression de votre compte.';

            // Tenter d'extraire un message d'erreur plus spécifique
            if (error.response && error.response.data && error.response.data.message) {
                errorMessage = error.response.data.message;
            } else if (error.message) {
                errorMessage = error.message;
            } else if (typeof error === 'string') {
                errorMessage = error;
            }

            Alert.alert(translations.Error || 'Erreur', errorMessage);
        }
    };

    const formData = route!.params; // Récupère les paramètres de route
    console.log('Received route params (formData):', formData);
console.log('  formData.email:', formData?.email); // Optional chaining
console.log('  formData.password:', formData?.password); // Optional chaining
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
                    // Navigation vers l'écran de confirmation de suppression (si l'utilisateur annule)
                    // Il est probable que 'LoggedIn' soit un écran d'utilisateur connecté.
                    // Si l'annulation signifie qu'il reste connecté, c'est logique.
                    navigation.navigate('LoggedIn'); // Assurez-vous que 'LoggedIn' est une route valide dans votre stack actuelle
                }}>
                    <Text style={[styles.buttonBigSize, styles.bold]}>{translations.DeleteAccountStep2.JsonCancel}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.deleteButton, styles.btnSelectedRed]}
                    onPress={() => deleteAccount(formData)} // Utilisation de la fonction de suppression avec formData
                >
                    <Text style={[styles.buttonBigSize, styles.bold, styles.buttonTextWhite]}>{translations.DeleteAccountStep2.JsonDelete}</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default DeleteAccountStep2;