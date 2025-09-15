// 🇫🇷 il demande à utilisateur de fournir des informations pour la suppression de son compte (FrameFigma111B)
// 🇬🇧  Please provide the information required for the deletion of your account."(FrameFigma111B)



import { View, Text, TextInput, TouchableOpacity, ScrollView, Platform } from 'react-native';
import React, { Dispatch, SetStateAction, useState } from 'react';

import { NavigationProp, ParamListBase, useNavigation } from "@react-navigation/native";

// import DeleteAccountScreenURL from '../DeleteAccountScreenURL/DeleteAccountScreenURL'

import ConfirmationModal from '../ConfirmationModal/Code'
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/Store";

interface FormData {
  userId: string;
  feedback: string;
  subscribe: string;
  issuesFeedback: string[];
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

const DeleteAccountStep1 = () => {

  const { translations } = useSelector((state: RootState) => state.language);

  // const { deleteUserAccount } = useUser();
  //const { deleteUserAccount } = userServices;
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const [formData, setFormData]: [FormData, Dispatch<SetStateAction<FormData>>] = useState({
    userId: '',
    feedback: '',
    subscribe: 'no',
    issuesFeedback: [] as string[],
  });
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleChange = (type: string, value: string) => {
    if (type === "feedback")
      setFormData(prev => ({ ...prev, feedback: value }));
    else if (type === "subscribe")
      setFormData(prev => ({ ...prev, subscribe: value }));
    else if (type === "issuesFeedback") {
      const newIssue = formData.issuesFeedback.includes(value)
        ? formData.issuesFeedback.filter(existingvalue => existingvalue !== value)
        : [...formData.issuesFeedback, value]
      setFormData(prev => ({ ...prev, issuesFeedback: newIssue }))
    };
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.deleteAccountText}>{translations.JsonReasonForDeletion}</Text>
      <Text style={styles.feedbackText}>{translations.JsonDeleteAccount.JsonProvideInfo}</Text>
      <TextInput style={styles.input} multiline={true} value={formData.feedback} onChangeText={text => handleChange("feedback", text)} />{/* placeholder="Enter your feedback"  */}
      <Text style={styles.feedbackText}>{translations.JsonDeleteAccount.JsonNoNewsletter}</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.btnYesNo, formData.subscribe == "no" && styles.btnSelectedGreen]} onPress={() => handleChange("subscribe", "no")}>
          <Text style={[styles.buttonText, styles.buttonBold, formData.subscribe == "no" && styles.buttonTextWhite]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonYes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btnYesNo, formData.subscribe == "yes" && styles.btnSelectedRed]} onPress={() => handleChange("subscribe", "yes")}>
          <Text style={[styles.buttonText, styles.buttonBold, formData.subscribe == "yes" && styles.buttonTextWhite]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonYes}</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.feedbackText}>{translations.JsonDeleteAccount.JsonSpecificIssues}</Text>
      <View style={styles.issueButtonContainer}>
        <View style={styles.issueButtonRow}>
          <TouchableOpacity style={[styles.issueButton, formData.issuesFeedback.includes("useless") && styles.btnSelectedGreen]} onPress={() => handleChange("issuesFeedback", "useless")}>
            <Text style={[styles.buttonText, formData.issuesFeedback.includes("useless") && styles.buttonTextWhite]}>{translations.JsonDeleteAccount.JsonNotUseful}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.issueButton, formData.issuesFeedback.includes("slow") && styles.btnSelectedGreen]} onPress={() => handleChange("issuesFeedback", "slow")}>
            <Text style={[styles.buttonText, formData.issuesFeedback.includes("slow") && styles.buttonTextWhite]}>{translations.JsonDeleteAccount.JsonTooSlow}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.issueButtonRow}>
          <TouchableOpacity style={[styles.issueButton, formData.issuesFeedback.includes("complicated") && styles.btnSelectedGreen]} onPress={() => handleChange("issuesFeedback", "complicated")}>
            <Text style={[styles.buttonText, formData.issuesFeedback.includes("complicated") && styles.buttonTextWhite]}>{translations.JsonDeleteAccount.JsonComplicated}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.issueButton, formData.issuesFeedback.includes("competitor") && styles.btnSelectedGreen]} onPress={() => handleChange("issuesFeedback", "competitor")}>
            <Text style={[styles.buttonText, formData.issuesFeedback.includes("competitor") && styles.buttonTextWhite]}>{translations.JsonDeleteAccount.JsonBetterCompetitor}</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.feedbackText}>{translations.JsonDeleteAccount.JsonConfirmDeletion}</Text>
      <View style={styles.deleteCancelButtonRow}>
        <TouchableOpacity style={styles.cancelButton} onPress={() => { navigation.navigate('Activities') }}>
          <Text style={[styles.buttonBigSize, styles.buttonBold]}>{translations.JsonDeleteAccount.JsonCancel}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.deleteButton, styles.btnSelectedRed]}
          onPress={() => setShowConfirmation(true)} // Utilisation de la fonction de suppression
        >
          <Text style={[styles.buttonBigSize, styles.buttonBold, styles.buttonTextWhite]}>{translations.JsonDeleteAccount.JsonDelete}</Text>
        </TouchableOpacity>
      </View>
      {showConfirmation && <ConfirmationModal showConfirmation={showConfirmation} setShowConfirmation={setShowConfirmation} formData={formData} ></ConfirmationModal>}
    </ScrollView>
  );
};

export default DeleteAccountStep1;
