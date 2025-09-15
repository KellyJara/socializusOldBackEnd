// 🇫🇷 Ce composant affiche une bannière avec un texte dynamique passé en tant que propriété `Json`. 
// 🇬🇧 This component displays a banner with dynamic text passed as the `Json` prop. 


//it's composant for onlinebanner 
import React from 'react';
import { Text, View, Platform } from 'react-native';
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

interface ActivityBannerProps {
      Json: string;
    }   
const ActivityBanner: React.FC<ActivityBannerProps> = ({ Json }) => {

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
    
export default ActivityBanner;
