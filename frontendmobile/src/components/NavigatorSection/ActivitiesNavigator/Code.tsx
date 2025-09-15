import React from 'react';
import {
  ActivityIndicator,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  createMaterialTopTabNavigator,
  MaterialTopTabBarProps,
} from '@react-navigation/material-top-tabs';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';

// import contexts

// import screens components
import MyActivitiesScreen from '../../../pages/CalendarSection/MyActivitiesScreen/MyActivitiesNavigator';
import ActivitiesScreen from '../../../pages/CalendarSection/ActivitesListScreen/Code';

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

const CustomTabBar: React.FC<MaterialTopTabBarProps> = props => {
  const {state, descriptors, navigation} = props;

  return (
    <View style={{flexDirection: 'row'}}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label = options.tabBarLabel ?? options.title ?? route.name;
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
            role="button"
            onPress={onPress}
            style={{
              backgroundColor: isFocused ? '#59C09B' : 'gray',
              borderRightWidth: index === 0 ? 2 : 0,
              ...styles.buttonNav,
            }}>
            <Text
              style={{
                color: isFocused ? 'gray' : 'white',
                ...styles.titleText,
              }}>
              {label as React.ReactNode}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const Tab = createMaterialTopTabNavigator();

const ActivitiesNavbar: React.FC = () => {
  const {translations} = useSelector((state: RootState) => state.language);
  // const {user} = useUser();
  const {user} = useSelector((state: RootState) => state.user);

  return (
    <>
      {!user?._id ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <Tab.Navigator
          screenOptions={{
            // headerShown: false, pas une option valide pour MaterialTopTabNavigator
            tabBarScrollEnabled: false,
          }}
          tabBar={props => <CustomTabBar {...props} />}>
          <Tab.Screen
            name={translations.JsonTopNav.JsonSecondLineLeft}
            component={ActivitiesScreen}
          />
          <Tab.Screen
            name={translations.JsonTopNav.JsonSecondLineRight}
            component={MyActivitiesScreen}
          />
        </Tab.Navigator>
      )}
    </>
  );
};

export default ActivitiesNavbar;
