import React, { useState, useCallback } from 'react';
import { Text, TouchableOpacity, View, ScrollView, useWindowDimensions } from 'react-native'; // Added ScrollView and useWindowDimensions
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { MaterialTopTabDescriptorMap } from '@react-navigation/material-top-tabs/lib/typescript/src/types'; // Added this import for CustomTabBar props

import MembersScreen from './NotificationsMembersScreen/NotificationsMembersScreen';
import ManageScreen from './NotificationsManageScreen/NotificationsManageScreen';
import AppScreen from './NotificationsAppScreen/NotificationsAppScreen';

import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';

import InteractionsRateAuthorScreen from './NotificationsInteractionRateAuthorScreen/NotificationsInteractionRateAuthorScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import InfoScreen from './NotificationsInfoScreen/NotificationsInfoScreen';

// Import Styles - Assuming you have or will create a StyleMobile for Notifications if needed
// For now, let's reuse the one from MembersNavigator if applicable, or create a new one.
// If your notifications have distinct mobile styles, you'd import those.
// For demonstration, I'm assuming you'll have a stylesMobile for Notifications, or can reuse the existing one.
import stylesMobile from './Styles/StyleMobile'; // Adjust path as necessary if you want to reuse


type CustomTabBarProps = { // Re-defining CustomTabBarProps to match the MembersNavigator's type
  state: { routes: { key: string; name: string; }[]; index: number };
  descriptors: MaterialTopTabDescriptorMap;
  navigation: any; // Simplified for brevity, you can use NavigationHelpers<ParamListBase, MaterialTopTabNavigationEventMap>;
};

const Tab = createMaterialTopTabNavigator();

const CustomTabBar: React.FC<CustomTabBarProps> = ({ state, descriptors, navigation }) => {
  return (
    <View style={{ flexDirection: 'row' }}>
      {state.routes.map((route: { key: string; name: string; }, index: number) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel ?? options.title ?? route.name; // Use ?? for nullish coalescing

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={index}
            role="button" // Added role for accessibility
            onPress={onPress}
            style={{
              backgroundColor: isFocused ? '#59C09B' : 'gray',
              borderRightWidth: index < state.routes.length - 1 ? 2 : 0, // Apply border to all but the last tab
              ...stylesMobile.buttonNav, // Apply mobile button navigation styles
            }}
          >
            <Text
              style={{
                color: isFocused ? 'gray' : 'white',
                ...stylesMobile.titleText, // Apply mobile title text styles
              }}
            >
              {typeof label === 'string' ? label : (label as any)({ focused: isFocused, color: isFocused ? 'gray' : 'white', children: label.toString() })}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const TabNavigator = () => {
  const { user, allUsers: _allUsers } = useSelector((state: RootState) => state.user);
  const { translations } = useSelector((state: RootState) => state.language);
  const { width } = useWindowDimensions(); // Get window dimensions
  const isMobile = width <= 468; // Determine if it's a mobile device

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
      {/* Conditionally render based on isMobile */}
      {!isMobile ? (
        // Desktop View (your existing desktop layout for notifications would go here if applicable)
        // For now, I'll just put a placeholder or you can keep your existing Tab.Navigator directly here if no specific desktop layout
        <Tab.Navigator tabBar={props => <CustomTabBar {...props} />}>
          {showInteraction2 ? (
            <>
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
            </>
          ) : (
            <>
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
            </>
          )}
        </Tab.Navigator>
      ) : (
        // Mobile View - Wrapped in ScrollView and applying the CustomTabBar
        <ScrollView>
          <Tab.Navigator
            screenOptions={{
              tabBarScrollEnabled: false, // You had this, keep it unless you specifically want scrolling tabs
            }}
            tabBar={props => <CustomTabBar {...props} />} // Use the modified CustomTabBar
          >
            {showInteraction2 ? (
              <>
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
              </>
            ) : (
              <>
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
              </>
            )}
          </Tab.Navigator>
        </ScrollView>
      )}
    </>
  );
};

export default TabNavigator;