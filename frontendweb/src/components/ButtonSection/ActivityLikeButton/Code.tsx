// FR un button de like pour une activité
// EN A like button for an activity.

import React, { useState } from "react";
import { Pressable, ViewStyle } from "react-native";
import { Vectors } from "../../../constants/Vectors";

interface ActivityLikeButtonProps {
  styles: {
    likeButton: ViewStyle;
    // Add other styles that might be needed from the parent component
  };
}

const ActivityLikeButton = ({ styles }: ActivityLikeButtonProps) => {
  const [activityIsLiked, setActivityIsLiked] = useState<boolean>(false);

  return (
    <Pressable
      onPress={() => setActivityIsLiked(!activityIsLiked)}
      style={styles.likeButton as ViewStyle}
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