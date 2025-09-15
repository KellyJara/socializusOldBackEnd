import React, { useState, useEffect } from 'react';
import { Pressable, ViewStyle } from 'react-native';
import { Vectors } from '../../../constants/Vectors'; 
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store'; 

interface UserLikeButtonProps {
  profileOwnerId: string;
  styles: {
    likeButton: ViewStyle;
    // Add other styles that might be needed from the parent component if any
  };
}

const UserLikeButton = ({ profileOwnerId, styles }: UserLikeButtonProps) => {
  const [userIsLiked, setUserIsLiked] = useState<boolean>(false);
  const { user } = useSelector((state: RootState) => state.user);

  // Function to retrieve the "like" status when the component mounts or profileOwnerId changes
  const fetchLikeStatus = async () => {
    try {
      if (user?._id && profileOwnerId) {
        setUserIsLiked(false);
      }
    } catch (error) {
      console.error('Error fetching user like status:', error);
    }
  };

  useEffect(() => {
    fetchLikeStatus();
  }, [profileOwnerId, user._id]); // Re-fetch when the profile owner or current user changes

  // This function handles adding or removing a like on a user's profile.
  const toggleLike = async () => {
    setUserIsLiked((prevIsLiked) => !prevIsLiked);

    try {
      console.log("Liked")
    } catch (error) {
      console.error('Error toggling like:', error);
      setUserIsLiked((prevIsLiked) => !prevIsLiked);
    }
  };

  if (user?._id === profileOwnerId) {
    return null;
  }

  return (
    <Pressable onPress={toggleLike} style={styles.likeButton as ViewStyle}>
      {userIsLiked ? (
        <Vectors.UsersInteractionColorsHeartRed width={45} height={37} />
      ) : (
        <Vectors.UsersInteractionBlackAndWhiteHeartGrey width={45} height={37} />
      )}
    </Pressable>
  );
};

export default UserLikeButton;