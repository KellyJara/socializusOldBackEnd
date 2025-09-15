// une boîte de dialogue réutilisable (FrameFigma041,FrameFigma042,FrameFigma044,FrameFigma037A,FrameFigma038A,FrameFigma038B,FrameFigma039)
// A reusable dialog box (FrameFigma041,FrameFigma042,FrameFigma044,FrameFigma037A,FrameFigma038A,FrameFigma038B,FrameFigma039)
// Import Modules
import React, { ReactNode } from "react";
import { Modal as NativeModal, View, Pressable} from "react-native";

// Import Vectors
import { Vectors } from "../../../../constants/Vectors";

// Import Styles
import styles from "./Styles/Web";

// Define the prop types for the Modal component
interface ModalProps {
  modalVisible: boolean;
  onClose: () => void;
  children: ReactNode;
}

// La vraie modale
const Modal = ({ modalVisible, onClose, children }: ModalProps) => {
  return (
    <NativeModal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        {/* Close (X) Button */}
        <Pressable onPress={onClose} style={styles.close}>
          <Vectors.CloseSignGreen width={30} height={30} />
        </Pressable>
        {/* Internal Contents of Modal passed from other Components */}
        {children}
      </View>
    </NativeModal>
  );
};

export default Modal;
