// FR creer un tableau de navigation 
// EN create a tab  navigation

import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ActivitiesScreen from './ActivitiesMapScreen/Code';
import UsersScreen from './UsersMapsScreen/Code';
import { MaterialTopTabBarProps as CustomTabBarProps } from "@react-navigation/material-top-tabs";
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';

// Importation conditionnelle des fichiers de style

const Tab = createMaterialTopTabNavigator();


const CustomTabBar = ({ state, descriptors, navigation }: CustomTabBarProps) => {
  return (
    <View style={{ flexDirection: 'row', backgroundColor: '#000' }}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel !== undefined ?
          options.tabBarLabel.toString() :
          options.title !== undefined ?
            options.title :
            route.name;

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
            onPress={onPress}
            style={{
              flex: 1,
              alignItems: 'center',
              padding: 16,
              backgroundColor: isFocused ? '#59C09B' : 'gray', // Couleur de fond basée sur l'état
            }}>
            <Text style={{ color: isFocused ? 'gray' : 'white' }}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

  const TabNavigator = () => {
    const { translations } = useSelector((state: RootState) => state.language);
  
    console.log(translations); // Vérifiez si les traductions sont correctement récupérées
    console.log(translations?.JsonTopNav?.JsonFirstLinesUsers); // Vérifiez si la clé spécifique est accessible
  
    return (
      <Tab.Navigator
        tabBar={props => <CustomTabBar {...props} />}
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarLabel: route.name === 'Users' ? translations?.JsonTopNav?.JsonMapsSecondLineUsers || 'Users' : translations?.JsonTopNav?.JsonMapsSecondLineActivities || 'Activities',
          tabBarAccessibilityLabel: route.name === 'Users' ? translations?.JsonTopNav?.JsonMapsSecondLineUsers || 'Users Tab' : translations?.JsonTopNav?.JsonMapsSecondLineActivities ||'Activities Tab', 
        })}>
        <Tab.Screen
          name="Users"
          options={{
            title: translations?.JsonTopNav?.JsonMapsSecondLineUsers || 'Users', // Valeur par défaut
          }}>
          {_props => <UsersScreen />}
        </Tab.Screen>
        <Tab.Screen
          name="Activities"
          options={{
            title: translations?.JsonTopNav?.JsonMapsSecondLineActivities || 'Activities', // Valeur par défaut
          }}>
          {_props => <ActivitiesScreen />}
        </Tab.Screen>
      </Tab.Navigator>
    );
  };
  

export default TabNavigator;
