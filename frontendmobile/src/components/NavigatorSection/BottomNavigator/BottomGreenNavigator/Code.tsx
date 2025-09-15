import React from 'react';
import {View, Platform, TouchableOpacity, Animated} from 'react-native';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';
import {
  useNavigation,
  NavigationProp,
  DrawerActions,
  ParamListBase,
} from '@react-navigation/native';

import ActivitiesNavbar from '../../ActivitiesNavigator/Code';
import {useActivityModal} from '../../../../contexts/ActivityModalContext';
import CopyActivityScreen from '../../../../pages/ActivityModule/DuplicateActivitySection/Code';
import CreateActivityScreen from '../../../../pages/ActivityModule/CreateActivitySection/Code';
import ActivityDetailsTabNavigator from '../../ActivityDetailsNavigator/Code';
import EditActivityScreen from '../../../../pages/ActivityModule/EditActivitySection/Code';
import EditProfileScreen from '../../../../pages/ProfileModule/EditProfileSection/EditProfileNavigator';

import MessageScreen from '../../../../pages/MessagesSection/InboxScreen/Code';

import MapsScreen from '../../../../pages/MapsSection/Code';
import MembersNavigator from '../../MembersNavigator/Code';
import NotificationsNavigator from '../../NotificationNavigator/Code';
import BurgerButton from '../../../ButtonSection/BurgerButton/Code';
import VectorsOnOff from '../../../../constants/VectorsOnOff/VectorsOnOff';
import Vectors from '../../../../constants/Vectors';
import Svg from 'react-native-svg';
import PrivateMessageScreen from '../../../../pages/MessagesSection/PrivateMessageScreen/Code';

// Import context
import {useError} from '../../../../contexts/ErrorContext';

// Import Styles
import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';

const getStyles = () => {
  if (Platform.OS === 'ios') {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

const Tab = createBottomTabNavigator();

const Stack = createStackNavigator();

const BottomNav: React.FC = () => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const {translations} = useSelector((state: RootState) => state.language);

  //GB, Here we retreive the real time and dynamic data shared between the tabBar onglet and their assignating pages
  //FR, Nous récupérons ici les données dynamiques et en temps réel partagées entre l'onglet tabBar et les pages qui lui sont affectées.

  // const {tabLiveContext} = useWebSocket();

  //GB, this constante define the fontsize style property for all the headers
  //FR, cette constante définit la propriété de style fontsize pour tous les en-têtes

  const HeaderFontSize = 25;

  //GB, Calculate the total number of unread notifications
  const totalNotificationCount = 0;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        //tabBarActiveTintColor: 'blue', // 🇫🇷 Couleur de l'onglet actif //🇬🇧 Color of the active tab.
        //tabBarInactiveTintColor: 'gray', // 🇫🇷 Couleur des onglets inactifs //🇬🇧 Color of the inactive tab.
        //tabBarStyle: [{ display: 'flex'}, null], // 🇫🇷 Styles supplémentaires pour tabBar //🇬🇧 Additional styles for tabBar.
        ...styles.screenOptionsStyles,
      }}
      initialRouteName="Calendar">
      <Tab.Screen
        name="Calendar"
        component={ActivitiesNavbar}
        options={{
          // title: translations.JsonBottomNav.JsonActivitiesTab,
          title: '',
          tabBarIcon: ({focused}) =>
            focused ? (
              <VectorsOnOff.IconCalendarOn />
            ) : (
              <VectorsOnOff.IconCalendarOff />
            ),
          headerTitle: translations.JsonTopNav.JsonFirstLine,
          headerStyle: {backgroundColor: '#59C09B'},
          headerTitleAlign: 'center',
          headerLeft: () => (
            <BurgerButton
              onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            />
          ),
          headerTitleStyle: {
            color: 'white',
            fontWeight: 'bold',
            fontSize: HeaderFontSize,
          },
          // ...styles.tabScreenOptions,
          headerShown: true,
        }}
      />
      <Tab.Screen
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
          headerLeft: () => (
            <BurgerButton
              onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            />
          ),
          headerTitleStyle: {
            color: 'white',
            fontWeight: 'bold',
            fontSize: HeaderFontSize,
          },
          // ...styles.tabScreenOptions,
          headerShown: true,
        }}
      />
      <Tab.Screen
        name="Maps"
        component={MapsScreen}
        options={{
          // title: translations.JsonBottomNav.JsonMapsTab,
          title: '',
          tabBarIcon: ({focused}) =>
            focused ? <VectorsOnOff.MapOn /> : <VectorsOnOff.MapOff />,
          headerTitle: translations.JsonTopNav.JsonFirstLineMaps,
          headerStyle: {backgroundColor: '#59C09B'},
          headerTitleAlign: 'center',
          headerLeft: () => (
            <BurgerButton
              onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            />
          ),
          headerTitleStyle: {
            color: 'white',
            fontWeight: 'bold',
            fontSize: HeaderFontSize,
          },
          // ...styles.tabScreenOptions,
          headerShown: true,
        }}
      />
      <Tab.Screen
        name="Notifications"
        component={NotificationsNavigator}
        options={{
          tabBarBadge:
            totalNotificationCount > 0 ? totalNotificationCount : undefined,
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
          tabBarIcon: ({focused}) =>
            focused ? <VectorsOnOff.BellOn /> : <VectorsOnOff.BellOff />,
          headerTitle: translations.JsonTopNav.JsonFirstLineNotifications,
          headerStyle: {backgroundColor: '#59C09B'},
          headerTitleAlign: 'center',
          headerLeft: () => (
            <BurgerButton
              onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            />
          ),
          headerTitleStyle: {
            color: 'white',
            fontWeight: 'bold',
            fontSize: HeaderFontSize,
          },
          // ...styles.tabScreenOptions,
          headerShown: true,
        }}
      />
      <Tab.Screen
        name="Message"
        component={MessageScreen}
        options={{
          // title: translations.JsonBottomNav.JsonMessagesTab,
          title: '',
          tabBarIcon: ({focused}) => (
            <View style={styles.tabBarIconContainer}>
              <View></View>
              {focused ? (
                <VectorsOnOff.MessengerOn />
              ) : (
                <VectorsOnOff.MessengerOff />
              )}
            </View>
          ),
          headerTitle: translations.JsonTopNav.JsonMessagesFirstLine,
          headerStyle: {backgroundColor: '#59C09B'},
          headerTitleAlign: 'center',
          headerLeft: () => (
            <BurgerButton
              onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            />
          ),
          headerTitleStyle: {
            color: 'white',
            fontSize: HeaderFontSize,
            fontWeight: 'bold',
          },
          // ...styles.tabScreenOptions,
          headerShown: true,
        }}
      />
    </Tab.Navigator>
  );
};

