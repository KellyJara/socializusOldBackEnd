// 🇫🇷 Ce modal sert à notifier l'utilisateur que la mise à jour de son profil a été effectuée avec succès.(FrameFigma041)(FrameFigma031)
// 🇬🇧 This modal is used to notify the user that their profile has been successfully updated.(FrameFigma041)(FrameFigma031)

import React, {useEffect} from 'react';
import {View, Text, Modal} from 'react-native';

import styles from './Styles/Web';

interface SuccesModalProps {
  modalVisible: boolean;
  setModalVisible: (_visible: boolean) => void;
  message?: string;
  action?: string;
}

const SuccesModal: React.FC<SuccesModalProps> = ({modalVisible, setModalVisible, message}) => {
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (modalVisible === true) {
      timer = setTimeout(() => {
        setModalVisible(false);
      }, 3000);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [modalVisible]);

  return (
    <Modal visible={modalVisible} transparent animationType="fade">
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalText}>{message}</Text>
        </View>
      </View>
    </Modal>
  );
};

export default SuccesModal;
