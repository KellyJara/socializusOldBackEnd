// FR un button de like pour une activité
// EN A like button for an activity.

import React, { useState } from "react";
import { Pressable, ViewStyle } from "react-native";
import { Vectors } from "../../../constants/Vectors";



const ActivityLikeButton = () => {
  const [activityIsLiked, setActivityIsLiked] = useState<boolean>(false);

  return (
    <Pressable
      onPress={() => setActivityIsLiked(!activityIsLiked)}
  
    >
      {activityIsLiked ? (
        <Vectors.UsersInteractionColorsHeartRed width={32} height={32}/>
      ) : (
        <Vectors.UsersInteractionBlackAndWhiteHeartGrey width={32} height={32}/>
      )}
    </Pressable>
  );
};

export default ActivityLikeButton;