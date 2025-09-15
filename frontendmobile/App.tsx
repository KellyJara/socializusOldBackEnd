import React from 'react'
import {StyleSheet} from 'react-native';
import {Provider as ReduxProvider} from 'react-redux';
import {registerTranslation} from 'react-native-paper-dates';
import {ActivityModalProvider} from './src/contexts/ActivityModalContext';
import {ActivityUpdateProvider} from './src/contexts/ActivityUpdateContext'
// en cas de build il faut utiliser userSocketService
// import { WebSocketProvider } from './src/sockets/WebSocketProvider';
import {ErrorProvider} from './src/contexts/ErrorContext';
import store, {persistor} from './src/redux/Store';
import {PersistGate} from 'redux-persist/integration/react';
// import { View } from 'react-native-reanimated/lib/typescript/Animated';

// APP IMPORT TEST NOUVEAU TEST AVANT MIGRATION //

// AppMobile.js
import {useState, useEffect} from 'react';
import {
  EventArg,
  NavigationContainer,
  NavigationProp,
  ParamListBase,
  RouteProp,
  useNavigationContainerRef,
} from '@react-navigation/native';
import {
  createStackNavigator,
  StackNavigationOptions,
} from '@react-navigation/stack';
import {
  View,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useError} from './src/contexts/ErrorContext';
import Toast from 'react-native-toast-message';

// Importations des composants/pages
import HomeScreen from './src/pages/AppStartSection/HomeScreen/Code';
import LanguagesScreen from './src/pages/AppStartSection/LanguagesScreen/Code';
import EmailScreen from './src/pages/LoginRegisterSection/EmailScreen/Code';
import ExistingUserPasswordScreen from './src/pages/LoginRegisterSection/PasswordScreen/ExistingUserPasswordScreen/Code';
import NewUserPasswordScreen from './src/pages/LoginRegisterSection/PasswordScreen/NewUserPasswordScreen/Code';
import Sponsorship from './src/pages/LoginRegisterSection/Sponsorship/Code';
import ResetPasswordScreen from './src/pages/LoginRegisterSection/PasswordScreen/ResetPasswordScreen/Code';
import VerifyEmailScreen from './src/pages/LoginRegisterSection/VerifyEmail/VerifyEmailNewUserScreen/Code';
import VerifyEmailExistingUserScreen from './src/pages/LoginRegisterSection/VerifyEmail/VerifyEmailExistingUserScreen/Code';
import CreateProfileScreen from './src/pages/ProfileModule/CreateProfileSection/CreateProfileNavigator'; // Composants spécifiques à l'utilisateur connecté

// Composants spécifiques à l'utilisateur connecté
import BottomNav from './src/components/NavigatorSection/BottomNavigator/BottomGreenNavigator/Code';
// import DrawerNavigation from './components/DrawerNavigator/DrawerMobile/DrawerNavigation';

// Importe les screen du drawer
import {MobileDrawerProvider} from './src/components/DrawerNavigator/DrawerMobile/MobileDrawerContext';
import DrawerNavigation from './src/components/DrawerNavigator/DrawerMobile/DrawerNavigation';

// Importe les screen du drawer
//import MyScreenParents from './src/pages/ProfileModule/MyScreen/MyProfileParents';
import TermsAndConditionsScreen from './src/pages/TermsAndConditionsScreen/Code';

// import VectorsOnOff from './src/components/VectorsOnOff/VectorsOnOff';
import {Vectors} from './src/constants/Vectors';
import StepOneScreen from './src/pages/ProfileModule/CreateProfileSection/CreateProfileStep1Screen/Code';
import StepTwoScreen from './src/pages/ProfileModule/CreateProfileSection/CreateProfileStep2Screen/Code';
import Step3PersonalScreen from './src/pages/ProfileModule/CreateProfileSection/CreateProfileStep3PersoScreen/Code';
import Step3ProScreen from './src/pages/ProfileModule/CreateProfileSection/CreateProfileStep3ProScreen/Code';
import Step4Screen from './src/pages/ProfileModule/CreateProfileSection/CreateProfileStep4Screen/Code';

// Ecrans pour Module Activities

import {useSelector} from 'react-redux';

// import de Nelson provenat du code 2023
import ConceptSlidesScreen from './src/pages/ConceptSlidesScreen/Code';
import {default as NotificationNavigator} from './src/components/NavigatorSection/NotificationNavigator/Code';
import {hostname} from './hostName/hostName';

