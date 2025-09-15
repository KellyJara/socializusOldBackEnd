import React, {useState, useEffect} from 'react';
import {View, TouchableOpacity, ActivityIndicator, StyleSheet} from 'react-native';
import {createStackNavigator, StackNavigationOptions} from '@react-navigation/stack';
import {NavigationContainer, ParamListBase, RouteProp, useNavigationContainerRef} from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {hostname} from '../../hostName/hostName';
import HomeScreen from '../pages/AppStartSection/HomeScreen/Code';
import LanguagesScreen from '../pages/AppStartSection/LanguagesScreen/Code';
import LoginRegisterResponsive from '../pages/LoginRegisterSection/LoginRegisterResponsive/Code';
import EmailScreen from '../pages/LoginRegisterSection/EmailScreen/Code';
import ExistingUserPasswordScreen from '../pages/LoginRegisterSection/PasswordScreen/ExistingUserPasswordScreen/Code';
import NewUserPasswordScreen from '../pages/LoginRegisterSection/PasswordScreen/NewUserPasswordScreen/Code';
import Sponsorship from '../pages/LoginRegisterSection/Sponsorship/Code';
import ResetPasswordScreen from '../pages/LoginRegisterSection/PasswordScreen/ResetPasswordScreen/Code';
import VerifyEmailScreen from '../pages/LoginRegisterSection/VerifyEmail/VerifyEmailNewUserScreen/Code';
import VerifyEmailExistingUserScreen from '../pages/LoginRegisterSection/VerifyEmail/VerifyEmailExistingUserScreen/Code';
import PhoneExistingUserScreen from '../pages/LoginRegisterSection/PhoneScreen/PhoneUserScreen/Code';
import VerifyPhoneExistingUserScreen from '../pages/LoginRegisterSection/VerifyPhoneScreen/VerifyPhoneUserScreen/Code';
import CreateProfileScreen from '../pages/ProfileModule/CreateProfileSection/CreateProfileNavigator';
import MyProfileScreen from '../pages/ProfileModule/MyProfileSection/MyProfileParents';
import ProfileScreenParents from '../pages/ProfileModule/PublicProfileSection/PublicProfileParents';
import EditProfileScreen from '../pages/ProfileModule/EditProfileSection/EditProfileNavigator';
import InviteFriendsScreen from '../pages/InviteFriendsScreen/Code';
import ContactUsScreen from '../pages/ContactUsScreen/Code';
import NewsScreen from '../pages/NewsScreen/Code';
import UpdateScreen from '../pages/UpdateScreen/Code';
import TermsAndConditionsScreen from '../pages/TermsAndConditionsScreen/Code';
import LogoutButton from '../components/ButtonSection/LogoutButton/Code';
import {useWebDrawer, WebDrawerProvider} from '../components/DrawerNavigator/DrawerWeb/WebDrawerContext';
import {Vectors} from '../constants/Vectors';
import DeleteAccountStep1 from '../pages/DeleteAccountSection/DeleteAccountScreenStep1/Code';
import DeleteAccountStep2 from '../pages/DeleteAccountSection/DeleteAccountScreenStep2/Code';
import CreateProfileResponsive from '../pages/ProfileModule/CreateProfileSection/CreateProfileResponsive/Code';
import StepOneScreen from '../pages/ProfileModule/CreateProfileSection/CreateProfileStep1Screen/Code';
import StepTwoScreen from '../pages/ProfileModule/CreateProfileSection/CreateProfileStep2Screen/Code';
import Step3PersonalScreen from '../pages/ProfileModule/CreateProfileSection/CreateProfileStep3PersoScreen/Code';
import Step3ProScreen from '../pages/ProfileModule/CreateProfileSection/CreateProfileStep3ProScreen/Code';
import Step4Screen from '../pages/ProfileModule/CreateProfileSection/CreateProfileStep4Screen/Code';
import {useError} from '../contexts/ErrorContext';
import {useActivityModal} from '../contexts/ActivityModalContext';
import ActivityDetailsResponsive from '../pages/ActivityModule/ActivityDetailsSection/ActivityDetailsResponsive/Code';
import CreateActivityScreen from '../pages/ActivityModule/CreateActivitySection/Code';
import CopyActivityScreen from '../pages/ActivityModule/DuplicateActivitySection/Code';
import EditActivityScreen from '../pages/ActivityModule/EditActivitySection/Code';
import {useDispatch, useSelector} from 'react-redux';
import CupsAndAwards from '../pages/AchievementModule/CupsAndAwardsScreen/Code';
import VipBadges from '../pages/AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code';
import VipBadgeGold from '../pages/AchievementModule/VipBadgesSection/VipBadgeAdvantagesGoldScreen/Code';
import VipBadgeRuby from '../pages/AchievementModule/VipBadgesSection/VipBadgeAdvantagesRubyScreen/Code';
import VipBadgeEmerald from '../pages/AchievementModule/VipBadgesSection/VipBadgeAdvantagesEmeraldScreen/Code';
import VipBadgeDiamond from '../pages/AchievementModule/VipBadgesSection/VipBadgeAdvantagesDiamondScreen/Code';
import VipBoardExplanation from '../pages/AchievementModule/VipBoardExplanationScreen/Code';
import Rewards from '../pages/AchievementModule/RewardScreen/Code';
import ConceptSlidesScreen from '../pages/ConceptSlidesScreen/Code';
import NotificationNavigator from '../pages/NotificationsSection/NotificationsNavigator';
import {persistor, RootState} from '../redux/Store';
import InProcess from '../pages/InProcess/Code';
import {logout} from '../redux/Features/Auth/AuthSlice';
import ResponsivePrivateMessageScreen from '../pages/MessagesSection/ResponsiveMessages/Code';
import {ObjectIdString} from '../types/User/IUser';
import FilterScreen from '../pages/FilterScreen/Code';
import LanguageSlice from '../redux/Features/Language/LanguagesSlice';
import {useWindowDimensions} from 'react-native';
import BurgerButton from '../components/ButtonSection/BurgerButton/Code';
import LoggedInScreens from './LoggedInScreens';
import SettingsWrapper from './SettingsWrapper';
import {PersistGate} from 'redux-persist/integration/react';
import MembersNavigator from './MembersNavigator/Code';

