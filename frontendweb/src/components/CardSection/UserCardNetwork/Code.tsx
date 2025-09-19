// 🇫🇷 Affiche une carte d'un utilisateur du reseau avec son image de profil, son nom, sa ville, permet de naviguer vers son profil, de l'ajouter en ami et de like son profil. (FrameFigma022B)
// 🇬🇧 Display a user card from the network with their profile picture, name, and city; allow navigation to their profile, the option to add them as a friend, and to like their profile. (FrameFigma022B)
import React, {useState} from 'react';
import {useNavigation, ParamListBase, NavigationProp} from '@react-navigation/native';
import {View, Text, Image, Pressable} from 'react-native';
import {User} from '../../../redux/Features/Users/userTypes';
import {hostname} from '../../../../hostName/hostName';
import {Vectors} from '../../../constants/Vectors';
import ProfileMedal from '../../../components/ProfileSection/ProfileMedal/Code';
import AddFriendModal from '../../../components/ModalPopUpModule/ModalSection/AddFriendModal/Code';
import {CompleteProfileScreen} from '../../../components/ModalPopUpModule/AddFriendPopUpSection/CompleteProfileToChatScreen/Code';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';

// Import Styles
import styles from './Styles/Web';

interface UserCardNetworkProps {
  user: User;
  isFriend: boolean;
}

const UserCardNetwork: React.FC<UserCardNetworkProps> = ({user, isFriend}) => {
  const {user: currentUser} = useSelector((state: RootState) => state.user);

  const navigation: NavigationProp<ParamListBase> = useNavigation();

  // Image profile of the user
  const imageUrl = user.profile.mainProfileImageUrl ? user.profile.mainProfileImageUrl : `${hostname}/uploads/${user.profile.mainProfileImageUrl}`;

  const [showModal, setShowModal] = useState(false);
  const toggleModal = () => setShowModal(!showModal);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const toggleCompleteModal = () => setShowCompleteModal(!showCompleteModal);

  function completeProfile(): boolean {
    return (
      !!currentUser?.profile.dateOfBirth &&
      (!!currentUser?.preferences.useMyBirthday || !!currentUser.preferences.useMyPhone || !!currentUser.preferences.useMyEmail || !!currentUser.preferences.useMyLastName)
    );
  }

  // Show add friend modals
  const handleAddFriend = async () => {
    try {
      return completeProfile() ? toggleModal() : toggleCompleteModal();
    } catch (error) {
      console.error("Erreur lors de l'ajout des points :", error);
    }
  };

  // Format the city to show only the first 15 characters
  const formattedCity = user?.profile.city?.split(',')[0]?.trim().slice(0, 15);

  return (
    <>
      <Pressable onPress={() => navigation.navigate('ProfileScreen', {userId: user._id})}>
        <View style={styles.userContainer}>
          <Image source={{uri: imageUrl}} style={[styles.profileImage, isFriend ? styles.profileImageFriend : styles.profileImage]} />
          <View style={styles.profileMedal}>
            <ProfileMedal
              role={user.preferences.rolePremium}
              points={user.basicInfo.appPoints || 0}
              noOfSponsorships={user.social.sponsoredUsers?.length || 0}
              isAmbassador={false}
              size={40}
            />
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user.basicInfo.pseudo}</Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Vectors.MapsPinBlackAndWhite width={18} height={18} />
              <Text style={styles.userCity}>{formattedCity}</Text>
            </View>
          </View>
          <View style={styles.InteractionContainer}>
                <Pressable onPress={() => console.log("Pressed")} style={styles.interactionLike}>
                <Vectors.UsersInteractionColorsHeartEmpty width={18} height={18} />
              </Pressable>
            {!isFriend && (
              <Pressable onPress={handleAddFriend} style={styles.interactionAddFriend}>
                <View style={{backgroundColor: '#1fa2f3ff', borderRadius: 25, width: 22, height: 22}}>
                  <Vectors.ProfilesAddFriend viewBox='0 0 25 25' width={18} height={18} style={{transform: 'translateX(15%) translateY(15%)'}}/>
                </View>
              </Pressable>
            )}
          </View>
        </View>
      </Pressable>
      <AddFriendModal visible={showModal} onClose={toggleModal} currentUser={user} />
      <CompleteProfileScreen onClose={toggleCompleteModal} isVisible={showCompleteModal} userFriendId={user._id} />
    </>
  );
};

export default UserCardNetwork;