import {setToken} from './src/services/Axios/AxiosService';
import {RootState} from './src/redux/Store';
import {ObjectIdString} from './src/types/User/IUser';

// Ensure RootStackParamList matches the structure of linking.config.screens
export type RootStackParamList = {
  Home: undefined;
  Languages: undefined;
  Email: undefined;
  Password: undefined;
  NewUserPassword: undefined;
  ResetPassword: undefined;
  VerifyEmail: undefined;
  VerifyEmailExistingUser: {newPassword: string};
  ProfileScreen: {userId: string}; // Added ProfileScreen

  CreateProfile: {
    screen?: keyof CreateProfileStackParamList;
  };

  LoggedIn: {
    screen?: keyof LoggedInStackParamList;
  };
};

// Enfant de CreateProfile
export type CreateProfileStackParamList = {
  StepOneScreen: undefined;
  StepTwoScreen: undefined;
  Step3PersonalScreen: undefined;
  Step3ProScreen: undefined;
  Step4Screen: undefined;
};

// Enfant de LoggedIn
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

import FilterScreen from './src/pages/FilterScreen/Code';
import LanguageSlice from './src/redux/Features/Language/LanguagesSlice';
// import { SettingsStack } from './pages/SettingsSection/SettingsScreen/Code';

const headerLeftArrow = (navigation: NavigationProp<ParamListBase>) => (
  <TouchableOpacity onPress={() => navigation.goBack()}>
    <View style={{marginLeft: 15}}>
      <Vectors.LeftArrow />
    </View>
  </TouchableOpacity>
);

const headerExit = (
  navigation: {navigate: (arg0: string) => void},
  targetScreen: string,
) => (
  <TouchableOpacity onPress={() => navigation.navigate(targetScreen)}>
    <View style={{marginLeft: 15}}>
      <Vectors.Exit />
    </View>
  </TouchableOpacity>
);

