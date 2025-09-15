//GB, FrameFigma025A- private chat details (femme).jpg, Here we handle the message between users
//FR, FrameFigma025A- private chat details (femme).jpg , nous gérons ici les messages entre utilisateurs

import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import React, {useEffect, useRef, useState} from 'react';
import {Text, View, Pressable, TextInput, ScrollView, RefreshControl, /*Platform*/
useWindowDimensions} from 'react-native';

import Vectors from '../../../constants/Vectors';

import {ObjectIdString} from '../../../types/User/IUser';
import IUserBasics from '../../../types/User/IUserBasics';

// Import Styles
import StylesMobile from './Styles/StyleMobile';
import StylesTablet from './Styles/StyleTablet';
import StylesDesktop from './Styles/StyleDesktop';

const getStyles = () => {
  const {width} = useWindowDimensions();
  return width <= 425 ? StylesMobile : width > 425 && width <= 768 ? StylesTablet : StylesDesktop;
};

const PrivateMessageScreen = () => {
  const scrollView = useRef<ScrollView>(null);
  const styles = getStyles(); //GB, Here we get the styles
  //GB, Here we retreive the global states from  webProvider or redux
  //FR, Ici, nous récupérons les états global à partir de webProvider ou de redux

  //GB, Here we have the lacal variables and states settings
  //FR, Ici nous avons les definitions des variables et etats
  const [messageToSend, setMessageToSend] = useState<string>(''); //GB, Used to send one message
  const [refreshingMessageRequest, setRefreshingMessageRequest] = useState<boolean>(false); //GB, This one is used to refresh the user cache data
  const [onTheLine, _setOnTheLine] = useState<({_id: ObjectIdString} & IUserBasics)[]>([]); //GB, Check if the user is writting a message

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


  //GB, Here we check if any user is currently writting
  //FR, Nous vérifions ici si un utilisateur est en train d'écrire.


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
      <View style={styles.messagesContainer}>
        <ScrollView
          ref={scrollView}
          style={styles.scrollMessagesSection}
          contentContainerStyle={styles.scrollViewContentContainer}
          refreshControl={
            <RefreshControl colors={['#5ecc60']} tintColor={'#5ecc60'} refreshing={refreshingMessageRequest} onRefresh={() => onRefreshMessages()} />
          }
          onLayout={() => {
            scrollView.current?.scrollToEnd({animated: true});
          }}>
          <Text>Messages</Text>
        </ScrollView>
      </View>
      <View style={styles.footer}>
        <View style={styles.footerInputContainer}>
          <TextInput
            style={styles.footerInput}
            placeholder={translations.JsonActivityPages.JsonActivityScreen.JsonActivityChatScreen.JsonTypeMessagePlaceholder}
            value={messageToSend}
            onChangeText={text => {
              setMessageToSend(text);
            }}
          />
          <Pressable style={styles.footerAttachment}>
            <Vectors.Plus />
          </Pressable>
        </View>
        <Pressable
          onPress={() => {
            console.log("send message")
          }}>
          <View>
            <Vectors.SendMessage />
          </View>
        </Pressable>
      </View>
    </View>
  );
};

//GB, Here we export the core compoenent
//FR, Ici, nous verifions le

export default PrivateMessageScreen;
