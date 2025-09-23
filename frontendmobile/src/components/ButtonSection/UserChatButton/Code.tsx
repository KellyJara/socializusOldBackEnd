import React from 'react';
import {Text, Pressable} from 'react-native';
import {Vectors} from '../../../constants/Vectors';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import {User} from '../../../redux/Features/Users/userTypes';

// Assume StylesWeb is imported or defined similarly to the original file
import Styles from '../../../pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Styles/Android'; // You might need to adjust this path

interface UserChatButtonProps {
  userId: string; // The ID of the user whose profile is being viewed
  profileOwnerState: User; // The profile owner object (User or similar)
  friendsWithUser: () => boolean;
}

const getStyles = () => {
  return Styles;
};

const UserChatButton = ({
  friendsWithUser
}: UserChatButtonProps) => {
  const {user} = useSelector((state: RootState) => state.user);
  const {translations} = useSelector((state: RootState) => state.language);

  const styles = getStyles();

  // Function that checks if the user is allowed to send a message
  async function canSendMessage(): Promise<boolean> {
    const count = 0;

    if (!friendsWithUser()) {
      if (user.basicInfo.roleApp === 'admin' || user.basicInfo.roleApp === 'ambassadorUser') {
        return true;
      }
      switch (user.preferences.rolePremium) {
        case 'diamondStarUser':
          if (count < 4) return true;
          break;
        case 'emeraldStarUser':
          if (count <= 3) return true;
          break;
        case 'rubyStarUser':
          if (count <= 2) return true;
          break;
        case 'goldStarUser':
          if (count <= 1) return true;
          break;
        default:
          return false;
      }
    }
    return true;
  }

  return (
    <Pressable
      onPress={async () => {
        const _allowed = await canSendMessage();
      }}
      style={[styles.actionButton, styles.chatButton]}>
      <Vectors.ProfilesChatColors width={18} height={18} />
      <Text style={styles.buttonText}>
        {translations.JsonProfilePages.JsonMyProfileScreen.JsonChat}
      </Text>
    </Pressable>
  );
};

export default UserChatButton;