export type RootStackParamList = {
  Home: undefined;
  Languages: undefined;
  Email: undefined;
  Password: undefined;
  NewUserPassword: undefined;
  ResetPassword: undefined;
  VerifyEmail: undefined;
  VerifyEmailExistingUser: {newPassword: string};
  ProfileScreen: {userId: string};
  CreateProfile: {
    screen?: keyof CreateProfileStackParamList;
  };
  LoggedIn: {
    screen?: keyof LoggedInStackParamList;
  };
};

export type CreateProfileStackParamList = {
  StepOneScreen: undefined;
  StepTwoScreen: undefined;
  Step3PersonalScreen: undefined;
  Step3ProScreen: undefined;
  Step4Screen: undefined;
};

export type LoggedInStackParamList = {
  CalendarResponsive: undefined;
  Activities: undefined;
  MembersNavigator: undefined;
  ConceptSlides: undefined;
  News: undefined;
  ContactUs: undefined;
  Activity: undefined;
  MyProfileScreen: {userId: string};
  ProfileScreen: {userId: string};
  EditProfile: undefined;
  CopyActivity: {activityId: string};
  PrivateMessage: undefined;
};

const headerLeftArrow = (navigation: {goBack: () => void}) => (
  <TouchableOpacity onPress={() => navigation.goBack()}>
    <View style={{marginLeft: 15}}>
      <Vectors.LeftArrow />
    </View>
  </TouchableOpacity>
);

const headerLeftBurgerButton = () => {
  const {toggleDrawer} = useWebDrawer();
  return <BurgerButton onPress={() => toggleDrawer()} />;
};

const headerRightMsg = (openActivityChatModal: boolean, setOpenActivityChatModal: (_arg0: boolean) => void) => (
  <>
    {openActivityChatModal ? (
      <View style={{marginRight: 15, width: 50, height: 50, justifyContent: 'center', alignItems: 'center'}}>
        <Vectors.NavbarChatColors style={{width: 50, height: 50}} />
      </View>
    ) : (
      <TouchableOpacity onPress={() => setOpenActivityChatModal(!openActivityChatModal)}>
        <View style={{marginRight: 15, width: 50, height: 50, justifyContent: 'center', alignItems: 'center'}}>
          <Vectors.NavbarBlackAndWhiteChat style={{width: 50, height: 50}} />
        </View>
      </TouchableOpacity>
    )}
  </>
);

