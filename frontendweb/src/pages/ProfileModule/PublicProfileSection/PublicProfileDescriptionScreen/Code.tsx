// Fr Cette page présente le profil complet d’un membre, incluant ses informations personnelles, ses activités, ses points, et permet de l’ajouter en tant qu’ami (FrameFigma071A).
// 🇬🇧 This page displays a member’s full profile, including personal information, activity, points, and provides the option to add them as a friend (FrameFigma071A).

import React, {useEffect, useState} from 'react';
import {View, Text, useWindowDimensions} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Vectors} from '../../../../constants/Vectors';
import AddFriendModal from '../../../../components/ModalPopUpModule/ModalSection/AddFriendModal/Code';
import {User} from '../../../../redux/Features/Users/userTypes';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {CompleteProfileScreen} from '../../../../components/ModalPopUpModule/AddFriendPopUpSection/CompleteProfileToChatScreen/Code';
import {OnlyFriendsChatModal} from '../../../../components/ModalPopUpModule/AddFriendPopUpSection/CompleteProfileToChatScreen/OnlyFriendsCanChatModal';

import MyModal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';
import ShadowBanModal from '../../../../components/ModalPopUpModule/ModalSection/ShadowBanModal/Code';
import {userServices} from '../../../../services/user/UserServices';
import {MainRootStackParamsList} from '../../../../types/Navigation/RootStackTypes';
import UnBanModal from '../../../../components/ModalPopUpModule/ModalSection/UnbanModal/Code';
import UserDeleteModal from '../../../../components/ModalPopUpModule/ModalSection/UserDeleteModal/Code';
import OrganizerRating from '../../../../components/ProfileSection/Rating/OrganizerRate/OrganizerRating';

//Fr Interface des propriétés utilisées pour l'affichage du haut du profil public d'un utilisateur. Contient l'identifiant utilisateur, son statut en ligne, les données de l'utilisateur connecté,
// le propriétaire du profil affiché, ainsi qu'un indicateur de complétion du profil.
// Gb  Interface for the props used in the public profile top section display.Includes the user ID, online status, connected user's data,
// profile owner's data, and a flag indicating if the profile is complete.

interface PublicProfileDescriptionScreenProps {
  userId: string;
  status: boolean;
  user: User | null;
  profileOwner: User;
}

/**
 * 🇫🇷 Interface définissant les paramètres de navigation, ici uniquement l'identifiant de l'utilisateur.
 * Utilisé pour transmettre des données entre les écrans via le système de navigation.
 *
 * 🇬🇧 Interface defining the navigation parameters, in this case only the user ID.
 * Used to pass data between screens using the navigation system.
 */

interface NavigationParams {
  userId: string;
}

/**
 * 🇫🇷 Fonction utilitaire qui retourne les styles spécifiques à la plateforme utilisée (web, iOS ou Android).
 * Cela permet d’adapter dynamiquement l’apparence de l’application selon l’environnement d’exécution.
 *
 * 🇬🇧 Utility function that returns platform-specific styles (web, iOS, or Android).
 * This allows the app’s appearance to dynamically adapt based on the runtime environment.
 */
import StyleDesktop from './Styles/StyleDesktop';
import StyleMobile from './Styles/StyleMobile';

const getStyles = (isMobile: boolean) => {
  return isMobile ? StyleMobile : StyleDesktop;
};

