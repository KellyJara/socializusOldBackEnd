// // 🇫🇷 Ce fichier gère la page Home au lancement de l'application. (FrameFigma001)
// // 🇬🇧 This file manage the Home page when the application is launched. (FrameFigma001)

import React, { useEffect, useCallback, useState } from 'react';
import {View, Text, TouchableOpacity, Image, Platform, Dimensions, Pressable, Linking } from 'react-native';
import {NavigationProp, ParamListBase } from '@react-navigation/native';

import SoapParty from '../../../../../frontendmobile/src/assets/Images/Home/SoapParty.jpg';
import GroupApero from '../../../../../frontendmobile/src/assets/Images/Home/GroupApero.jpg';
import HalloweenParty from '../../../../../frontendmobile/src/assets/Images/Home/HalloweenParty.jpg';
import FluoParty from '../../../../../frontendmobile/src/assets/Images/Home/FluoParty.jpg';
import GroupPicnic from '../../../../../frontendmobile/src/assets/Images/Home/GroupPicnic.jpg';
import NumberParty from '../../../../../frontendmobile/src/assets/Images/Home/NumberParty.jpg';

import Vectors from '../../../constants/Vectors';

// Import Styles
import styles from "./Styles/Web";

const HomeScreen = ({ navigation }: {navigation: NavigationProp<ParamListBase>}) => {

  const applyConditionalStyles = () => {
    if(Platform.OS !== 'web') return;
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

  const [isMobile, setIsMobile] = useState(Platform.OS !== 'web' || Dimensions.get('window').height > Dimensions.get('window').width);
  useEffect(() => {
    const updateLayout = () => {
      setIsMobile(Platform.OS !== 'web' || Dimensions.get('window').height > Dimensions.get('window').width);
    };
    Dimensions.addEventListener('change', updateLayout);
  }, []);

  return (
    // (FR) Image de fond en 4 lignes sur mobile
    // (EN) Background image in 4 lines on mobile
    isMobile ? (
      <View style={styles.backgroundMosaic}>

        <View style={[styles.mosaicLine, {height: '25%'}]}>
          <Image source={SoapParty} style={[styles.imageCover, {flex: 1}]} resizeMode="cover" />
        </View>

        <View style={[styles.mosaicLine, {height: '25%'}]}>
          <Image source={GroupApero} style={[styles.imageCover, {flex: 0.47}]} resizeMode="cover" />
          <Image source={NumberParty} style={[styles.imageCover, {flex: 0.53}]} resizeMode="cover" />
        </View>

        <View style={[styles.mosaicLine, {height: '25%'}]}>
          <Image source={GroupPicnic} style={[styles.imageCover, {flex: 1}]} resizeMode="cover" />
        </View>

        <View style={[styles.mosaicLine, {height: '25%'}]}>
          <Image source={FluoParty} style={[styles.imageCover, {flex: 0.47}]} resizeMode="cover" />
          <Image source={HalloweenParty} style={[styles.imageCover, {flex: 0.53}]} resizeMode="cover" />
        </View>

        <LogoSection />
        <ContentSection navigation={navigation} applyConditionalStyles={applyConditionalStyles} />

      </View>
    ) : (
      // (FR) Image de fond en 3 lignes sur web
      // (EN) Background image in 3 lines on web
      <View style={styles.backgroundMosaic}>

        <View style={[styles.mosaicLine, {height: '36%'}]}>
          <Image source={SoapParty} style={[styles.imageCover, {flex: 0.68}]} resizeMode="cover" />
          <Image source={GroupApero} style={[styles.imageCover, {flex: 0.32}]} resizeMode="cover" />
        </View>

        <View style={[styles.mosaicLine, {height: '41%'}]}>
          <Image source={HalloweenParty} style={[styles.imageCover, {flex: 0.47}]} resizeMode="cover" />
          <Image source={FluoParty} style={[styles.imageCover, {flex: 0.53}]} resizeMode="cover" />
        </View>

        <View style={[styles.mosaicLine, {height: '23%'}]}>
          <Image source={GroupPicnic} style={[styles.imageCover, {flex: 0.72}]} resizeMode="cover" />
          <Image source={NumberParty} style={[styles.imageCover, {flex: 0.28}]} resizeMode="cover" />
        </View>

        <LogoSection />
        <ContentSection navigation={navigation} applyConditionalStyles={applyConditionalStyles} />

      </View>
    )
  );
};

const LogoSection = () => {
  return (
    <View style={styles.logo}>
      <Vectors.GeneralColorsLogoSocializusBlack />
    </View>
  );
};

const ContentSection = ({ navigation, applyConditionalStyles }: {navigation: NavigationProp<ParamListBase>, applyConditionalStyles: () => void}) => {
  return (
    <View style={styles.content}>
      <ButtonSection navigation={navigation} resetRootStyles={applyConditionalStyles} />
    </View>
  );
};

const ButtonSection = ({navigation, resetRootStyles}: {navigation: NavigationProp<ParamListBase>, resetRootStyles: () => void}) => {
    resetRootStyles();
  return (
    <TouchableOpacity  style={styles.btnContainer} onPress={() => navigation.navigate('Languages')}>
      <Vectors.ButtonWorldStart style={styles.btnStart}/>
    </TouchableOpacity>
  );
};

const _Condition = () => {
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



