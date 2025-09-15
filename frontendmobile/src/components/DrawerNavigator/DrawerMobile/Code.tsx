//Fr Drawer de l'application mobile #FrameFigma100A
//Fr Drawer mobile application #FrameFigma100A
import React, {useState, useEffect} from 'react';

// Composants de base React Native 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Basic React Native components 🇺🇸
// Composants de base React Native 🇫🇷
// Grundlegende React Native-Komponenten 🇩🇪
// Основные компоненты React Native 🇷🇺
// Componenti React Native di base 🇮🇹
// مكونات React Native الأساسية 🇦🇪
import {Image, Pressable, Text, View, Linking, Platform} from 'react-native';

// Navigation avec React Navigation 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Navigation with React Navigation 🇺🇸
// Navigation avec React Navigation 🇫🇷
// Navigation mit React Navigation 🇩🇪
// Навигация с React Navigation 🇷🇺
// Navigazione con React Navigation 🇮🇹
// التنقل باستخدام React Navigation 🇦🇪
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';

// Composants personnalisés pour le profil 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Custom profile components 🇺🇸
// Composants personnalisés pour le profil 🇫🇷
// Benutzerdefinierte Profilkomponenten 🇩🇪
// Пользовательские компоненты профиля 🇷🇺
// Componenti profilo personalizzati 🇮🇹
// مكونات ملف تعريف مخصصة 🇦🇪
import ProfileMedal from '../../ProfileSection/ProfileMedal/Code';
import ProgressBar from '../../ProfileSection/ProgressBar/Code';

// Constantes de vecteurs 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Vector constants 🇺🇸
// Constantes de vecteurs 🇫🇷
// Vektorkonstanten 🇩🇪
// Константы векторов 🇷🇺
// Costanti vettoriali 🇮🇹
// ثوابت المتجهات 🇦🇪
import Vectors from '../../../constants/Vectors';

// Gestion d'état Redux 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Redux state management 🇺🇸
// Gestion d'état Redux 🇫🇷
// Redux-Zustandsverwaltung 🇩🇪
// Управление состоянием Redux 🇷🇺
// Gestione dello stato Redux 🇮🇹
// إدارة حالة Redux 🇦🇪
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';

// Composants de navigation de Drawer 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Drawer navigation components 🇺🇸
// Composants de navigation de Drawer 🇫🇷
// Drawer-Navigationskomponenten 🇩🇪
// Компоненты навигации Drawer 🇷🇺
// Componenti di navigazione Drawer 🇮🇹
// مكونات التنقل بالدرج 🇦🇪
import {DrawerContentScrollView, DrawerItem} from '@react-navigation/drawer';

// Composant de bouton de déconnexion 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Logout button component 🇺🇸
// Composant de bouton de déconnexion 🇫🇷
// Abmelde-Button-Komponente 🇩🇪
// Компонент кнопки выхода 🇷🇺
// Componente pulsante di disconnessione 🇮🇹
// مكون زر تسجيل الخروج 🇦🇪
import LogoutButton from '../../../components/ButtonSection/LogoutButton/Code';

// FR : Importation du service utilisateur pour effectuer des requêtes liées aux utilisateurs (API, base de données, etc.)
// EN : Importing the user service to perform user-related requests (API, database, etc.)
import {userServices} from '../../../services/user/UserServices';

// FR : Contexte personnalisé pour le Drawer Mobile
//EN :  Custom context for the Mobile Drawer
import {useMobileDrawer} from './MobileDrawerContext';
import {useDrawerStatus} from '@react-navigation/drawer';

// FR : Importation de useDispatch pour dispatcher des actions Redux, et importation du slice utilisateur pour accéder aux actions liées à l'utilisateur
// EN : Importing useDispatch to dispatch Redux actions, and importing the user slice to access user-related actions
import {useDispatch} from 'react-redux';
import UserSlice from '../../../redux/Features/User/UserSlice';

// FR : Import des fichiers de styles spécifiques à chaque plateforme (Android et iOS).
// EN : Import platform-specific style files for Android and iOS.
import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';

import OrganizerRating from '../../ProfileSection/Rating/OrganizerRate/OrganizerRating';

// FR : Retourne les styles correspondants selon la plateforme utilisée (Web, iOS ou Android)
// EN : Returns the appropriate styles based on the platform (Web, iOS, or Android)

