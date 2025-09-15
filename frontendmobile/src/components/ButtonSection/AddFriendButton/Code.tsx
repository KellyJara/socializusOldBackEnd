import React from 'react';
import { Text, Pressable, ViewStyle } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { Vectors } from '../../../constants/Vectors';
import Styles from '../../../pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Styles/Android'; // Chemin vers les styles globaux ou dédiés

interface AddFriendButtonProps {
  onPress: () => void; // Callback pour gérer le clic
  style?: ViewStyle;
}

const getStyles = () => {
  return Styles;
};

const AddFriendButton: React.FC<AddFriendButtonProps> = ({ onPress, style }) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const styles = getStyles();

  return (
    <Pressable style={[styles.actionButton, styles.addFriendButton, style]} onPress={onPress}>
      <Vectors.ProfilesAddFriend width={18} height={18} />
      <Text style={styles.buttonText}>
        {translations.JsonProfilePages.JsonMyProfileScreen.JsonAddFriend}
      </Text>
    </Pressable>
  );
};

export default AddFriendButton;