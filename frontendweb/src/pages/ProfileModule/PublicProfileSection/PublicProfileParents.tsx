// 🇫🇷 Cette page est le parent du profil complet d’un membre. Elle permet de gérer les paramètres et les données affichées du profil.(FrameFigma071A).
// 🇬🇧 This page is the parent of a member's complete profile. It allows managing the settings and displayed data of the profile.(FrameFigma071A).
import React, {useState, useEffect} from 'react';
import {StyleSheet, ScrollView, ActivityIndicator, View, TouchableWithoutFeedback, useWindowDimensions} from 'react-native';
import {ParamListBase, NavigationProp} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import WhiteUpperTabBar from '../../../navigation/TopNavigator/Code';

import PublicProfileInfoScreen from './PublicProfileInfoScreen/Code';
import PublicProfileTopScreen from './PublicProfileTopScreen/Code';
import PublicProfileDescriptionScreen from './PublicProfileDescriptionScreen/Code';
import PublicProfileResponsiveNavigator from './PublicProfileResponsiveNavigator';

import {User} from '../../../types/Profile/PublicProfile/MyProfileType';
import IActivity from '../../../types/Activity/IActivity';
import {userServices} from '../../../services/user/UserServices';
import {useWebDrawer} from '../../../components/DrawerNavigator/DrawerWeb/WebDrawerContext';
import DrawerWeb from '../../../components/DrawerNavigator/DrawerWeb/Code';
import PublicProfileBottomNavigator from './PublicProfileBottomNavigator';

type PublicProfileParentProps = {
  route?: {
    params: {
      userId: string | undefined;
      status: boolean;
    };
  };
  navigation?: NavigationProp<ParamListBase>;
};

const PublicProfileParent = ({route}: PublicProfileParentProps) => {
  const {user} = useSelector((state: RootState) => state.user);
  const {activities} = useSelector((state: RootState) => state.activities);
  const {isOpen, toggleDrawer} = useWebDrawer();
  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const [userActivities, setUserActivities] = useState<IActivity[]>([]);
  const [profileOwner, setProfileOwner] = useState<User | null>(null);
  const [allUsers, _setAllUsers] = useState<User[]>([]);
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
      console.error('Failed to fetch profile data in PublicProfileParent:', error);
      setProfileOwner(null); // Set to null on error to show loading or error state
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) toggleDrawer();
    fetchProfileData();
    return;
  }, [userID]);

  // 🇫🇷 Filtre les activités organisées et les activités auxquelles l'utilisateur a assisté, puis met à jour userActivities avec ces informations.
  // 🇬🇧 Filters the activities organized and attended by the user, then updates userActivities with this data.
  useEffect(() => {
    const userOrganisedActivities = activities.filter((activity: IActivity) => activity.author === user._id);
    const userAttendedActivities = activities.filter((activity: IActivity) => activity.attendees?.includes(user._id));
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
  return !isMobile ? (
    <View style={{flex: 1, overflow: 'hidden'}}>
      {isOpen ? (
        <TouchableWithoutFeedback onPress={() => toggleDrawer()}>
          <View style={{position: 'absolute', height: '100%', width: '100%', top: 0, zIndex: isOpen ? 2 : 0}}>
            <DrawerWeb />
          </View>
        </TouchableWithoutFeedback>
      ) : null}
      <View style={{zIndex: 0}}>
        <WhiteUpperTabBar withBurgerButton={true} />
      </View>
      <View style={{flex: 1}}>
        <View /*showsVerticalScrollIndicator={false}*/ style={styles.container}>
          <View style={styles.contentContainer}>
            <View style={styles.leftContainer}>
              <PublicProfileTopScreen userId={userID} user={user} initialProfileOwner={profileOwner} status={status as boolean} />
            </View>
            <View style={styles.rightContainer}>
              <View style={styles.contentContainerDescription}>
                <View style={styles.leftContainerDescription}>
                  <PublicProfileDescriptionScreen userId={userID} user={user} profileOwner={profileOwner} status={status as boolean} />
                </View>
                <View style={styles.rightContainerDescription}>
                  <PublicProfileInfoScreen profileOwner={profileOwner} />
                </View>
              </View>
              <PublicProfileResponsiveNavigator
                allUsers={allUsers.map(u => ({...u, lastName: u.lastName ?? ''}))}
                profileOwner={profileOwner}
                userActivities={userActivities}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  ) : (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      <PublicProfileTopScreen userId={userID} user={user} initialProfileOwner={profileOwner} status={status as boolean} />
      <PublicProfileDescriptionScreen userId={userID} user={user} profileOwner={profileOwner} status={status as boolean} />
      <PublicProfileBottomNavigator
        allUsers={allUsers.map(u => ({...u, lastName: u.lastName ?? ''}))}
        profileOwner={profileOwner}
        userActivities={userActivities}
      />
      <PublicProfileResponsiveNavigator
        allUsers={allUsers.map(u => ({...u, lastName: u.lastName ?? ''}))}
        profileOwner={profileOwner}
        userActivities={userActivities}
        />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flexDirection: 'column',
    flex: 1,
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  contentContainer: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'flex-start',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  rightContainer: {
    width: '55%', // ou flex: 1
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingLeft: 10,
  },

  leftContainer: {
    width: '45%', // ou flex: 1
    flexDirection: 'column',
    paddingRight: 10,
  },
  leftContainerDescription: {
    flex: 1,
    flexDirection: 'column',
    paddingRight: 10,
  },
  rightContainerDescription: {
    flex: 1,
    flexDirection: 'column',
    paddingLeft: 10,
    paddingTop: 70,
  },
  contentContainerDescription: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'flex-start',
  },
});

export default PublicProfileParent;
