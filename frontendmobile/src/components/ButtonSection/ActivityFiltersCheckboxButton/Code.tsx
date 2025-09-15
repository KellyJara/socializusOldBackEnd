import { Platform, TouchableOpacity, View } from 'react-native';
import CheckBox from '@react-native-community/checkbox';
import CheckSign from '../../../assets/Vectors/Achievements/Sign/CheckSign.svg';
import React from 'react';

interface CustomCheckBoxProps {
  value: boolean;
  onValueChange: (_newValue: boolean) => void;
}
// import styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";


const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

const CustomCheckBox = ({ value, onValueChange }: CustomCheckBoxProps) => {
  if (Platform.OS === 'web') {
    return (
      <TouchableOpacity onPress={() => onValueChange(!value)} style={styles.container}>
      <View style={[styles.checkbox, value && styles.checked]}>
        {value && (
          <View style={styles.icon}>
            <CheckSign width={12} height={12} />
          </View>
        )}
      </View>
    </TouchableOpacity>
    );
  } else {
    return (
      <CheckBox
        value={value}
        onValueChange={onValueChange}
        tintColors={{ true: '#59C09B', false: '#ccc' }}
        style={{ width: 20, height: 20 }}
      />
    );
  }
};

export default CustomCheckBox;
