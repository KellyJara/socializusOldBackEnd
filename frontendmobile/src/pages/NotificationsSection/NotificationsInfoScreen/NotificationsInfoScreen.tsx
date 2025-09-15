
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';
import Vectors from '../../../constants/Vectors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationProp, ParamListBase, useNavigation } from "@react-navigation/native";

const getStyles = () => {
  if (Platform.OS === 'ios') return StylesIos;
  return StylesAndroid;
};

const NotificationsInfoScreen = () => {
  const styles = getStyles();
  const { translations } = useSelector((state: RootState) => state.language);
  // 🇫🇷 Navigation entre écrans
  // 🇬🇧 Navigation between screens
  const navigation: NavigationProp<ParamListBase> = useNavigation();

  const [notifications] = useState([
 
    {
      id: 1,
      text: "How was the latest event you attended? Leave a review to the event organizer",
      date: "04/06/2025",
      time: "13h",
      type: 'Rate-author', // pour noter l'auteur d'une activité
    },
    {
      id: 2,
      text: "Mark the people who attended your event! You highlight their ngagement and help grow their network on the app",
      date: "04/06/2025",
      time: "15h",
      type: 'Attended', // pour notifier les présent à une acctivité
    },
  ]);


 return (
  <ScrollView style={styles.container}>
    {/* En-tête avec la croix */}
    <Text style={styles.sectionTitle}>{translations.JsonNotificationsScreen.JsonInfoScreen.JsonHi}</Text> 

    {/* Liste des notifications */}
    {notifications.map((notif, index) => (
      <View
        key={notif.id}
        style={[
          styles.notificationCard,
          notif.type === 'info' ? styles.primaryCard : styles.defaultCard,
          index === 3 && styles.focusedCard,
        ]}
      >
        <View style={styles.row}>
          
          {/* Bloc pour type = rate-author */}
          {notif.type === 'Rate-author' && (
            <>
              <Vectors.NotificationsStar style={styles.bellIcon} />

              <View style={{ flex: 7, justifyContent: 'center' }}>
                <Text style={styles.notificationText}>{notif.text}</Text>
                <Text style={{ color: 'gray', fontSize: 16, marginTop: 4 }}>{notif.time}</Text>
              </View>

              <View style={{ flex: 3, alignItems: 'flex-end', justifyContent: 'center' }}>
                <TouchableOpacity
                  onPress={async () => {
                    try {
                      await AsyncStorage.setItem('showInteraction2', 'true');
                      await AsyncStorage.setItem('showScreenInteraction2', 'Rate-author');
                       navigation.reset({
                      index: 0,
                      routes: [{ name: 'Notifications' }],
                    });
                    } catch (error) {
                      console.error('❌ Erreur lors de la sauvegarde dans AsyncStorage', error);
                    }
                  }}
                >
                  <Vectors.NotificationsRightArrow style={styles.bellIcon} />
                </TouchableOpacity>
              </View>
            </>
          )}

          {/* Bloc pour type = Attended */}
          {notif.type === 'Attended' && (
            <>
              <Vectors.NotificationsCheck style={styles.bellIcon} />

              <View style={{ flex: 7, justifyContent: 'center' }}>
                <Text style={styles.notificationText}>{notif.text}</Text>
                <Text style={{ color: 'gray', fontSize: 16, marginTop: 4 }}>{notif.time}</Text>
              </View>

              <View style={{ flex: 3, alignItems: 'flex-end', justifyContent: 'center' }}>
                <TouchableOpacity
                  onPress={async () => {
                    try {
                      await AsyncStorage.setItem('showInteraction2', 'true');
                      await AsyncStorage.setItem('showScreenInteraction2', 'Attended');
                       navigation.reset({
                      index: 0,
                      routes: [{ name: 'Notifications' }],
                    });
                    } catch (error) {
                      console.error('❌ Erreur lors de la sauvegarde dans AsyncStorage', error);
                    }
                  }}
                >
                  <Vectors.NotificationsRightArrow style={styles.bellIcon} />
                </TouchableOpacity>
              </View>
            </>
          )}

        </View>
      </View>
    ))}

    <Text style={styles.sectionTitle}>Last 7 days</Text>
  </ScrollView>
);

};

export default NotificationsInfoScreen;
