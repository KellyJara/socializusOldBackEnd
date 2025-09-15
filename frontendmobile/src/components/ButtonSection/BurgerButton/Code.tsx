// 🇫🇷 Composant BurgerButton qui affiche un bouton de menu burger pour ouvrir ou basculer le tiroir de navigation, (FrameFigma020)
// 🇬🇧 BurgerButton component that displays a burger menu button to open or toggle the navigation drawer, (FrameFigma020)

import React from 'react';
import { Pressable, Text, View, Platform } from 'react-native';
import { DrawerActions, NavigationProp, ParamListBase, useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';

import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

const getStyles = () => {
  return Platform.OS === "ios" ? StylesIos : StylesAndroid;
};
const styles = getStyles();

interface BurgerButtonProps {
  onPress?: () => void;
}

const BurgerButton: React.FC<BurgerButtonProps> = () => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const { translations } = useSelector((state: RootState) => state.language);

  const handlePress = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  return (
    <Pressable style={styles.burgerButton} onPress={handlePress}>
      <View>
        <View style={styles.line} />
        <View style={styles.line} />
        <View style={styles.line} />
      </View>
      <View style={styles.menuBtn}>
        <Text style={styles.menuText}>{translations.JsonDrawerNavMenu.JsonMenu}</Text>
      </View>
    </Pressable>
  );
};

export default BurgerButton;