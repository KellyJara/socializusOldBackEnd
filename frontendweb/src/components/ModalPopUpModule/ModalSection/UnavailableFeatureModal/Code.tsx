import React from 'react';
import { NavigationProp, ParamListBase, useNavigation } from "@react-navigation/native";
import {
  Modal,
  View,
  Text,
  TouchableWithoutFeedback,
  Pressable
} from 'react-native';
import MyButtonPress from '../../../ButtonSection/PressButton/Code';

import styles from './Styles/Web';


interface Props {
  visible: boolean;
  onClose: () => void;
}

const UnavailableFeatureModal: React.FC<Props> = ({ visible, onClose }) => {
    const navigation = useNavigation<NavigationProp<ParamListBase>>();

    const handleCloseAndRedirect = () => {
        onClose();
        navigation.navigate('CalendarResponsive');
    };

    return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modal}>
              <Pressable style={styles.closeIcon} onPress={onClose}>
                X
              </Pressable>
              <Text style={styles.message}>
              {"Nous sommes une organisation à but non lucratif, tout est gratuit mais cette option n'est pas encore disponible... C'est pour bientôt 😊."}
              </Text>
              <View style={styles.modalButtons}>
                <MyButtonPress
                  text="Okay"
                  txtCol="white"
                  txtS={20}
                  txtFW="700"
                  w={113}
                  h={35}
                  bgC="#59C09B"
                  br={11}
                  cb={handleCloseAndRedirect}
                />
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default UnavailableFeatureModal;
