import React, {ReactElement} from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import VectorsOnOff from '../../constants/VectorsOnOff/VectorsOnOff';
import Svg from 'react-native-svg';
import {NavigationProp, ParamListBase, useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {useWebDrawer} from '../../components/DrawerNavigator/DrawerWeb/WebDrawerContext';
import {RootState} from '../../redux/Store';
import StyleDesktop from './Styles/StyleDesktop';
import BurgerButton from '../../components/ButtonSection/BurgerButton/Code';

const styles = StyleDesktop;

type NavigateToType = {
  screen: string;
  params?: Record<string, object | string>;
};

type TabType = {
  name: string;
  iconOn: () => ReactElement;
  iconOff: () => ReactElement;
  navigateTo: NavigateToType;
};

const WhiteUpperNavigator = ({withBurgerButton}: {withBurgerButton?: boolean}) => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const {translations} = useSelector((state: RootState) => state.language);
  const {toggleDrawer} = useWebDrawer();

  const tabs: TabType[] = !withBurgerButton
    ? [
        {
          name: translations.JsonTopNav.JsonCalendar,
          iconOn: () => <VectorsOnOff.IconCalendarOn />,
          iconOff: () => <VectorsOnOff.IconCalendarOff />,
          navigateTo: {screen: 'CalendarResponsive'},
        },
        {
          name: translations.JsonTopNav.JsonMembersFirstLine,
          iconOn: () => <VectorsOnOff.IconMembersOn />,
          iconOff: () => <VectorsOnOff.IconMembersOff />,
          navigateTo: {screen: 'CalendarResponsive', params: {tab: translations.JsonTopNav.JsonMembersFirstLine}},
        },
        {
          name: translations.JsonTopNav.JsonFirstLineMaps,
          iconOn: () => <VectorsOnOff.MapOn />,
          iconOff: () => <VectorsOnOff.MapOff />,
          navigateTo: {screen: 'MapsScreen'},
        },
        {
          name: translations.JsonTopNav.JsonFirstLineNotifications,
          iconOn: () => <VectorsOnOff.BellOn />,
          iconOff: () => <VectorsOnOff.BellOff />,
          navigateTo: {screen: 'Notifications'},
        },
        {
          name: translations.JsonTopNav.JsonMessagesFirstLine,
          iconOn: () => <VectorsOnOff.MessengerOn />,
          iconOff: () => <VectorsOnOff.MessengerOff />,
          navigateTo: {screen: 'Message'},
        },
      ]
    : [
        {
          name: '',
          iconOn: () => <BurgerButton black={true} onPress={() => toggleDrawer()} />,
          iconOff: () => <BurgerButton black={true} onPress={() => toggleDrawer()}/>,
          navigateTo: {screen: 'Menu'},
        },
        {
          name: translations.JsonTopNav.JsonCalendar,
          iconOn: () => <VectorsOnOff.IconCalendarOn />,
          iconOff: () => <VectorsOnOff.IconCalendarOff />,
          navigateTo: {screen: 'CalendarResponsive'},
        },
        {
          name: translations.JsonTopNav.JsonMembersFirstLine,
          iconOn: () => <VectorsOnOff.IconMembersOn />,
          iconOff: () => <VectorsOnOff.IconMembersOff />,
          navigateTo: {screen: 'CalendarResponsive', params:{tab: translations.JsonTopNav.JsonMembersFirstLine}},
        },
        {
          name: translations.JsonTopNav.JsonFirstLineMaps,
          iconOn: () => <VectorsOnOff.MapOn />,
          iconOff: () => <VectorsOnOff.MapOff />,
          navigateTo: {screen: 'CalendarResponsive', params:{tab: translations.JsonTopNav.JsonFirstLineMaps}},
        },
        {
          name: translations.JsonTopNav.JsonFirstLineNotifications,
          iconOn: () => <VectorsOnOff.BellOn />,
          iconOff: () => <VectorsOnOff.BellOff />,
          navigateTo: {screen: 'CalendarResponsive', params:{tab: translations.JsonTopNav.JsonFirstLineNotifications}},
        },
        {
          name: translations.JsonTopNav.JsonMessagesFirstLine,
          iconOn: () => <VectorsOnOff.MessengerOn />,
          iconOff: () => <VectorsOnOff.MessengerOff />,
          navigateTo: {screen: 'CalendarResponsive', params:{tab: translations.JsonTopNav.JsonMessagesFirstLine}},
        },
      ];

  return (
    <View style={styles.container}>
      {tabs.map(tab => (
        <TouchableOpacity
          key={tab.name}
          onPress={() => {
            if (tab.navigateTo.screen === 'Menu') {
              toggleDrawer();
            } else {
              navigation.navigate(tab.navigateTo.screen, tab.navigateTo.params);
            }
          }}
          style={[styles.tabButton, tab.name === 'Menu' && {width: 50}]}>
          {tab.navigateTo.screen === 'Menu' ? (
            <View style={{width: '5%'}}>
              {tab.iconOn()}
            </View>
          ) : (
            <View style={styles.tabButton}>
              <Svg width={30} height={30}>
                {tab.iconOff()}
              </Svg>
              <Text style={styles.tabText}>{tab.name}</Text>
            </View>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default WhiteUpperNavigator;