// OrganizerRating.tsx
// This component displays the organizer's rating using stars.
import { View, Text, Platform } from 'react-native';
import React from 'react';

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

const OrganizerRating = ({ rating = 5 }) => {
  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={styles.star}>
          {i <= rating ? '⭐' : '☆'}
        </Text>
      );
    }
    return stars;
  };

  return (
      <View style={styles.starsContainer}>{renderStars()}</View>
  );
};

export default OrganizerRating;
