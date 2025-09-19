// 🇫🇷 Composant DrawerWeb affichant un tiroir de navigation avec le profil utilisateur,Le menu en géneral. (FrameFigma100A)
// 🇬🇧 DrawerWeb component displaying a navigation drawer with the user profile and the general menu. (FrameFigma100A)

import React, {useState, useEffect} from 'react';

// Composants de base de React Native pour l'interface utilisateur
// Basic React Native UI components
// Composants d'interface utilisateur de base de React Native
// Grundlegende React Native UI-Komponenten
// Основные компоненты пользовательского интерфейса React Native
// Componenti UI di base di React Native
// مكونات واجهة مستخدم React Native الأساسية
import {View, Text, Pressable, ScrollView, Image, TouchableWithoutFeedback, Linking, useWindowDimensions} from 'react-native';
// Gestion de la navigation avec React Navigation
// Navigation management with React Navigation
// Gestion de la navigation avec React Navigation
// Navigationsverwaltung mit React Navigation
// Управление навигацией с помощью React Navigation
// Gestione della navigazione con React Navigation
// إدارة التنقل باستخدام React Navigation
import {NavigationProp, ParamListBase, useNavigation, useNavigationState} from '@react-navigation/native';

// Gestion de l'état global avec React Redux
// Global state management with React Redux
// Gestion de l'état global avec React Redux
// Globale Zustandsverwaltung mit React Redux
// Управление глобальным состоянием с помощью React Redux
// Gestione dello stato globale con React Redux
// إدارة الحالة العامة باستخدام React Redux
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';

// Contexte personnalisé pour le Drawer Web
// Custom context for the Web Drawer
// Contexte personnalisé pour le tiroir Web
// Benutzerdefinierter Kontext für die Web-Schublade
// Пользовательский контекст для веб-ящика
// Contesto personalizzato per il cassetto web
// سياق مخصص لدرج الويب
import {useWebDrawer} from './WebDrawerContext';

// Composants personnalisés pour l'application
// Custom components for the application
// Composants personnalisés pour l'application
// Benutzerdefinierte Komponenten für die Anwendung
// Пользовательские компоненты для приложения
// Componenti personalizzati per l'applicazione
// مكونات مخصصة للتطبيق
import LogoutButton from '../../ButtonSection/LogoutButton/Code';
import ProfileMedal from '../../ProfileSection/ProfileMedal/Code';
import ProgressBar from '../../ProfileSection/ProgressBar/Code';

// Constantes et utilitaires
// Constants and utilities
// Constantes et utilitaires
// Konstanten und Hilfsmittel
// Константы и утилиты
// Costanti e utilità
// الثوابت والأدوات
import Vectors from '../../../constants/Vectors';

// Styles spécifiques à ce composant
// Specific styles for this component
// Styles spécifiques à ce composant
// Spezifische Stile für diese Komponente
// Специфические стили для этого компонента
// Stili specifici per questo componente
// أنماط محددة لهذا المكون
import StyleDesktop from './Styles/StyleDesktop';
import StyleMobile from './Styles/StyleMobile';
import StyleTablet from './Styles/StyleTablet';

// FR : Importation de useDispatch pour dispatcher des actions Redux, et importation du slice utilisateur pour accéder aux actions liées à l'utilisateur
// EN : Importing useDispatch to dispatch Redux actions, and importing the user slice to access user-related actions
import {useDispatch} from 'react-redux';
import UserSlice from '../../../redux/Features/Users/userSlice';

// FR : Importation du service utilisateur pour effectuer des requêtes liées aux utilisateurs (API, base de données, etc.)
// EN : Importing the user service to perform user-related requests (API, database, etc.)
import {userServices} from '../../../services/user/UserServices';

import OrganizerRating from '../../ProfileSection/Rating/OrganizerRate/OrganizerRating';

/**
 * @fileoverview Ce fichier importe les composants et les fonctions nécessaires pour le Drawer Web.
 * Il gère l'affichage et la logique du menu latéral (drawer) dans une application React Native Web.
 *
 * @module WebDrawer/Code
 */

