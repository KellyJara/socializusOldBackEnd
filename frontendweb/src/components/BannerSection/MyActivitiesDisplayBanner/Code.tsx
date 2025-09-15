// 🇫🇷 Ce composant affiche une bannière avec un texte dynamique. Il utilise une propriété `Json` pour afficher le contenu du texte dans la bannière.  
// 🇬🇧 This component displays a banner with dynamic text. It uses a `Json` prop to display the text content in the banner.


//it's composant for bannerDisplay 
import React from 'react';
import { Text, View } from 'react-native';
// Import Styles
import styles from "./Styles/Web";

interface ActivityBannerProps {
  Json: string;
}
const MyActivitiesDisplayBanner: React.FC<ActivityBannerProps> = ({ Json }) => {

  return (
    <View style={styles.container}>
      <View style={styles.ribbon}>
        <Text style={styles.text}>{Json}</Text>
        <View style={[styles.borderTriangle, styles.leftBorderTriangle]} />
        <View style={[styles.borderTriangle, styles.rightBorderTriangle]} />
      </View>
    </View>
  );
};

export default MyActivitiesDisplayBanner;
