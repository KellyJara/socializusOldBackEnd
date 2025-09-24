// 🇫🇷 Ce composant affiche les informations sur l'auteur d'une activité, y compris son âge, ses points, son statut en ligne, et les co-organisateurs. (FrameFigma041)
// 🇬🇧 This component displays information about the author of an activity, including their age, points, online status, and co-organizers. (FrameFigma041)


import React, { useCallback, useEffect, useState } from 'react';

// Composants de base React Native 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Basic React Native components 🇺🇸
// Composants de base React Native 🇫🇷
// Grundlegende React Native-Komponenten 🇩🇪
// Основные компоненты React Native 🇷🇺
// Componenti React Native di base 🇮🇹
// مكونات React Native الأساسية 🇦🇪
import { FlatList, Image, Platform, Text, View } from 'react-native';

// Navigation avec React Navigation 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Navigation with React Navigation 🇺🇸
// Navigation avec React Navigation 🇫🇷
// Navigation mit React Navigation 🇩🇪
// Навигация с React Navigation 🇷🇺
// Navigazione con React Navigation 🇮🇹
// التنقل باستخدام React Navigation 🇦🇪
import { useFocusEffect } from '@react-navigation/native';

// Composants personnalisés de statut et profil 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Custom status and profile components 🇺🇸
// Composants personnalisés de statut et profil 🇫🇷
// Benutzerdefinierte Status- und Profilkomponenten 🇩🇪
// Пользовательские компоненты статуса и профиля 🇷🇺
// Componenti personalizzati di stato e profilo 🇮🇹
// مكونات مخصصة للحالة والملف الشخصي 🇦🇪
import OnlineStatus from '../../GeneralSection/NotificationBulles/OnlineStatus';
import ProfileMedal from '../../ProfileSection/ProfileMedal/Code';

// Services d'API 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// API services 🇺🇸
// Services d'API 🇫🇷
// API-Dienste 🇩🇪
// API-сервисы 🇷🇺
// Servizi API 🇮🇹
// خدمات API 🇦🇪
import { CoOrganizerServices } from '../../../services/activities/CoOrganizerServices';
import { authorServices } from '../../../services/activities/auhorServices';

// Fonctions utilitaires 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Utility functions 🇺🇸
// Fonctions utilitaires 🇫🇷
// Hilfsfunktionen 🇩🇪
// Вспомогательные функции 🇷🇺
// Funzioni di utilità 🇮🇹
// وظائف الأدوات المساعدة 🇦🇪

// Gestion d'état Redux 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Redux state management 🇺🇸
// Gestion d'état Redux 🇫🇷
// Redux-Zustandsverwaltung 🇩🇪
// Управление состоянием Redux 🇷🇺
// Gestione dello stato Redux 🇮🇹
// إدارة حالة Redux 🇦🇪
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';

// Types d'interfaces 🇺🇸🇫🇷🇩🇪🇷🇺🇮🇹🇦🇪
// Interface types 🇺🇸
// Types d'interfaces 🇫🇷
// Schnittstellentypen 🇩🇪
// Типы интерфейсов 🇷🇺
// Tipi di interfaccia 🇮🇹
// أنواع الواجهات 🇦🇪
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import {User} from '../../../redux/Features/Users/userTypes';

// import styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

import Vectors from '../../../constants/Vectors';
import { ActivityServices } from '../../../services/activities/ActivityServices';

import OrganizerRating from '../../ProfileSection/Rating/OrganizerRate/OrganizerRating';
import { userServices } from '../../../services/user/UserServices';
/**
 * 🇫🇷 Fonction utilitaire qui retourne les styles spécifiques à la plateforme utilisée (web, iOS ou Android).
 * Cela permet d’adapter dynamiquement l’apparence de l’application selon l’environnement d’exécution.
 *
 * 🇬🇧 Utility function that returns platform-specific styles (web, iOS, or Android).
 * This allows the app’s appearance to dynamically adapt based on the runtime environment.
 */
const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};

const styles = getStyles();

/*interface Author {
  _id: string;
  profileImage: string;
  evaluations: number;
  role: string;
}*/

interface CoOrganizer {
  _id: number;
  firstName: string;
}

