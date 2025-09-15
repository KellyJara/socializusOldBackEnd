// 🇫🇷 Composant affichant une barre de progression avec un pourcentage.
// 🇬🇧 Component displaying a progress bar with a percentage.


// ProgressBar.tsx
import React from 'react';
import { View, Text } from 'react-native';



// Import Styles
import styles from "./Styles/Web";

interface ProgressBarProps {
  progress: number;
}



const ProgressBar = ({ progress }:ProgressBarProps) => (
  <View style={styles.progressBarContainer}>
    <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
    <Text style={styles.progressText}>{`${Math.floor(progress*100)}%`}</Text>
  </View>
);

export default ProgressBar;
