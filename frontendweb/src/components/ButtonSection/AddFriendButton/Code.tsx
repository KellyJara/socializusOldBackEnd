// src/components/Buttons/AddFriendButton/AddFriendButton.tsx
import React from 'react';
import { Text, Pressable, ViewStyle, useWindowDimensions } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { Vectors } from '../../../constants/Vectors';
import StylesWeb from '../../../pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Styles/StyleMobile'; // Chemin vers les styles globaux ou dédiés

interface AddFriendButtonProps {
  onPress: () => void; // Callback pour gérer le clic
  style?: ViewStyle;
}

const getStyles = () => {
  return StylesWeb;
};

const AddFriendButton: React.FC<AddFriendButtonProps> = ({ onPress, style }) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const styles = getStyles();
  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const isTablet = width >= 481 && width < 1024;

  return (
   <Pressable style={[styles.actionButton, styles.addFriendButton, style]} onPress={onPress}>
    {isMobile || isTablet ? (
    <Vectors.ProfilesAddFriend width={18} height={18} />
  ) : (
    <>
      <Vectors.ProfilesAddFriend width={18} height={18} />
      <Text style={styles.buttonText}>
        {translations.JsonProfilePages.JsonMyProfileScreen.JsonAddFriend}
      </Text>
    </>
  )}
</Pressable>
  );
};

export default AddFriendButton;