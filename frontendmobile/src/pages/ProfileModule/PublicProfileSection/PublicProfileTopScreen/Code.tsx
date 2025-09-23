// Fr Cette page présente le profil complet d’un membre, incluant ses informations personnelles, ses activités, ses points, et permet de l’ajouter en tant qu’ami (FrameFigma071A).
// 🇬🇧 This page displays a member’s full profile, including personal information, activity, points, and provides the option to add them as a friend (FrameFigma071A).

import React, {useEffect, useState} from 'react';
import {
  View,
  ImageBackground,
  Text,
  Pressable,
  Platform,
  ViewStyle,
} from 'react-native';
import {Vectors} from '../../../../constants/Vectors';
import ProfileMedal from '../../../../components/ProfileSection/ProfileMedal/Code';
import AddFriendModal from '../../../../components/ModalPopUpModule/ModalSection/AddFriendModal/Code';
import ChatModal from '../../../../components/ModalPopUpModule/ModalSection/ChatModal/Code';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {CompleteProfileScreen} from '../../../../components/ModalPopUpModule/AddFriendPopUpSection/CompleteProfileToChatScreen/Code';
import {OnlyFriendsChatModal} from '../../../../components/ModalPopUpModule/AddFriendPopUpSection/CompleteProfileToChatScreen/OnlyFriendsCanChatModal';
import {User} from '../../../../redux/Features/Users/userTypes';

import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';
import MyButtonPress from '../../../../components/ButtonSection/PressButton/Code';
import MyModal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';
import ShadowBanModal from '../../../../components/ModalPopUpModule/ModalSection/ShadowBanModal/Code';
import {userServices} from '../../../../services/user/UserServices';
import {MainRootStackParamsList} from '../../../../types/Navigation/RootStackTypes';
import UnBanModal from '../../../../components/ModalPopUpModule/ModalSection/UnbanModal/Code';
import UserDeleteModal from '../../../../components/ModalPopUpModule/ModalSection/UserDeleteModal/Code';
import OrganizerRating from '../../../../components/ProfileSection/Rating/OrganizerRate/OrganizerRating';
import {ParticipantsServices} from '../../../../services/activities/ParticipantsServices';

//Fr Interface des propriétés utilisées pour l'affichage du haut du profil public d'un utilisateur. Contient l'identifiant utilisateur, son statut en ligne, les données de l'utilisateur connecté,
// le propriétaire du profil affiché, ainsi qu'un indicateur de complétion du profil.
// Gb  Interface for the props used in the public profile top section display.Includes the user ID, online status, connected user's data,
// profile owner's data, and a flag indicating if the profile is complete.