const AppContent = () => {
  const {translations} = useSelector((state: RootState) => state.language);
  const {isLoggedIn, userToken, userId} = useSelector(
    (state: RootState) => state.auth,
  );
  const user = useSelector((state: RootState) => state.user);

  useEffect(() => {
    console.log('user changed');
    console.log('user :', user);
    console.trace();
  }, [user]);

  // console.log("the object auth in appMobile ", isLoggedIn, auth);
  const {error, clearError} = useError(); // Utiliser le contexte d'erreurs
  const navigationRef = useNavigationContainerRef<RootStackParamList>();
  const [isNavigationReady, setIsNavigationReady] = useState(false);

  useEffect(() => {
    let isSubscribed = true; // Flag pour vérifier le montage du composant

    const saveCurrentRoute = () => {
      console.log('the route will be saved');
      const currentRoute = navigationRef.getCurrentRoute();
      if (currentRoute && currentRoute.name !== 'Activities' && isSubscribed) {
        const routeParams =
          currentRoute.name === 'Activity'
            ? JSON.stringify(currentRoute.params)
            : null;
        const routeName =
          currentRoute.name === 'MyProfileScreen' ||
          currentRoute.name === 'ProfileScreen' ||
          currentRoute.name === 'EditActivity'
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
    }

    if (isLoggedIn) setToken(userToken);
  }, [isNavigationReady, navigationRef]);

  const getHeaderTitle = (routeName: string) => {
    switch (routeName) {
      case 'Email':
        return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep2
          .JsonEmail;
      case 'Password':
        return translations.JsonLoginRegisterPages.JsonPasswordScreen
          .JsonHeaderTitlePassword;
      case 'ResetPassword':
        return translations.JsonLoginRegisterPages.JsonEmailScreen
          .JsonHeaderTitleResetPassword;
      case 'Sponsorship':
        return translations.JsonAchievementsPages.JsonTitleSponsorship;
      case 'NewUserPassword':
        return translations.JsonLoginRegisterPages.JsonPasswordScreen
          .JsonHeaderTitlePassword;
      case 'VerifyEmail':
        return translations.JsonLoginRegisterPages.JsonVerificationCode
          .JsonTitleVerification;
      case 'VerifyEmailExistingUserScreen':
        return translations.JsonLoginRegisterPages.JsonVerificationCode
          .JsonTitleVerification;
      case 'CreateActivity':
        return translations.JsonActivityPages.JsonActivityManagement
          .JsonTitleCreateActivity;
      case 'EditActivity':
        return translations.JsonActivityPages.JsonActivityManagement
          .JsonTitleModifyActivity;
      case 'CreateProfile':
        return translations.JsonCreateProfilePages.JsonTitleCreateProfile;
      case 'EditProfile':
        return translations.JsonProfilePages.JsonTitleEditProfile;
      case 'CopyActivity':
        return translations.JsonActivityPages.JsonActivityManagement
          .JsonTitleCopyActivity;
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

  // Permet de gerer les msg d'erreurs
  const conditionalScreenOptions = (
    {
      navigation,
      route,
    }: {
      navigation: NavigationProp<ParamListBase>;
      route:
        | RouteProp<ParamListBase, 'Email'>
        | RouteProp<ParamListBase, 'Password'>
        | RouteProp<ParamListBase, 'Sponsorship'>
        | RouteProp<ParamListBase, 'NewUserPassword'>
        | RouteProp<ParamListBase, 'ResetPassword'>
        | RouteProp<ParamListBase, 'VerifyEmailExistingUserScreen'>
        | RouteProp<ParamListBase, 'VerifyEmail'>
        | RouteProp<ParamListBase, 'CreateProfile'>;
    },
    targetScreen: string,
  ) => ({
    ...defaultScreenOptions,
    headerShown: !error,
    headerStyle: {
      backgroundColor: error ? 'red' : '#59C09B',
    },
    headerTitle: error ? error : getHeaderTitle(route.name),
    headerLeft: () => headerExit(navigation, targetScreen),
  });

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
        CreateProfile: {
          path: 'CreateProfile',
          screens: {
            StepOneScreen: 'StepOne',
            StepTwoScreen: 'SetTwo',
            Step3PersonalScreen: 'SetthreePersonal',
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

  //GB, Creating stack for the navigation
  //FR, Création de la pile pour la navigation
  const Stack = createStackNavigator();

  const loadLanguageFromStorage = async (dispatch: (arg0: any) => void) => {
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
  }, []);

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => setIsNavigationReady(true)}
      linking={linking}>
      {isLoggedIn ? (
        //Navigation du drawer et de la navBar
        <DrawerNavigation />
      ) : (
        // Ajouter les screens dans DrawerNavigation.tsx => './components/DrawerNavigator/DrawerMobile/DrawerNavigation'
        // Stack Navigator pour les utilisateurs non connectés
        <Stack.Navigator>
          <Stack.Screen
            name="Languages"
            component={LanguagesScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Email"
            component={EmailScreen}
            options={({navigation, route}) => {
              navigation.addListener('focus', clearError  as (e: EventArg<'focus', false, undefined>) => void);
              return conditionalScreenOptions({navigation, route}, 'Home');
            }}
          />
          <Stack.Screen
            name="Password"
            component={ExistingUserPasswordScreen}
            options={({navigation, route}) => {
              navigation.addListener('focus', clearError  as (e: EventArg<'focus', false, undefined>) => void);
              return conditionalScreenOptions({navigation, route}, 'Email');
            }}
          />
          <Stack.Screen
            name="Sponsorship"
            component={Sponsorship}
            options={({navigation, route}) => {
              navigation.addListener('focus', clearError  as (e: EventArg<'focus', false, undefined>) => void);
              return conditionalScreenOptions({navigation, route}, 'Email');
            }}
          />
          <Stack.Screen
            name="NewUserPassword"
            component={NewUserPasswordScreen}
            options={({navigation, route}) => {
              navigation.addListener('focus', clearError  as (e: EventArg<'focus', false, undefined>) => void);
              return conditionalScreenOptions({navigation, route}, 'Email');
            }}
          />
          <Stack.Screen
            name="ResetPassword"
            component={ResetPasswordScreen}
            options={({navigation, route}) => {
              navigation.addListener('focus', clearError  as (e: EventArg<'focus', false, undefined>) => void);
              return conditionalScreenOptions({navigation, route}, 'Email');
            }}
          />
          <Stack.Screen
            name="VerifyEmailExistingUserScreen"
            component={VerifyEmailExistingUserScreen}
            options={({navigation, route}) => {
              navigation.addListener('focus', clearError  as (e: EventArg<'focus', false, undefined>) => void);
              return conditionalScreenOptions({navigation, route}, 'Email');
            }}
          />
          <Stack.Screen
            name="VerifyEmail"
            component={VerifyEmailScreen}
            options={({navigation, route}) => {
              navigation.addListener('focus', clearError  as (e: EventArg<'focus', false, undefined>) => void);
              return conditionalScreenOptions({navigation, route}, 'Email');
            }}
          />
          <Stack.Screen
            name="CreateProfile"
            component={CreateProfileScreen}
            options={({navigation, route}) => {
              navigation.addListener('focus', clearError  as (e: EventArg<'focus', false, undefined>) => void);
              return conditionalScreenOptions({navigation, route}, 'Email');
            }}
          />
          <Stack.Screen
            name="StepOne"
            component={StepOneScreen}
            options={({navigation}) => ({
              ...defaultScreenOptions,
              headerLeft: () => headerLeftArrow(navigation),
            })}
          />
          <Stack.Screen
            name="StepTwo"
            component={StepTwoScreen}
            options={({navigation}) => ({
              ...defaultScreenOptions,
              headerLeft: () => headerLeftArrow(navigation),
            })}
          />
          <Stack.Screen
            name="Step3Personal"
            component={Step3PersonalScreen}
            options={({navigation}) => ({
              ...defaultScreenOptions,
              headerLeft: () => headerLeftArrow(navigation),
            })}
          />
          <Stack.Screen
            name="Step3Pro"
            component={Step3ProScreen}
            options={({navigation}) => ({
              ...defaultScreenOptions,
              headerLeft: () => headerLeftArrow(navigation),
            })}
          />
          <Stack.Screen
            name="Step4"
            component={Step4Screen}
            options={({navigation}) => ({
              ...defaultScreenOptions,
              headerLeft: () => headerLeftArrow(navigation),
            })}
          />
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="ConceptSlides"
            component={ConceptSlidesScreen}
            options={{headerShown: false}}
          />

          <Stack.Screen
            component={NotificationNavigator}
            name="Notifications"
            options={({navigation}) => ({
              title: translations.JsonSettingsScreen.JsonNotifications,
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
            name="FilterScreen"
            component={FilterScreen}
            options={({navigation}) => ({
              ...defaultScreenOptions,
              headerLeft: () => headerLeftArrow(navigation),
            })}
          />
          <Stack.Screen
            name="BottomNav"
            component={BottomNav}
            options={{headerShown: false}}
          />
        </Stack.Navigator>
      )}
      <Toast />
    </NavigationContainer>
  );
};

function dispatch(arg0: any): void {
  throw new Error('Function not implemented.');
}

registerTranslation('fr', {
  save: 'Sauvegarder',
  selectSingle: 'Sélectionner la date',
  selectMultiple: 'Sélectionner les dates',
  selectRange: 'Sélectionner la période',
  dateIsDisabled: 'La date est désactivée',
  previous: 'Précédent',
  next: 'Suivant',
  typeInDate: 'Entrez la date',
  pickDateFromCalendar: 'Choisissez la date à partir du calendrier',
  close: 'Fermer',
  hour: '',
  minute: '',
  notAccordingToDateFormat: inputFormat =>
    `Le format de la date doit être : ${inputFormat}`,
  mustBeHigherThan: function (date: string): string {
    return 'Doit être supérieur à';
  },
  mustBeLowerThan: function (date: string): string {
    return 'Doit être inférieur à';
  },
  mustBeBetween: function (startDate: string, endDate: string): string {
    return 'Doit être entre';
  },
});

const App = () => {
  // Retourner le composant sélectionné englobé dans le LanguageProvider
  return (
    <ReduxProvider store={store}>
      <PersistGate persistor={persistor}>
        <ErrorProvider>
            <ActivityModalProvider>
              <ActivityUpdateProvider>
                <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
                  <MobileDrawerProvider>
                    <AppContent />
                  </MobileDrawerProvider>
                </SafeAreaView>
              </ActivityUpdateProvider>
            </ActivityModalProvider>
        </ErrorProvider>
      </PersistGate>
    </ReduxProvider>
  );
};

const style = StyleSheet.create({
  test: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 30,
    backgroundColor: '#AAA',
  },
});

export default App;
