// FR affiche une interface utilisateur pour permettre aux utilisateurs  de demander la suppression de leur compte (FrameFigma110)
// GB displays a user interface to allow users  to request the deletion of their account (FrameFigma110)


import { View, Text, TouchableOpacity, ScrollView, Platform } from 'react-native';
import React, { useState } from 'react';
import TextInputCustomComponent from '../../../components/GeneralSection/TextInputCustom/Code'
import { Vectors } from "../../../constants/Vectors";
import {useError} from "../../../contexts/ErrorContext";
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';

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

const DeleteAccountScreenURL = () => {
    
    const { error, setError } = useError();
    const [email, setEmail] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');

    // 🇫🇷 Récupération des traductions depuis le store Redux
    // 🇬🇧 Retrieving translations from the Redux store
  const {translations}=useSelector((state: RootState)=>state.language);
    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.textContainer}>
                {error ? <Text>{error}</Text> : null}
                <Text style={styles.textNormal}>The purpose of this form is to allow users of the Socializus platform to request the deletion of their account as well as the personal data contained in this account without using the application..</Text>
                <TextInputCustomComponent
                    Icon={Vectors.ProfilesArobase}
                    placeholderText={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonEmail}
                    value={email}
                    handleTextChange={text => { setEmail(text); setError('') }}
                    isPlaceHolderTextAlignCenter={false}
                />
                <TextInputCustomComponent
                    Icon={Vectors.ProfilesLastName}
                    placeholderText={translations.JsonCreateProfilePages.JsonFirstNamePlaceholder}
                    value={firstName}
                    handleTextChange={text => { setFirstName(text); setError('') }}
                    isPlaceHolderTextAlignCenter={false}
                />
                <TextInputCustomComponent
                    Icon={Vectors.ProfilesLastName}
                    placeholderText={translations.JsonCreateProfilePages.JsonLastNamePlaceholder}
                    value={lastName}
                    handleTextChange={text => { setLastName(text); setError('') }}
                    isPlaceHolderTextAlignCenter={false}
                />
                <View>
                    <Text style={styles.textNormal}>After completing this form, the request will be forwarded to the application developers to delete your account within one week.</Text>
                    <Text style={styles.textNormal}>The personal information provided in this form will only allow us to process your request and cannot be used in any other context.</Text>
                    <Text style={styles.textNormal}>If the account is deleted, all personal data (photos, email, first and last name, etc.) contained on it will be deleted.</Text>
                </View>
            </View>
            <View style={styles.deleteCancelButtonRow}>
                <TouchableOpacity style={styles.cancelButton} onPress={() => {
                    // TODO
                }}>
                    <Text style={[styles.buttonBigSize, styles.bold]}>CANCEL</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.deleteButton, styles.btnSelectedRed]}
                    onPress={() => {
                        // TODO
                    }}
                >
                    <Text style={[styles.buttonBigSize, styles.bold, styles.buttonTextWhite]}>DELETE</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

export default DeleteAccountScreenURL;