const DrawerWeb: React.FC = () => {
  // FR : Déclaration des constantes pour récupérer les données utilisateur, les traductions, gérer le drawer, la navigation, et dispatcher des actions Redux
  // EN : Declaration of constants to fetch user data, translations, manage the drawer, handle navigation, and dispatch Redux actions

  const {user} = useSelector((state: RootState) => state.user);
  const [appPoints, setAppPoints] = useState<number>(user.basicInfo.appPoints ?? 0);
  const {translations} = useSelector((state: RootState) => state.language);
  const {isOpen, toggleDrawer} = useWebDrawer();
  console.log('[DrawerWeb] isOpen:', isOpen);
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const currentRouteName = useNavigationState(state => {
    const route = state.routes[state.index];
    return route.name;
  });

  const t = translations.JsonDrawerNavMenu;
  const dispatch = useDispatch();
  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const isTablet = width < 1024 && !isMobile;

  let styles;
  if (isMobile) {
    styles = StyleMobile;
  } else if (isTablet) {
    styles = StyleTablet; // Applique les styles de la tablette
  } else {
    styles = StyleDesktop; // Applique les styles du desktop par défaut
  }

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

  const navigateToScreen = (screenName: string) => {
    // FR : Si l'utilisateur clique sur "Donation", ouvrir le site web dans le navigateur
    // EN : If the user clicks on "Donation", open the website in the browser
    if (screenName === 'Donation') {
      Linking.openURL('https://socializus.org');
    } else {
      // FR : Sinon, fermer le menu déroulant et naviguer vers l'écran demandé avec l'ID utilisateur
      // EN : Otherwise, close the drawer and navigate to the requested screen with the user ID
      toggleDrawer(/*false*/);
      navigation.navigate(screenName, {
        userId: user?._id,
      });
      if (!isMobile) {
        toggleDrawer(); // Ferme le tiroir sur mobile après navigation
      }
      navigation.navigate(screenName, {userId: user?._id});
    }
  };

  if (!user) {
    return null;
  }

  if ((isTablet || isMobile) && !isOpen) {
    console.log('[DrawerWeb] Hidden → isMobile:', isMobile, 'isOpen:', isOpen);
    return null;
  }

  const screens = [
    {name: 'ConceptSlides', title: t.JsonConcept, icon: <Vectors.NavbarColorsConcept />},
    {name: 'VipBadges', title: t.JsonBecomeVip, icon: <Vectors.GeneralColorsGoldStar />},
    {name: 'InviteFriends', title: t.JsonInviteFriends, icon: <Vectors.GeneralColorsInviteFriends />},
    {name: 'CreateActivity', title: t.JsonCreateEvent, icon: <Vectors.GeneralColorsCreateAnActivity />},
    {name: 'Donation', title: t.JsonDonation, icon: <Vectors.DonationIcon />},
    {name: 'SettingsResponsive', title: t.JsonSettings, icon: <Text style={{fontSize: 24}}>⚙️</Text>},
    {name: 'InProcess', title: t.JsonInProcess, icon: <Text style={{fontSize: 24}}>🚀</Text>},
    {name: 'Update', title: t.JsonUpdate, icon: <Vectors.GeneralColorsUpdate />},
    {name: 'News', title: t.JsonNews, icon: <Vectors.SettingsNews />},
  ];

  return (
    <View style={styles.overlay}>
      {/*toggleDrawer ne prend pas de paramètre*/}
      <TouchableWithoutFeedback onPress={() => toggleDrawer()}>
        <View style={styles.background} />
      </TouchableWithoutFeedback>
      <ScrollView style={styles.drawerContainer}>
        <View style={styles.drawerHeader}>
          <Pressable onPress={() => navigateToScreen('MyProfileScreen')}>
            {user.profile.mainProfileImageUrl ? <Image source={{uri: user.profile.mainProfileImageUrl}} style={styles.profileImage} /> : <Vectors.ProfilesNoGender />}
          </Pressable>
          <View style={styles.userInfosContainer}>
            <View style={styles.userNameContainer}>
              <Text style={user.profile.sexe === 'Male' ? styles.userNameMale : styles.userNameFemale} numberOfLines={1}>
                {user.basicInfo.pseudo}
              </Text>
            </View>
            <View style={styles.trophyContainer}>
              {/* {🇬🇧 Display of the user's points}  {🇫🇷 Affichage des points de l'utilisateur}*/}
              <ProfileMedal
                role={user.preferences.rolePremium}
                noOfSponsorships={user.social.sponsoredUsers?.length || 0}
                points={appPoints}
                isAmbassador={user.basicInfo.roleApp ? user.basicInfo.roleApp === 'ambassadorUser' : false}
                size={40}
              />
              <Text style={styles.textPoint}>
                {appPoints} {translations.JsonAchievementsPages.JsonMedalsScreen.JsonPoints}
              </Text>
              {/* TODO: Remplacer par la vrai valeur de la note de l'organisateur lors de l'implementation dans le back-end */}
              <OrganizerRating rating={5} />
              <ProgressBar progress={0.8} />
            </View>
          </View>
        </View>
        {screens.map((screen, index) => (
          <React.Fragment key={index}>
            <Pressable
              key={index}
              style={[styles.drawerItem, currentRouteName === screen.name && styles.drawerItemActive]}
              onPress={() => navigateToScreen(screen.name)}>
              <View style={{width: 32, height: 32}}>{screen.icon}</View>
              <Text style={styles.drawerItemText}>{screen.title}</Text>
            </Pressable>
            {(screen.name === 'ConceptSlides' || screen.name === 'Donation' || screen.name === 'News') && <View style={styles.separator} />}
          </React.Fragment>
        ))}
        <View style={styles.drawerItem}>
          <LogoutButton style={styles.drawerItemText} />
        </View>
      </ScrollView>
    </View>
  );
};

export default DrawerWeb;
