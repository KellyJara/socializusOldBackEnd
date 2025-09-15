// ✅ MapsMobileScreen.tsx
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import UsersScreen from '../UsersMapsScreen/Code';
import ActivitiesScreen from '../ActivitiesMapScreen/Code';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { View, /*Text*/ } from 'react-native';

const TopTab = createMaterialTopTabNavigator();

const MapsMobileTab = () => {
  const { translations } = useSelector((state: RootState) => state.language);

  return (
    <TopTab.Navigator>
      <TopTab.Screen
        name="Users"
        component={UsersScreen}
        options={{ title: translations?.JsonTopNav?.JsonMapsSecondLineUsers || 'Users' }}
      />
      <TopTab.Screen
        name="Activities"
        component={ActivitiesScreen}
        options={{ title: translations?.JsonTopNav?.JsonMapsSecondLineActivities || 'Activities' }}
      />
    </TopTab.Navigator>
  );
};

const MapsMobileScreen = () => {
  return (
    <View style={{ flex: 1 }}>
      {/* on isole le navigator à ce niveau */}
      <MapsMobileTab />
    </View>
  );
};

export default MapsMobileScreen;
