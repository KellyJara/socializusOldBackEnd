import React, { useEffect } from 'react';
import { View, Platform } from 'react-native';
import { useWindowDimensions } from 'react-native';
import DrawerWeb from '../components/DrawerNavigator/DrawerWeb/Code';
import CalendarResponsive from '../pages/CalendarSection/CalendarResponsive/Code';

const LoggedInScreens = () => {
  const { width } = useWindowDimensions();
  const isMobile = width <= 425;
  const isTablet = width <= 768 && !isMobile;

  useEffect(() => {
    if (Platform.OS === 'web') {
      const rootElement = document.getElementById('root');
      if (rootElement) {
        rootElement.style.width = '100%';
      }
    }
  }, []);

  return (
    <>
      {(isMobile || isTablet) && <DrawerWeb />}
      <View style={{ flex: 1 }}>
        <CalendarResponsive />
      </View>
    </>
  );
};

export default LoggedInScreens;