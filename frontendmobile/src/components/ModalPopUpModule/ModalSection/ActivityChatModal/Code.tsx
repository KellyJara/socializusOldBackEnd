// Import Modules
import React, { useState, ChangeEvent } from 'react';
import { Modal, View, Platform, Pressable, Text, TextInput, Alert  } from 'react-native';
import MyButtonPress from '../../../ButtonSection/PressButton/Code';

// Import Vectors (icons)
import { Vectors } from "../../../../constants/Vectors";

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

interface ActivityChatModalProps {
  action: () => void;
  setModalVisible: (_visible: boolean) => void;
  visible?: boolean;
  onClose?: () => void;
}

const ActivityChatModal: React.FC<ActivityChatModalProps> = ({ action, setModalVisible, visible, onClose }) => {
  const [messageToAllParticipants, setMessageToAllParticipants] = useState('');
  const [groupMessage, setGroupMessage] = useState('');
  const [chatWithWho, setChatWithWho] = useState('Comments');

  const handleBottomTextChange = (text: string) => {
    setGroupMessage(text);
  };

  const handleTextChange = (text: string) => {
    setMessageToAllParticipants(text);
  };

  const handleSelectChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setChatWithWho(event.target.value);
  };

  const isValidLength = (message: string) => {
    return message.length > 19;
  };

  const getAlertEmoji = () => {
    Alert.alert('Choose your emoji');
  };

  const getAlertPlus = () => {
    Alert.alert('Plus');
  };

  const getAlertFile = () => {
    Alert.alert('Add a file');
  };

  const getAlertSend = () => {
    Alert.alert('Message sent');
  };

  const getAlertLength = () => {
    Alert.alert('N’oublie pas que tu écris à tous les participants, écris un peu plus pour être explicite 🙏 ou laisse simplement un commentaire 😉');
  };

  return (
      <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={onClose}>
        <View style={styles.container}>
          <View style={styles.containerUp}>
            <select id="chatWithWho" name="chatWithWho" style={styles.select} onChange={handleSelectChange}>
              <option value="Comments" style={styles.option}>Comments</option>
              <option value="PrivateChat" style={styles.option}>Private chat</option>
            </select>
            <Pressable>
              <Vectors.GeneralBlackAndWhitePoints width={30} height={30} />
            </Pressable>
          </View>
          {/* Elements du modal qui sont au milieu & donc interchangeables */}
          {chatWithWho === 'Comments' ? (
              <>
                <View style={styles.middleChat}>
                  {/* Espace où le chat est censé être configuré */}
                </View>
                <View style={styles.bottom}>
                  <View style={styles.bottomTextInputContainer}>
                    <Pressable onPress={getAlertEmoji}>
                      <Vectors.UsersInteractionBlackAndWhiteHappyOff color={'gray'} width={25} height={25} />
                    </Pressable>
                    <TextInput
                        style={styles.BottomTextInput}
                        onChangeText={handleBottomTextChange}
                        placeholder="Type a message..."
                        value={groupMessage}
                    />
                    <Pressable onPress={getAlertPlus}>
                      <Vectors.GeneralBlackAndWhiteSharpPlus color={'gray'} width={25} height={25} />
                    </Pressable>
                    <Pressable onPress={getAlertFile}>
                      <Vectors.GeneralBlackAndWhiteAttachment color={'gray'} width={25} height={25} />
                    </Pressable>
                  </View>
                  <Pressable onPress={getAlertSend}>
                    <Vectors.GeneralBlackAndWhiteSendPlane color={'white'} width={38} height={38} style={styles.send} />
                  </Pressable>
                </View>
              </>
          ) : (
              <>
                <View style={styles.modalTitleContainer}>
                  <Text style={styles.textOneChatModal}>Send a message to all participants?</Text>
                </View>
                <View style={styles.textInputContainer}>
                  <Text style={styles.textTwoChatModal}>This will send a message to all participants</Text>
                  <TextInput
                      multiline
                      numberOfLines={4}
                      maxLength={100}
                      style={styles.textInput}
                      onChangeText={handleTextChange}
                      placeholder="Ready for everything"
                      value={messageToAllParticipants}
                  />
                </View>
                <View style={styles.modalButtons}>
                  <MyButtonPress
                      text="Cancel" txtCol="#59C09B" txtS={20} txtFW={'700'}
                      w={190} h={50} bgC="white" br={11} b={1} bC="#59C09B"
                      cb={() => setModalVisible(false)}
                  />
                  <MyButtonPress
                      text="Confirm" txtCol="white" txtS={20} txtFW={'700'}
                      w={190} h={50}
                      bgC={isValidLength(messageToAllParticipants) ? '#59C09B' : 'gray'}
                      br={11}
                      cb={isValidLength(messageToAllParticipants) ? action : getAlertLength}
                  />
                </View>
              </>
          )}
        </View>
      </Modal>
  );
};

export default ActivityChatModal;
