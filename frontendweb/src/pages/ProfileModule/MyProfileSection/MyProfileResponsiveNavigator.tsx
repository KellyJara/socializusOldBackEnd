import React, { useState} from 'react';
import { View, Pressable, StyleSheet, Text } from 'react-native';
import {User} from '../../../redux/Features/Users/userTypes'
import MyProfileActivitiesScreen from './MyProfileActivitiesScreen/Code';
import MyProfileNetworkScreen from './MyProfileNetworkScreen/Code';
import MyProfileFavoriteScreen from './MyProfileFavoriteScreen/Code';

import {Activity} from '../../../redux/Features/Activity/activityTypes';

  interface MyProfileResponsiveNavigatorProps {
    profileOwner: User;
    users: User[];
    userActivities: Activity[];
  }

 const MyProfileResponsiveNavigator = ({users, profileOwner, userActivities }:MyProfileResponsiveNavigatorProps) => {
     return (
         <View style={styles.container}>
           {/* Menu fixe ou bandeau haut */}
           {/* Corps avec les 3 composants affichés verticalement */}
           <View style={styles.contentContainer}>
             <MyProfileActivitiesScreen
               profileOwner={profileOwner}
               users={users}
               userActivities={userActivities}
             />
             <MyProfileNetworkScreen
                profileOwner={profileOwner}
                users={users}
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
