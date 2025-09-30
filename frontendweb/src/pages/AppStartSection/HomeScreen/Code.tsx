// frontendweb/src/pages/AppStartSection/HomeScreen/Code.tsx
// 🇫🇷 Ce fichier gère la page Home au lancement de l'application. (FrameFigma001)
// 🇬🇧 This file manages the Home page when the application is launched. (FrameFigma001)

import React, { useEffect, useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, Image, Platform, Dimensions, Pressable, Linking } from 'react-native';
import { NavigationProp, ParamListBase } from '@react-navigation/native';

import SoapParty from '../../../../../frontendmobile/src/assets/Images/Home/SoapParty.jpg';
import GroupApero from '../../../../../frontendmobile/src/assets/Images/Home/GroupApero.jpg';
import HalloweenParty from '../../../../../frontendmobile/src/assets/Images/Home/HalloweenParty.jpg';
import FluoParty from '../../../../../frontendmobile/src/assets/Images/Home/FluoParty.jpg';
import GroupPicnic from '../../../../../frontendmobile/src/assets/Images/Home/GroupPicnic.jpg';
import NumberParty from '../../../../../frontendmobile/src/assets/Images/Home/NumberParty.jpg';

import Vectors from '../../../constants/Vectors';

// Import Styles dynamiquement en fonction du type d'appareil
import mobileStyles from './Styles/Mobile';
import tabletStyles from './Styles/Tablet';
import desktopStyles from './Styles/Desktop';

const HomeScreen = ({ navigation }: { navigation: NavigationProp<ParamListBase> }) => {
  const applyConditionalStyles = () => {
    if (Platform.OS !== 'web') return;
    const rootElement = document.getElementById('root');

    if (!rootElement) return;

    if (Dimensions.get('window').width <= 450) {
      rootElement.style.width = '100%';
    } else {
      rootElement.style.width = '100%';
    }
  };

  useEffect(
    useCallback(() => {
      // Apply styles when the screen is focused
      applyConditionalStyles();

      // Handle window resize
      const handleResize = () => {
        applyConditionalStyles();
      };
      if (Platform.OS === 'web') window.addEventListener('resize', handleResize);

      // Cleanup when the screen is unfocused
      return () => {
        if (Platform.OS === 'web') window.removeEventListener('resize', handleResize);
        applyConditionalStyles();
      };
    }, [])
  );

  const [deviceType, setDeviceType] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');

  useEffect(() => {
    const updateDeviceType = () => {
      const width = Dimensions.get('window').width;
      if (width < 768) {
        setDeviceType('mobile');
      } else if (width >= 768 && width < 1024) {
        setDeviceType('tablet');
      } else {
        setDeviceType('desktop');
      }
    };

    updateDeviceType();
    const dimensionListener = Dimensions.addEventListener('change', updateDeviceType);

    return () => {
      dimensionListener.remove();
    };
  }, []);

  const styles = deviceType === 'mobile' ? mobileStyles : deviceType === 'tablet' ? tabletStyles : desktopStyles;

  return (
    <View style={styles.backgroundMosaic}>
      {deviceType === 'mobile' ? (
        <>
          <View style={[styles.mosaicLine, { height: '25%' }]}>
            <Image source={SoapParty} style={[styles.imageCover, { flex: 1 }]} resizeMode="cover" />
          </View>

          <View style={[styles.mosaicLine, { height: '25%' }]}>
            <Image source={GroupApero} style={[styles.imageCover, { flex: 0.47 }]} resizeMode="cover" />
            <Image source={NumberParty} style={[styles.imageCover, { flex: 0.53 }]} resizeMode="cover" />
          </View>

          <View style={[styles.mosaicLine, { height: '25%' }]}>
            <Image source={GroupPicnic} style={[styles.imageCover, { flex: 1 }]} resizeMode="cover" />
          </View>

          <View style={[styles.mosaicLine, { height: '25%' }]}>
            <Image source={FluoParty} style={[styles.imageCover, { flex: 0.47 }]} resizeMode="cover" />
            <Image source={HalloweenParty} style={[styles.imageCover, { flex: 0.53 }]} resizeMode="cover" />
          </View>
        </>
      ) : (
        <>
          <View style={[styles.mosaicLine, { height: '36%' }]}>
            <Image source={SoapParty} style={[styles.imageCover, { flex: 0.68 }]} resizeMode="cover" />
            <Image source={GroupApero} style={[styles.imageCover, { flex: 0.32 }]} resizeMode="cover" />
          </View>

          <View style={[styles.mosaicLine, { height: '41%' }]}>
            <Image source={HalloweenParty} style={[styles.imageCover, { flex: 0.47 }]} resizeMode="cover" />
            <Image source={FluoParty} style={[styles.imageCover, { flex: 0.53 }]} resizeMode="cover" />
          </View>

          <View style={[styles.mosaicLine, { height: '23%' }]}>
            <Image source={GroupPicnic} style={[styles.imageCover, { flex: 0.72 }]} resizeMode="cover" />
            <Image source={NumberParty} style={[styles.imageCover, { flex: 0.28 }]} resizeMode="cover" />
          </View>
        </>
      )}

      <LogoSection styles={styles} />
      <ContentSection navigation={navigation} applyConditionalStyles={applyConditionalStyles} styles={styles} />
    </View>
  );
};

const LogoSection = ({ styles }: { styles: ReturnType<typeof mobileStyles.create> }) => {
  return (
    <View style={styles.logo}>
      <Vectors.GeneralColorsLogoSocializusBlack />
    </View>
  );
};

const ContentSection = ({ navigation, applyConditionalStyles, styles }: { navigation: NavigationProp<ParamListBase>; applyConditionalStyles: () => void; styles: ReturnType<typeof mobileStyles.create> }) => {
  return (
    <View style={styles.content}>
      <ButtonSection navigation={navigation} resetRootStyles={applyConditionalStyles} styles={styles} />
      <_Condition styles={styles} />
    </View>
  );
};

const ButtonSection = ({ navigation, resetRootStyles, styles }: { navigation: NavigationProp<ParamListBase>; resetRootStyles: () => void; styles: ReturnType<typeof mobileStyles.create> }) => {
  resetRootStyles();
  return (
    <TouchableOpacity style={styles.btnContainer} onPress={() => navigation.navigate('Languages')}>
      <Vectors.ButtonWorldStart style={styles.btnStart} />
    </TouchableOpacity>
  );
};

const _Condition = ({ styles }: { styles: ReturnType<typeof mobileStyles.create> }) => {
  return (
    <View style={styles.condition}>
      <Text style={styles.terms}>By connecting, you agree to the</Text>
      <Pressable onPress={() => Linking.openURL('https://www.termsandconditionsgenerator.com/live.php?token=lkCADkefwST3eZ61BvL6lZv3ppyMd3An')}>
        <Text style={styles.termsBold}>Policy of confidentiality</Text>
      </Pressable>
      <Text style={styles.terms}>and to the</Text>
      <Pressable onPress={() => Linking.openURL('https://www.termsandconditionsgenerator.com/live.php?token=lkCADkefwST3eZ61BvL6lZv3ppyMd3An')}>
        <Text style={styles.termsBold}>terms of use.</Text>
      </Pressable>
    </View>
  );
};

export default HomeScreen;