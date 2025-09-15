// OrganizerRating.tsx
// This component displays the organizer's rating using stars.
import {View, Text} from 'react-native';
import React from 'react';
// import * as PropTypes from 'prop-types';

// Import Styles
import styles from './Styles/Web';

interface OrganizerRatingProps {
  rating: number;
}


const OrganizerRating: React.FC<OrganizerRatingProps> = ({rating = 5}) => {
  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={styles.star}>
          {i <= rating ? '⭐' : '☆'}
        </Text>,
      );
    }
    return stars;
  };

  return <View style={styles.starsContainer}>{renderStars()}</View>;
};

// OrganizerRating.propTypes = {
//   rating: PropTypes.number,
// };

export default OrganizerRating;
