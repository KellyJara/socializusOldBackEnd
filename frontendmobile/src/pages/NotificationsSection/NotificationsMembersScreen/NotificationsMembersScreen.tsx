// FR Page des notifications concernant les membres #FrameFigma024B
// EN Members notifications page #FrameFigma024B
import React from 'react';
import {
  ScrollView, View, Text, Image, Platform, SafeAreaView } from 'react-native';
import MemberNumber from '../../../assets/Vectors/Profiles/MemberNumber.svg';

// Styles selon plateforme
import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';

const getStyles = () => {
  if (Platform.OS === 'ios') return StylesIos;
  return StylesAndroid;
};


type Notification = {
  id: string;
  type: 'likeComment' | 'likeProfile' | 'profileView';
  users: string[];
  message?: string;
  time: string;
  avatar: (typeof MemberNumber);
};

const styles = getStyles();

const todayNotifications: Notification[] = [
  {
    id: '1',
    type: 'likeComment',
    users: ['Arnaud L.'],
    message: 'Super j’ai hate de vous voir tous',
    time: '6h',
    avatar:{MemberNumber},
  },
  {
    id: '2',
    type: 'likeProfile',
    users: ['Arnaud L.'],
    time: '6h',
    avatar:{MemberNumber},
  },
  {
    id: '3',
    type: 'profileView',
    users: ['Marie B.', 'Jules S.'],
    time: '9h',
    avatar: {MemberNumber},
  },
];

const weekNotifications: Notification[] = Array(5).fill(null).map((_, i) => ({
  id: `${i + 4}`,
  type: 'profileView',
  users: ['Marie B.', 'Jules S.'],
  time: '9h',
  avatar: {MemberNumber},
}));

const NotificationItem = ({ notification }: { notification: Notification }) => {
  const { type, users, message, time, avatar } = notification;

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
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.sectionTitle}>Today</Text>
        {todayNotifications.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} />
        ))}

        <Text style={styles.sectionTitle}>Last 7 days</Text>
        {weekNotifications.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default NotificationsMembersScreen;