const PublicProfileDescriptionScreen = ({userId, profileOwner}: PublicProfileDescriptionScreenProps) => {
  const {user} = useSelector((state: RootState) => state.user);
  console.log('user', user);
  const {translations} = useSelector((state: RootState) => state.language);
  const [showModal, setShowModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [showOnlyFriendsChatModal, setShowOnlyFriendsChatModal] = useState(false);
  const [_userIsLiked, setUserIsLiked] = useState<boolean>(false);
  const toggleModal = () => setShowModal(!showModal);
  const toggleCompleteModal = () => setShowCompleteModal(!showCompleteModal);
  const toggleOnlyFriendsChatModal = () => setShowOnlyFriendsChatModal(!showOnlyFriendsChatModal);
  const [userPoints, setUserPoints] = useState<number>(profileOwner.basicInfo.appPoints || 0);
  const [_appPoints, setAppPoints] = useState<number>(user?.basicInfo.appPoints ?? 0);
  console.log('profileOwner', profileOwner);
  const {width} = useWindowDimensions();
  const isMobile = width <= 768;
  const styles = getStyles(isMobile);
  const [shadowBanModalVisible, setShadowBanModalVisible] = useState(false);
  const [unbanModalVisible, setUnbanModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const navigation = useNavigation<NativeStackNavigationProp<MainRootStackParamsList>>();

  // 🇫🇷 Lors du chargement du composant, on enregistre la visite du profil et on met à jour les points du profil visité
  // 🇬🇧 When the component loads, we register the profile visit and update the visited user's points
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        await userServices.addVisiteProfile(user?._id, profileOwner._id);

        const responseData = await userServices.getUserById(profileOwner._id);
        setUserPoints(responseData.appPoints ?? 0);
      } catch (error) {
        console.error('Erreur lors de la récupération des points :', error);
      }
    };

    fetchUserData();
  }, [userId]);

  useEffect(() => {
    setAppPoints(user?.basicInfo.appPoints ?? 0);
  }, [user?.basicInfo.appPoints]);

  // 🇫🇷 Fonction pour récupérer l'état du "like" lorsque l'écran devient actif
  // 🇬🇧 Function to retrieve the "like" status when the screen becomes active

  const fetchStatus = async () => {
    try {
      setUserIsLiked(false);
    } catch (error) {
      console.error('Error fetching user like:', error);
    }
  };

  // 🇫🇷 Utiliser `navigation.addListener` pour actualiser le statut du "like" chaque fois que l'écran devient actif
  // 🇬🇧 Use `navigation.addListener` to update the "like" status each time the screen becomes active

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchStatus();
    });

    return unsubscribe;
  }, [navigation, profileOwner._id, user?._id]);

  /**
   * 🇫🇷 Effet qui s'exécute lorsque `profileOwner` change. Il affiche dans la console un message indiquant que `profileOwner` a changé,
   * puis trace l'exécution et affiche les amis du `profileOwner` si disponible.
   * 🇬🇧 Effect that runs when `profileOwner` changes. It logs a message indicating that `profileOwner` has changed, then traces the execution and logs the `profileOwner`'s friends if available.
   */
  useEffect(() => {
    console.log('ProfileOwner a changé:');
    console.trace();
    if (profileOwner) {
      console.log('Friends du profileOwner:', profileOwner.friends);
    }
  }, [profileOwner]);

  /**
   * 🇫🇷 Effet qui se déclenche lorsque `userId` change. Il récupère les informations sur les "likes" de l'utilisateur courant à partir du serveur et détermine si l'utilisateur actuel a aimé le profil
   * d'un autre utilisateur. Le statut de like est ensuite mis à jour dans l'état.
   * 🇬🇧 Effect that runs when `userId` changes. It fetches the like information for the current user from the server and checks if the current user has liked another user's profile.
   * The like status is then updated in the state.
   */

  useEffect(() => {
    const getUserLikes = async (currentUserId: string): Promise<void> => {
      const userIdStr = await AsyncStorage.getItem('userId');
      const userId = userIdStr || '';
      const data: {likedBy: string; likedUser: string}[] = [];
      const likeStatus = data.some(like => like.likedBy === userId && like.likedUser === currentUserId);
      setUserIsLiked(likeStatus);
    };
    if (userId) {
      getUserLikes(userId);
    }
  }, [userId]);

  if (!profileOwner) {
    return <Text>Loading profile...</Text>;
  }

  /**
   * 🇫🇷 Cette fonction calcule l'âge de l'utilisateur en années, à partir de sa date de naissance.Elle compare l'année actuelle avec celle de la naissance et ajuste en fonction du mois et du jourpour déterminer l'âge exact.
   * 🇬🇧 This function calculates the user's age in years based on their date of birth.It compares the current year with the birth year and adjusts based on the month and dayto determine the exact age.
   */
  const calculYears = (dateOfBirth: string): number => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  };

  /**
   * 🇫🇷 Cette fonction vérifie si l'utilisateur actuel est dans la liste des amis du propriétaire du profil.Elle retourne `true` si l'utilisateur est ami avec le propriétaire du profil, sinon `false`.
   * 🇬🇧 This function checks if the current user is in the profile owner's friend list. It returns `true` if the user is friends with the profile owner, otherwise `false`.
   */
  function _friendsWithUser(): boolean {
    return profileOwner?.friends?.includes(user?._id) ?? false;
  }

  // 🇫🇷 Cette fonction vérifie si le profil est complet.
  // 🇬🇧 This function checks if the profile is complete
  function _completeProfile(): boolean {
    return !! user?.preferences.useMyBirthday || !!user?.preferences.useMyPhone || !!user?.preferences.useMyLastName;
  }

  // 🇫🇷 Fonction pour shadow ban un utilisateur
  // 🇬🇧 Function to shadow ban a user
  const shadowBanUser = async (_id: string) => {
    try {
      console.log('shadowBanUser before', _id);
      await userServices.shadowBanUser(_id);
      console.log('shadowBanUser after', _id);
      // Retour à l'écran de sélection des profils si le shadow ban a fonctionné
      setShadowBanModalVisible(false);
      navigation.push('ProfileScreen', {userId: _id} as NavigationParams);
      navigation.push('Activities');
      // navigation.navigate('ProfileScreen');
      console.log('user shadow ?', profileOwner.basicInfo.isShadowBanned);
    } catch (error) {
      console.error('Error banning user:', error);
    }
  };

  // 🇫🇷 Fonction pour unban une activité
  // 🇬🇧 Function to unban an activity
  const unBanUser = async (_id: string) => {
    try {
      await userServices.unBanUser(_id);
      setUnbanModalVisible(false);
      navigation.push('ProfileScreen', {userId: _id} as NavigationParams);
      navigation.push('Activities');
      console.log('user shadow ?', profileOwner.basicInfo.isShadowBanned);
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

  const adressArray = profileOwner?.profile.city?.split(',');

  return (
    <>
      {/* Modales de shadowban et unban */}
      <MyModal modalVisible={shadowBanModalVisible} onClose={() => setShadowBanModalVisible(false)} w={400}>
        <ShadowBanModal setModalVisible={setShadowBanModalVisible} shadowBanAct={() => shadowBanUser(profileOwner._id)} type="user" />
      </MyModal>
      <MyModal modalVisible={unbanModalVisible} onClose={() => setUnbanModalVisible(false)} w={400}>
        <UnBanModal setModalVisible={setUnbanModalVisible} unBanAct={() => unBanUser(profileOwner._id)} type="user" />
      </MyModal>
      <MyModal modalVisible={deleteModalVisible} onClose={() => setDeleteModalVisible(false)} w={400}>
        <UserDeleteModal setModalVisible={setDeleteModalVisible} deleteAct={() => trashUser(profileOwner._id)} />
      </MyModal>
      {isMobile ? (
        <>
         
          <View style={styles.infosContainer}>
            <Text style={styles.info}>{translations.JsonContactScreen.JsonOrganizer}:</Text>
            <OrganizerRating rating={5} />
            <Text style={styles.info}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonReliability}: -------------</Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.infosContainer2}>
            <Text style={styles.userName} numberOfLines={1}>
              {profileOwner?.basicInfo.pseudo}
            </Text>
            {profileOwner?.preferences.useMyAge && profileOwner?.profile.dateOfBirth && (
              <Text style={styles.info2Text}>
                {calculYears(profileOwner?.profile.dateOfBirth)} {translations.JsonProfilePages.JsonMyProfileScreen.JsonYears}
              </Text>
            )}
            
            <View style={styles.infosCityRow}>
              <Vectors.PinBlackAndWhite width={24} height={24} />

              {/* FR Faire en sorte de toujours afficher la ville
        EN Make sure to always display the city */}
              {adressArray && adressArray.length <= 2 ? (
                <Text>{adressArray[0]}</Text>
              ) : adressArray && adressArray.length == 3 ? (
                <Text>{adressArray[1]}</Text>
              ) : (
                <Text>{adressArray && adressArray[2]}</Text>
              )}
            </View>            
          </View>
        </>
      ) : (
        <View style={styles.container}>
          <View style={styles.infosContainer2}>
            <Text style={styles.userName}>{profileOwner?.basicInfo.pseudo}</Text>
            {profileOwner?.preferences.useMyAge ? (
              <Text style={styles.info2Text}>
                {calculYears(profileOwner?.profile.dateOfBirth || '')} {translations.JsonProfilePages.JsonMyProfileScreen.JsonYears}
              </Text>
            ) : null}
            <View style={styles.infosCityRow}>
              <Vectors.PinBlackAndWhite width={24} height={24} />

              {/* FR Faire en sorte de toujours afficher la ville
            EN Make sure to always display the city */}
              {adressArray && adressArray.length <= 2 ? (
                <Text>{adressArray[0]}</Text>
              ) : adressArray && adressArray.length == 3 ? (
                <Text>{adressArray[1]}</Text>
              ) : (
                <Text>{adressArray && adressArray[2]}</Text>
              )}
            </View>
            <View style={styles.cupIconContainer}>
              <Text style={styles.pointsTextBelowCup}>
                {userPoints} {translations.JsonProfilePages.JsonMyProfileScreen.JsonPoints}
              </Text>
            </View>
          </View>

          <View style={styles.container}>
            <View style={styles.infosContainer}>
              <View style={styles.infoGroup}>
                <Text style={styles.label}>{translations.JsonContactScreen.JsonOrganizer}</Text>
                <OrganizerRating rating={5} />
              </View>
              <View style={styles.infoGroup}>
                <Text style={styles.label}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonReliability}:</Text>
                <Text style={styles.value}>-------------</Text>
              </View>
            </View>
          </View>
          <View style={styles.infosContainer}>
            {profileOwner && profileOwner?.profile.about ? (
              <Text>{profileOwner?.profile.about}</Text>
            ) : (
              <Text>{translations.JsonProfilePages.JsonMyProfileScreen.JsonNoUserAbout}</Text>
            )}
          </View>

          <AddFriendModal visible={showModal} onClose={toggleModal} currentUser={profileOwner} />
          <CompleteProfileScreen onClose={toggleCompleteModal} isVisible={showCompleteModal} userFriendId={profileOwner._id} action="addFriend" />
          <OnlyFriendsChatModal onClose={toggleOnlyFriendsChatModal} isVisible={showOnlyFriendsChatModal} />
        </View>
      )}
    </>
  );
};

export default PublicProfileDescriptionScreen;