const getStyles = () => {
  if (Platform.OS === 'ios') {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};

const DrawerMobile: React.FC = () => {
  // FR : Déclaration des constantes utilisées dans le composant, incluant l'accès aux données utilisateur et traduction depuis le store Redux,
  // la gestion de la navigation, des styles adaptés à la plateforme, l'état du tiroir (drawer) ainsi que le dispatch pour envoyer des actions Redux.

  // EN: Declaration of constants used in the component, including access to user data and translations from the Redux store,
  // navigation handling, platform-specific styles, drawer state management, and dispatch for sending Redux actions.

  const {user} = useSelector((state: RootState) => state.user);
  const [appPoints, setAppPoints] = useState<number>(user.appPoints ?? 0);
  const {translations} = useSelector((state: RootState) => state.language);
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const t = translations.JsonDrawerNavMenu;
  const styles = getStyles();
  const drawerStatus = useDrawerStatus();
  const {isOpen, toggleDrawer} = useMobileDrawer();
  const dispatch = useDispatch();

  // FR : Fonction pour naviguer vers un écran spécifique en passant l'ID de l'utilisateur comme paramètre.
  // EN: Function to navigate to a specific screen, passing the user's ID as a parameter.
  const navigateToScreen = (screenName: string) => {
    navigation.navigate(screenName, {
      userId: user?._id,
    });
  };

  if (!user) {
    return null;
  }

  useEffect(() => {
    if (
      (drawerStatus === 'open' && !isOpen) ||
      (drawerStatus === 'closed' && isOpen)
    ) {
      toggleDrawer();
    }
  }, [drawerStatus]);

  useEffect(() => {
    // FR : Fonction asynchrone pour récupérer les données de l'utilisateur et mettre à jour le store Redux
    // EN : Async function to fetch user data and update the Redux store
    const fetchUserAndUpdate = async () => {
      if (isOpen && user?._id) {
        try {
          // FR : Appel au service pour récupérer l'utilisateur par son ID
          // EN : Call the service to fetch the user by their ID
          const responseData = await userServices.getUserById(user._id);
          if (responseData) {
            // FR : Mise à jour du user dans le store Redux avec les nouvelles données
            // EN : Update the user in the Redux store with the new data
            dispatch(
              UserSlice.actions.updateUser({
                id: user._id,
                value: responseData,
              }),
            );
            // FR : Mise à jour du nombre de points de l'application
            // EN : Update the app points value
            setAppPoints(responseData.appPoints ?? 0);
          }
        } catch (error) {
          // FR : Gestion des erreurs lors de la récupération de l'utilisateur
          // EN : Error handling while fetching the user
          console.error('Erreur lors de la récupération du user', error);
        }
      }
    };

    // FR : Exécution de la fonction lors de l'ouverture et si l'ID utilisateur est disponible
    // EN : Execute the function when opened and if the user ID is available
    fetchUserAndUpdate();
  }, [isOpen, user?._id, dispatch]);

  return (
    <View style={{flex: 1}}>
      <View style={{backgroundColor: '#59C09B', height: '5%'}} />
      <DrawerContentScrollView
        contentContainerStyle={{paddingTop: 0, paddingStart: 0, paddingEnd: 0}}>
        <View style={styles.drawerHeader}>
          <View style={styles.userInfosContainer}>
            <Pressable
              onPress={() =>
                navigation.navigate('MyProfileScreen', {userId: user._id})
              }>
              {user.profileImage ? (
                <Image
                  source={{uri: user.profileImage}}
                  style={styles.profileImage}
                />
              ) : (
                <Vectors.ProfilesNoGender />
              )}
            </Pressable>
            <View style={styles.userNameContainer}>
              <Text
                style={
                  user.sexe === 'Male'
                    ? styles.userNameMale
                    : styles.userNameFemale
                }
                numberOfLines={1}>
                {user.userName}
              </Text>
            </View>
            <View style={styles.trophyContainer}>
              <ProfileMedal
                role={user.rolePremium}
                noOfSponsorships={user.sponsoredUsers?.length || 0}
                points={appPoints}
                isAmbassador={
                  user.roleApp ? user.roleApp === 'ambassadorUser' : false
                }
                size={40}
              />
              <Text style={styles.textPoint}>
                {appPoints}{' '}
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonPoints}
              </Text>
              {/* TODO: Remplacer par la vrai valeur de la note de l'organisateur et de la valeur de la ProgressBar lors de l'implementation dans le back-end */}
              <OrganizerRating rating={5} />
              <ProgressBar progress={0.8} />
            </View>
          </View>
        </View>
        <DrawerItem
          label={t.JsonConcept}
          icon={() => (
            <Vectors.NavbarColorsConcept style={[styles.drawerItem]} />
          )}
          onPress={() => navigateToScreen('Concept')}
          labelStyle={styles.drawerText}
        />
        <View style={styles.separator} />
        <DrawerItem
          label={t.JsonBecomeVip}
          icon={() => <Vectors.GeneralColorsGoldStar />}
          onPress={() => navigation.navigate('VipBoardExplanation')}
          labelStyle={styles.drawerText}
        />

        <DrawerItem
          label={t.JsonInviteFriends}
          icon={() => <Vectors.GeneralColorsInviteFriends />}
          onPress={() => navigateToScreen('InviteFriends')}
          labelStyle={styles.drawerText}
        />
        <DrawerItem
          label={t.JsonCreateEvent}
          icon={() => <Vectors.GeneralColorsCreateAnActivity />}
          onPress={() => navigateToScreen('CreateActivity')}
          labelStyle={styles.drawerText}
        />
        <DrawerItem
          label={t.JsonDonation}
          icon={() => <Vectors.DonationIcon />}
          onPress={() => Linking.openURL('https://socializus.org')}
          labelStyle={styles.drawerText}
        />
        <View style={styles.separator} />
        <DrawerItem
          label={t.JsonSettings}
          icon={() => <Vectors.GeneralColorsSettings />}
          onPress={() => navigateToScreen('Settings')}
          labelStyle={styles.drawerText}
        />
        <DrawerItem
          // {t.JsonInProcess}
          label={t.JsonInProcess}
          icon={() => <Text style={{fontSize: 24}}>🚀</Text>}
          onPress={() => navigateToScreen('InProcess')}
          labelStyle={styles.drawerText}
        />
        <DrawerItem
          label={t.JsonUpdate}
          icon={() => <Vectors.GeneralColorsUpdate />}
          onPress={() => navigateToScreen('Update')}
          labelStyle={styles.drawerText}
        />
        <DrawerItem
          label={t.JsonNews}
          icon={() => (
            <Vectors.SettingsNews
              style={[styles.drawerItem, {width: 24}, {height: 24}]}
            />
          )}
          onPress={() => navigateToScreen('News')}
          labelStyle={styles.drawerText}
        />
        <View style={styles.separator} />

        <View style={styles.drawerItem}>
          <LogoutButton style={styles.drawerTextLogout} />
        </View>
      </DrawerContentScrollView>
    </View>
  );
};

export default DrawerMobile;
