import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import Gold from '../../assets/Vectors/Achievements/Stars/Gold.svg';

const StarRating = ({ maxStars = 5, size = 80, onRate }: {
  maxStars?: number;
  size?: number;
  onRate?: (_rating: number) => void;
}) => {
  const [rating, setRating] = useState(0);

  const handlePress = (index: number) => {
    setRating(index + 1);
    onRate?.(index + 1);
  };

  return (
    <View style={{ flexDirection: 'row' }}>
      {[...Array(maxStars)].map((_, index) => {
        const isActive = index < rating;
        return (
          <TouchableOpacity
            key={index}
            onPress={() => handlePress(index)}
            activeOpacity={0.7}
            style={{
              // Réduction manuelle de l'espace
              paddingHorizontal: 1, // réduit l'espace sur les côtés
              transform: [{ scale: 0.95 }], // ajuste visuellement
            }}
          >
            <Gold
              width={size}
              height={size}
              fill="#FFD700"
              opacity={isActive ? 1 : 0.15}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default StarRating;