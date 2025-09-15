// 🇫🇷 il demande à utilisateur de fournir des informations pour la suppression de son compte (FrameFigma111B)
// 🇬🇧 Please provide the information required for the deletion of your account."(FrameFigma111B)

import { View, Text, TextInput, TouchableOpacity, ScrollView, useWindowDimensions, Platform } from 'react-native';
import React, { Dispatch, SetStateAction, useState, useEffect } from 'react';
import { NavigationProp, ParamListBase, useNavigation } from "@react-navigation/native";
import { Vectors } from '../../../constants/Vectors';
import { useError } from '../../../contexts/ErrorContext'; // Ensure this path is correct and showError is exported
import ConfirmationModal from '../ConfirmationModal/Code';
import TextInputCustomComponent from '../../../components/GeneralSection/TextInputCustom/Code';

import { useSelector } from "react-redux";
import { RootState } from "../../../redux/Store";

interface FormData {
  userId: string;
  email: string; // Added email
  password: string;
  firstName: string; // Added firstName
  userName: string; // Added userName (for nickname)
  feedback: string;
  subscribe: string;
  issuesFeedback: string[];
}

interface ValidationErrors {
  nickname?: string;
  email?: string;
  firstName?: string;
}
// Import Styles
import StyleDesktop from "./Styles/StyleDesktop";
import StyleMobile from "./Styles/StyleMobile"

