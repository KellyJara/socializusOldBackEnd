// 🇫🇷 Composant BurgerButton qui affiche un bouton de menu burger pour ouvrir ou basculer le tiroir de navigation, (FrameFigma020)
// 🇬🇧 BurgerButton component that displays a burger menu button to open or toggle the navigation drawer, (FrameFigma020)

import React from 'react';
import {Pressable, Text, View} from 'react-native';
import {useWebDrawer} from '../../DrawerNavigator/DrawerWeb/WebDrawerContext';

import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';

import styles from './Styles/Web';

interface BurgerButtonProps {
  onPress: () => void;
  black?: boolean;
}

const BurgerButton: React.FC<BurgerButtonProps> = ({black}: BurgerButtonProps) => {
  const context = useWebDrawer();
  const toggleDrawer = context ? context.toggleDrawer : () => null;
  const {translations} = useSelector((state: RootState) => state.language);

  const handlePress = () => {
    toggleDrawer();
  };

  return (
    <Pressable style={styles.burgerButton} onPress={handlePress}>
      <View>
        <View style={[styles.line, black ? {backgroundColor: 'black'} : {}]} />
        <View style={[styles.line, black ? {backgroundColor: 'black'} : {}]} />
        <View style={[styles.line, black ? {backgroundColor: 'black'} : {}]} />
      </View>
      <View style={styles.menuBtn}>
        <Text style={[styles.menuText, black ? {color: 'black'} : {}]}>{translations.JsonDrawerNavMenu.JsonMenu}</Text>
      </View>
    </Pressable>
  );
};

export default BurgerButton;
