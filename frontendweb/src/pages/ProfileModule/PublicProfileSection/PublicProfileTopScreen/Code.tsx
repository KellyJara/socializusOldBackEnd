import React, {useEffect, useState} from 'react';
import {View, ImageBackground, Text, useWindowDimensions} from 'react-native';
import {Vectors} from '../../../../constants/Vectors';
import ProfileMedal from '../../../../components/ProfileSection/ProfileMedal/Code';
import AddFriendModal from '../../../../components/ModalPopUpModule/ModalSection/AddFriendModal/Code';
import ChatModal from '../../../../components/ModalPopUpModule/ModalSection/ChatModal/Code';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {CompleteProfileScreen} from '../../../../components/ModalPopUpModule/AddFriendPopUpSection/CompleteProfileToChatScreen/Code';
import {OnlyFriendsChatModal} from '../../../../components/ModalPopUpModule/AddFriendPopUpSection/CompleteProfileToChatScreen/OnlyFriendsCanChatModal';
import {User} from '../../../../redux/Features/Users/userTypes';
import StyleMobile from './Styles/StyleMobile';
import StyleDesktop from './Styles/StyleDesktop';

import MyButtonPress from '../../../../components/ButtonSection/PressButton/Code';
import MyModal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';
import ShadowBanModal from '../../../../components/ModalPopUpModule/ModalSection/ShadowBanModal/Code';
import {userServices} from '../../../../services/user/UserServices';
import {MainRootStackParamsList} from '../../../../types/Navigation/RootStackTypes';
import UnBanModal from '../../../../components/ModalPopUpModule/ModalSection/UnbanModal/Code';
import UserDeleteModal from '../../../../components/ModalPopUpModule/ModalSection/UserDeleteModal/Code';
import BlockUnblockButton from '../../../../components/ButtonSection/BlockUserButton/Code';
import AddFriendButton from '../../../../components/ButtonSection/AddFriendButton/Code';
import UserLikeButton from '../../../../components/ButtonSection/UserLikeButton/Code';
import UserChatButton from '../../../../components/ButtonSection/UserChatButton/Code';

interface PublicProfileTopScreenProps {
  userId: string;
  status: boolean;
  user: User | null;
  initialProfileOwner: User;
}

interface NavigationParams {
  userId: string;
}

const getStyles = (width: number) => {
  return width <= 480 ? StyleMobile : StyleDesktop;
};

