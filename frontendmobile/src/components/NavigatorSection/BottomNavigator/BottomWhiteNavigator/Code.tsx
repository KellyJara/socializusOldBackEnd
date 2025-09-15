import React from "react";
import { View,Text, Platform, TouchableOpacity } from 'react-native';

// Import Styles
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

interface BottomWhiteNavItem {
    label: string;
    onPress: () => void;
    disabled?: boolean;
}

interface BottomWhiteNavProps {
    items: BottomWhiteNavItem[];
}

const BottomWhiteNav: React.FC<BottomWhiteNavProps> = ({ items }) => {
    return(
        <View style={styles.container}>
            {items.map((item,index) => {
                const { label, onPress, disabled = false } = item; 
                return (
                <TouchableOpacity 
                    key={index} 
                    style={[styles.buttonContainer, disabled && {backgroundColor: 'lightgrey'}]} 
                    onPress={onPress}
                >
                    <Text style={styles.buttonText}>{label}</Text>
                </TouchableOpacity>
                );
            })}
        </View>
    );
};

export default BottomWhiteNav;