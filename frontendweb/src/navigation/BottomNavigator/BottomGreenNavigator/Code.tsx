import React from 'react';
import {View} from 'react-native';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useNavigation, NavigationProp, DrawerActions, ParamListBase} from '@react-navigation/native';

import ActivitiesNavbar from '../../ActivitiesNavigator/Code';

import MessageScreen from '../../../pages/MessagesSection/ResponsiveMessages/Code';

import MapsScreen from '../../../pages/MapsSection/Code';
import MembersNavigator from '../../../pages/MembersSection/MembersResponsive/Code';
import NotificationsNavigator from '../../../pages/NotificationsSection/NotificationsNavigator';
import BurgerButton from '../../../components/ButtonSection/BurgerButton/Code';
import VectorsOnOff from '../../../constants/VectorsOnOff/VectorsOnOff';
import Svg from 'react-native-svg';

// Import Styles
import styles from './Styles/Web';

const BottomTab = createBottomTabNavigator();

const BottomTabNavigator: React.FC = () => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const {translations} = useSelector((state: RootState) => state.language);

  //GB, Here we retreive the real time and dynamic data shared between the tabBar onglet and their assignating pages
  //FR, Nous récupérons ici les données dynamiques et en temps réel partagées entre l'onglet tabBar et les pages qui lui sont affectées.

  //GB, this constante define the fontsize style property for all the headers
  //FR, cette constante définit la propriété de style fontsize pour tous les en-têtes

  const HeaderFontSize = 25;

  //GB, Calculate the total number of unread notifications
  const totalNotificationCount = 0;
  return (
    <BottomTab.Navigator
      screenOptions={{
        headerShown: false,
        //tabBarActiveTintColor: 'blue', // 🇫🇷 Couleur de l'onglet actif //🇬🇧 Color of the active tab.
        //tabBarInactiveTintColor: 'gray', // 🇫🇷 Couleur des onglets inactifs //🇬🇧 Color of the inactive tab.
        //tabBarStyle: [{ display: 'flex'}, null], // 🇫🇷 Styles supplémentaires pour tabBar //🇬🇧 Additional styles for tabBar.
        ...styles.screenOptionsStyles,
      }}
      initialRouteName="CalendarResponsive">
      <BottomTab.Screen
        name="Calendar"
        component={ActivitiesNavbar}
        options={{
          // title: translations.JsonBottomNav.JsonActivitiesTab,
          title: '',
          tabBarIcon: ({focused}) => (focused ? <VectorsOnOff.IconCalendarOn /> : <VectorsOnOff.IconCalendarOff />),
          headerTitle: translations.JsonTopNav.JsonFirstLine,
          headerStyle: {backgroundColor: '#59C09B'},
          headerTitleAlign: 'center',
          headerLeft: () => <BurgerButton onPress={() => navigation.dispatch(DrawerActions.openDrawer())} />,
          headerTitleStyle: {
            color: 'white',
            fontWeight: 'bold',
            fontSize: HeaderFontSize,
          },
          // ...styles.tabScreenOptions,
          headerShown: true,
        }}
      />
      <BottomTab.Screen
        name="Members"
        component={MembersNavigator}
        options={{
          // title: translations.JsonBottomNav.JsonMembersTab,
          title: '',
          tabBarIcon: ({focused}) =>
            focused ? (
              <Svg width={44} height={44}>
                <VectorsOnOff.IconMembersOn />
              </Svg>
            ) : (
              <Svg width={44} height={44}>
                <VectorsOnOff.IconMembersOff />
              </Svg>
            ),
          headerTitle: translations.JsonTopNav.JsonMembersFirstLine,
          headerStyle: {backgroundColor: '#59C09B'},
          headerTitleAlign: 'center',
          headerLeft: () => <BurgerButton onPress={() => navigation.dispatch(DrawerActions.openDrawer())} />,
          headerTitleStyle: {
            color: 'white',
            fontWeight: 'bold',
            fontSize: HeaderFontSize,
          },
          // ...styles.tabScreenOptions,
          headerShown: true,
        }}
      />
      <BottomTab.Screen
        name="Maps"
        component={MapsScreen}
        options={{
          // title: translations.JsonBottomNav.JsonMapsTab,
          title: '',
          tabBarIcon: ({focused}) => (focused ? <VectorsOnOff.MapOn /> : <VectorsOnOff.MapOff />),
          headerTitle: translations.JsonTopNav.JsonFirstLineMaps,
          headerStyle: {backgroundColor: '#59C09B'},
          headerTitleAlign: 'center',
          headerLeft: () => <BurgerButton onPress={() => navigation.dispatch(DrawerActions.openDrawer())} />,
          headerTitleStyle: {
            color: 'white',
            fontWeight: 'bold',
            fontSize: HeaderFontSize,
          },
          // ...styles.tabScreenOptions,
          headerShown: true,
        }}
      />
      <BottomTab.Screen
        name="Notifications"
        component={NotificationsNavigator}
        options={{
          tabBarBadge: totalNotificationCount > 0 ? totalNotificationCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: '#FFF510',
            color: 'black',
            fontSize: 10,
            minWidth: 20,
            height: 20,
            textAlign: 'center',
            borderRadius: 15,
            paddingTop: 2,
          },
          // title: translations.JsonBottomNav.JsonNotificationsTab,
          title: '',
          tabBarIcon: ({focused}) => (focused ? <VectorsOnOff.BellOn /> : <VectorsOnOff.BellOff />),
          headerTitle: translations.JsonTopNav.JsonFirstLineNotifications,
          headerStyle: {backgroundColor: '#59C09B'},
          headerTitleAlign: 'center',
          headerLeft: () => <BurgerButton onPress={() => navigation.dispatch(DrawerActions.openDrawer())} />,
          headerTitleStyle: {
            color: 'white',
            fontWeight: 'bold',
            fontSize: HeaderFontSize,
          },
          // ...styles.tabScreenOptions,
          headerShown: true,
        }}
      />
      <BottomTab.Screen
        name="Message"
        component={MessageScreen}
        options={{
          // title: translations.JsonBottomNav.JsonMessagesTab,
          title: '',
          tabBarIcon: ({focused}) => (
            <View style={styles.tabBarIconContainer}>{focused ? <VectorsOnOff.MessengerOn /> : <VectorsOnOff.MessengerOff />}</View>
          ),
          headerTitle: translations.JsonTopNav.JsonMessagesFirstLine,
          headerStyle: {backgroundColor: '#59C09B'},
          headerTitleAlign: 'center',
          headerLeft: () => <BurgerButton onPress={() => navigation.dispatch(DrawerActions.openDrawer())} />,
          headerTitleStyle: {
            color: 'white',
            fontSize: HeaderFontSize,
            fontWeight: 'bold',
          },
          // ...styles.tabScreenOptions,
          headerShown: true,
        }}
      />
    </BottomTab.Navigator>
  );
};

export default BottomTabNavigator;