const PublicProfileTopScreen = ({userId, initialProfileOwner, status}: PublicProfileTopScreenProps) => {
  const {user} = useSelector((state: RootState) => state.user);
  const {translations} = useSelector((state: RootState) => state.language);
  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const [profileOwnerState, setProfileOwnerState] = useState<User>(initialProfileOwner);

  const [showModal, setShowModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [showOnlyFriendsChatModal, setShowOnlyFriendsChatModal] = useState(false);
  const toggleChatModal = () => setShowChatModal(!showChatModal);
  const toggleModal = () => setShowModal(!showModal);
  const toggleCompleteModal = () => setShowCompleteModal(!showCompleteModal);
  const toggleOnlyFriendsChatModal = () => setShowOnlyFriendsChatModal(!showOnlyFriendsChatModal);
  const [userPoints, setUserPoints] = useState<number>(profileOwnerState.basicInfo.appPoints || 0); // Use profileOwnerState
  const styles = getStyles(width);
  const [shadowBanModalVisible, setShadowBanModalVisible] = useState(false);
  const [unbanModalVisible, setUnbanModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const navigation = useNavigation<NativeStackNavigationProp<MainRootStackParamsList>>();

  // Function to re-fetch the latest profile owner data
  const fetchProfileOwner = async () => {
    try {
      const updatedProfileOwner = await userServices.getUserById(userId);
      if (updatedProfileOwner) {
        setProfileOwnerState(updatedProfileOwner);
        setUserPoints(updatedProfileOwner.appPoints ?? 0);
      }
    } catch (error) {
      console.error('Error fetching updated profile owner data:', error);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchProfileOwner();
    }, [userId]),
  );

  useEffect(() => {
    fetchProfileOwner();
  }, [userId]);

useEffect(() => {
  const fetchUserData = async () => {
    // Validar que los IDs existen antes de llamar al servicio
    if (!user?._id || !profileOwnerState?._id) {
      console.warn('User ID o Profile Owner ID no están definidos');
      return;
    }

    try {
      await userServices.addVisiteProfile(user._id, profileOwnerState._id);
    } catch (error) {
      console.error('Erreur lors de la récupération des points :', error);
    }
  };

  fetchUserData();
}, [user?._id, profileOwnerState?._id]);

  useEffect(() => {
    console.log('ProfileOwnerState a changé:');
    console.trace();
    if (profileOwnerState) {
      console.log('Friends du profileOwnerState:', profileOwnerState.friends);
    }
  }, [profileOwnerState]);
  if (!profileOwnerState) {
    return <Text>Loading profile...</Text>;
  }

  function friendsWithUser(): boolean {
    return profileOwnerState?.friends?.includes(user?._id) ?? false;
  }

  function completeProfile(): boolean {
    return !!user?.preferences.useMyBirthday || !!user?.preferences.useMyPhone || !!user?.preferences.useMyLastName;
  }

  async function getTodayContactedUsers(): Promise<number> {
    const contactedUsers: string[] = [];
    console.log('contactedUsers', contactedUsers);

    const count = 0;

    return count;
  }

  // Function that checks if the user is allowed to send a message
  async function _canSendMessage(): Promise<boolean> {
    const count = await getTodayContactedUsers();
    console.log('count', count);

    if (!friendsWithUser()) {
      if (user?.basicInfo.roleApp === 'admin' || user?.basicInfo.roleApp === 'ambassadorUser') {
        return true;
      }
      switch (user?.preferences.rolePremium) {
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

  // Function to shadow ban a user
  const shadowBanUser = async (_id: string) => {
    try {
      console.log('shadowBanUser before', _id);
      await userServices.shadowBanUser(_id);
      console.log('shadowBanUser after', _id);
      setShadowBanModalVisible(false);
      fetchProfileOwner();
      navigation.push('ProfileScreen', {userId: _id} as NavigationParams);
      navigation.push('Activities');
      console.log('user shadow ?', profileOwnerState.basicInfo.isShadowBanned);
    } catch (error) {
      console.error('Error banning user:', error);
    }
  };

  const handleAddFriend = async () => {
    try {
      if (completeProfile()) {
        toggleModal();
      } else {
        toggleCompleteModal();
      }
    } catch (error) {
      console.error("Erreur lors de l'ajout des points :", error);
    }
  };

  // Function to unban a user
  const unBanUser = async (_id: string) => {
    try {
      await userServices.unBanUser(_id);
      setUnbanModalVisible(false);
      fetchProfileOwner();
      navigation.push('ProfileScreen', {userId: _id} as NavigationParams);
      navigation.push('Activities');
      console.log('user shadow ?', profileOwnerState.basicInfo.isShadowBanned);
    } catch (error) {
      console.error('Error banning user:', error);
    }
  };

  const trashUser = async (userId: string) => {
    try {
      console.log('deleteUser before', userId);
      await userServices.deleteUser(userId);
      navigation.push('Activities');
    } catch (error) {
      console.error('Error deleting activity:', error);
    }
  };

  return (
    <>
      {/* Modales de shadowban et unban */}
      <MyModal modalVisible={shadowBanModalVisible} onClose={() => setShadowBanModalVisible(false)} w={400}>
        <ShadowBanModal setModalVisible={setShadowBanModalVisible} shadowBanAct={() => shadowBanUser(profileOwnerState._id)} type="user" />
      </MyModal>
      <MyModal modalVisible={unbanModalVisible} onClose={() => setUnbanModalVisible(false)} w={400}>
        <UnBanModal setModalVisible={setUnbanModalVisible} unBanAct={() => unBanUser(profileOwnerState._id)} type="user" />
      </MyModal>
      <MyModal modalVisible={deleteModalVisible} onClose={() => setDeleteModalVisible(false)} w={400}>
        <UserDeleteModal setModalVisible={setDeleteModalVisible} deleteAct={() => trashUser(profileOwnerState._id)} />
      </MyModal>
      {!friendsWithUser() ? <AddFriendModal visible={showModal} onClose={toggleModal} currentUser={profileOwnerState} /> : null}
      <CompleteProfileScreen onClose={toggleCompleteModal} isVisible={showCompleteModal} userFriendId={profileOwnerState._id} action="addFriend" />
      <OnlyFriendsChatModal onClose={toggleOnlyFriendsChatModal} isVisible={showOnlyFriendsChatModal} />
      <View style={styles.container}>
        <ImageBackground source={{uri: profileOwnerState?.profile.mainProfileImageUrl}} style={styles.profileImage}>
          {user?.basicInfo.roleApp === 'admin' || user?.basicInfo.roleApp === 'moderatorUser' ? (
            profileOwnerState?.basicInfo.isShadowBanned ? (
              <MyButtonPress
                text={'Unban'}
                txtCol="black"
                txtS={20}
                txtFW="bold"
                w={190}
                h={47}
                bgC={'#C0C0C0'}
                br={10}
                cb={() => setUnbanModalVisible(true)}
                Icon={Vectors.SettingsShadowBan}
              />
            ) : (
              <MyButtonPress
                text={'Shadow Ban'}
                txtCol="white"
                txtS={20}
                txtFW="bold"
                w={190}
                h={47}
                br={10}
                cb={() => setShadowBanModalVisible(true)}
                Icon={Vectors.SettingsShadowBan}
                bgC={'black'}
              />
            )
          ) : null}
          {user?.basicInfo.roleApp === 'admin' ? (
            <MyButtonPress
              text={translations.JsonAlert.JsonAlertDelete}
              txtCol="white"
              txtS={20}
              txtFW="bold"
              w={190}
              h={47}
              bgC={'red'}
              br={10}
              cb={() => setDeleteModalVisible(true)}
              Icon={Vectors.SettingsDeleteAccount}
            />
          ) : null}
          {status && <View style={styles.statusOnline} />}
          <UserLikeButton profileOwnerId={profileOwnerState._id} styles={{likeButton: styles.likeButton}} />
          <View style={styles.cupIconContainer}>
            <View style={styles.cupIcon}>
              <ProfileMedal
                role={
                  profileOwnerState?.preferences.rolePremium === 'diamondStarUser'
                    ? 'diamondStarUser'
                    : profileOwnerState?.preferences.rolePremium === 'emeraldStarUser'
                    ? 'emeraldStarUser'
                    : profileOwnerState?.preferences.rolePremium === 'rubyStarUser'
                    ? 'rubyStarUser'
                    : profileOwnerState?.preferences.rolePremium === 'goldStarUser'
                    ? 'goldStarUser'
                    : 'noStarUser'
                }
                points={userPoints || 0}
                isAmbassador={false}
                size={54}
              />
            </View>
          </View>
          {userId !== user?._id ? (
            <View style={styles.btnsAmiContainer}>
              <>
              {!isMobile && (
                <>
              {friendsWithUser() ? null : <AddFriendButton onPress={handleAddFriend} />}
              <UserChatButton
                userId={userId}
                profileOwnerState={profileOwnerState}
                toggleChatModal={toggleChatModal}
                toggleOnlyFriendsChatModal={toggleOnlyFriendsChatModal}
                friendsWithUser={friendsWithUser}
              />
              {showChatModal && (
              user?._id && profileOwnerState?._id && (
              <ChatModal
                  activityId={''}
                  isVisible={showChatModal}
                  closeModal={() => toggleChatModal()}
                  participants={[user?._id, profileOwnerState._id]}
                />
              ))}
              <BlockUnblockButton 
                currentUserId={user?._id} 
                profileOwnerId={profileOwnerState._id} 
                onToggle={fetchProfileOwner} 
                />
                </>
              )}
              
              </>
            </View>
          ) : null}
        </ImageBackground>
      </View>
    </>
  );
};

export default PublicProfileTopScreen;
