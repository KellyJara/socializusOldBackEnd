import React, { useState, useEffect } from 'react';
import { Text, Pressable, ViewStyle, useWindowDimensions } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { userServices } from '../../../services/user/UserServices';
import { ParticipantsServices } from '../../../services/activities/ParticipantsServices';
import { Vectors } from '../../../constants/Vectors';
import StylesWeb from './Styles/Web'; // Assurez-vous d'importer les styles appropriés

interface BlockUnblockButtonProps {
  currentUserId: string;
  profileOwnerId: string;
  style?: ViewStyle;
  onToggle?: () => void;
}

const getStyles = () => {
  return StylesWeb;
};

const BlockUnblockButton: React.FC<BlockUnblockButtonProps> = ({
  currentUserId,
  profileOwnerId,
  style,
  onToggle,
}) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const styles = getStyles();
  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const isTablet = width >= 481 && width < 1024;
  const [isBlocked, setIsBlocked] = useState(false);

  // Fr Cette fonction vérifie si l'utilisateur est bloqué par l'auteur de l'activité.
  // Gb This function checks if the user is blocked by the author of the activity.
   const checkIfBlocked = async () => {
    try {
      console.log("BlockUnblockButton: checkIfBlocked called.");
      console.log(`BlockUnblockButton: currentUserId = ${currentUserId}, profileOwnerId = ${profileOwnerId}`);
      const author = await userServices.getUserById(currentUserId);
      
      if (author) {
        console.log("BlockUnblockButton: Fetched current user (author) data:", author);
        // Assuming author.blockList is an array of user IDs that the current user has blocked
        if (author.blockList && Array.isArray(author.blockList)) {
          const isCurrentlyBlocked = author.blockList.includes(profileOwnerId);
          console.log(`BlockUnblockButton: author.blockList =`, author.blockList);
          console.log(`BlockUnblockButton: Is ${profileOwnerId} in blockList? ${isCurrentlyBlocked}`);
          setIsBlocked(isCurrentlyBlocked);
        } else {
          console.log("BlockUnblockButton: author.blockList is missing or not an array.");
          setIsBlocked(false); 
        }
      } else {
        console.log("BlockUnblockButton: Failed to fetch current user (author) data.");
        setIsBlocked(false);
      }
    } catch (error) {
      console.error("BlockUnblockButton: Error fetching author or blockList:", error);
      setIsBlocked(false); 
    }
  };

  useEffect(() => {
    console.log("BlockUnblockButton: useEffect triggered. Re-checking block status.");
    checkIfBlocked();
  }, [currentUserId, profileOwnerId]); // Depend on these props to re-check status

  const handleToggleBlock = async () => {
    try {
      console.log(`BlockUnblockButton: handleToggleBlock called. Currently blocked: ${isBlocked}`);
      if (isBlocked) {
        console.log("BlockUnblockButton: Attempting to UNBLOCK user.");
        await userServices.blockOrUnblockUser('unblock', currentUserId, profileOwnerId);
        await ParticipantsServices.leaveUnapprovedListAndUnBlock(currentUserId, profileOwnerId);
        setIsBlocked(false); // Optimistic UI update
        console.log("BlockUnblockButton: Unblock operation sent. UI set to unblocked.");
      } else {
        console.log("BlockUnblockButton: Attempting to BLOCK user.");
        await userServices.blockOrUnblockUser('block', currentUserId, profileOwnerId);
        await ParticipantsServices.leaveUnapprovedListAndBlock(currentUserId, profileOwnerId);
        setIsBlocked(true); // Optimistic UI update
        console.log("BlockUnblockButton: Block operation sent. UI set to blocked.");
      }
      
      // Call the onToggle prop to trigger parent re-fetch
      if (onToggle) {
        console.log("BlockUnblockButton: Calling onToggle prop.");
        onToggle(); 
      }
    } catch (error) {
      console.error('BlockUnblockButton: Error toggling block status:', error);
      // Revert optimistic update if error occurs
      setIsBlocked(!isBlocked); 
    }
  };

  return (
    <Pressable style={[styles.actionButton, styles.blockButton, style]} onPress={handleToggleBlock}>
      {isMobile || isTablet ? (
        <Vectors.ProfilesBlockFriend width={18} height={18} />
      ):(
        <>
         <Vectors.ProfilesBlockFriend width={18} height={18} />
         <Text style={styles.buttonText}>
        {isBlocked
          ? translations.JsonProfilePages.JsonMyProfileScreen.JsonUnBlock
          : translations.JsonProfilePages.JsonMyProfileScreen.JsonBlock}
      </Text>
        </>
      )}
     
    </Pressable>
  );
};

export default BlockUnblockButton;