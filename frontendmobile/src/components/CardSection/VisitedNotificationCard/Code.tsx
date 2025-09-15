// 🇫🇷 Composant de carte de notification lorsqu'un utilisateur visite le profil de l'utilisateur actuel.
// 🇬🇧 Notification card component when a user visits the current user's profile.


import React from 'react';
import { TouchableOpacity, Text, View, Platform } from 'react-native';
import Vectors from '../../../constants/Vectors';
import { format } from 'date-fns';

//import des reduxs
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';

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


interface VisitedNotificationCardProps {
  visitId: string;
  visitorUserName: string;
  visitedAt: string;
  isRead: boolean;
  onRead: (_id: string) => Promise<void>;
  onUnread: (_id: string) => Promise<void>;
  isMute: boolean;
}

const VisitedNotificationCard: React.FC<VisitedNotificationCardProps> = ({
    visitId,
    visitorUserName,
    visitedAt,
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
      await onUnread(visitId);
    } else {
      await onRead(visitId);
    }
  };
  const { translations } = useSelector((state: RootState) => state.language);
  const t = translations.JsonNotificationsCard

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
            {t.JsonNotificationsCardParagraph1} {visitorUserName} {t.JsonNotificationsCardParagraph2}
          </Text>
          <View style={styles.clockContainer}>
            <Vectors.NotificationsClock style={styles.NotificationsVectors} />
            <Text style={styles.textClock}>{format(new Date(visitedAt), ' dd/MM/yyyy  p')}</Text>
          </View>
        </View>
      </TouchableOpacity>
  );
};



export default VisitedNotificationCard;
