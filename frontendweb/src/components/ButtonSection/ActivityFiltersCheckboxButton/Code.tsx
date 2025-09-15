import { TouchableOpacity, View } from 'react-native';
import CheckSign from '../../../../../frontendmobile/src/assets/Vectors/Achievements/Sign/CheckSign.svg';
import React from 'react';

interface CustomCheckBoxProps {
  value: boolean;
  onValueChange: (_newValue: boolean) => void;
}
// import styles
import styles from "./Styles/Web";

const CustomCheckBox = ({ value, onValueChange }: CustomCheckBoxProps) => {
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
};

export default CustomCheckBox;
