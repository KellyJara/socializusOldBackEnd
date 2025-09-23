// FR le parent du profil utilisateur, il gère l'affichage global du profil (FrameFigma071A)
// EN  the parent of the user profile, responsible for managing the overall display of the profile (FrameFigma071A)
import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { ParamListBase, NavigationProp, useNavigation } from '@react-navigation/native';

// Importez vos composants TopProfile et BottomProfile
import MyProfileTopScreen from './MyProfileBodyTopScreen/Code';
import MyProfileBottomNavigator from './MyProfileBottomNavigator';
// Import du contexte d'utilisateur
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { createStackNavigator, StackNavigationOptions } from '@react-navigation/stack';
import EditProfileScreen from '../EditProfileSection/EditProfileNavigator';
import Vectors from '../../../constants/Vectors';
import { ProfileOwner } from '../../../types/Profile/MyProfile/MyProfileType';
import {User} from '../../../redux/Features/Users/userTypes';
import {Activity} from '../../../redux/Features/Activity/activityTypes';


type ProfileParentProps = {
  route?: {
    params: {
      userId: string | undefined
      status: string
    }
  }
  navigation?: NavigationProp<ParamListBase>
}

function ProfileParent({ navigation }: ProfileParentProps) {
  // Utiliser le contexte pour accéder aux données de l'utilisateur
  const { user, users } = useSelector((state: RootState) => state.user);
  const { activities } = useSelector((state: RootState) => state.activities);
  const [userActivities, setUserActivities] = useState<Activity[]>([]);

  // Utiliser le contexte pour accéder aux données de l'utilisateur
  // const status = route.params.status
  const userID = user._id;
  const profileOwner: User | undefined = 
  userID === user?._id ? user : users.find((u: { _id: string }) => u._id === userID);  // Charger les détails de l'utilisateur au montage du composant
  useEffect(() => {
    // User is organising
    const userOrganisedActivities = activities.filter((activity: Activity) => activity.basicInfo.author === user._id);
    // User is Attending
    const userAttendedActivities = activities.filter((activity: Activity) => activity.social.attendees?.includes(user._id));
    setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);
    console.log(userActivities)

  }, [user._id]);

  // Retourner l'interface utilisateur
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Haut de profil */}
      {profileOwner && profileOwner._id && (
      <MyProfileTopScreen
          userId={userID}
          user={user}
          profileOwner={profileOwner as User}
          navigation={navigation!}
          status={Boolean(user.basicInfo.status)}
        />
      )}
      {/* Bas de profil */}
      <MyProfileBottomNavigator 
        users={users.map((user) => ({ ...user, role: user.basicInfo.roleApp ?? '' })) as User[]}
        profileOwner={profileOwner as ProfileOwner}
        userActivities={userActivities} 
      />
      {/* a creer */}
 
    </ScrollView>
  );
};

// Styles du composant ProfileParent
const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white'
    // Vous pouvez ajouter plus de styles selon vos besoins
  },
});


// export default ProfileParent;

const Stack = createStackNavigator();

const headerLeftArrow = () => {
  const navigation = useNavigation();
  return (<TouchableOpacity onPress={() => navigation.goBack()}>
    <View style={{ marginLeft: 15 }}>
      <Vectors.LeftArrow />
    </View>
  </TouchableOpacity>);
}

export const ProfileStack = () => {
  
  const translations = useSelector((state: RootState) => state.language.translations);
  const defaultScreenOptions: StackNavigationOptions = {
    headerShown: true,
    headerStyle: { backgroundColor: '#59C09B' },
    headerTintColor: 'white',
    headerTitleStyle: { fontWeight: 'bold', fontSize: 20 },
    headerTitleAlign: "center",
  };

  return (
    <Stack.Navigator>
      <Stack.Screen component={ProfileParent} name="MyProfileScreen"
        options={() => ({
          title: translations.JsonDrawerNavMenu.JsonMyProfile,
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
      <Stack.Screen component={EditProfileScreen} name="EditProfile"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
    </Stack.Navigator>
  )
}

export default ProfileStack;