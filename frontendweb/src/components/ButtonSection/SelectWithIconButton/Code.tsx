//FR afficher un bouton avec une icône et du texte, conçu pour être pressable
//EN "Display a button with an icon and text, designed to be pressable.

// Import modules
import React from "react";
import { View, Text, Pressable, ViewStyle, TextStyle } from "react-native";

// styles selon la plateforme
import styles from "./Styles/Web";

// Define the prop types for the component
interface SelectButtonWithIconProps {
    icon: React.ReactNode;
    text: string;
    onPress: () => void;
    selected?: boolean;
}

// Logique de component commence ici -----------------------------------------------------
const SelectButtonWithIcon: React.FC<SelectButtonWithIconProps> = ({ icon, text, onPress, selected = false }) => {
    return (
        <Pressable onPress={onPress} style={[styles.container, selected && styles.selectedContainer]}>
            <View style={styles.Vectorsection as ViewStyle}>
                {icon}
            </View>
            <View style={styles.textSection as ViewStyle}>
                <Text style={styles.text as TextStyle}>{text}</Text>
            </View>
        </Pressable>
    );
}

export default SelectButtonWithIcon;
