import React from 'react';
import { Text, TouchableOpacity, View,  Platform } from 'react-native';
import Vectors from '../../../constants/Vectors';

//import des reduxs
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';


interface FriendAddedNotificationCardProps {
  friendName: string;
  friendId: string;
  isRead: boolean;
  onRead: (_id: string) => Promise<void>;
  onUnread: (_id: string) => Promise<void>;
  isMute: boolean;
}

// import styles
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

const FriendAddedNotificationCard: React.FC<FriendAddedNotificationCardProps> = ({ friendName, friendId, isRead, onRead, onUnread, isMute }) => {
const { translations } = useSelector((state: RootState) => state.language);
const t = translations.JsonFriendNotifications

  console.log('FriendAddedNotificationCard', friendName, friendId, isRead);

  const handlePress = async() => {
    if (isRead) {
      await onUnread(friendId);
    } else {
      await onRead(friendId);
    }
  };

  return (
      <TouchableOpacity style={[styles.card, isRead ? styles.pressedCard : styles.unpressedCard]} onPress={handlePress}>
        {isMute
            ? <Vectors.NotificationsBellMute style={styles.NotificationsVectors} />
            : isRead
                ? <Vectors.NotificationsBellOn style={styles.NotificationsVectors} />
                : <Vectors.NotificationsBellRinging style={styles.NotificationsVectors} />
        }
        <View style={styles.textContainer}>
          <Text style={styles.text}>{t.JsonFriendNotificationsParagraph1} {friendName}</Text>
        </View>
      </TouchableOpacity>
  );
};



export default FriendAddedNotificationCard;
