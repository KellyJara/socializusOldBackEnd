import React from "react";
import { Modal, Text, View, Pressable, Platform } from 'react-native';
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/Store";

interface ActivityDateConfirmationModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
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



const ActivityDateConfirmationModal: React.FC<ActivityDateConfirmationModalProps> = ({ visible, onClose, onConfirm }) => {
  const { translations } = useSelector((state: RootState) => state.language);
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <View style={styles.modal}>
          <Pressable style={styles.close} onPress={onClose}>
            <Text style={styles.closeText}>X</Text>
          </Pressable>
          <View>
            <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonDateConfirmationModalMessage}</Text>
          </View>
          <View style={styles.btnContainer}>
            <Pressable style={styles.cancelButton} onPress={onClose}>
              <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonCancel}</Text>
            </Pressable>
            <Pressable style={styles.confirmButton} onPress={onConfirm}>
              <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonConfirmButton}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ActivityDateConfirmationModal;
