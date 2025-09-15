import React, { useState} from 'react';
import { View, Pressable, StyleSheet, Text } from 'react-native';
import { ProfileOwner, User } from '../../../types/Profile/MyProfile/MyProfileType';
import WhiteUpperTabBar  from '../../../navigation/TopNavigator/Code';

import MyProfileInfoScreen from './MyProfileInfoScreen/Code';
import MyProfileActivitiesScreen from './MyProfileActivitiesScreen/Code';
import MyProfileNetworkScreen from './MyProfileNetworkScreen/Code';
import MyProfileDescriptionScreen from './MyProfileDescriptionScreen/Code';
import MyProfileFavoriteScreen from './MyProfileFavoriteScreen/Code';

import IActivity from '../../../types/Activity/IActivity';

  interface MyProfileResponsiveNavigatorProps {
    profileOwner: ProfileOwner;
    allUsers: User[];
    userActivities: IActivity[];
  }

 const MyProfileResponsiveNavigator = ({allUsers, profileOwner, userActivities }:MyProfileResponsiveNavigatorProps) => {
     return (
         <View style={styles.container}>
           {/* Menu fixe ou bandeau haut */}
           {/* Corps avec les 3 composants affichés verticalement */}
           <View style={styles.contentContainer}>
             <MyProfileActivitiesScreen
               profileOwner={profileOwner}
               allUsers={allUsers}
               userActivities={userActivities}
             />
             <MyProfileNetworkScreen
                profileOwner={profileOwner}
                allUsers={allUsers}
                userActivities={userActivities}
              />
             <MyProfileFavoriteScreen profileOwner={profileOwner} />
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


 export default MyProfileResponsiveNavigator;
