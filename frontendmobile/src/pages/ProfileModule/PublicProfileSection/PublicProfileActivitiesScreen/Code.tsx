// 🇫🇷 Rend l'écran des activités pour un profil utilisateur.
// 🇬🇧 Renders the activities screen for a user profile.

import React, { useMemo } from 'react';
import { View, Text, Platform, ViewStyle, TextStyle } from 'react-native';
import NextActivitiesBoard from './NextActivitiesBoard/Code';
import LastActionBoard from './LastActionBoard/Code';
import { activitiesIcon } from '../../../../constants/VectorsOnOff/ActivityListIcon';
import { User } from '../../../../types/Profile/PublicProfile/MyProfileType';
import ProfilActivitiesBanner from '../../../../components/BannerSection/ProfilActivitiesBanner/Code';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';

// 🇫🇷 Importation des styles spécifiques à chaque plateforme.
// 🇬🇧 Importing platform-specific styles.

import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

// 🇫🇷 Définition du type des styles attendus.
// 🇬🇧 Definition of expected style types.
interface Styles {
    container: ViewStyle;
    tabsContainer: ViewStyle;
    greyBar: ViewStyle;
    greyBarText: TextStyle;
    bottomVectors: ViewStyle;
    notifCount: ViewStyle;
}

// 🇫🇷 Interface représentant un pictogramme d'activité.
// 🇬🇧 Interface representing an activity icon.
interface ActivityIcon {
    id: number;
    activityIconOn: React.ReactNode;
}

// 🇫🇷 Props du composant : propriétaire du profil, tous les utilisateurs, et les activités de l'utilisateur.
// 🇬🇧 Component props: profile owner, all users, and the user's activities.
interface PublicProfileActivitiesScreenProps {
    profileOwner: User;
    users: User[];
    userActivities: Activity[];
}

// 🇫🇷 Fonction qui retourne les styles selon la plateforme en cours (web, iOS ou Android).
// 🇬🇧 Function returning styles based on the current platform (web, iOS or Android).
const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};


const PublicProfileActivitiesScreen = ({ profileOwner, users, userActivities }: PublicProfileActivitiesScreenProps) => {
    const styles: Styles = getStyles();

    // 🇫🇷 Récupération des traductions depuis le store Redux.
    // 🇬🇧 Retrieving translations from the Redux store.
    const { translations } = useSelector((state: RootState) => state.language);

    // 🇫🇷 Mémorisation des données filtrées et transformées à partir des activités utilisateur.
    // 🇬🇧 Memoizing filtered and transformed data from user activities.
    const memoizedData = useMemo(() => {
        const now = new Date();

        // 🇫🇷 Activités à venir (date future).
        // 🇬🇧 Upcoming activities (future dates).
        const upcomingActivities = userActivities.filter((activity) => new Date(activity.schedule.date) > now);

        // 🇫🇷 Activités passées (date antérieure ou égale à maintenant).
        // 🇬🇧 Past activities (date before or equal to now).
        const pastActivities = userActivities.filter((activity) => new Date(activity.schedule.date) <= now);

        // 🇫🇷 Pictogrammes associés aux activités de l'utilisateur.
        // 🇬🇧 Icons associated with the user's activities.
        const userActivityVectors = activitiesIcon.filter((icon: ActivityIcon) =>
            userActivities.some((activity) => activity.features.topic === icon.id - 1)
        );

        // 🇫🇷 Comptage des activités par thème pour chaque pictogramme.
        // 🇬🇧 Count of activities per topic for each icon.
        const iconCounts = userActivities.reduce<Record<number, number>>((acc, activity) => {
            acc[activity.features.topic + 1] = (acc[ + 1] || 0) + 1;
            return acc;
        }, {});

        return { upcomingActivities, pastActivities, userActivityVectors, iconCounts };
    }, [userActivities]);

    const { upcomingActivities, pastActivities, userActivityVectors, iconCounts } = memoizedData;

    // 🇫🇷 Nom d'utilisateur affiché ou 'unknown' par défaut.
    // 🇬🇧 Displayed username or 'unknown' by default.
    const userName = profileOwner?.userName || 'unknown';

    return (
        <View style={styles.container}>
            <View style={styles.tabsContainer}>
                {/* 🇫🇷 Affiche les activités à venir si elles existent. */}
                {/* 🇬🇧 Display upcoming activities if any exist. */}
                {upcomingActivities.length > 0 ? (
                    <View>
                        <ProfilActivitiesBanner Json={
                            translations.JsonProfilePages.JsonMyProfileScreen.JsonNextJsonNoUpcomingActivities +
                            Math.min(5, upcomingActivities.length) +
                            translations.JsonProfilePages.JsonMyProfileScreen.JsonActivitiesParticipation +
                            userName
                        }/>
                        <NextActivitiesBoard users={users} userActivities={upcomingActivities} />
                    </View>
                ) : (
                    // 🇫🇷 Message en cas d'absence d'activités à venir.
                    // 🇬🇧 Message when there are no upcoming activities.
                    <Text>{userName + translations.JsonProfilePages.JsonMyProfileScreen.JsonNoUpcomingActivities}</Text>
                )}

                {/* 🇫🇷 Affiche les activités passées si elles existent. */}
                {/* 🇬🇧 Display past activities if any exist. */}
                {pastActivities.length > 0 ? (
                    <View>
                        <ProfilActivitiesBanner Json={
                            translations.JsonProfilePages.JsonMyProfileScreen.JsonLastAction + userName
                        }/>
                        <LastActionBoard users={users} userActivities={pastActivities} />
                    </View>
                ) : (
                    // 🇫🇷 Message en cas d'absence de participation.
                    // 🇬🇧 Message when the user hasn't participated.
                    <Text>{userName + translations.JsonProfilePages.JsonMyProfileScreen.JsonDoesntParticipate}</Text>
                )}
            </View>

            {/* 🇫🇷 Bandeau gris indiquant la section des activités réalisées. */}
            {/* 🇬🇧 Grey banner indicating the section of completed activities. */}
            <View style={styles.greyBar}>
                <Text style={styles.greyBarText}>
                    {translations.JsonProfilePages.JsonMyProfileScreen.JsonActivitiesDone} :
                </Text>
            </View>

            {/* 🇫🇷 Affiche les pictogrammes et les compteurs d'activités réalisées. */}
            {/* 🇬🇧 Displays icons and counts of completed activities. */}
            <View style={styles.bottomVectors}>
                {userActivityVectors.map((icon: ActivityIcon) => (
                    <View key={icon.id}>
                        {icon.activityIconOn}
                        <View style={styles.notifCount}>
                            <Text>{iconCounts[icon.id]}</Text>
                        </View>
                    </View>
                ))}
            </View>
        </View>
    );
};

export default PublicProfileActivitiesScreen;
