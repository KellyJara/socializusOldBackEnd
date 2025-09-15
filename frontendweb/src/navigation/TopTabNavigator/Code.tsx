import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import VectorsOnOff from '../../constants/VectorsOnOff/VectorsOnOff';
import {useSelector} from 'react-redux';

import Svg from 'react-native-svg';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import MapsResponsive from '../../pages/MapsSection/MapsResponsive/CodeDesktop';
import NotificationsNavigator from '../../pages/NotificationsSection/NotificationsNavigator';
import ActivitiesNavbar from '../ActivitiesNavigator/Code';
import MessageScreen from '../../pages/MessagesSection/ResponsiveMessages/Code';
import customStyles from '../BottomNavigator/BottomGreenNavigator/Styles/Web';
import MembersResponsive from '../../pages/MembersSection/MembersResponsive/Code';
import {RootState} from '../../redux/Store';

const TopTab = createMaterialTopTabNavigator();

interface WhiteUpperNavigatorProps {
  initialRouteName?: {
    screen?: string;
    tab?: string;
  };
}

const WhiteUpperNavigator = ({initialRouteName}: WhiteUpperNavigatorProps) => {
  const {translations} = useSelector((state: RootState) => state.language);
  let routeName;
  if (initialRouteName !== undefined)
    switch (initialRouteName.tab) {
      case translations.JsonTopNav.JsonMembersFirstLine:
        routeName = translations.JsonTopNav.JsonMembersFirstLine;
        break;

      case translations.JsonTopNav.JsonFirstLineMaps:
        routeName = translations.JsonTopNav.JsonFirstLineMaps;
        break;

      case translations.JsonTopNav.JsonFirstLineNotifications:
        routeName = translations.JsonTopNav.JsonFirstLineNotifications;
        break;

      case translations.JsonTopNav.JsonMessagesFirstLine:
        routeName = translations.JsonTopNav.JsonMessagesFirstLine;
        break;

      default:
        routeName = 'Default';
        break;
    }
  else routeName = 'Default';

  return (
    <View style={customStyles.TopBarStyles.halfHeightContainer}>
      <TopTab.Navigator
        initialRouteName={routeName === 'Default' ? translations.JsonTopNav.JsonCalendar : routeName}
        tabBar={({state, navigation}) => (
          <View style={{flexDirection: 'row'}}>
            {state.routes.map((route, index) => {
              const isFocused = state.index === index;
              const label = route.name;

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

              let icon;
              if (route.name === translations.JsonTopNav.JsonCalendar) {
                icon = isFocused ? <VectorsOnOff.IconCalendarOn /> : <VectorsOnOff.IconCalendarOff />;
              } else if (route.name === translations.JsonTopNav.JsonMembersFirstLine) {
                icon = isFocused ? <VectorsOnOff.IconMembersOn /> : <VectorsOnOff.IconMembersOff />;
              } else if (route.name === translations.JsonTopNav.JsonFirstLineMaps) {
                icon = isFocused ? <VectorsOnOff.MapOn /> : <VectorsOnOff.MapOff />;
              } else if (route.name === translations.JsonTopNav.JsonFirstLineNotifications) {
                icon = isFocused ? <VectorsOnOff.BellOn /> : <VectorsOnOff.BellOff />;
              } else if (route.name === translations.JsonTopNav.JsonMessagesFirstLine) {
                icon = isFocused ? <VectorsOnOff.MessengerOn /> : <VectorsOnOff.MessengerOff />;
              }

              return (
                <TouchableOpacity
                  key={route.key}
                  onPress={onPress}
                  style={{
                    flex: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 10,
                    backgroundColor: isFocused ? 'orange' : '#eee',
                  }}>
                  <Svg width={30} height={30}>
                    {icon}
                  </Svg>
                  <Text style={{marginLeft: 8}}>{label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}>
        <TopTab.Screen name={translations.JsonTopNav.JsonCalendar} component={ActivitiesNavbar} />
        <TopTab.Screen name={translations.JsonTopNav.JsonMembersFirstLine} component={MembersResponsive} />
        <TopTab.Screen name={translations.JsonTopNav.JsonFirstLineMaps} component={MapsResponsive} />
        <TopTab.Screen name={translations.JsonTopNav.JsonFirstLineNotifications} component={NotificationsNavigator} />
        <TopTab.Screen name={translations.JsonTopNav.JsonMessagesFirstLine} component={MessageScreen} />
      </TopTab.Navigator>
    </View>
  );
};

export default WhiteUpperNavigator;
