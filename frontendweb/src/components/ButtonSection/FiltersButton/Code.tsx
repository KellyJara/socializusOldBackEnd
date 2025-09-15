import { Text, View, ViewStyle, TextStyle } from 'react-native';
import React from 'react';
import Vectors from '../../../constants/Vectors';
// Import Styles
import styles from "./Styles/Web";

const ButtonFilters: React.FC = () => {
    return (
        <View style={styles.button as ViewStyle}>
            <Vectors.FiltresButton width={25} height={25} color="white" />
            <Text style={styles.text as TextStyle}>Filters</Text>
        </View>
    );
};

export default ButtonFilters;
