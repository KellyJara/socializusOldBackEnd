//GB, FrameFigma025A- private chat details (femme).jpg, Here we handle the message between users
//FR, FrameFigma025A- private chat details (femme).jpg , nous gérons ici les messages entre utilisateurs

import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import React, {useEffect, useRef, useState} from 'react';
import {
  Text,
  View,
  Pressable,
  TextInput,
  ScrollView,
  RefreshControl,
  Platform,
} from 'react-native';

import Vectors from '../../../constants/Vectors';
import {ObjectIdString} from '../../../types/User/IUser';
import IUserBasics from '../../../types/User/IUserBasics';

import ChatNavigationHeader from '../../../components/MessageSection/PrivateChatNavigationHeader/Code';

// Import Styles

// import StylesWeb from "./Styles/Web";

import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';

const getStyles = () => {
  if (Platform.OS === 'ios') {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();


const PrivateMessageScreen = () => {
  //GB, here you have the ref mutable object
  //FR, Ici, vous avez l'objet mutable ref

  const scrollView = useRef<ScrollView>(null);
  //GB, Here we have the lacal variables and states settings
  //FR, Ici nous avons les definitions des variables et etats

  const [messageToSend, setMessageToSend] = useState<string>(''); //GB, Used to send one message
  const [refreshingMessageRequest, setRefreshingMessageRequest] =
    useState<boolean>(false); //GB, This one is used to refresh the user cache data
  const [onTheLine, _setOnTheLine] = useState<
    ({_id: ObjectIdString} & IUserBasics)[]
  >([]); //GB, Check if the user is writting a message

  // GB, Here, we initialize the translation
  // FR, Ici, nous initialisons la traduction
  const {translations} = useSelector((state: RootState) => state.language);


  //GB, Here we signal a refresh request for updating the user message cache when the user overscrolls  toward the top the current display messages list
  //FR, Nous signalons ici une demande de rafraîchissement pour mettre à jour le cache des messages de l'utilisateur lorsque l'utilisateur fait défiler vers le haut la liste des messages affichés.

  const onRefreshMessages = () => {
    setRefreshingMessageRequest(true);
    setTimeout(() => {
      setRefreshingMessageRequest(false);
    }, 2000);
  };

  //GB, Here we finally request the following previous messages from the first item of userCacheMessage to a limit number
  //FR, Ici, nous demandons finalement les messages précédents suivants à partir du premier élément de userCacheMessage jusqu'à un nombre limite

  useEffect(() => {
    console.log('Refreshing message');
  }, [refreshingMessageRequest]);

  //GB, here we scroll to the end of the components each time a new messages or a writting users are rendered

  useEffect(() => {
    if (scrollView.current) {
      scrollView.current.scrollToEnd({animated: true});
    }
  }, [onTheLine]);

  //GB, Here we have the render
  //FR, Voici le rendu

  return (
    <View style={styles.main}>
      <View style={styles.headerStyle}>
        <ChatNavigationHeader />
      </View>
      <View style={styles.messagesContainer}>
        <ScrollView
          ref={scrollView}
          style={styles.scrollMessagesSection}
          contentContainerStyle={styles.scrollViewContentContainer}
          refreshControl={
            <RefreshControl
              colors={['#5ecc60']}
              tintColor={'#5ecc60'}
              refreshing={refreshingMessageRequest}
              onRefresh={() => onRefreshMessages()}
            />
          }
          onLayout={() => {
            scrollView.current?.scrollToEnd({animated: true});
          }}>
          <Text>Messages</Text>
        </ScrollView>
      </View>
      <View style={styles.footer}>
        <TextInput
          style={styles.footerInput}
          placeholder={
            translations.JsonActivityPages.JsonActivityScreen
              .JsonActivityChatScreen.JsonTypeMessagePlaceholder
          }
          value={messageToSend}
          onChangeText={text => {
            setMessageToSend(text);
          }}
        />
        <Pressable
          style={styles.footerSend}
          onPress={() => console.log('Send Message')}>
          <View>
            <Vectors.SendMessage />
          </View>
        </Pressable>
      </View>
    </View>
  );
};

export default PrivateMessageScreen;
