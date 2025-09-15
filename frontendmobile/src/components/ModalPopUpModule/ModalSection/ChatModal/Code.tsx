// 🇫🇷 Composant qui sert à afficher un chat en modal, gérer l'envoi de messages, l'historique et l'affichage des participants via WebSocket.(FrameFigma041)
// 🇬🇧 Component used to display a chat in a modal, manage message sending, history, and participant display via WebSocket. (FrameFigma041)

import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import React, {useEffect, useRef, useState} from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  TextInput,
  TouchableOpacity,
  View,
  TouchableWithoutFeedback,
  Platform,
} from 'react-native';

import Vectors from '../../../../constants/Vectors';
import Message from '../../../MessageSection/MessageBuddle/Code';

import ChatMenuModal from './ChatMenuModal/Code';

// Import Styles
import StylesWeb from './Styles/Web';
import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';

const getStyles = () => {
  if (Platform.OS === 'web') {
    return StylesWeb;
  } else if (Platform.OS === 'ios') {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

interface IChatModalProps {
  isVisible: boolean;
  closeModal: () => void;
}

//GB, The component below (ChatModal) is used to handle chat between users through a modal
//FR, Le composant ci-dessous (ChatModal) est utilisé pour gérer les discussions entre les utilisateurs par l'intermédiaire d'une fenêtre modale.

/*GB,
    @params
        isVisible:          This parameter define if the chat shoulb be make visible (in the interface/view) or not
        closeModal:         this is a callback that is executed every time the chat modal is close
        intialChatId:       This is a parameter that help to target a chat existing in the bdd that will be connected to the current component (ChatModal)
        participants:       This is the participant who are related to the chat associated (intialChatId). note that the current user is  considered as a participant himself. This parameter has many functions here. For example, If the chat does not exist in bdd this array will be used to create a new chat with the participants
        activityId:         You can give a undifined value if not necessary here. this parameter is used to search one chat related to one specific activity and then return it (the chat associated) to be used with the modal (ChatModal, currnt component)
*/

/*FR,
    @paramètres
        isVisible :          Ce paramètre définit si le chat doit être rendu visible (dans l'interface/la vue) ou non.
        closeModal :         il s'agit d'un callback qui est exécuté à chaque fois que la fenêtre modale du chat est fermée
        intialChatId :       Ce paramètre permet de cibler un chat existant dans la base de données qui sera connecté au composant actuel (ChatModal).
        participants :       Il s'agit des participants liés au chat associé (intialChatId). Ce paramètre a de nombreuses fonctions. Par exemple, si le chat n'existe pas dans bdd, ce tableau sera utilisé pour créer un nouveau chat avec les participants.
        activityId :         Ce paramètre est utilisé pour rechercher un chat lié à une activité spécifique et le retourner (le chat associé) pour être utilisé avec le modal (ChatModal, composant actuel).
*/

export default function ChatModal({
  isVisible,
  closeModal,
}: IChatModalProps) {
  const scrollViewRef = useRef<ScrollView>(null); //GB, A reference used to handle the scrolling

  //GB, Below we have the state of the input message
  //FR, Ci-dessous, nous avons l'état du message d'entrée

  const [messageInputContent, setMessageInputContent] = useState<string>('');

  //GB, Below, we have the varible that is used to store the messages sent during the session
  //FR, Ci-dessous, nous avons la variable qui est utilisée pour stocker les messages envoyés pendant la session

  const [isChatMenuVisible, setIsChatMenuVisible] = useState(false);

  // GB, Here, we initialize the translation
  // FR, Ici, nous initialisons la traduction
  const {translations} = useSelector((state: RootState) => state.language);

  useEffect(() => {
    if (isVisible) {

      const fetchData = async () => {
        console.log('Fetching chat data');
      };

      fetchData();
    }
    return;
  }, [isVisible]);

  //GB, Here we control the scroll behaviour each time the user received a message
  //FR, Ici nous controlons le comportement du scroll à chaque fois qu'un utilisateur reoir un message

  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({animated: true});
    }
  }, [scrollViewRef]);

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={closeModal}>
      <TouchableWithoutFeedback onPress={closeModal}>
        <View style={styles.modalContainer}>
          <TouchableWithoutFeedback>
            <View style={styles.modalView}>
              <View style={styles.header}>
                <View style={styles.dragIndicator} />
                <View style={styles.headerSettings}>
                  <TouchableOpacity
                    style={{padding: 15}}
                    onPress={() => setIsChatMenuVisible(true)}>
                    <View style={{width: 24, height: 24}}>
                      <Vectors.ThreeDotsVertiBlack />
                    </View>
                  </TouchableOpacity>
                  {isChatMenuVisible && (
                    <ChatMenuModal
                      onClose={() => setIsChatMenuVisible(false)}
                      isVisible={isChatMenuVisible}
                    />
                  )}
                </View>
              </View>
              <ScrollView style={styles.messagesContainer} ref={scrollViewRef}>
                <Message />
                <Message />
                <Message />
              </ScrollView>
              <View style={styles.footer}>
                <TextInput
                  style={styles.footerInput}
                  placeholder={
                    translations.JsonActivityPages.JsonActivityScreen
                      .JsonActivityChatScreen.JsonTypeMessagePlaceholder
                  }
                  value={messageInputContent}
                  onChangeText={setMessageInputContent}
                />
                <Pressable
                  style={styles.footerSend}
                  onPress={async () => {
                    //GB, this one sends a message to the specific room on the socket where the user is suscribed
                    //FR, cette fonction  envoie un message sur la room (salle) spécifique sur la socket où l'utilisateur est inscrit
                    try {
                      // Send Message
                    } catch (err) {
                      console.log(
                        'Something wrong happened while sending message, err',
                        (err as Error).message,
                      );
                    }
                  }}>
                  <View>
                    <Vectors.SendMessage />
                  </View>
                </Pressable>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}
