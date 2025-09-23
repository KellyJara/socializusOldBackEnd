import React, { useState } from 'react';
import { Modal, Text, View, Pressable, Platform } from 'react-native';

// Import Components
import SelectButtonWithIcon from '../../../ButtonSection/SelectWithIconButton/Code';
import { Step1InputScreen } from '../../AddFriendPopUpSection/Step1InputScreen/Code';

// Import Contexts

// Import Vectors
import { Vectors } from '../../../../constants/Vectors';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import {User} from '../../../../redux/Features/Users/userTypes';

// Define Props Interface
interface AddFriendModalProps {
  visible: boolean;
  onClose: () => void;
  currentUser : User;
}

// Define Button Interface
interface ButtonType {
  id: number;
  text: string;
  icon: React.JSX.Element;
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


// Component
const AddFriendModal: React.FC<AddFriendModalProps> = ({ visible, onClose, currentUser }) => {
  const [selectedButton, setSelectedButton] = useState<ButtonType | null>(null);
  const [buttonClicked, setButtonClicked] = useState(false);

  // const { translations } = useLanguage();
  const { translations } = useSelector((state: RootState) => state.language);
  const t = translations.JsonConfirmFriendshipPopup;

  const buttons: ButtonType[] = [
    { id: 1, text: 'Email', icon: <Vectors.ProfilesEmail /> },
    { id: 2, text: 'Member Number', icon: <Vectors.ProfilesMemberNumber /> },
  ];

  if (currentUser.preferences.useMyPhone) {
    buttons.push({ id: 3, text: 'Phone', icon: <Vectors.ProfilesPhone /> });
  }

  if (currentUser.preferences.useMyBirthday) {
    buttons.push({ id: 4, text: 'Birthday', icon: <Vectors.ProfilesBirthday /> });
  }

  if (currentUser.preferences.useMyLastName) {
    buttons.push({ id: 5, text: 'Last Name', icon: <Vectors.ProfilesLastName /> });
  }

  const handleButtonPress = (button: ButtonType) => {
    setSelectedButton(button);
  };

  const handleBack = () => {
    setSelectedButton(null);
    setButtonClicked(false);
  };

  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.container}>
        <View style={styles.modal}>
          {selectedButton && buttonClicked ? (
            <Step1InputScreen
              selectedButton={selectedButton}
              onBack={handleBack}
              currentUser={currentUser}
              onClose={onClose}
            />
          ) : (
            <>
              <Pressable style={styles.close} onPress={onClose}>
                <Vectors.CloseSignGreen style={styles.NotificationsVectors} />
              </Pressable>

              <View>
                <Text style={styles.modalTitle}>{t.JsonPopupConfirmFriendship}</Text>
              </View>

              <View style={styles.btnContainer}>
                {buttons.map(button => (
                  <View key={button.id} style={styles.buttonItem}>
                    <SelectButtonWithIcon
                      text={button.text}
                      icon={button.icon}
                      selected={selectedButton?.id === button.id}
                      onPress={() => handleButtonPress(button)}
                    />
                  </View>
                ))}
              </View>

              <View>
                <Pressable
                  style={[styles.confirmButton, { backgroundColor: selectedButton ? '#59C09B' : '#6f6f6f' }]}
                  onPress={() => setButtonClicked(true)}
                  disabled={!selectedButton}
                >
                  <Text>
                    {translations.JsonCreateProfilePages.JsonContinueButton}
                  </Text>
                  <Vectors.RightArrowWhite style={styles.NotificationsVectors} />
                </Pressable>
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default AddFriendModal;
