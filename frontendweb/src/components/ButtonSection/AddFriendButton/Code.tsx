// src/components/Buttons/AddFriendButton/AddFriendButton.tsx
import React from 'react';
import { Text, Pressable, ViewStyle, useWindowDimensions} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { Vectors } from '../../../constants/Vectors';

// Assume StylesWeb is imported or defined similarly to the original file
import StyleDesktop from '../../../pages/ProfileModule/PublicProfileSection/PublicProfileResponsiveBottoms/Styles/StyleDesktop'
import StyleMobile from '../../../pages/ProfileModule/PublicProfileSection/PublicProfileResponsiveBottoms/Styles/StyleMobile'

interface AddFriendButtonProps {
  onPress: () => void; // Callback pour gérer le clic
  style?: ViewStyle;
}

const getStyles = (width: number) => {
  return width <= 480 ? StyleMobile : StyleDesktop;
};

const AddFriendButton: React.FC<AddFriendButtonProps> = ({ onPress, style }) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const {width} = useWindowDimensions();
  const styles = getStyles(width);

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