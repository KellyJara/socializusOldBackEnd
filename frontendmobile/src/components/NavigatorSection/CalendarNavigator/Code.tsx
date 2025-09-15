import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import MyActivitiesScreen from '../../../pages/CalendarSection/MyActivitiesScreen/MyActivitiesNavigator';
import ActivitiesScreen from '../../../pages/CalendarSection/ActivitesListScreen/Code';
import { NavigationHelpers, ParamListBase, Route } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { MaterialTopTabNavigationEventMap  } from "@react-navigation/material-top-tabs";
import { MaterialTopTabDescriptorMap } from 'node_modules/@react-navigation/material-top-tabs/lib/typescript/src/types';

const Tab = createMaterialTopTabNavigator();


type CustomTabBarProps = {
  state: { routes: Route<string>[]; index: number };
  descriptors: MaterialTopTabDescriptorMap;
  navigation : NavigationHelpers<ParamListBase, MaterialTopTabNavigationEventMap>
};

const CustomTabBar: React.FC<CustomTabBarProps> = ({ state, descriptors, navigation }) => {
  return (
    <View style={{ flexDirection: "row" }}>
      {state.routes.map((route: Route<string>, index: number) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel ?? options.title ?? route.name;
        const isFocused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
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
            role="button"
            onPress={onPress}
            style={{
              backgroundColor: isFocused ? "#59C09B" : "gray",
              borderRightWidth: index === 0 ? 2 : 0,
              //...styles.buttonNav,
            }}
          >
            <Text
              style={{
                color: isFocused ? "gray" : "white",
                //...styles.titleText,
              }}
            >
                {typeof label === 'string' ? label : label({ focused: isFocused, color: isFocused ? "gray" : "white", children: label.toString()})}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const Navbar: React.FC = () => {
  const {translations}=useSelector((state: RootState)=>state.language);
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarScrollEnabled: false,
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name={translations.JsonTopNav.JsonSecondLineLeft} component={ActivitiesScreen} />
      <Tab.Screen name={translations.JsonTopNav.JsonSecondLineRight} component={MyActivitiesScreen} />
    </Tab.Navigator>
  );
}

export default Navbar;