interface PublicProfileTopScreenProps {
  userId: string;
  status: boolean;
  user: User;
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

const getStyles = () => {
  if (Platform.OS === 'ios') {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};

const PublicProfileTopScreen = ({
  userId,
  profileOwner,
  status,
}: PublicProfileTopScreenProps) => {
  const {user} = useSelector((state: RootState) => state.user);
  console.log('user', user);
  const {translations} = useSelector((state: RootState) => state.language);
  const [showModal, setShowModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [showOnlyFriendsChatModal, setShowOnlyFriendsChatModal] =
    useState(false);
  const toggleChatModal = () => setShowChatModal(!showChatModal);
  const [userIsLiked, setUserIsLiked] = useState<boolean>(false);
  const toggleModal = () => setShowModal(!showModal);
  const toggleCompleteModal = () => setShowCompleteModal(!showCompleteModal);
  const toggleOnlyFriendsChatModal = () =>
    setShowOnlyFriendsChatModal(!showOnlyFriendsChatModal);
  const [userPoints] = useState<number>(profileOwner.basicInfo.appPoints || 0);
  console.log('profileOwner', profileOwner);
  const styles = getStyles();
  const [shadowBanModalVisible, setShadowBanModalVisible] = useState(false);
  const [unbanModalVisible, setUnbanModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const navigation =
    useNavigation<NativeStackNavigationProp<MainRootStackParamsList>>();

  // 🇫🇷 : Cette fonction gère l'ajout et la suppression d'un like sur un profil utilisateur.Elle met également à jour les points liés à l'action (ajout ou retrait de like).
  // 🇬🇧 : This function handles adding or removing a like on a user's profile. It also updates the points related to the action (like added or removed).
  const toggleLike = async () => {
    setUserIsLiked(!userIsLiked);
    console.log('Liking');
  };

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
  }, [navigation, profileOwner._id, user._id]);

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

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  };

  /**
   * 🇫🇷 Cette fonction vérifie si l'utilisateur actuel est dans la liste des amis du propriétaire du profil.Elle retourne `true` si l'utilisateur est ami avec le propriétaire du profil, sinon `false`.
   * 🇬🇧 This function checks if the current user is in the profile owner's friend list. It returns `true` if the user is friends with the profile owner, otherwise `false`.
   */
  function friendsWithUser(): boolean {
    return profileOwner?.friends?.includes(user._id) ?? false;
  }

  // 🇫🇷 Cette fonction vérifie si le profil est complet.
  // 🇬🇧 This function checks if the profile is complete
  function completeProfile(): boolean {
    return !!user.preferences.useMyBirthday || !!user.preferences.useMyPhone || !!user.preferences.useMyLastName;
  }

  // 🇫🇷 Fonction qui permet de récupérer combien de nouveaux utilisateurs (non amis) l'utilisateur a contacté aujourd'hui.
  // 🇬🇧 Function that retrieves how many new users (non-friends) the user has contacted today.
  async function getTodayContactedUsers(): Promise<number> {
    // 🇫🇷 On récupère tous les chats
    // 🇬🇧 Retrieve all chats
    const contactedUsers: string[] = [];
    console.log('contactedUsers', contactedUsers); // 🇫🇷 Affiche tous les chats récupérés pour débogage
    // 🇬🇧 Displays all the retrieved chats for debugging

    const count = 0;

    // 🇫🇷 Retourne le nombre d'utilisateurs contactés aujourd'hui
    // 🇬🇧 Return the number of users contacted today
    return count;
  }

  // 🇫🇷 Fonction qui vérifie si l'utilisateur a le droit d'envoyer un message
  async function canSendMessage(): Promise<boolean> {
    // 🇫🇷 Récupérer le nombre de messages envoyés aujourd'hui
    // 🇬🇧 Get the number of messages sent today
    const count = await getTodayContactedUsers();
    console.log('count', count); // 🇫🇷 Affiche le nombre de messages envoyés aujourd'hui pour débogage
    // 🇬🇧 Displays the number of messages sent today for debugging purposes

    // 🇫🇷 Vérifie si l'utilisateur n'est pas ami avec l'utilisateur ciblé
    // 🇬🇧 Checks if the user is not a friend with the target user
    if (!friendsWithUser()) {
      // 🇫🇷 Si l'utilisateur est un administrateur ou un ambassadeur, autoriser l'envoi de messages sans limite
      // 🇬🇧 If the user is an admin or ambassador, allow sending messages without limit
      if (user.basicInfo.roleApp === 'admin' || user.basicInfo.roleApp === 'ambassadorUser') {
        return true;
      }

      // 🇫🇷 Selon le rôle premium de l'utilisateur, on applique des limites de messages envoyés par jour
      // 🇬🇧 Based on the user's premium role, apply daily message sending limits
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

    // 🇫🇷 Si l'utilisateur est un ami avec l'utilisateur ciblé, il peut envoyer un message sans restriction
    // 🇬🇧 If the user is a friend with the target user, they can send a message without restrictions
    return true;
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

  const [isBlocked, setIsBlocked] = useState(false);
  const handleBlockUser = async () => {
    userServices.blockOrUnblockUser('block', user._id, profileOwner._id);
    ParticipantsServices.leaveUnapprovedListAndBlock(
      user._id,
      profileOwner._id,
    );
    setIsBlocked(true);
  };

  const handleUnBlockUser = async () => {
    userServices.blockOrUnblockUser('unblock', user._id, profileOwner._id);
    ParticipantsServices.leaveUnapprovedListAndUnBlock(
      user._id,
      profileOwner._id,
    );
    setIsBlocked(false);
  };

  // Fr Cette fonction vérifie si l'utilisateur est bloqué par l'auteur de l'activité.
  // Gb This function checks if the user is blocked by the author of the activity.
  const checkIfBlocked = async () => {
    try {
      const author = await userServices.getUserById(user._id);
      if (author?.blockList?.user === profileOwner._id) {
        setIsBlocked(true);
      } else {
        console.log(
          `L'utilisateur ${profileOwner._id} n'est pas bloqué par l'auteur`,
        );
      }
    } catch (error) {
      console.error(
        "Erreur lors de la récupération de l'auteur ou du blockList :",
        error,
      );
    }
  };

  useEffect(() => {
    checkIfBlocked();
  }, []);

  return (
    <>
      {/* Modales de shadowban et unban */}
      <MyModal
        modalVisible={shadowBanModalVisible}
        onClose={() => setShadowBanModalVisible(false)}
        w={400}>
        <ShadowBanModal
          setModalVisible={setShadowBanModalVisible}
          shadowBanAct={() => shadowBanUser(profileOwner._id)}
          type="user"
        />
      </MyModal>
      <MyModal
        modalVisible={unbanModalVisible}
        onClose={() => setUnbanModalVisible(false)}
        w={400}>
        <UnBanModal
          setModalVisible={setUnbanModalVisible}
          unBanAct={() => unBanUser(profileOwner._id)}
          type="user"
        />
      </MyModal>
      <MyModal
        modalVisible={deleteModalVisible}
        onClose={() => setDeleteModalVisible(false)}
        w={400}>
        <UserDeleteModal
          setModalVisible={setDeleteModalVisible}
          deleteAct={() => trashUser(profileOwner._id)}
        />
      </MyModal>
      <View style={styles.container}>
        <ImageBackground
          source={{uri: profileOwner?.profile.mainProfileImageUrl}}
          style={styles.profileImage}>
          {user.basicInfo.roleApp === 'admin' || user.basicInfo.roleApp === 'moderatorUser' ? (
            // Bouton uban
            profileOwner?.basicInfo.isShadowBanned ? (
              // Bouton uban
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
              // Bouton shadow ban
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
          {user.basicInfo.roleApp === 'admin' ? (
            <MyButtonPress
              // disabled={activityView.isPassed}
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
          {!userIsLiked ? (
            <Pressable
              onPress={toggleLike}
              style={styles.likeButton as ViewStyle}>
              <Vectors.UsersInteractionBlackAndWhiteHeartGrey
                width={45}
                height={37}
              />
            </Pressable>
          ) : (
            <Pressable
              onPress={toggleLike}
              style={styles.likeButton as ViewStyle}>
              <Vectors.UsersInteractionColorsHeartRed width={45} height={37} />
            </Pressable>
          )}
        </ImageBackground>
        <View style={styles.cupIconContainer}>
          <View style={styles.cupIcon}>
            <ProfileMedal
              role={
                profileOwner?.preferences.rolePremium === 'diamondStarUser'
                  ? 'diamondStarUser'
                  : profileOwner?.preferences.rolePremium === 'emeraldStarUser'
                  ? 'emeraldStarUser'
                  : profileOwner?.preferences.rolePremium === 'rubyStarUser'
                  ? 'rubyStarUser'
                  : profileOwner?.preferences.rolePremium === 'goldStarUser'
                  ? 'goldStarUser'
                  : 'noStarUser'
              }
              points={userPoints || 0}
              isAmbassador={false}
              size={54}
            />
          </View>
          <Text style={styles.pointsTextBelowCup}>
            {userPoints}{' '}
            {translations.JsonProfilePages.JsonMyProfileScreen.JsonPoints}
          </Text>
        </View>
        <View style={styles.infosContainer}>
          <View style={styles.infoGroup}>
            <Text style={styles.label}>
              {translations.JsonContactScreen.JsonOrganizer}
            </Text>
            <OrganizerRating rating={5} />
          </View>
          <View style={styles.infoGroup}>
            <Text style={styles.label}>
              {
                translations.JsonProfilePages.JsonMyProfileScreen
                  .JsonReliability
              }
              :
            </Text>
            <Text style={styles.value}>-------------</Text>
          </View>
        </View>

        <View style={styles.infosContainer2}>
          <Text style={styles.userName}>{profileOwner?.basicInfo.pseudo}</Text>
          {profileOwner?.preferences.useMyAge ? (
            <Text style={styles.info2Text}>
              {calculYears(profileOwner?.profile.dateOfBirth || '')}{' '}
              {translations.JsonProfilePages.JsonMyProfileScreen.JsonYears}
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
        </View>
        {userId !== user?._id ? (
          <View style={styles.btnsAmiContainer}>
            {friendsWithUser() ? null : (
              <Pressable
                style={[styles.actionButton, styles.addFriendButton]}
                onPress={handleAddFriend}>
                <Vectors.ProfilesAddFriend style={styles.vectorIcon} />
                <Text style={styles.buttonText}>
                  {
                    translations.JsonProfilePages.JsonMyProfileScreen
                      .JsonAddFriend
                  }
                </Text>
              </Pressable>
            )}
            <Pressable
              onPress={async () => {
                const allowed = await canSendMessage();
                if (allowed) {
                  toggleChatModal();
                } else {
                  toggleOnlyFriendsChatModal();
                }
              }}
              style={[styles.actionButton, styles.chatButton]}>
              <Vectors.ProfilesChatColors style={styles.vectorIcon} />
              <Text style={styles.buttonText}>
                {translations.JsonProfilePages.JsonMyProfileScreen.JsonChat}
              </Text>
            </Pressable>

            {showChatModal && (
              <ChatModal
                isVisible={showChatModal}
                closeModal={() => toggleChatModal()}
              />
            )}
            {!isBlocked ? (
              <Pressable
                style={[styles.actionButton, styles.blockButton]}
                onPress={handleBlockUser}>
                <Vectors.ProfilesBlockFriend style={styles.vectorIcon} />
                <Text style={styles.buttonText}>
                  {translations.JsonProfilePages.JsonMyProfileScreen.JsonBlock}
                </Text>
              </Pressable>
            ) : (
              <Pressable
                style={[styles.actionButton, styles.unBlockButton]}
                onPress={handleUnBlockUser}>
                <Vectors.ProfilesUnBlockFriend style={styles.vectorIcon} />
                <Text style={styles.buttonText}>
                  {
                    translations.JsonProfilePages.JsonMyProfileScreen
                      .JsonUnBlock
                  }
                </Text>
              </Pressable>
            )}
          </View>
        ) : null}
        <AddFriendModal
          visible={showModal}
          onClose={toggleModal}
          currentUser={profileOwner}
        />
        <CompleteProfileScreen
          onClose={toggleCompleteModal}
          isVisible={showCompleteModal}
          userFriendId={profileOwner._id}
          action="addFriend"
        />
        <OnlyFriendsChatModal
          onClose={toggleOnlyFriendsChatModal}
          isVisible={showOnlyFriendsChatModal}
        />
      </View>
    </>
  );
};

export default PublicProfileTopScreen;
