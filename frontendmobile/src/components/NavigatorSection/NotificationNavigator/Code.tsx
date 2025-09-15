//🇫🇷 un système de navigation par onglets(FrameFigma024A,024B,024C,024D)
//🇬🇧 that creates a tab navigation system (FrameFigma024A,024B,024C,024D)

import React, { useState, useCallback } from 'react';
import { Text, TouchableOpacity, View, /*Platform*/ } from 'react-native'; // Style à faire sur /Styles/Android.tsx et Styles/Ios.tsx
import { createMaterialTopTabNavigator, MaterialTopTabBarProps } from '@react-navigation/material-top-tabs';


import MembersScreen from '../../../pages/NotificationsSection/NotificationsMembersScreen/NotificationsMembersScreen';
import ManageScreen from '../../../pages/NotificationsSection/NotificationsManageScreen/NotificationsManageScreen';
import AppScreen from '../../../pages/NotificationsSection/NotificationsAppScreen/NotificationsAppScreen';

import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';

import InteractionsRateAuthorScreen from '../../../pages/NotificationsSection/NotificationsInteractionRateAuthorScreen/NotificationsInteractionRateAuthorScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import InfoScreen from '../../../pages/NotificationsSection/NotificationsInfoScreen/NotificationsInfoScreen';

// Import Styles
//import StylesAndroid from "./Styles/Android";
//import StylesIos from "./Styles/Ios";

type CustomTabBarPropsType = MaterialTopTabBarProps;

const Tab = createMaterialTopTabNavigator();

// Style à faire sur /Styles/Android.tsx et Styles/Ios.tsx
/*const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};

const styles = getStyles(); */

const CustomTabBar = ({ state, descriptors, navigation }: CustomTabBarPropsType) => {
  
 
  return (
    <View style={{ flexDirection: 'row', backgroundColor: '#000' }}>
      {state.routes.map((route: { key: string | number; name: string; }, index: number) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel !== undefined ? options.tabBarLabel : options.title !== undefined ? options.title : route.name;

        const isFocused = state.index === index;
        

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key.toString(),
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={index}
            onPress={onPress}
            style={{
              flex: 1,
              alignItems: 'center',
              padding: 16,
              backgroundColor: isFocused ? '#59C09B' : 'gray', // Couleur de fond basée sur l'état
            }}>
            <Text style={{ color: isFocused ? 'gray' : 'white' }}>{label as string}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const TabNavigator = () => {
  // Utilisation du contexte User
  const { user, allUsers: _allUsers } = useSelector((state: RootState) => state.user);
  const { translations } = useSelector((state: RootState) => state.language);

  const [showInteraction2, setShowInteraction2] = useState(false);
  const [screenInteraction2, setScreenInteraction2] = useState('');
  


  useFocusEffect(
  useCallback(() => {
    const fetchData = async () => {
      try {
        const value = await AsyncStorage.getItem('showInteraction2');
        const screenValue = await AsyncStorage.getItem('showScreenInteraction2');
        const show = value === 'true';
        const screen = screenValue || '';
        setShowInteraction2(show);
        setScreenInteraction2(screen);

      } catch (e) {
        console.error(e);
      }
    };

    fetchData();
  }, []) 
);

 return (
  <>
    {showInteraction2 ? (
      <Tab.Navigator tabBar={props => <CustomTabBar {...props} />}>
        {screenInteraction2 === 'Rate-author' && (
          <Tab.Screen
            name="Rate-author"
            options={{ tabBarLabel: 'Interaction' }}
          >
            {_props => <InteractionsRateAuthorScreen />}
          </Tab.Screen>
        )}

        {screenInteraction2 === 'Attended' && (
          <Tab.Screen
            name="Attended"
            options={{ tabBarLabel: 'Interaction' }}
          >
            {_props => <AppScreen />}
          </Tab.Screen>
        )}

      </Tab.Navigator>
    ) : (
      <Tab.Navigator tabBar={props => <CustomTabBar {...props} />}>
        <Tab.Screen
          name="App"
          options={{ tabBarLabel: translations.JsonTopNav.JsonNotificationsSecondLineInfo }}
        >
          {_props => <InfoScreen />}
        </Tab.Screen>
        <Tab.Screen
          name="Members"
          options={{ tabBarLabel: translations.JsonTopNav.JsonNotificationsSecondLineInteraction }}
        >
          {_props => <MembersScreen />}
        </Tab.Screen>
        <Tab.Screen
          name="Manage"
          options={{ tabBarLabel: translations.JsonTopNav.JsonNotificationsSecondLineManage }}
        >
          {props => <ManageScreen {...props} user={user} />}
        </Tab.Screen>
      </Tab.Navigator>
    )}
  </>
);

  
};

export default TabNavigator;
