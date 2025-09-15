// NotificationsMembersScreen.tsx
import React from 'react';
import MemberNumberSvg from '../../../../../frontendmobile/src/assets/Vectors/Profiles/MemberNumber.svg';

import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import {
  ScrollView, View, Text, Image, SafeAreaView, useWindowDimensions } from 'react-native';

// Styles selon plateforme

import StyleDesktop from "./Styles/StyleDesktop";
import StyleMobile from "./Styles/StyleMobile"; 
import StyleTablet from "./Styles/StyleTablet";


type Notification = {
  id: string;
  type: 'likeComment' | 'likeProfile' | 'profileView';
  users: string[];
  message?: string;
  time: string;
  avatar: any;
};



const todayNotifications: Notification[] = [
  {
    id: '1',
    type: 'likeComment',
    users: ['Arnaud L.'],
    message: 'Super j’ai hate de vous voir tous',
    time: '6h',
    avatar: MemberNumberSvg,
  },
  {
    id: '2',
    type: 'likeProfile',
    users: ['Arnaud L.'],
    time: '6h',
    avatar: MemberNumberSvg,
  },
  {
    id: '3',
    type: 'profileView',
    users: ['Marie B.', 'Jules S.'],
    time: '9h',
    avatar: MemberNumberSvg,
  },
];

const weekNotifications: Notification[] = Array(5).fill(null).map((_, i) => ({
  id: `${i + 4}`,
  type: 'profileView',
  users: ['Marie B.', 'Jules S.'],
  time: '9h',
  avatar: MemberNumberSvg,
}));

const NotificationItem = ({ notification }: { notification: Notification }) => {
  const { type, users, message, time, avatar } = notification;
          const { width } = useWindowDimensions();
        const isMobile = width <= 468; // Define mobile breakpoint
        const isTablet = width >= 468 && width < 1024;   

let styles;
      if (isMobile) {
        styles = StyleMobile;
      } else if (isTablet) {
        styles = StyleTablet; // Applique les styles de la tablette
      } else {
        styles = StyleDesktop; // Applique les styles du desktop par défaut
      }

  const getText = () => {
    switch (type) {
      case 'likeComment':
        return `${users[0]} liked your comment : ${message}`;
      case 'likeProfile':
        return `${users[0]} liked your profile picture`;
      case 'profileView':
        return `${users[0]} and ${users[1]} viewed your profile`;
      default:
        return '';
    }
  };

  return (
    <View style={[styles.notificationContainer, (type === 'likeComment' || type === 'likeProfile') && styles.highlight]}>
      <Image source={avatar} style={styles.avatar} />
      <View style={styles.textContent}>
        <Text style={styles.notificationText}>
          <Text style={styles.bold}>{users[0]}</Text>
          {type === 'profileView' && users.length > 1 && (
            <Text> and <Text style={styles.bold}>{users[1]}</Text></Text>
          )}
          <Text> {getText().replace(users[0], '').replace(users[1] ?? '', '')}</Text>
        </Text>
        <Text style={styles.time}>{time}</Text>
      </View>
    </View>
  );
};

const NotificationsMembersScreen = () => {
   const { translations } = useSelector((state: RootState) => state.language);   

        const { width } = useWindowDimensions();
        const isMobile = width <= 468; // Define mobile breakpoint
        const isTablet = width >= 468 && width < 1024;   

    let styles;
      if (isMobile) {
        styles = StyleMobile;
      } else if (isTablet) {
        styles = StyleTablet; // Applique les styles de la tablette
      } else {
        styles = StyleDesktop; // Applique les styles du desktop par défaut
      }
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.sectionTitle}>{translations.JsonNotificationsUser.JsonToday}</Text>
        {todayNotifications.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} />
        ))}

        <Text style={styles.sectionTitle}>{translations.JsonNotificationsUser.JsonLastSevenDays}</Text>
        {weekNotifications.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationsMembersScreen;