const headerExit = (navigation: {navigate: (_arg0: string) => void}, targetScreen: string) => (
  <TouchableOpacity onPress={() => navigation.navigate(targetScreen)}>
    <View style={{marginLeft: 15}}>
      <Vectors.Exit />
    </View>
  </TouchableOpacity>
);

const linking = {
  prefixes: [`http://${hostname}:8080`],
  config: {
    screens: {
      Home: 'home',
      Languages: 'languages',
      Email: 'email',
      Password: 'password',
      NewUserPassword: 'new-user-password',
      ResetPassword: 'reset',
      VerifyEmail: 'verify-email',
      VerifyEmailExistingUserScreen: 'VerifyEmailExistingUserScreen',
      CreateProfile: {
        path: 'CreateProfile',
        screens: {
          StepOneScreen: 'StepOne',
          StepTwoScreen: 'SetTwo',
          Step3PersonalScreen: 'StepThreePersonal',
          Step3ProScreen: 'StepThreePro',
          Step4Screen: 'StepFour',
        },
      },
      LoggedIn: {
        path: 'Connected',
        screens: {
          Activities: 'activities',
          MembersNavigator: 'MembersNavigator',
          ConceptSlides: 'concept',
          News: 'news',
          ContactUs: 'contact',
          Activity: {
            path: 'Activity/:activityId',
            parse: {
              activityId: (activityId: ObjectIdString) => `${activityId}`,
            },
          },
          MyProfileScreen: {
            path: 'MyProfileScreen/:userId',
            parse: {
              userId: (userId: ObjectIdString) => `${userId}`,
            },
          },
          ProfileScreen: {
            path: 'ProfileScreen/:userId',
            parse: {
              userId: (userId: ObjectIdString) => `${userId}`,
            },
          },
          EditProfile: 'EditProfile',
          CopyActivity: {
            path: 'CopyActivity/:activityId',
            parse: {
              activityId: (activityId: ObjectIdString) => `${activityId}`,
            },
          },
          PrivateMessage: 'PrivateMessage',
        },
      },
    },
  },
};

