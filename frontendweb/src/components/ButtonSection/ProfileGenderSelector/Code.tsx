// (FrameFigma009)
import React from 'react';
import {View, Pressable, Text} from 'react-native';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import styles from './Styles/Web'
import Vectors from '../../../constants/Vectors';


interface GenderSelectorProps {
  selectedSexe: string;
  handleSwitch: (_sexe: string) => void;
}

const GenderSelector = ({handleSwitch, selectedSexe}: GenderSelectorProps) => {
  const {translations} = useSelector((state: RootState) => state.language);

  return (
    <View style={styles.containerSexe}>
      <Pressable style={() => [styles.pressableMale, selectedSexe === 'Male' && styles.activePressable]} onPress={() => handleSwitch("Male")}>
        <View style={styles.male}>
          <View style={styles.icon}>
            <Vectors.ProfilesMaleSign />
          </View>
          <View style={styles.textBtn}>
            <Text style={styles.textSexe}>{translations.JsonCreateProfilePages.JsonMale}</Text>
          </View>
        </View>
      </Pressable>

      <Pressable style={() => [styles.pressableFemale, selectedSexe === 'Female' && styles.activePressable]} onPress={() => handleSwitch("Female")}>
        <View style={styles.female}>
          <View style={styles.icon}>
            <Vectors.ProfilesFemaleSign />
          </View>
          <View style={styles.textBtnF}>
            <Text style={styles.textSexe}>{translations.JsonCreateProfilePages.JsonFemale}</Text>
          </View>
        </View>
      </Pressable>
    </View>
  );
};

export default GenderSelector;
