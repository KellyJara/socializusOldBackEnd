import React, { useState } from "react";
import { Modal, View, Text, Pressable, TouchableOpacity } from "react-native";
import { NavigationProp, ParamListBase, useNavigation } from "@react-navigation/native";
import { Vectors } from "../../../constants/Vectors";
import TextInputCustomComponent from '../../../components/GeneralSection/TextInputCustom/Code';
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/Store";
import apiClient from '../../../services/apiClient';
import { ApiResponse, User } from '../../../redux/Features/Auth/authTypes';

interface ConfirmationModalProps {
  showConfirmation: boolean;
  setShowConfirmation: (_showConfirmation: boolean) => void;
  formData: {
    userId: string;
    password: string;
  };
}

import StylesWeb from "./Styles/Web";

const getStyles = () => {
  return StylesWeb;
};

const styles = getStyles();

const ConfirmationModal = ({ showConfirmation, setShowConfirmation, formData }: ConfirmationModalProps) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const { user } = useSelector((state: RootState) => state.user);
  const { authToken } = useSelector((state: RootState) => state.auth);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleNext = async () => {
    try {
      if (password === '') {
        setError(translations.PasswordConfirmationModal.JsonPasswordPlaceholder);
        return;
      }
      const email = user?.basicInfo.email;
      const response = await apiClient.post<
        ApiResponse<{ authToken: string; user: User }>,
        { email: string; password: string }
      >('/login', { email, password }, // Aligné avec UserService.logUser
        { headers: { 'Authorization': `Bearer ${authToken}`, 'Content-Type': 'application/json' } }
      );
      const responseData = response.data;
      if (responseData.authToken && responseData.user) {
        setShowConfirmation(!showConfirmation);
        formData.password = password;
        navigation.navigate('DeleteAccountStep2', formData);
      }
    } catch (validationError) {
      console.error(validationError);
      setError(translations.PasswordConfirmationModal.JsonPasswordError);
    }
  };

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
              handleTextChange={text => { setPassword(text); setError(''); }}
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
  );
};

export default ConfirmationModal;