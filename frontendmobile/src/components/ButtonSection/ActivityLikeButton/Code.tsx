// FR un button de like pour une activité
// EN A like button for an activity."

import React from 'react';
import { Pressable } from "react-native/types";
import { Vectors } from "../../../constants/Vectors";

const ActivityLikeButton = () => {
  const liked = false; // Remplacer avec la vraie valeur le moment venu
  return (
    <Pressable>
      {liked ? <Vectors.UsersInteractionColorsHeartRed /> : <Vectors.UsersInteractionBlackAndWhiteHeartGrey  />}
    </Pressable>
  )
}
export default ActivityLikeButton;
