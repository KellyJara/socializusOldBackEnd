import React from 'react';
import { TouchableOpacity, Text, View,  Platform } from 'react-native';
import Vectors from '../../../constants/Vectors';
import { format } from 'date-fns';

//import des reduxs
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';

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

interface LikedNotificationCardProps {
  notificationId: string;
  likerUserName: string;
  likedAt: string;
  isRead: boolean;
  onRead: (_id: string) => Promise<void>;
  onUnread: (_id: string) => Promise<void>;
  isMute: boolean;
}

const LikedNotificationCard: React.FC<LikedNotificationCardProps> = ({ notificationId, likerUserName, likedAt, isRead, onRead, onUnread, isMute }) => {
  
  const { translations } = useSelector((state: RootState) => state.language);
  const t = translations.JsonNotificationsUser

  // Cette fonction est appelée lorsque l'utilisateur appuie sur la notification
  const handlePress = async () => {
    // Si la notification est déjà lue, on appelle onUnread pour la marquer comme non lue
    // Sinon, on appelle onRead pour la marquer comme lue
    if (isRead) {
      await onUnread(notificationId);
    } else {
      await onRead(notificationId);
    }
  };

  return (
      <TouchableOpacity style={[styles.card, isRead ? styles.pressedCard : styles.unpressedCard]} onPress={handlePress}>
        {isMute
            ? <Vectors.NotificationsBellMute />
            : isRead
                ? <Vectors.NotificationsBellOn />
                : <Vectors.NotificationsBellRinging style={styles.NotificationsVectors} />
        }
        <View style={styles.textContainer}>
          <Text style={styles.text}>
            {likerUserName} {t.JsonLikeNotification}
          </Text>
          <View style={styles.clockContainer}>
            <Vectors.NotificationsClock style={styles.NotificationsVectors} />
            <Text style={styles.textClock}>
              {format(new Date(likedAt), " dd/MM/yyyy  p")}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
  );
};



export default LikedNotificationCard;
