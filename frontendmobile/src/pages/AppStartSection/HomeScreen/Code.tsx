// // 🇫🇷 Ce fichier gère la page Home au lancement de l'application. (FrameFigma001)
// // 🇬🇧 This file manage the Home page when the application is launched. (FrameFigma001)

import React from 'react';
import {View, Text, TouchableOpacity, Image, Platform, Pressable, Linking } from 'react-native';
import {NavigationProp, ParamListBase } from '@react-navigation/native';

import SoapParty from '../../../assets/Images/Home/SoapParty.jpg';
import GroupApero from '../../../assets/Images/Home/GroupApero.jpg';
import HalloweenParty from '../../../assets/Images/Home/HalloweenParty.jpg';
import FluoParty from '../../../assets/Images/Home/FluoParty.jpg';
import GroupPicnic from '../../../assets/Images/Home/GroupPicnic.jpg';
import NumberParty from '../../../assets/Images/Home/NumberParty.jpg';

import Vectors from '../../../constants/Vectors';

// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

//🇬🇧 Conditionally loads styles based on the platform (Ios or Android)
//🇫🇷 Conditionnellement charge les styles en fonction de la plateforme (Ios ou Android)
const getStyles = () => {
  return Platform.OS === 'ios' ? StylesIos : StylesAndroid;
};
const styles = getStyles();

const HomeScreen = ({ navigation }: { navigation: NavigationProp<ParamListBase> }) => {
  return (
    // (FR) Image de fond en 4 lignes sur mobile
    // (EN) Background image in 4 lines on mobile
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
        <ContentSection navigation={navigation} />
      </View>
    )
};

const LogoSection = () => {
  return (
    <View style={styles.logo}>
      <Vectors.GeneralColorsLogoSocializusBlack />
    </View>
  );
};

const ContentSection = ({ navigation }: { navigation: NavigationProp<ParamListBase> }) => (
  <View style={styles.content}>
    <ButtonSection navigation={navigation} />
  </View>
);

const ButtonSection = ({ navigation }: { navigation: NavigationProp<ParamListBase> }) => (
  <TouchableOpacity style={styles.btnContainer} onPress={() => navigation.navigate('Languages')}>
    <Vectors.ButtonWorldStart style={styles.btnStart} />
  </TouchableOpacity>
);

// Système de conditions d'utilisation et de confidentialité - pas encore implémenté donc mis en underscore (_Condition)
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



