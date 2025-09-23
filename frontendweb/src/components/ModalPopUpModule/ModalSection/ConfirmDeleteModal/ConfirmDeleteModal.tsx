import React from "react";
import { Modal, Text, View, Pressable } from 'react-native';
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/Store";

interface ConfirmDeleteModalProps {
  visible: boolean;
  onClose: () => void;
  onDelete: () => void;
}

// Import Styles
import styles from "./Styles/Web";

const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({ visible, onClose, onDelete }) => {
  // const { translations } = useLanguage();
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
            <Text style={styles.textMsg}>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonDeleteConfirmation}</Text>
          </View>
          <View style={styles.btnContainer}>
            <Pressable style={styles.btnConfirm} onPress={onDelete} >
              <Text style={styles.textMsgConfirm}>{translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonConfirmButton}</Text>
            </Pressable>
            <Pressable style={styles.btnCancel} onPress={onClose}>
              <Text style={styles.textMsgCancel}>{translations.JsonActivityPages.JsonActivityScreen.JsonCancel}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ConfirmDeleteModal;
