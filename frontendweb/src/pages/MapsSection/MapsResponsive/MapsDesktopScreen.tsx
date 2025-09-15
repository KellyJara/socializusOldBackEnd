import React from 'react';
import { View } from 'react-native';
import MapsDesktop from './CodeDesktop'; // les deux cartes affichées ensemble
import { desktopStylesMobile } from './Styles/StyleMobile';

const MapsDesktopScreen = () => {
  return (
    <View style={desktopStylesMobile.containerDesktop}>
      <MapsDesktop />
    </View>
  );
};

export default MapsDesktopScreen;
