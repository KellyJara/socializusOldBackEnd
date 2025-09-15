// 🇫🇷 Carte de notification qui affiche les informations lorsqu'une activité est likée. Elle permet de marquer la notification comme lue ou non lue et d'afficher l'heure du like. (FrameFigma041)
// 🇬🇧 Notification card displaying information when an activity is liked. It allows marking the notification as read or unread and shows the like time. (FrameFigma041)


import React from 'react';
import { TouchableOpacity, Text, View, Platform } from 'react-native';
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


interface ActivitiesLikeNotificationCardProps {
  notificationId: string;
  likerUserName: string;
  activityTitle: string;
  likedAt: string;
  isRead: boolean;
  onRead: (_id: string) => Promise<void>;
  onUnread: (_id: string) => Promise<void>;
  isMute: boolean;
}

const ActivitiesLikeNotificationCard: React.FC<ActivitiesLikeNotificationCardProps> = ({
    notificationId,
    likerUserName,
    activityTitle,
    likedAt,
    isRead,
    onRead,
    onUnread,
    isMute,
  }) => {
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
  const { translations } = useSelector((state: RootState) => state.language);
  const t = translations.JsonNotificationsCar
  
  return (
      <TouchableOpacity style={[styles.card, isRead ? styles.pressedCard : styles.unpressedCard]} onPress={handlePress}>
        {isMute ? (
            <Vectors.NotificationsBellMute style={styles.NotificationsVectors} />
        ) : isRead ? (
            <Vectors.NotificationsBellOn style={styles.NotificationsVectors} />
        ) : (
            <Vectors.NotificationsBellRinging style={styles.NotificationsVectors} />
        )}
        <View style={styles.textContainer}>
          <Text style={styles.text}>
            {likerUserName} {t.Json} &quot;{activityTitle}&quot;.
          </Text>
          <View style={styles.clockContainer}>
            <Vectors.NotificationsClock style={styles.NotificationsVectors} />
            <Text style={styles.textClock}>{format(new Date(likedAt), ' dd/MM/yyyy  p')}</Text>
          </View>
        </View>
      </TouchableOpacity>
  );
};


export default ActivitiesLikeNotificationCard;
