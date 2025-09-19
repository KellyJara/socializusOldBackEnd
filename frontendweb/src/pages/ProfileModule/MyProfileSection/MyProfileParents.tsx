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
import {User} from '../../../redux/Features/Users/userTypes'
import {Activity} from '../../../redux/Features/Activity/activityTypes';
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
  const {user, users} = useSelector((state: RootState) => state.user);
  const {activities} = useSelector((state: RootState) => state.activities);
  const [userActivities, setUserActivities] = useState<Activity[]>([]);
  const {width} = useWindowDimensions();
  const {isOpen, toggleDrawer} = useWebDrawer();
  const isMobile = width <= 480;

  console.log('MyProfileParents', width);
  useEffect(() => {
    if (isOpen) toggleDrawer();
  }, []);
  // Utiliser le contexte pour accéder aux données de l'utilisateur
  // const userID = route.params.userId
  // const status = route.params.status
  const userID = user?._id;
  const _status = user?.basicInfo.status;
  const profileOwner: User = userID === user?._id ? user : users.find((u: {_id: string}) => u._id === userID); // Charger les détails de l'utilisateur au montage du composant

  useEffect(() => {
    // User is organising
    const userOrganisedActivities = activities.filter((activity: Activity) => activity.basicInfo.author === user?._id);
    // User is Attending
    const userAttendedActivities = activities.filter((activity: Activity) => activity.social.attendees?.includes(user?._id));
    setUserActivities([...userOrganisedActivities, ...userAttendedActivities]);
    console.log(userActivities);
  }, [user?._id]);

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
                    status={Boolean(user?.basicInfo.status)}
                    navigation={navigation !== undefined ? navigation : useNavigation()}
                  />
                </View>
                <View style={desktopStyles.rightContainer}>
                  <View style={desktopStyles.contentContainerDescription}>
                    <View style={desktopStyles.leftContainerDescription}>
                      <MyProfileDescriptionScreen userId={userID} user={user} profileOwner={user} status={Boolean(user?.basicInfo.status)} />
                    </View>
                    <View style={desktopStyles.rightContainerDescription}>
                      <MyProfileInfoScreen profileOwner={profileOwner as User} />
                    </View>
                  </View>
                  <MyProfileResponsiveNavigator
                    users={users.map(u => u as User)}
                    profileOwner={profileOwner as User}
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
              <MyProfileTopScreen userId={userID} user={user} profileOwner={profileOwner as User} navigation={navigation!} status={Boolean(user?.basicInfo.status)} />
              <MyProfileDescriptionScreen userId={userID} status={Boolean(user?.basicInfo.status)} user={user} profileOwner={profileOwner} />
            </>
          )}
          <MyProfileBottomNavigator
            users={users.map(user => ({...user, role: user.basicInfo.roleApp ?? ''})) as User[]}
            profileOwner={profileOwner as User}
            userActivities={userActivities}
          />
         
        </ScrollView>
      )}
    </View>
  );
};

export default MyProfileParent;

