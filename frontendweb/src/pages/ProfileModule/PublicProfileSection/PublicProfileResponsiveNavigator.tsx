import React from 'react';
import { View, StyleSheet} from 'react-native';
import {User} from '../../../redux/Features/Users/userTypes'
import PublicProfileActivitiesScreen from './PublicProfileActivitiesScreen/Code';
import PublicProfileNetworkScreen from './PublicProfileNetworkScreen/Code';
import PublicProfileFavoriteScreen from './PublicProfileFavoriteScreen/Code';

import {Activity} from '../../../redux/Features/Activity/activityTypes';

  interface PublicProfileResponsiveNavigatorProps {
    profileOwner: User;
    users: User[];
    userActivities: Activity[];
  }

 const PublicProfileResponsiveNavigator = ({users, profileOwner, userActivities }:PublicProfileResponsiveNavigatorProps) => {
     return (
         <View style={styles.container}>
           {/* Menu fixe ou bandeau haut */}
           {/* Corps avec les 3 composants affichés verticalement */}
           <View style={styles.contentContainer}>
             <PublicProfileActivitiesScreen
               profileOwner={profileOwner}
               users={users}
               userActivities={userActivities}
             />
             <PublicProfileNetworkScreen
                profileOwner={profileOwner}
                users={users}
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
