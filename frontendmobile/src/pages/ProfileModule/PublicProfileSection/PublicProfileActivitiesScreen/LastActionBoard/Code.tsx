// 🇫🇷 Affiche les activités ou interventions récentes dans le profil utilisateur
// 🇬🇧 Displays the recent activities or interventions in a profile

// 🇫🇷 Importation des modules React Native nécessaires
// 🇬🇧 Import necessary React Native modules
import React from 'react'
import { View, Text, Platform } from 'react-native'

// 🇫🇷 Importation des vecteurs graphiques (icônes)
// 🇬🇧 Import vector graphics (icons)
import { Vectors } from '../../../../../constants/Vectors';

// 🇫🇷 Importation des styles selon la plateforme ( Android, iOS)
// 🇬🇧 Import platform-specific styles ( Android, iOS)

import StylesAndroid from "../NextActivitiesBoard/Styles/Android";
import StylesIos from "../NextActivitiesBoard/Styles/Ios";

// 🇫🇷 Importation des types et des outils Redux
// 🇬🇧 Import types and Redux tools
import { User } from '../../../../../types/Profile/PublicProfile/MyProfileType'
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../redux/Store';
import {Activity} from '../../../../../redux/Features/Activity/activityTypes';

// 🇫🇷 Définition des props du composant
// 🇬🇧 Define the component props
interface InterventionsDernieresProps {
  users: User[];
  userActivities: Activity[];
}

// 🇫🇷 Récupère les bons styles selon la plateforme utilisée
// 🇬🇧 Select the correct styles depending on the current platform
const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};


// 🇫🇷 Composant principal pour l'affichage des dernières interventions
// 🇬🇧 Main component to display recent interventions
const InterventionsDernieres = ({ users, userActivities }: InterventionsDernieresProps) => {
  const styles = getStyles();

  // 🇫🇷 Récupération des traductions depuis Redux
  // 🇬🇧 Get translations from Redux store
  const {translations}=useSelector((state: RootState)=>state.language);

  // 🇫🇷 On filtre les activités passées et on associe chaque activité à son organisateur
  // 🇬🇧 Filter past activities and associate each one with its organizer
  const activitiesWithOrganizers = userActivities
    .filter((activity) => new Date(activity.schedule.date) < new Date())
    .map(activity => {
      const organizer = users.find(user => user._id === activity.basicInfo.author);
      const organizerName = organizer ? organizer.firstName : "Unknown";
      return { ...activity, organizerName };
    });

  // 🇫🇷 Fonction pour convertir une date au format "jour.mois.année"
  // 🇬🇧 Function to convert date to "day.month.yy" format
  function convertFormatDate(activityDate: string): string {
    const inputDate = new Date(activityDate).toLocaleDateString();
    const parts = inputDate.split("/");
    const day = parts[0];
    const month = parts[1];
    const year = parts[2];
    const newDate = `${day}.${month}.${year.slice(-2)}`;
    return newDate;
  }

  return (
    <View style={{ flex: 1, paddingTop: 10 }}>
      <View
        style={{
          flexDirection: "column",
          borderColor: "#797B7A",
          marginBottom: 10,
        }}
      >
        {/* 🇫🇷 En-tête du tableau avec les icônes et titres de colonnes */}
        {/* 🇬🇧 Table header with icons and column titles */}
        <View
          style={{
            ...styles.boxShadow,
            flexDirection: "row",
            borderBottomWidth: 1,
            borderColor: "#797B7A",
            backgroundColor: "#8D9FA9",
            paddingHorizontal: "2%",
          }}
        >
          {/* 🇫🇷 Colonne de la date (icône calendrier) */}
          {/* 🇬🇧 Date column (calendar icon) */}
          <View
            style={{
              ...styles.column,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#556774",
              borderColor: "white",
            }}
          >
            <View style={{ ...styles.column, width: 100, paddingTop: 5 }}>
              <Vectors.Calendar width={20} height={20} />
            </View>
          </View>

          {/* 🇫🇷 Colonne du titre d'activité (texte + icône) */}
          {/* 🇬🇧 Activity title column (text + icon) */}
          <View
            style={{
              ...styles.column,
              flex: 2,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#8D9FA9",
              borderColor: "white",
            }}
          >
            <Text style={{ marginRight: 5, fontWeight: "bold", color: "#fff" }}>
              {translations.JsonProfilePages.JsonMyProfileScreen.JsonActivities}
            </Text>
            <Vectors.CalendarOn width={20} height={20} />
          </View>

          {/* 🇫🇷 Colonne du nombre de participants (icône membres) */}
          {/* 🇬🇧 Participant count column (members icon) */}
          <View
            style={{
              ...styles.column,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#556774",
              borderColor: "white",
            }}
          >
            <View style={{ ...styles.column, width: 100 }}>
              <Vectors.NavbarMembersBottom width={20} height={20} />
            </View>
          </View>

          {/* 🇫🇷 Colonne de l'organisateur (texte) */}
          {/* 🇬🇧 Organizer column (text) */}
          <View
            style={{
              ...styles.column,
              width: 100,
              alignItems: "center",
              justifyContent: "center",
              paddingLeft: 5,
              paddingRight: 5,
              borderColor: "white",
              borderRightWidth: 0,
              backgroundColor: "#fff",
            }}
          >
            <Text style={{ fontWeight: "bold", color: "#fff" }}>
              {translations.JsonContactScreen.JsonOrganizer}
            </Text>
          </View>
        </View>

        {/* 🇫🇷 Affiche au maximum 5 activités les plus récentes */}
        {/* 🇬🇧 Display the top 5 most recent past activities */}
        {activitiesWithOrganizers.slice(0, 5).map((activity, index) => (
          <View
            key={index}
            style={{
              flexDirection: "row",
              borderBottomWidth: 1,
              borderColor: "#797B7A",
              backgroundColor: index % 2 === 0 ? "#fff" : "#f2f2f2",
              marginHorizontal: "2%",
            }}
          >
            {/* 🇫🇷 Date de l'activité */}
            {/* 🇬🇧 Activity date */}
            <Text style={{ ...styles.column, width: 100 }}>
              {convertFormatDate(activity.schedule.date)}
            </Text>

            {/* 🇫🇷 Titre de l'activité (tronqué à 17 caractères) */}
            {/* 🇬🇧 Activity title (truncated to 17 characters) */}
            <View
              style={{
                ...styles.column,
                flex: 2,
                flexDirection: "row",
                alignItems: "flex-end",
                backgroundColor: "#59C19C",
                justifyContent: "space-between",
              }}
            >
              <Text style={styles.greenBold}>
                {activity.basicInfo.title.length > 17
                  ? activity.basicInfo.title.substring(0, 17) + '...'
                  : activity.basicInfo.title}
              </Text>
              <Text style={styles.fleche}>{'>'}</Text>
            </View>

            {/* 🇫🇷 Nombre de participants / limite */}
            {/* 🇬🇧 Number of attendees / limit */}
            <Text style={{ ...styles.column, width: 100 }}>
              {activity.social.attendees?.length}/{activity.restrictions.attendeeLimit}
            </Text>

            {/* 🇫🇷 Nom de l'organisateur */}
            {/* 🇬🇧 Organizer's name */}
            <Text
              style={{
                ...styles.column,
                width: 100,
                overflow: "hidden",
                paddingLeft: 5,
                paddingRight: 5,
                borderColor: 'white',
              }}
            >
              {activity.organizerName}
            </Text>
          </View>
        ))}
      </View>
    </View>
  )
}

// 🇫🇷 Exportation du composant
// 🇬🇧 Export component
export default InterventionsDernieres
