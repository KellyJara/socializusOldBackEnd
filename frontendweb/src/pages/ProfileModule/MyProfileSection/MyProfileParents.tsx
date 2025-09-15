// FR le parent du profil utilisateur, il gère l'affichage global du profil (FrameFigma071A)
// EN  the parent of the user profile, responsible for managing the overall display of the profile (FrameFigma071A)
import React, {useState, useEffect} from 'react';
import {ScrollView, TouchableWithoutFeedback, View, useWindowDimensions} from 'react-native';
import {ParamListBase, NavigationProp, useNavigation} from '@react-navigation/native';

// Importez vos composants TopProfile et BottomProfile
import MyProfileTopScreen from './MyProfileBodyTopScreen/Code';
import MyProfileBottomNavigator from './MyProfileBottomNavigator';
// Import du contexte d'utilisateur
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
// import { createStackNavigator, StackNavigationOptions } from '@react-navigation/stack';
// import EditProfileScreen from '../../ProfileModule/EditProfileSection/EditProfileNavigator';
// import Vectors from '../../../constants/Vectors';
import {ProfileOwner, User} from '../../../types/Profile/MyProfile/MyProfileType';
import IUser from '../../../types/User/IUser';
import IActivity from '../../../types/Activity/IActivity';
import {desktopStyles} from './StyleLarge';
import {smallStyles} from './StyleSmall';
import DrawerWeb from '../../../components/DrawerNavigator/DrawerWeb/Code';
import WhiteUpperTabBar from '../../../navigation/TopNavigator/Code';
import {useWebDrawer} from '../../../components/DrawerNavigator/DrawerWeb/WebDrawerContext';
import MyProfileDescriptionScreen from './MyProfileDescriptionScreen/Code';
import MyProfileInfoScreen from './MyProfileInfoScreen/Code';
import MyProfileResponsiveNavigator from './MyProfileResponsiveNavigator';

type ProfileParentProps = {
  route?: {
    params: {
      userId: string | undefined;
      status: string;
    };
  };
  navigation?: NavigationProp<ParamListBase>;
};

const MyProfileParent = ({navigation}: ProfileParentProps) => {
  // Utiliser le contexte pour accéder aux données de l'utilisateur
  const {user, allUsers} = useSelector((state: RootState) => state.user);
  const {activities} = useSelector((state: RootState) => state.activities);
  const [userActivities, setUserActivities] = useState<IActivity[]>([]);
  const {width} = useWindowDimensions();
  const {isOpen, toggleDrawer} = useWebDrawer();
  const isMobile = width <= 768;

  console.log('MyProfileParents', width);
  useEffect(() => {
    if (isOpen) toggleDrawer();
  }, []);
  // Utiliser le contexte pour accéder aux données de l'utilisateur
  // const userID = route.params.userId
  // const status = route.params.status
  const userID = user._id;
  const _status = user.status;
  const profileOwner: IUser | undefined = userID === user?._id ? user : allUsers.find((u: {_id: string}) => u._id === userID); // Charger les détails de l'utilisateur au montage du composant

  useEffect(() => {
    // User is organising
    const userOrganisedActivities = activities.filter((activity: IActivity) => activity.author === user._id);
    // User is Attending
    const userAttendedActivities = activities.filter((activity: IActivity) => activity.attendees?.includes(user._id));
    setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);
    console.log(userActivities);
  }, [user._id]);

  // Retourner l'interface utilisateur
  return (
    <View style={smallStyles.container}>
      {!isMobile ? (
        <View style={[desktopStyles.containerDesktop, {flexDirection: 'column'}]}>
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
          {/* Contenu principal à droite du drawer */}
          <View style={{flex: 1}}>
            <View /*showsVerticalScrollIndicator={false}*/ style={desktopStyles.container}>
              <View style={desktopStyles.contentContainer}>
                <View style={desktopStyles.leftContainer}>
                  <MyProfileTopScreen
                    userId={userID}
                    user={user}
                    profileOwner={user}
                    status={Boolean(user.status)}
                    navigation={navigation !== undefined ? navigation : useNavigation()}
                  />
                </View>
                <View style={desktopStyles.rightContainer}>
                  <View style={desktopStyles.contentContainerDescription}>
                    <View style={desktopStyles.leftContainerDescription}>
                      <MyProfileDescriptionScreen userId={userID} user={user} profileOwner={user} status={Boolean(user.status)} />
                    </View>
                    <View style={desktopStyles.rightContainerDescription}>
                      <MyProfileInfoScreen profileOwner={profileOwner as ProfileOwner} />
                    </View>
                  </View>
                  <MyProfileResponsiveNavigator
                    allUsers={allUsers.map(u => u as User)}
                    profileOwner={profileOwner as ProfileOwner}
                    userActivities={userActivities}
                  />
                </View>
              </View>
            </View>
          </View>
        </View>
      ) : (
        <ScrollView style={smallStyles.container} showsVerticalScrollIndicator={false}>
          {/* Version mobile */}
          {profileOwner && profileOwner._id && (
            <>
              <MyProfileTopScreen userId={userID} user={user} profileOwner={profileOwner as IUser} navigation={navigation!} status={Boolean(user.status)} />
              <MyProfileDescriptionScreen userId={userID} status={Boolean(user.status)} user={user} profileOwner={profileOwner} />
            </>
          )}
          <MyProfileBottomNavigator
            allUsers={allUsers.map(user => ({...user, role: user.role ?? ''})) as User[]}
            profileOwner={profileOwner as ProfileOwner}
            userActivities={userActivities}
          />
        </ScrollView>
      )}
    </View>
  );
};

export default MyProfileParent;

// const Stack = createStackNavigator();

// const headerLeftArrow = () => {
//   const navigation = useNavigation();
//   return (<TouchableOpacity onPress={() => navigation.goBack()}>
//     <View style={{ marginLeft: 15 }}>
//       <Vectors.LeftArrow />
//     </View>
//   </TouchableOpacity>);
// }

// export const ProfileStack = () => {
//     const translations = useSelector((state: RootState) => state.language.translations);

//   const defaultScreenOptions: StackNavigationOptions = {
//     headerShown: true,
//     headerStyle: { backgroundColor: '#59C09B' },
//     headerTintColor: 'white',
//     headerTitleStyle: { fontWeight: 'bold', fontSize: 20 },
//     headerTitleAlign: "center",
//   };

//   return (
//     <Stack.Navigator>
//       <Stack.Screen component={ProfileParent} name="MyProfileScreen"
//         options={() => ({
//           title: translations.JsonDrawerNavMenu.JsonMyProfile,
//           ...defaultScreenOptions,
//           headerLeft: () => headerLeftArrow(),
//         })} />
//       <Stack.Screen component={EditProfileScreen} name="EditProfile"
//         options={() => ({
//           ...defaultScreenOptions,
//           headerLeft: () => headerLeftArrow(),
//         })} />
//     </Stack.Navigator>
//   )
// }

// export default ProfileStack;