const DeleteAccountStep1: React.FC = () => {
  const {width} = useWindowDimensions();
  const [localIsMobile, setLocalIsMobile] = useState(false);

  useEffect(() => {
    // Determine if it's a mobile layout based on screen width (example breakpoint: 768)
    // You can adjust this breakpoint as needed for your specific design
    setLocalIsMobile(width < 768 || Platform.OS !== 'web'); 
  }, [width]);

  const styles = localIsMobile ? StyleMobile : StyleDesktop
  const { translations } = useSelector((state: RootState) => state.language);
  const { showError } = useError(); // Assuming useError context provides showError

  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const [formData, setFormData]: [FormData, Dispatch<SetStateAction<FormData>>] = useState({
    userId: '',
    email: '', // Initialize email
    password: '',
    firstName: '', // Initialize firstName
    userName: '', // Initialize userName
    feedback: '',
    subscribe: 'no',
    issuesFeedback: [] as string[],
  });

  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [usernameSuggestions, setUsernameSuggestions] = useState<string[]>([]);
  const [showConfirmation, setShowConfirmation] = useState(false);

  // General handler for text input changes (email, firstName)
  // The 'field' parameter is now explicitly typed to keys that exist in ValidationErrors
  const handleInputChange = (field: 'email' | 'firstName', text: string) => {
    setFormData(prev => ({ ...prev, [field]: text }));
    // Clear validation error for the field when user starts typing
    if (validationErrors[field]) { // No TS7053 error now because 'field' is guaranteed to be a key of ValidationErrors
      setValidationErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // Handler for nickname changes with validation and suggestions
  const handleNicknameChange = (text: string) => {
    setFormData(prev => ({ ...prev, userName: text }));
    // Removed validation for nickname to make it optional
    setValidationErrors(prev => ({ ...prev, nickname: undefined }));
    setUsernameSuggestions([]);
  };

  // Dummy function to generate username suggestions
  const generateSuggestions = (input: string): string[] => {
    const suggestions = [];
    const base = input.replace(/[^a-zA-Z0-9_]/g, '');
    if (base.length > 0) {
      suggestions.push(`${base}_${Math.floor(Math.random() * 100)}`);
      suggestions.push(`${base}${Math.floor(Math.random() * 1000)}`);
      suggestions.push(`${base}User`);
    }
    return suggestions.slice(0, 3);
  };

  const handleChange = (type: string, value: string) => {
    if (type === "feedback")
      setFormData(prev => ({ ...prev, feedback: value }));
    else if (type === "subscribe")
      setFormData(prev => ({ ...prev, subscribe: value }));
    else if (type === "issuesFeedback") {
      const newIssue = formData.issuesFeedback.includes(value)
        ? formData.issuesFeedback.filter(existingvalue => existingvalue !== value)
        : [...formData.issuesFeedback, value];
      setFormData(prev => ({ ...prev, issuesFeedback: newIssue }));
    }
  };

  // Function to validate all fields before showing confirmation
  const validateAndShowConfirmation = () => {
    const errors: ValidationErrors = {};

    // --- Commented out validation for email, firstName, and userName ---
    // if (!formData.email) {
    //   errors.email = translations.JsonErrorMessages.JsonEmailRequired;
    // } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    //   errors.email = translations.JsonErrorMessages.JsonEmailInvalid;
    // }

    // if (!formData.firstName) {
    //   errors.firstName = translations.JsonErrorMessages.JsonFirstNameRequired;
    // }

    // if (!formData.userName) {
    //   errors.nickname = translations.JsonErrorMessages.JsonNicknameRequired;
    // } else if (formData.userName.length < 3) {
    //   errors.nickname = translations.JsonErrorMessages.JsonNicknameTooShort;
    // } else if (formData.userName.length > 15) {
    //   errors.nickname = translations.JsonErrorMessages.JsonNicknameTooLong;
    // } else if (!/^[a-zA-Z0-9_]+$/.test(formData.userName)) {
    //   errors.nickname = translations.JsonErrorMessages.JsonNicknameInvalidCharacters;
    // }
    // --- End commented out validation ---

    setValidationErrors(errors);

    if (Object.keys(errors).length === 0) {
      setShowConfirmation(true);
    } else {
      // This part will now only be triggered if you decide to add other mandatory fields later
      showError(translations.JsonErrorMessages.JsonFormIncomplete);
    }
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>{translations.JsonDrawerNavMenu.JsonDeleteAccountStep1}</Text>
        </View>
      <View style={styles.container}>
          <Text style={styles.deleteText}>{translations.JsonDeleteAccount.JsonDeleteTextAccount}</Text>
        <View style={styles.userForm}>
          {/* --- Commented out the three input fields as requested --- */}
           <View style={styles.inputContainer}>
            <TextInputCustomComponent
              Icon={Vectors.ProfilesArobase}
              placeholderText={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonEmail}
              value={formData.email}
              handleTextChange={text => handleInputChange('email', text)}
              isPlaceHolderTextAlignCenter={false}
            />
            {validationErrors.email && <Text style={styles.errorText}>{validationErrors.email}</Text>}
          </View>
          <View style={styles.inputContainer}>
            <TextInputCustomComponent
              Icon={Vectors.ProfilesLastName}
              placeholderText={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonFirstName}
              value={formData.firstName}
              handleTextChange={text => handleInputChange('firstName', text)}
              isPlaceHolderTextAlignCenter={false}
            />
            {validationErrors.firstName && <Text style={styles.errorText}>{validationErrors.firstName}</Text>}
          </View>

          <View style={styles.inputContainer}>
            <TextInputCustomComponent
              Icon={Vectors.ProfilesLastName}
              placeholderText={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonNickname}
              value={formData.userName}
              handleTextChange={text => handleNicknameChange(text)}
              isPlaceHolderTextAlignCenter={false}
              maxLength={15}
            />
            {validationErrors.nickname && (
              <View>
                <Text style={styles.errorText}>{validationErrors.nickname}</Text>
                <View style={styles.suggestionsContainer}>
                  {usernameSuggestions.map((suggestion, index) => (
                    <TouchableOpacity key={index} style={styles.suggestionButton} onPress={() => handleNicknameChange(suggestion)}>
                      <Text>{suggestion}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
          </View> 
          {/* --- End of commented out input fields --- */}
        </View>
        <Text style={styles.deleteAccountText}>{translations.JsonDeleteAccount.JsonReasonForDeletion}</Text>
        <Text style={styles.feedbackText}>{translations.JsonDeleteAccount.JsonAdditionalFeedback}</Text>
        <TextInput style={styles.input} multiline={true} value={formData.feedback} onChangeText={text => handleChange("feedback", text)} />{/* placeholder="Enter your feedback" */}
        <Text style={styles.feedbackText}>{translations.JsonDeleteAccount.JsonNoNewsletter}</Text>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={[styles.btnYesNo, formData.subscribe == "no" && styles.btnSelectedGreen]} onPress={() => handleChange("subscribe", "no")}>
            <Text style={[styles.buttonText, styles.buttonBold, formData.subscribe == "no" && styles.buttonTextWhite]}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonNo}</Text>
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
          <TouchableOpacity style={styles.cancelButton} onPress={() => { navigation.navigate('LoggedIn') }}>
            <Text style={[styles.buttonBigSize, styles.buttonBold]}>{translations.JsonDeleteAccount.JsonCancel}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.deleteButton, styles.btnSelectedRed]}
            onPress={validateAndShowConfirmation}
          >
            <Text style={[styles.buttonBigSize, styles.buttonBold, styles.buttonTextWhite]}>{translations.JsonDeleteAccount.JsonDelete}</Text>
          </TouchableOpacity>
        </View>
        {showConfirmation && <ConfirmationModal showConfirmation={showConfirmation} setShowConfirmation={setShowConfirmation} formData={formData} ></ConfirmationModal>}
      </View>
    </ScrollView>
  );
};

export default DeleteAccountStep1;