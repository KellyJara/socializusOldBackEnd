import React from 'react';
import {Image, Text, TouchableOpacity, View, Platform} from 'react-native';

import RightArrow from '../../../constants/Vectors';

import {isSameDay} from '../../../utils/Functions/chat';

// import styles
import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';
import {NavigationProp, ParamListBase} from '@react-navigation/native';

const getStyles = () => {
  if (Platform.OS === 'ios') {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

//GB, Here we have the props that will be received by the curent composent
//FR, Voici les accessoires qui seront reçus par la composition actuelle

interface PreviewChatItemProps {
  navigation: NavigationProp<ParamListBase>;
}

const PreviewChatItem: React.FC<PreviewChatItemProps> = ({
  navigation,
}) => {
  //GB, Here we tranform the date of the last message into a Date object
  //FR,  Ici, nous transformons la date du dernier message en un objet Date.

  const lastMessageTimestampToDateTime = new Date(Date.now());

  return (
    <TouchableOpacity
      style={styles.conversationItem}
      onPress={() => {
        navigation.navigate('PrivateMessage');
      }}>
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri: '',
          }}
          style={styles.image}
        />
      </View>
      <View style={styles.textAndActionsSection}>
        <View style={styles.textSection}>
          <Text style={styles.name}>Chat Title</Text>
          <Text style={styles.lastMessage}>Chat Content</Text>
        </View>

        <View style={styles.actionSection}>
          <View>
            <Text style={styles.formattedDate}>
              {
                //FR, afficher les dates formatées selon la date d'aujourd'hui
                //GB, display the dates formatted based on the date of today
                isSameDay(lastMessageTimestampToDateTime, new Date())
                  ? `${lastMessageTimestampToDateTime.getHours()}:${lastMessageTimestampToDateTime.getMinutes()}`
                  : `${lastMessageTimestampToDateTime.getDay()}/${lastMessageTimestampToDateTime
                      .getFullYear()
                      .toString()
                      .slice(-2)}`
              }
            </Text>
          </View>

          <View style={styles.arrow}>
            <RightArrow.GreenRightArrow
              styles={styles.rigthArrow}
              width={30}
              height={30}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default PreviewChatItem;
