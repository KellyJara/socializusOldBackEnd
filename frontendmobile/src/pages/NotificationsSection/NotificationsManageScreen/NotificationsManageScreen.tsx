import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Platform } from 'react-native';

// Composant pour les boutons interrupteurs
import SwitchBtn from '../../../components/ButtonSection/SwitchButton/Code';

// Accès à l'état global Redux
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import {User} from '../../../redux/Features/Users/userTypes';


// Styles par plateforme

import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

// Icônes vectorielles
import Vectors from '../../../constants/Vectors';

// Fonction utilitaire qui retourne le style adapté à la plateforme
const getStyles = () => {
  if (Platform.OS === "ios") return StylesIos;
  return StylesAndroid;
};

// Composant principal pour gérer les notifications
// eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
const NotificationsManageScreen = ({ user }: { user: User }) => {
  const styles = getStyles(); // Application du style adapté à la plateforme
  const { translations : _translations} = useSelector((state: RootState) => state.language); // Traductions depuis Redux

  // État local pour stocker les préférences de notifications de l'utilisateur
  const [notificationsStateUser, setNotificationsStateUser] = useState<{ [key: string]: boolean }>({});

  // Chargement initial des paramètres de notification depuis l'API
  useEffect(() => {
    const fetchNotificationSettings = async () => {
      const settings = {};
      if (settings) {
        setNotificationsStateUser(settings);
      }
    };

    fetchNotificationSettings();
  }, []);

  // Structure des notifications (parent/enfant) à afficher
  const notificationsUser = [
    {
      key: 'UserNotification',
      label: 'User Notification',
      children: [
        { key: 'eventCommentsNotification', label: 'Discussion in your events', icon: 'Comment' },
        { key: 'likeProfile', label: 'Members who liked your profile', icon: 'Like' },
        { key: 'friendBirthday', label: "Friend's birthday", icon: 'Cake' },
        { key: 'visitorNotification', label: 'Visit on your profile', icon: 'Loop' },
        { key: 'friendRequest', label: 'Someone added you as a friend', icon: 'FriendAdd' },
      ]
    },
    {
      key: 'ActivityNotification',
      label: 'Activity Notification',
      children: [
        { key: 'activityLikeNotifications', label: 'Members who liked your activity', icon: 'Like' },
        { key: 'activityInMyCity', label: 'Activity nearby', icon: 'Localisation' },
        { key: 'activityByTopics', label: 'Activities that I love to do', icon: 'Info' },
        { key: 'organisersMetNotification', label: 'From organizer met as organizer', icon: 'UserNotification' },
        { key: 'cosminMeeting', label: 'Cosmin.R Meeting', icon: 'Calendar' },
        { key: 'caroleMeeting', label: 'Carole.J Meeting', icon: 'Calendar' },
        { key: 'organisersMetAsParticipant', label: 'From organizer met as participant', icon: 'UserNotification' },
        { key: 'remindMeMyActivities', label: 'Remind me my activities', icon: 'Reminder' },
      ]
    },
    {
      key: 'AppNotification',
      label: 'App Notification',
      children: [], // Pas encore de sous-notifications ici
    }
  ];

  // Dictionnaire des icônes pour les parents
  const parentIconMap: Record<string, React.ElementType> = {
    UserNotification: Vectors.NotificationUser,
    ActivityNotification: Vectors.NotificationCalendar,
    AppNotification: Vectors.NotificationSetting,
  };

  // Dictionnaire des icônes pour les enfants
  const childIconMap: Record<string, React.ElementType> = {
    Comment: Vectors.NotificationComment,
    Like: Vectors.NotificationLike,
    Cake: Vectors.NotificationCake,
    Loop: Vectors.NotificationLoop,
    FriendAdd: Vectors.NotificationFriendAdd,
    Localisation: Vectors.NotificationLocalisation,
    Info: Vectors.NotificationInfo,
    Reminder: Vectors.NotificationsClock,
    UserNotification: Vectors.NotificationUser,
  };

  // Gestion du changement d'état d'un switch (parent ou enfant)
  const handleSwitchChange = (key: string, newState: boolean) => {
    const newSettings = {
      ...notificationsStateUser,
      [key]: newState,
    };

    setNotificationsStateUser(newSettings); // Mise à jour locale

    // Mise à jour serveur
  };

  // Rendu de l'écran
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Here you can manage your notifications about :</Text>

      {/* Boucle sur chaque groupe de notifications */}
      {notificationsUser.map(({ key, label, children }) => {
        const isActive = notificationsStateUser[key]; // État du switch parent
        const Icon = parentIconMap[key]; // Icône associée

        return (
          <View key={key} style={styles.notificationContainer}>
            {/* Ligne principale avec le switch parent */}
            <View style={styles.headerRow}>
              {Icon && <Icon style={{ marginRight: '2%' }} />}
              <Text style={styles.TextParent}>{label}</Text>
              <SwitchBtn
                state={isActive}
                setState={(newState) => handleSwitchChange(key, newState)}
              />
            </View>

            {/* Affichage conditionnel des sous-notifications */}
            {isActive && children.map(({ key: childKey, label: childLabel, icon }) => {
              const ChildIcon = childIconMap[icon];
              return (
                <View key={childKey} style={styles.childRow}>
                  <View style={styles.childLabelRow}>
                    {ChildIcon && <ChildIcon style={{ marginRight: '2%' }} />}
                    <Text style={styles.TextChild}>{childLabel}</Text>
                  </View>
                  <SwitchBtn
                    state={notificationsStateUser[childKey]}
                    setState={(newState) => handleSwitchChange(childKey, newState)}
                  />
                </View>
              );
            })}
          </View>
        );
      })}
    </ScrollView>
  );
};

export default NotificationsManageScreen;
