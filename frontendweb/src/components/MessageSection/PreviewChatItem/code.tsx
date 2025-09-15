import React from 'react';

import {Image, Text, TouchableOpacity, View, useWindowDimensions} from 'react-native';

import RightArrow from '../../../constants/Vectors';

import {isSameDay} from '../../../utils/Functions/chat';

// import styles
import stylesDesktop from './Styles/StyleDesktop';
import stylesTablet from './Styles/StyleTablet';
import stylesMobile from './Styles/StyleMobile';


const PreviewChatItem: React.FC = () => {  
  //GB, Here we tranform the date of the last message into a Date object
  //FR,  Ici, nous transformons la date du dernier message en un objet Date.
  
  const lastMessageTimestampToDateTime = new Date();
  const {width} = useWindowDimensions();
  const isMobile = width <= 425;
  const isTablet = width <= 768 && !isMobile;
  const styles = isMobile ? stylesMobile : isTablet ? stylesTablet : stylesDesktop;


  return (
    <TouchableOpacity
      style={styles.conversationItem}
      onPress={() => {
        console.log("show chat")
      }}>
        <View style={styles.imageContainer}>
          <Image source={{uri: ''}} style={styles.image} />
        </View>
      <View style={styles.textAndActionsSection}>
        <View style={styles.textSection}>
          <Text style={styles.name} ellipsizeMode='tail' numberOfLines={2}>
            Receiver
          </Text>
          <Text style={styles.lastMessage} ellipsizeMode='tail' numberOfLines={1}>Message</Text>
        </View>

        <View style={styles.actionSection}>
          <View>
            <Text style={styles.formattedDate}>
              {
                //FR, afficher les dates formatées selon la date d'aujourd'hui
                //GB, display the dates formatted based on the date of today
                isSameDay(lastMessageTimestampToDateTime, new Date())
                  ? `${lastMessageTimestampToDateTime.getHours()}:${lastMessageTimestampToDateTime.getMinutes()}`
                  : `${lastMessageTimestampToDateTime.getDay()}/${lastMessageTimestampToDateTime.getFullYear().toString().slice(-2)}`
              }
            </Text>
          </View>

          <View style={styles.arrow}>
            <RightArrow.GreenRightArrow styles={styles.rigthArrow} width={30} height={30} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default PreviewChatItem;