const AppContent = () => {
  const {width} = useWindowDimensions();
  const isMobile = width <= 425;
  const isTablet = width <= 768 && !isMobile;
  const {translations, language, bigram} = useSelector((state: RootState) => state.language);
  const {isAuthenticated} = useSelector((state: RootState) => state.auth);
  const {error, clearError} = useError();
  const navigationRef = useNavigationContainerRef<RootStackParamList>();
  const [isNavigationReady, setIsNavigationReady] = useState(false);
  const dispatch = useDispatch();
  const {author} = useSelector((state: RootState) => state.activities);
  const {activityModalOpen, setActivityModalOpen} = useActivityModal();

  useEffect(() => {
    const interval = setInterval(async () => {
      if (isNavigationReady && isAuthenticated) {
        const token = await AsyncStorage.getItem('authToken');
        if (!token) {
          console.log('Token not found, logging out...');
          dispatch({type: 'RESET_APP'});
          dispatch(logout());
          localStorage.clear();
          navigationRef.navigate('Home');
        }
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [isNavigationReady, isAuthenticated, dispatch, navigationRef]);

  useEffect(() => {
    const checkAuthToken = async () => {
      try {
        const token = await AsyncStorage.getItem('authToken');
        if (!token) {
          dispatch(logout());
          navigationRef.navigate('Home');
        }
      } catch (error) {
        console.error('Erreur lors de la vérification du token:', error);
      }
    };
    checkAuthToken();
  }, [dispatch, navigationRef]);

  useEffect(() => {
    let isSubscribed = true;
    const saveCurrentRoute = () => {
      const currentRoute = navigationRef.getCurrentRoute();
      if (currentRoute && currentRoute.name !== 'Activities' && isSubscribed) {
        const routeParams = currentRoute.name === 'Activity' ? JSON.stringify(currentRoute.params) : null;
        const routeName =
          currentRoute.name === 'MyProfileScreen' || currentRoute.name === 'ProfileScreen' || currentRoute.name === 'EditActivity'
            ? 'Activities'
            : currentRoute.name;
        const routeState = JSON.stringify({routeName, routeParams});
        AsyncStorage.setItem('lastRouteState', routeState);
      }
    };
    if (isNavigationReady) {
      saveCurrentRoute();
    }
    const unsubscribeState = navigationRef.addListener('state', () => {
      if (isSubscribed) {
        saveCurrentRoute();
      }
    });
    return () => {
      isSubscribed = false;
      unsubscribeState();
    };
  }, [navigationRef, isNavigationReady]);

  useEffect(() => {
    const restoreLastRoute = async () => {
      const lastRouteState = await AsyncStorage.getItem('lastRouteState');
      if (lastRouteState && isNavigationReady) {
        const {routeName, routeParams} = JSON.parse(lastRouteState);
        let params = null;
        if (routeParams) {
          params = JSON.parse(routeParams);
        }
        navigationRef.navigate(routeName, params);
      }
    };
    if (isNavigationReady) {
      restoreLastRoute();
      if (isAuthenticated) {
        navigationRef.navigate('LoggedIn', {
          screen: 'CalendarResponsive',
        });
      }
    }
  }, [isNavigationReady, navigationRef, isAuthenticated]);
  useEffect(() => {
    console.log('activityView changed:', author);
    console.trace();
  }, [author]);

  const loadLanguageFromStorage = async (dispatch: (_arg0: any) => void) => {
    const storedBigram = await AsyncStorage.getItem('selectedLanguage');
    if (storedBigram) {
      dispatch(
        LanguageSlice.actions.changeLanguage({
          id: storedBigram,
          value: storedBigram,
        }),
      );
    }
  };

  useEffect(() => {
    loadLanguageFromStorage(dispatch);
  }, [dispatch]);

  useEffect(() => {
    console.log('translations:', translations);
    console.log('language:', language);
    console.log('bigrram:', bigram);
    console.trace();
  }, [translations, language, bigram]);

  const getHeaderTitle = (routeName: string) => {
    switch (routeName) {
      case 'Email':
        return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2.JsonEmail;
      case 'Password':
        return translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonHeaderTitlePassword;
      case 'ResetPassword':
        return translations.JsonLoginRegisterPages.JsonEmailScreen.JsonHeaderTitleResetPassword;
      case 'Sponsorship':
        return translations.JsonAchievementsPages.JsonTitleSponsorship;
      case 'NewUserPassword':
        return translations.JsonLoginRegisterPages.JsonPasswordScreen.JsonHeaderTitlePassword;
      case 'VerifyEmail':
        return translations.JsonLoginRegisterPages.JsonVerificationCode.JsonTitleVerification;
      case 'VerifyEmailExistingUserScreen':
        return translations.JsonLoginRegisterPages.JsonVerificationCode.JsonTitleVerification;
      case 'CreateActivity':
        return translations.JsonActivityPages.JsonActivityManagement.JsonTitleCreateActivity;
      case 'EditActivity':
        return translations.JsonActivityPages.JsonActivityManagement.JsonTitleModifyActivity;
      case 'CreateProfile':
        return translations.JsonCreateProfilePages.JsonTitleCreateProfile;
      case 'EditProfile':
        return translations.JsonProfilePages.JsonEditProfileScreen.JsonTitleEditProfile;
      case 'CopyActivity':
        return translations.JsonActivityPages.JsonActivityManagement.JsonTitleCopyActivity;
      case 'PhoneExistingUserScreen':
        return 'PhoneExistingUserScreen';
      case 'VerifyPhoneExistingUserScreen':
        return 'VerifyPhoneExistingUserScreen';
      default:
        return '';
    }
  };

  const defaultScreenOptions: StackNavigationOptions = {
    headerShown: true,
    headerStyle: {backgroundColor: '#59C09B'},
    headerTintColor: 'white',
    headerTitleStyle: {fontWeight: 'bold', fontSize: 20},
    headerTitleAlign: 'center',
  };

  const conditionalScreenOptions = (
    {
      navigation,
      route,
    }: {
      navigation: {navigate: (_arg0: string) => void};
      route:
        | RouteProp<ParamListBase, keyof RootStackParamList>
        | RouteProp<ParamListBase, 'Sponsorship'>
        | RouteProp<ParamListBase, 'PhoneExistingUserScreen'>
        | RouteProp<ParamListBase, 'VerifyPhoneExistingUserScreen'>
        | RouteProp<ParamListBase, 'VerifyEmailExistingUserScreen'>
        | RouteProp<ParamListBase, 'CreateActivity'>
        | RouteProp<ParamListBase, 'CopyActivity'>
        | RouteProp<ParamListBase, 'EditActivity'>
        | RouteProp<ParamListBase, 'EditProfile'>;
    },
    targetScreen: keyof RootStackParamList,
  ) => ({
    ...defaultScreenOptions,
    headerShown: !error,
    headerStyle: {
      backgroundColor: error ? 'red' : '#59C09B',
    },
    headerTitle: error ? error : getHeaderTitle(route.name),
    headerLeft: () => headerExit(navigation, targetScreen),
  });

  const Stack = createStackNavigator();

  return (
    <>
      <NavigationContainer ref={navigationRef} onReady={() => setIsNavigationReady(true)} linking={linking}>
        <PersistGate loading={<ActivityIndicator size="large" color="#0000ff" />} persistor={persistor}>
          <Stack.Navigator screenOptions={defaultScreenOptions} initialRouteName="ConceptSlides">
            <>
              <Stack.Screen name="Home" component={HomeScreen} options={{headerShown: false}} />
              <Stack.Screen name="Languages" component={LanguagesScreen} options={{headerShown: false}} />
              <Stack.Screen
                name="Email"
                component={isMobile ? EmailScreen : LoginRegisterResponsive}
                options={({navigation, route}) => {
                  navigation.addListener('focus', clearError);
                  return conditionalScreenOptions({navigation, route}, 'Home');
                }}
              />
              <Stack.Screen
                name="Password"
                component={ExistingUserPasswordScreen}
                options={({navigation, route}) => {
                  navigation.addListener('focus', clearError);
                  return conditionalScreenOptions({navigation, route}, 'Email');
                }}
              />
              <Stack.Screen
                name="Sponsorship"
                component={Sponsorship}
                options={({navigation, route}) => {
                  navigation.addListener('focus', clearError);
                  return conditionalScreenOptions({navigation, route}, 'Email');
                }}
              />
              <Stack.Screen
                name="NewUserPassword"
                component={NewUserPasswordScreen}
                options={({navigation, route}) => {
                  navigation.addListener('focus', clearError);
                  return conditionalScreenOptions({navigation, route}, 'Email');
                }}
              />
              <Stack.Screen
                name="ResetPassword"
                component={ResetPasswordScreen}
                options={({navigation, route}) => {
                  navigation.addListener('focus', clearError);
                  return conditionalScreenOptions({navigation, route}, 'Email');
                }}
              />
              <Stack.Screen
                name="PhoneExistingUserScreen"
                component={PhoneExistingUserScreen}
                options={({navigation, route}) => {
                  navigation.addListener('focus', clearError);
                  return conditionalScreenOptions({navigation, route}, 'Email');
                }}
              />
              <Stack.Screen
                name="VerifyPhoneExistingUserScreen"
                component={VerifyPhoneExistingUserScreen}
                options={({navigation, route}) => {
                  navigation.addListener('focus', clearError);
                  return conditionalScreenOptions({navigation, route}, 'Email');
                }}
              />
              <Stack.Screen
                name="VerifyEmailExistingUserScreen"
                component={VerifyEmailExistingUserScreen}
                options={({navigation, route}) => {
                  navigation.addListener('focus', clearError);
                  return conditionalScreenOptions({navigation, route}, 'Email');
                }}
              />
              <Stack.Screen
                name="VerifyEmail"
                component={VerifyEmailScreen}
                options={({navigation, route}) => {
                  navigation.addListener('focus', clearError);
                  return conditionalScreenOptions({navigation, route}, 'Email');
                }}
              />
              <Stack.Screen
                name="CreateProfile"
                component={isMobile ? CreateProfileScreen : CreateProfileResponsive}
                options={({navigation, route}) => {
                  navigation.addListener('focus', clearError);
                  return conditionalScreenOptions({navigation, route}, 'CreateProfile');
                }}
              />
              <Stack.Screen name="StepOne" component={StepOneScreen} options={{headerShown: false}} />
              <Stack.Screen name="StepTwo" component={StepTwoScreen} options={{headerShown: false}} />
              <Stack.Screen name="StepThreePersonal" component={Step3PersonalScreen} options={{headerShown: false}} />
              <Stack.Screen name="StepThreePro" component={Step3ProScreen} options={{headerShown: false}} />
              <Stack.Screen name="StepFour" component={Step4Screen} options={{headerShown: false}} />
              {isAuthenticated && (
                <>
                  <Stack.Screen name="CalendarResponsive" component={LoggedInScreens} options={{headerShown: false}} />
                  <Stack.Screen name="Activities" component={LoggedInScreens} options={{headerShown: false}} />
                  <Stack.Screen name="LoggedIn" component={LoggedInScreens} options={{headerShown: false}} />
                  <Stack.Screen name="ConceptSlides" component={ConceptSlidesScreen} options={{headerShown: false}} />
                  <Stack.Screen
                    name="MyProfileScreen"
                    component={MyProfileScreen}
                    options={({navigation}) => ({
                      title: translations.JsonDrawerNavMenu.JsonMyProfile,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                      headerShown: isMobile || isTablet,
                    })}
                  />
                  <Stack.Screen
                    name="ProfileScreen"
                    component={ProfileScreenParents}
                    options={({navigation}) => ({
                      title: translations.JsonProfilePages.JsonMyProfileScreen.JsonTitleProfile,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                      headerShown: isMobile || isTablet,
                    })}
                  />
                  <Stack.Screen
                    name="CreateActivity"
                    component={CreateActivityScreen}
                    options={({navigation, route}) => {
                      navigation.addListener('focus', clearError);
                      return {
                        ...conditionalScreenOptions({navigation, route}, 'ProfileScreen'),
                        headerShown: width < 1080,
                      };
                    }}
                  />
                  <Stack.Screen
                    name="CopyActivity"
                    component={CopyActivityScreen}
                    options={({navigation, route}) => {
                      navigation.addListener('focus', clearError);
                      return conditionalScreenOptions({navigation, route}, 'ProfileScreen');
                    }}
                  />
                  <Stack.Screen
                    name="Activity"
                    component={ActivityDetailsResponsive}
                    options={({navigation}) => ({
                      title: author && author.firstName ? `${author.firstName.toUpperCase()} organize` : 'Unknown User organize',
                      ...defaultScreenOptions,
                      headerLeft: () => (!error ? headerLeftArrow(navigation) : undefined),
                      headerRight: () => (!isTablet ? (!error ? headerRightMsg(activityModalOpen, setActivityModalOpen) : undefined) : undefined),
                      headerShown: isMobile || isTablet,
                    })}
                  />
                  <Stack.Screen
                    name="EditActivity"
                    component={EditActivityScreen}
                    options={({navigation, route}) => {
                      navigation.addListener('focus', clearError);
                      return conditionalScreenOptions({navigation, route}, 'ProfileScreen');
                    }}
                  />
                  <Stack.Screen
                    name="FilterScreen"
                    component={FilterScreen}
                    options={() => ({
                      title: translations.JsonTopNav.JsonFilters,
                      ...defaultScreenOptions,
                    })}
                  />
                  <Stack.Screen
                    name="InviteFriends"
                    component={InviteFriendsScreen}
                    options={({navigation}) => ({
                      title: translations.JsonDrawerNavMenu.JsonInviteFriends,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                      headerShown: isMobile || isTablet,
                    })}
                  />
                  <Stack.Screen
                    name="ContactUs"
                    component={ContactUsScreen}
                    options={({navigation}) => ({
                      title: translations.JsonDrawerNavMenu.JsonContactUs,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="SettingsResponsive"
                    component={SettingsWrapper}
                    options={{
                      headerShown: true,
                      ...defaultScreenOptions,
                      title: translations.JsonDrawerNavMenu.JsonSettings,
                      headerLeft: () => headerLeftBurgerButton(),
                    }}
                  />
                  <Stack.Screen
                    name="News"
                    component={NewsScreen}
                    options={({navigation}) => ({
                      title: translations.JsonDrawerNavMenu.JsonNews,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    component={DeleteAccountStep1}
                    name="DeleteAccount"
                    options={({navigation}) => ({
                      title: translations.JsonDrawerNavMenu.JsonDeleteAccountStep1,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    component={DeleteAccountStep2}
                    name="DeleteAccountStep2"
                    options={({navigation}) => ({
                      title: translations.JsonDrawerNavMenu.JsonDeleteAccountStep1,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="InProcess"
                    component={InProcess}
                    options={({navigation}) => ({
                      title: translations.JsonDrawerNavMenu.JsonInProcess,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="LikedUsers"
                    component={InProcess}
                    options={({navigation}) => ({
                      title: translations.JsonSettingsScreen.JsonLikedUsers,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="BlockedUsers"
                    component={InProcess}
                    options={({navigation}) => ({
                      title: translations.JsonSettingsScreen.JsonBlockedUsers,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="CupsAndAwards"
                    component={CupsAndAwards}
                    options={({navigation}) => ({
                      title: translations.JsonAchievementsPages.JsonTitleCupsAndAwards,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="Rewards"
                    component={Rewards}
                    options={({navigation}) => ({
                      title: translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonRewards,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="VipBadges"
                    component={VipBadges}
                    options={({navigation}) => ({
                      title: translations.JsonAchievementsPages.JsonTitleVipBadges,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                      headerShown: isMobile || isTablet,
                    })}
                  />
                  <Stack.Screen
                    name="VipBadgeGold"
                    component={VipBadgeGold}
                    options={({navigation}) => ({
                      title: translations.JsonDrawerNavMenu.JsonVipBadgeGold,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="VipBadgeRuby"
                    component={VipBadgeRuby}
                    options={({navigation}) => ({
                      title: translations.JsonDrawerNavMenu.JsonVipBadgeRuby,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="VipBadgeEmerald"
                    component={VipBadgeEmerald}
                    options={({navigation}) => ({
                      title: translations.JsonDrawerNavMenu.JsonVipBadgeEmerald,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="VipBadgeDiamond"
                    component={VipBadgeDiamond}
                    options={({navigation}) => ({
                      title: translations.JsonDrawerNavMenu.JsonVipBadgeDiamond,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="VipBoardExplanation"
                    component={VipBoardExplanation}
                    options={({navigation}) => ({
                      title: translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonVIPBoardExplanation,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="Notifications"
                    component={NotificationNavigator}
                    options={({navigation}) => ({
                      title: translations.JsonSettingsScreen.JsonNotifications,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="Update"
                    component={UpdateScreen}
                    options={({navigation}) => ({
                      title: translations.JsonDrawerNavMenu.JsonUpdate,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="TermsAndConditions"
                    component={TermsAndConditionsScreen}
                    options={({navigation}) => ({
                      title: translations.JsonDrawerNavMenu.JsonTerms,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="EditProfile"
                    component={EditProfileScreen}
                    options={({navigation, route}) => {
                      navigation.addListener('focus', clearError);
                      return conditionalScreenOptions({navigation, route}, 'ProfileScreen');
                    }}
                  />
                  <Stack.Screen
                    name="Message"
                    component={ResponsivePrivateMessageScreen}
                    options={({navigation}) => ({
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                    })}
                  />
                  <Stack.Screen
                    name="MembersNavigator"
                    component={MembersNavigator}
                    options={({navigation}) => ({
                      title: translations.JsonTopNav.JsonMembersFirstLine,
                      ...defaultScreenOptions,
                      headerLeft: () => headerLeftArrow(navigation),
                      headerShown: isMobile || isTablet,
                    })}
                  />
                  <Stack.Screen name="Logout" component={LogoutButton} options={{headerShown: false}} />
                </>
              )}
            </>
          </Stack.Navigator>
        </PersistGate>
      </NavigationContainer>
      <Toast />
    </>
  );
};

const AppWeb = () => {
  const {user, userIdStorage} = useSelector((state: RootState) => state.user);
  console.log('user slice data ', user, userIdStorage);

  return (
    <>
      {user === null && userIdStorage !== null ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <WebDrawerProvider>
          <AppContent />
        </WebDrawerProvider>
      )}
    </>
  );
};

const _style = StyleSheet.create({
  test: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 30,
    backgroundColor: '#AAA',
  },
});

export default AppWeb;
