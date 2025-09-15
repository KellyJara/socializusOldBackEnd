//FR afficher un bouton avec une icône et du texte, conçu pour être pressable
//EN "Display a button with an icon and text, designed to be pressable.

// Import modules
import React from "react";
import { View, Text, Platform, Pressable, ViewStyle, TextStyle } from "react-native";

// styles selon la plateforme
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

// Define the prop types for the component
interface SelectButtonWithIconProps {
    icon: React.ReactNode;
    text: string;
    onPress: () => void;
    selected?: boolean;
    type?: boolean;
}

// Logique de component commence ici -----------------------------------------------------
const SelectButtonWithIcon: React.FC<SelectButtonWithIconProps> = ({ icon, text, onPress, selected = false, type = true }) => {
    return type ? (
        <Pressable onPress={onPress} style={[styles.container, selected && styles.selectedContainer]}>
            <View style={styles.Vectorsection as ViewStyle}>
                {icon}
            </View>
            <View style={styles.textSection as ViewStyle}>
                <Text style={styles.text as TextStyle}>{text}</Text>
            </View>
        </Pressable>
    ): (
        <Pressable onPress={onPress} style={[styles.container2, selected && styles.selectedContainer2]}>
            <View style={styles.Vectorsection2 as ViewStyle}>
                {icon}
            </View>
            <View style={styles.textSection2 as ViewStyle}>
                <Text style={styles.text2 as TextStyle}>{text}</Text>
            </View>
        </Pressable> 
    );
}

export default SelectButtonWithIcon;
