//it's composant for ProfilActivitiesBanner
import React from 'react';
import { Text, View } from 'react-native';
// Import Styles
import styles from "./Styles/Web";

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
