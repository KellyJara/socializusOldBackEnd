// FR creer un tableau de navigation
// EN create a tab  navigation

import React,  { useMemo } from 'react';
import { /*Text, TouchableOpacity,*/ View, /*Dimensions, ScrollView,*/ useWindowDimensions  } from 'react-native';
//import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
//import ActivitiesScreen from '../ActivitiesMapScreen/Code';
//import UsersScreen from '../UsersMapsScreen/Code';
//import DrawerWeb from '../../../../src/components/DrawerNavigator/DrawerWeb/Code';
//import BottomGreenNavigator from '../../../../src/navigation/BottomNavigator/BottomGreenNavigator/Code';
//import { MaterialTopTabBarProps as CustomTabBarProps } from "@react-navigation/material-top-tabs";
//import { useDispatch, useSelector } from 'react-redux';
//import { RootState } from '../../../redux/Store';
//import desktopStyles from './Styles/StyleDesktop';
import { stylesMobile, desktopStylesMobile } from './Styles/StyleMobile'; // adapte si besoin

import TabNavigator from '../Code'; // version mobile avec tab cliquables
import MapsDesktop from './CodeDesktop'; // <-- Renomme ton actuel MapsResponsive en MapsDesktop

const MapsResponsive = () => {
  const { width } = useWindowDimensions();
  const isMobile = width <= 768;

  const content = useMemo(() => {
    return isMobile ? (
      <>
        <TabNavigator />

      </>
    ) : (
      <MapsDesktop />
    );
  }, [isMobile]);

  return (
    <View style={stylesMobile.container}>
      {isMobile ? (
        <View style={stylesMobile.mobileContent}>{content}</View>
      ) : (
        <View style={desktopStylesMobile.containerDesktop}>{content}</View>
      )}
    </View>
  );
};

export default MapsResponsive;