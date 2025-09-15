import React from "react";
import { View,Text, TouchableOpacity } from 'react-native';

// Import Styles
import styles from "./Styles/Web";

interface BottomWhiteNavItem {
    label: string;
    onPress: () => void;
    disabled?: boolean;
}

interface BottomWhiteNavProps {
    items: BottomWhiteNavItem[];
}

const BottomWhiteNavigator: React.FC<BottomWhiteNavProps> = ({ items }) => {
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

export default BottomWhiteNavigator;