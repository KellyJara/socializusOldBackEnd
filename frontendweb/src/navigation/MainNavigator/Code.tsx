import React from 'react';
import {useWindowDimensions} from 'react-native';

import TopTabNavigator from '../TopNavigator/Code';
import BottomTabNavigator from '../BottomNavigator/BottomGreenNavigator/Code';

export const ResponsiveTabNavigator = () => {
  const {width} = useWindowDimensions();
  const isLargeScreen = width >= 425;
  console.log({width, isLargeScreen});

  return isLargeScreen ? <TopTabNavigator /> : <BottomTabNavigator />
};
