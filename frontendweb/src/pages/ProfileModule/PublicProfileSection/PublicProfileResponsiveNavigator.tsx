import React, { useState} from 'react';
import { View, Pressable, StyleSheet, Text } from 'react-native';
import { ProfileOwner, User } from '../../../types/Profile/PublicProfile/MyProfileType';
import WhiteUpperTabBar  from '../../../navigation/TopNavigator/Code';

import PublicProfileInfoScreen from './PublicProfileInfoScreen/Code';
import PublicProfileActivitiesScreen from './PublicProfileActivitiesScreen/Code';
import PublicProfileNetworkScreen from './PublicProfileNetworkScreen/Code';
import PublicProfileDescriptionScreen from './PublicProfileDescriptionScreen/Code';
import PublicProfileFavoriteScreen from './PublicProfileFavoriteScreen/Code';

import IActivity from '../../../types/Activity/IActivity';

  interface PublicProfileResponsiveNavigatorProps {
    profileOwner: ProfileOwner;
    allUsers: User[];
    userActivities: IActivity[];
  }

 const PublicProfileResponsiveNavigator = ({allUsers, profileOwner, userActivities }:PublicProfileResponsiveNavigatorProps) => {
     return (
         <View style={styles.container}>
           {/* Menu fixe ou bandeau haut */}
           {/* Corps avec les 3 composants affichés verticalement */}
           <View style={styles.contentContainer}>
             <PublicProfileActivitiesScreen
               profileOwner={profileOwner}
               allUsers={allUsers}
               userActivities={userActivities}
             />
             <PublicProfileNetworkScreen
                profileOwner={profileOwner}
                allUsers={allUsers}
                userActivities={userActivities}
              />
             <PublicProfileFavoriteScreen profileOwner={profileOwner} />
           </View>
         </View>
       )
 };


 const styles = StyleSheet.create({
   container: {
     flex: 1,
     width: '100%',
     backgroundColor: 'white',
   },

   menuContainer: {
     height: 45,
     backgroundColor: 'gray',
     justifyContent: 'center',
     alignItems: 'center',
     marginTop: 10,
     marginBottom: 10,
   },

   menuText: {
     color: 'white',
     fontWeight: 'bold',
   },

   contentContainer: {
       paddingTop: 20,
     flexDirection: 'column',
     width: '100%',
   },
 });


 export default PublicProfileResponsiveNavigator;