const headerLeftArrow = (navigation: NavigationProp<ParamListBase>) => (
  <TouchableOpacity onPress={() => navigation.goBack()}>
    <View style={{marginLeft: 15}}>
      <Vectors.LeftArrow />
    </View>
  </TouchableOpacity>
);

const headerRightMsg = (
  openActivityChatModal: boolean,
  setOpenActivityChatModal: (_arg0: boolean) => void,
) => (
  <>
    {openActivityChatModal ? (
      <View
        style={{
          marginRight: 15,
          width: 50,
          height: 50,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Vectors.NavbarChatColors style={{width: 50, height: 50}} />
      </View>
    ) : (
      <TouchableOpacity
        onPress={() => setOpenActivityChatModal(!openActivityChatModal)}>
        <View
          style={{
            marginRight: 15,
            width: 50,
            height: 50,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Vectors.NavbarBlackAndWhiteChat style={{width: 50, height: 50}} />
        </View>
      </TouchableOpacity>
    )}
  </>
);

const MainNavigation = () => {
  const {activityTopicTitle, author} = useSelector(
    (state: RootState) => state.activities,
  );
  const {activityModalOpen, setActivityModalOpen} = useActivityModal();
  const {error} = useError(); // Utiliser le contexte d'erreurs

  const defaultScreenOptions: {
    headerShown: boolean;
    headerStyle: {backgroundColor: string};
    headerTintColor: string;
    headerTitleStyle: {
      fontWeight:
        | 'bold'
        | Animated.AnimatedInterpolation<string | number>
        | 'normal'
        | '100'
        | '200'
        | '300'
        | '400'
        | '500'
        | '600'
        | '700'
        | '800'
        | '900'
        | undefined;
      fontSize: number;
    };
    headerTitleAlign: 'center' | 'left' | undefined;
  } = {
    headerShown: true,
    headerStyle: {backgroundColor: '#59C09B'},
    headerTintColor: 'white',
    headerTitleStyle: {fontWeight: 'bold', fontSize: 20},
    headerTitleAlign: 'center',
  };
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ActivitiesList"
        component={BottomNav}
        options={() => ({
          headerShown: false,
        })}
      />
      <Stack.Screen
        name="CopyActivity"
        component={CopyActivityScreen}
        options={({navigation}) => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(navigation),
        })}
      />
      <Stack.Screen
        name="CreateActivity"
        component={CreateActivityScreen}
        options={() => ({
          ...defaultScreenOptions,
        })}
      />
      <Stack.Screen
        name="Activity"
        component={ActivityDetailsTabNavigator}
        options={({navigation}) => ({
          title:
            author && author.firstName
              ? `${author.firstName.toUpperCase()} organize`
              : activityTopicTitle,
          ...defaultScreenOptions,
          headerLeft: () => (!error ? headerLeftArrow(navigation) : undefined),
          headerRight: () =>
            !error
              ? headerRightMsg(activityModalOpen, setActivityModalOpen)
              : undefined,
        })}
      />
      <Stack.Screen
        name="EditActivity"
        component={EditActivityScreen}
        options={({navigation}) => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(navigation),
        })}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={({navigation}) => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(navigation),
        })}
      />
      <Stack.Screen
        name="PrivateMessage"
        component={PrivateMessageScreen}
        options={({navigation}) => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(navigation),
        })}
      />
    </Stack.Navigator>
  );
};

export default Platform.OS === 'web' ? BottomNav : MainNavigation;
