import React, { useState, useCallback } from 'react'; // Added useState back
import { Text, TouchableOpacity, View, useWindowDimensions, ScrollView } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'; // Re-import createMaterialTopTabNavigator for mobile

// Imports for the notification screens
import MembersScreen from './NotificationsMembersScreen/NotificationsMembersScreen';
import ManageScreen from './NotificationsManageScreen/NotificationsManageScreen';
import InfoScreen from './NotificationsInfoScreen/NotificationsInfoScreen';

import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { MaterialTopTabDescriptorMap } from '@react-navigation/material-top-tabs/lib/typescript/src/types'; // Import for CustomTabBar descriptors

// Import Styles
import StyleDesktop from "./Styles/StyleDesktop";
import StyleMobile from "./Styles/StyleMobile"; 
import StyleTablet from "./Styles/StyleTablet"

type CustomTabBarProps = {
  state: { routes: { key: string; name: string; }[]; index: number };
  descriptors: MaterialTopTabDescriptorMap;
  navigation: any; // Using 'any' for simplicity, but more specific types can be used
};



const Tab = createMaterialTopTabNavigator(); // Define Tab here

const CustomTabBar: React.FC<CustomTabBarProps> = ({ state, descriptors, navigation }) => {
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
    <View style={{ flexDirection: 'row' }}>
      {state.routes.map((route: { key: string; name: string; }, index: number) => {
        const { options } = descriptors[route.key];
        // Ensure 'label' is properly resolved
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
            role="button"
            onPress={onPress}
            style={{
              backgroundColor: isFocused ? '#59C09B' : 'gray', // Active/inactive background color
              borderRightWidth: index < state.routes.length - 1 ? 2 : 0, // Border for all but the last tab
              ...styles.buttonNav, // Apply mobile button navigation styles
            }}>
            <Text
              style={{
                color: isFocused ? 'gray' : 'white', // Text color based on focus
                ...styles.titleText, // Apply mobile title text styles
              }}>
              {typeof label === 'string' ? label : (label as any)({ focused: isFocused, color: isFocused ? 'gray' : 'white', children: label.toString() })}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};


const TabNavigator = () => {
  const { user } = useSelector((state: RootState) => state.user);
  const { translations } = useSelector((state: RootState) => state.language);
  const { width } = useWindowDimensions();
  const isMobile = width <= 468; // Define mobile breakpoint
  const isTablet = width >= 468 && width < 1024;   


  const [_showInteraction2, setShowInteraction2] = useState(false);
  const [_screenInteraction2, setScreenInteraction2] = useState('');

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
      {!isMobile && !isTablet ? (
        // --- Desktop View ---
        // Your current desktop layout with separate views side-by-side
        <View style={StyleDesktop.screenRow}>
          <View style={StyleDesktop.singleScreen}>
            <View style={StyleDesktop.headerRow}>
              <Text style={StyleDesktop.headerTitleLeft}>
                {translations.JsonTopNav.JsonNotificationsSecondLineManage}
              </Text>
            </View>
            <ManageScreen user={user} />
          </View>
          <View style={StyleDesktop.singleScreen}>
            <View style={StyleDesktop.headerRow}>
              <Text style={StyleDesktop.headerTitleLeft}>
                {translations.JsonTopNav.JsonNotificationsSecondLineInteraction}
              </Text>
            </View>
            <MembersScreen />
          </View>
          <View style={StyleDesktop.singleScreen}>
            <View style={StyleDesktop.headerRow}>
              <Text style={StyleDesktop.headerTitleLeft}>
                {translations.JsonTopNav.JsonNotificationsSecondLineInfo}
              </Text>
            </View>
            <InfoScreen />
          </View>
        </View>
      ) : (
        // --- Mobile View ---
        // Using MaterialTopTabNavigator wrapped in ScrollView for consistency with MembersNavigator
        <ScrollView>
          <Tab.Navigator
            screenOptions={{
              tabBarScrollEnabled: false,
            }}
            tabBar={props => <CustomTabBar {...props} />} // Using the custom tab bar
          >
                <Tab.Screen
                  name="Manage"
                  options={{ tabBarLabel: translations.JsonTopNav.JsonNotificationsSecondLineManage }}
                >
                  {props => <ManageScreen {...props} user={user} />}
                </Tab.Screen>

                <Tab.Screen
                  name="Members"
                  options={{ tabBarLabel: translations.JsonTopNav.JsonNotificationsSecondLineInteraction }}
                >
                  {_props => <MembersScreen />}
                </Tab.Screen>
               <Tab.Screen
                  name="App"
                  options={{ tabBarLabel: translations.JsonTopNav.JsonNotificationsSecondLineInfo }}
                >
                  {_props => <InfoScreen />}
                </Tab.Screen>
          </Tab.Navigator>
        </ScrollView>
      )}
    </>
  );
};

export default TabNavigator;