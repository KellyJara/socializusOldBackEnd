import React from 'react';
import {Text, Pressable, useWindowDimensions} from 'react-native';
import {Vectors} from '../../../constants/Vectors';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import IUser from '../../../types/User/IUser';

// Assume StylesWeb is imported or defined similarly to the original file
import StylesWeb from '../../../pages/ProfileModule/PublicProfileSection/PublicProfileTopScreen/Styles/StyleMobile'; // You might need to adjust this path

interface UserChatButtonProps {
  userId: string; // The ID of the user whose profile is being viewed
  profileOwnerState: IUser; // The profile owner object (IUser or similar)
  toggleChatModal: () => void;
  toggleOnlyFriendsChatModal: () => void;
  friendsWithUser: () => boolean;
}

const getStyles = () => {
  return StylesWeb;
};

const UserChatButton = ({
  toggleChatModal,
  toggleOnlyFriendsChatModal,
  friendsWithUser,
}: UserChatButtonProps) => {
  const {user} = useSelector((state: RootState) => state.user);
  const {translations} = useSelector((state: RootState) => state.language);

  const styles = getStyles();
  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const isTablet = width >= 481 && width < 1024;

  // Function that checks if the user is allowed to send a message
  async function canSendMessage(): Promise<boolean> {
    const count = 0;


    if (!friendsWithUser()) {
      if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
        return true;
      }
      switch (user.rolePremium) {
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
        const allowed = await canSendMessage();
        if (allowed) {
          toggleChatModal();
          // Logic to set currentChatId should ideally happen when the chat is opened/created
          // For now, we'll keep the useEffect in the parent for initial chatId setting
        } else {
          toggleOnlyFriendsChatModal();
        }
      }}
      style={[styles.actionButton, styles.chatButton]}>
      {isMobile || isTablet ? (
        <Vectors.ProfilesChatColors width={18} height={18} />
      ):(
        <>
        <Vectors.ProfilesChatColors width={18} height={18} />
        <Text style={styles.buttonText}>
        {translations.JsonProfilePages.JsonMyProfileScreen.JsonChat}
        </Text>
        </>
      )}
     
    </Pressable>
  );
};

export default UserChatButton;