const ActivityDetailsAuthorComponent: React.FC = () => {
  const { activityView, author}=useSelector((state: RootState)=>state.activity.activities);
  const { users } = useSelector((state: RootState) => state.user);
  const [status, setStatus] = useState<string | null>();
  const [coOrganizers, setCoOrganizers] = useState<CoOrganizer[]>([]);

  // 🇫🇷 Récupère l'utilisateur depuis le store Redux
// 🇬🇧 Retrieves the user from the Redux store
const { user } = useSelector((state: RootState) => state.user);

// 🇫🇷 Initialise l'état local 'appPoints' avec la valeur 'appPoints' de l'utilisateur ou 0 si non défini
// 🇬🇧 Initializes the local state 'appPoints' with the user's 'appPoints' value or 0 if undefined
// const [appPoints, setAppPoints] = useState<number>(user.appPoints ?? 0);
const [appPoints, setAppPoints] = useState<number>(0);

 const fetchCoOrganizers = async (
    activityView: Activity,
    users: User[],
    setCoOrganizers: React.Dispatch<React.SetStateAction<CoOrganizer[]>>
  ) => {
    await CoOrganizerServices.getCoOrganizers(activityView, users, setCoOrganizers);
  };
// FR : Récupère les valeurs du profil à consulter.
// GB : Retrieves the values of the profile to be viewed.
  useFocusEffect(
  useCallback(() => {
    const fetchData = async () => {
      try {
        const userAuthor = await userServices.getUserById(author._id);
        setAppPoints(userAuthor?.appPoints ?? 0); 
        setStatus(userAuthor.status);
    
        fetchCoOrganizers(activityView, users, setCoOrganizers);
      } catch (error) {
        console.error("Error in useFocusEffect:", error);
      }
    };

    fetchData();
  }, [author._id, activityView, users])
);

// FR : Calcule l'âge de chaque personne participant à une activité à partir de leur date de naissance.
// GB : Calculates the age of each participant in an activity based on their date of birth.
  function calculateAge(birthdate: string | number | Date) {
    const birthDate = new Date(birthdate);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
        age--;
    }

    return age;
  } 

  const age = calculateAge(author.dateOfBirth || new Date());;

  const { translations } = useSelector((state: RootState) => state.language);
  const t = translations.JsonActivityPages.JsonActivityScreen.JsonActivityDetails.JsonActivityDetailsAuthorOrganizer;
  const [requestCoOrga, setRequestCoOrga] = useState<boolean | null>(null);
  const [activityAuthorId, setActivityAuthorId] = useState<string | null>(null);

  // FR : Récupère les valeurs de l'activité.
// GB : Retrieves the values of the activity.
  useEffect(() => {
      const fetchActivityData = async () => {
          try {
              const response = await ActivityServices.getActivity(activityView._id);
              if (response.status === 200) {
                  if (response.data) {
                      setRequestCoOrga(response.data.requestCoOrga);
                      setActivityAuthorId(response.data.author);
                  }
              }
          } catch (error) {
              console.error(`Error fetching activity data for ID ${activityView._id}:`, error);
          }
      };
      fetchActivityData();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.containerRow}>
        <View style={{ position: 'relative', width: 80, height: 80 }}>
        <Image source={{ uri: author.profileImage }} style={[styles.imageProfile, { borderWidth: 2, borderColor: authorServices.isAuthor(activityView.author, activityView.author) ? '#05FF00' : 'grey' }]}  />
        <View style={styles.bubbleContainer}>
          <Vectors.TopicsColorsRedBubble />
          <Text style={styles.bubbleText}>+{activityView.friendsNumber ?? 0}</Text>
        </View>
        <View style={styles.onlineStatus}>
          {status === 'online' ? <OnlineStatus host={authorServices.isAuthor(activityView.author, activityView.author)} left={-40} w={15} h={15} br={7.5} bw={2} deg='48'/> : null}
    </View>
      </View>

       

        <View style={styles.descriptionAuthor}>
          <View style={styles.containerCol}>
            <Text style={styles.textName}>{age} {translations.JsonActivityPages.JsonActivityScreen.JsonYearsOld} - {appPoints} {translations.JsonProfilePages.JsonMyProfileScreen.JsonPoints}</Text>
            <OrganizerRating rating={5} />
          </View>
          {author.roleApp === 'adminUser' || author.roleApp === 'ambassadorUser' ? (
            <ProfileMedal role={'noStarUser'} points={appPoints} isAmbassador={author.roleApp === 'ambassadorUser'} size={54} />
          ) : (
            <ProfileMedal role={author.rolePremium} points={appPoints} isAmbassador={false} size={54} />
          )}
        </View>
      </View>

    {requestCoOrga && user._id !== activityAuthorId ? (
        <View>
            <View style={styles.coOrganizersContainer}>
            <Text style={styles.textCoOrganizers}>{t.JsonActivityDetailsAuthorOrganizerCoOrganizedBy}:</Text>
            {Array.isArray(coOrganizers) && coOrganizers.length > 0 ? (
                <FlatList
                data={coOrganizers}
                horizontal={true}
                renderItem={({ item }) => (
                    <Text style={styles.textCoOrganizers}>{item.firstName}</Text>
                )}
                keyExtractor={(item) => item._id.toString()}
                />
            ) : (
                <Text style={styles.textCoOrganizers}>{t.JsonActivityDetailsAuthorOrganizerNoCoOrganizedBy}</Text>
            )}
            </View>
            <View style={styles.separator} />
        </View>
    ) : (<View/>)}
    </View>
  );
};

export default ActivityDetailsAuthorComponent;
