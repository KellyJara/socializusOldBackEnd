// 🇫🇷 Cette page est le parent du profil complet d’un membre. Elle permet de gérer les paramètres et les données affichées du profil.(FrameFigma071A).
// 🇬🇧 This page is the parent of a member's complete profile. It allows managing the settings and displayed data of the profile.(FrameFigma071A).
import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { ParamListBase, NavigationProp } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';

import MyProfileTopScreen from './PublicProfileTopScreen/Code';
import MyProfileBottomNavigator from './PublicProfileBottomNavigator';

import { User } from '../../../types/Profile/PublicProfile/MyProfileType';
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import {userServices} from '../../../services/user/UserServices';

type PublicProfileParentProps = {
  route?: {
    params: {
      userId: string | undefined;
      status: boolean;
    };
  };
  navigation?: NavigationProp<ParamListBase>;
};




const PublicProfileParent = ({ route }: PublicProfileParentProps) => {
  const { user } = useSelector((state: RootState) => state.user);
  const { activities } = useSelector((state: RootState) => state.activities);

  const [userActivities, setUserActivities] = useState<Activity[]>([]);
  const [profileOwner, setProfileOwner] = useState<User | null>(null);
  const [users, _setAllUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const userID = route?.params?.userId as string;
  const status = route?.params?.status;


// 🇫🇷 Récupère les données du profil de l'utilisateur en fonction de l'ID et met à jour profileOwner avec les informations correspondantes.
// 🇬🇧 Fetches the user's profile data based on the ID and updates profileOwner with the corresponding information.

  useEffect(() => {
    const fetchProfileData = async () => {
      setLoading(true);
      const users = await userServices.getAllUsers();
      const foundUser = users.find((u: User) => u._id === userID);
      setProfileOwner(userID === user?._id ? user : foundUser || null);
      setLoading(false);
    };

    fetchProfileData();
  }, [userID, user]);

// 🇫🇷 Filtre les activités organisées et les activités auxquelles l'utilisateur a assisté, puis met à jour userActivities avec ces informations.
// 🇬🇧 Filters the activities organized and attended by the user, then updates userActivities with this data.
  useEffect(() => {
    const userOrganisedActivities = activities.filter((activity: Activity) => activity.basicInfo.author === user._id);
    const userAttendedActivities = activities.filter((activity: Activity) =>
      activity.social.attendees?.includes(user._id)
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
      <MyProfileTopScreen userId={userID} user={user} profileOwner={profileOwner} status={status as boolean}/>

      <MyProfileBottomNavigator
        users={users.map((u) => ({ ...u, lastName: u.lastName ?? '' }))}
        profileOwner={profileOwner}
        userActivities={userActivities}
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
