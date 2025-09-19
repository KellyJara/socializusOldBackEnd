// Fr Cette page présente le profil complet d’un membre, incluant ses informations personnelles, ses activités, ses points, et permet de l’ajouter en tant qu’ami (FrameFigma071A).
// 🇬🇧 This page displays a member’s full profile, including personal information, activity, points, and provides the option to add them as a friend (FrameFigma071A).

import React, {useEffect, useState} from 'react';
import {View, Text, useWindowDimensions} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Vectors} from '../../../../constants/Vectors';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {User} from '../../../../redux/Features/Users/userTypes';

import {userServices} from '../../../../services/user/UserServices';
import {MainRootStackParamsList} from '../../../../types/Navigation/RootStackTypes';
import OrganizerRating from '../../../../components/ProfileSection/Rating/OrganizerRate/OrganizerRating';
import ProfileMedal from '../../../../components/ProfileSection/ProfileMedal/Code';

//Fr Interface des propriétés utilisées pour l'affichage du haut du profil public d'un utilisateur. Contient l'identifiant utilisateur, son statut en ligne, les données de l'utilisateur connecté,
// le propriétaire du profil affiché, ainsi qu'un indicateur de complétion du profil.
// Gb  Interface for the props used in the public profile top section display.Includes the user ID, online status, connected user's data,
// profile owner's data, and a flag indicating if the profile is complete.

interface PublicProfileDescriptionScreenProps {
  userId: string;
  status: boolean;
  user: User;
  profileOwner: User;
}

import StyleDesktop from './Styles/StyleDesktop';
import StyleMobile from './Styles/StyleMobile';

const getStyles = (isMobile: boolean) => {
  return isMobile ? StyleMobile : StyleDesktop;
};

const MyProfileDescriptionScreen = ({userId, profileOwner}: PublicProfileDescriptionScreenProps) => {
  const {user} = useSelector((state: RootState) => state.user);
  console.log('user', user);
  const {translations} = useSelector((state: RootState) => state.language);
  const [_userIsLiked, setUserIsLiked] = useState<boolean>(false);
  const [userPoints, setUserPoints] = useState<number>(profileOwner.basicInfo.appPoints || 0);
  console.log('profileOwner', profileOwner);
  const {width} = useWindowDimensions();
  const isMobile = width <= 768;
  const styles = getStyles(isMobile);
  const [appPoints, setAppPoints] = useState<number>(user?.basicInfo.appPoints ?? 0);

  // FR : Met à jour le state `appPoints` chaque fois que les points de l'utilisateur changent dans le store Redux.
  // EN : Updates the `appPoints` state whenever the user's points change in the Redux store.

  useEffect(() => {
    setAppPoints(user?.basicInfo.appPoints ?? 0);
  }, [user?.basicInfo.appPoints]);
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

  const adressArray = profileOwner?.profile.city?.split(',');

  return isMobile ? (
    <>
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
            points={appPoints}
            isAmbassador={false}
            size={54}
          />
        </View>
        <Text style={styles.pointsTextBelowCup}>
          {appPoints} {translations.JsonProfilePages.JsonMyProfileScreen.JsonPoints}
        </Text>
      </View>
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
    <>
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
      </View>
    </>
  );
};

export default MyProfileDescriptionScreen;
