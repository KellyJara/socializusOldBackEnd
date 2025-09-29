// 🇫🇷 Cette page est le parent du profil complet d’un membre. Elle permet de gérer les paramètres et les données affichées du profil.(FrameFigma071A).
// 🇬🇧 This page is the parent of a member's complete profile. It allows managing the settings and displayed data of the profile.(FrameFigma071A).
import React, { useState, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { ParamListBase, NavigationProp } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import WhiteUpperTabBar  from '../../../navigation/TopNavigator/Code';

import MyProfileTopScreen from './PublicProfileTopScreen/Code';
import MyProfileBottomNavigator from './PublicProfileBottomNavigator';

import { User } from '../../../redux/Features/Users/userTypes';
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import {userServices} from '../../../services/user/UserServices'
type PublicProfileParentProps = {
  route?: {
    params: {
      userId: string;
      status: boolean;
    };
  };
  navigation?: NavigationProp<ParamListBase>;
};




const PublicProfileParent = ({ route }: PublicProfileParentProps) => {
  const { user } = useSelector((state: RootState) => state.user);
  const { activities } = useSelector((state: RootState) => state.activity);

  const [userActivities, setUserActivities] = useState<Activity[]>([]);
  const [profileOwner, setProfileOwner] = useState<User | null>(null);
  const [users, _setAllUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const userID = route?.params?.userId as string;
  const status = route?.params?.status;


// 🇫🇷 Récupère les données du profil de l'utilisateur en fonction de l'ID et met à jour profileOwner avec les informations correspondantes.
// 🇬🇧 Fetches the user's profile data based on the ID and updates profileOwner with the corresponding information.

  const fetchProfileData = async () => {
    setLoading(true);
    try {
      // Fetch all users to find the profile owner (consider optimizing if this is a large list)
      const users = await userServices.getAllUsers();
      const foundUser = users.find((u: User) => u._id === userID);
    
      setProfileOwner(userID === user?._id ? user : foundUser || null);
    } catch (error) {
      console.error("Failed to fetch profile data in PublicProfileParent:", error);
      setProfileOwner(null); // Set to null on error to show loading or error state
    } finally {
      setLoading(false);
    }
  };

   useFocusEffect(
    React.useCallback(() => {
      fetchProfileData();
      return () => {
        // Cleanup function if needed when the screen blurs
      };
    }, [userID, user]) 
  );

// 🇫🇷 Filtre les activités organisées et les activités auxquelles l'utilisateur a assisté, puis met à jour userActivities avec ces informations.
// 🇬🇧 Filters the activities organized and attended by the user, then updates userActivities with this data.
  useEffect(() => {
     if (!user?._id) return; 
    const userOrganisedActivities = activities.filter((activity: Activity) => activity.basicInfo.author === user?._id);
    const userAttendedActivities = activities.filter((activity: Activity) =>
      activity.social.attendees?.includes(user?._id)
    );
    setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);
  }, [userID, user, activities]);

  if (loading || !profileOwner) {
    return (
      <ScrollView contentContainerStyle={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#000" />
      </ScrollView>
    );
  }

  // 🇫🇷 Affiche le profil complet de l'utilisateur dans un ScrollView sans barre de défilement verticale.Il inclut le haut du profil avec les infos principales, suivi du bas du profil avec les activités et autres données.
// 🇬🇧 Displays the full user profile inside a ScrollView without a vertical scroll indicator. It includes the top section with main info, followed by the bottom section with activities and additional data.
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <WhiteUpperTabBar withBurgerButton={true} />
      <MyProfileTopScreen userId={userID} user={user} initialProfileOwner={profileOwner} status={status as boolean}/>
      <MyProfileBottomNavigator
        status={status as boolean}
        users={users.map((u) => ({ ...u, lastName: u.profile.lastName ?? '' }))}
        profileOwner={profileOwner}
        userActivities={userActivities}
        userId={userID}
        initialProfileOwner={profileOwner}
        user={user}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
});

export default PublicProfileParent;
