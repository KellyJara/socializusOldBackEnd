// 🇫🇷 Affiche les prochaines activités dans le profil utilisateur
// 🇬🇧 Displays the upcoming activities in the user profile

// Import Modules
import { View, Text, Platform } from 'react-native'
import React from 'react'

// Import Vectors
import { Vectors } from '../../../../../constants/Vectors';

// Import Styles

import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

// Define types for your props and other data structures
import { User } from '../../../../../types/Profile/PublicProfile/MyProfileType';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../redux/Store';
import {Activity} from '../../../../../redux/Features/Activity/activityTypes';

interface ActivitiesProchainesProps {
  users: User[];
  userActivities: Activity[];
}

// 🇫🇷 Applique les styles selon la plateforme ( iOS, Android)
// 🇬🇧 Apply styles depending on the platform ( iOS, Android)
const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};


const ActivitiesProchaines = ({ users, userActivities }: ActivitiesProchainesProps) => {
  const styles = getStyles();

  // 🇫🇷 Traductions depuis le state Redux
  // 🇬🇧 Translations from Redux state
  const { translations } = useSelector((state: RootState) => state.language);

  // 🇫🇷 Filtrer les activités futures et leur associer un organisateur
  // 🇬🇧 Filter upcoming activities and associate them with their organizer
  const activitiesWithOrganizers = userActivities
    .filter((activity) => new Date(activity.schedule.date) > new Date())
    .map(activity => {
      const organizer = users.find(user => user._id === activity.basicInfo.author);
      const organizerName = organizer ? organizer.firstName : "Unknown";
      return { ...activity, organizerName };
    });

  // 🇫🇷 Convertir une date au format "jj.mm.aa"
  // 🇬🇧 Convert a date to "dd.mm.yy" format
  function convertFormatDate(activityDate: string): string {
    const inputDate = new Date(activityDate).toLocaleDateString();
    const parts = inputDate.split("/");
    const day = parts[0];
    const month = parts[1];
    const year = parts[2];
    return `${day}.${month}.${year.slice(-2)}`;
  }

  return (
    <View style={{ flex: 1, paddingTop: 10 }}>
      <View style={{ flexDirection: "column", borderColor: "#797B7A", marginBottom: 10 }}>
        {/* 🇫🇷 En-têtes du tableau des activités à venir
            🇬🇧 Header of upcoming activities table */}
        <View style={{
          ...styles.boxShadow,
          flexDirection: "row",
          borderBottomWidth: 1,
          borderColor: "#797B7A",
          backgroundColor: "#8D9FA9",
          paddingHorizontal: "2%",
        }}>
          {/* 🇫🇷 Colonne de la date avec l'icône calendrier
              🇬🇧 Date column with calendar icon */}
          <View style={{
            ...styles.column,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#556774",
            borderColor: "white",
          }}>
            <View style={{ ...styles.column, width: 100, paddingTop: 5 }}>
              <Vectors.Calendar width={20} height={20} />
            </View>
          </View>

          {/* 🇫🇷 Colonne du titre d’activité avec icône
              🇬🇧 Activity title column with icon */}
          <View style={{
            ...styles.column,
            flex: 2,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#8D9FA9",
            borderColor: "white",
          }}>
            <Text style={{ marginRight: 5, fontWeight: "bold", color: "#fff" }}>
              {translations.JsonProfilePages.JsonMyProfileScreen.JsonActivities}
            </Text>
            <Vectors.CalendarOn width={20} height={20} />
          </View>

          {/* 🇫🇷 Colonne du nombre de participants
              🇬🇧 Participant count column */}
          <View style={{
            ...styles.column,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#556774",
            borderColor: "white",
          }}>
            <View style={{ ...styles.column, width: 100 }}>
              <Vectors.NavbarMembersBottom width={20} height={20} />
            </View>
          </View>

          {/* 🇫🇷 Colonne de l’organisateur de l’activité
              🇬🇧 Activity organizer column */}
          <View style={{
            ...styles.column,
            width: 100,
            alignItems: "center",
            justifyContent: "center",
            paddingLeft: 5,
            paddingRight: 5,
            borderColor: "white",
            borderRightWidth: 0,
            backgroundColor: "#fff",
          }}>
            <Text style={{ fontWeight: "bold", color: "#fff" }}>
              {translations.JsonContactScreen.JsonOrganizer}
            </Text>
          </View>
        </View>

        {/* 🇫🇷 Affiche les 5 prochaines activités au maximum
            🇬🇧 Display maximum of 5 upcoming activities */}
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
            {/* 🇫🇷 Date de l’activité
                🇬🇧 Activity date */}
            <Text style={{ ...styles.column, width: 100 }}>
              {convertFormatDate(activity.schedule.date)}
            </Text>

            {/* 🇫🇷 Titre de l’activité (tronqué si trop long)
                🇬🇧 Activity title (truncated if too long) */}
            <View style={{
              ...styles.column,
              flex: 2,
              flexDirection: "row",
              alignItems: "flex-end",
              backgroundColor: "#59C19C",
              justifyContent: "space-between",
            }}>
              <Text style={styles.greenBold}>
                {activity.basicInfo.title.length > 17
                  ? activity.basicInfo.title.substring(0, 17) + '...'
                  : activity.basicInfo.title}
              </Text>
              <Text style={styles.fleche}>{'>'}</Text>
            </View>

            {/* 🇫🇷 Nombre de participants
                🇬🇧 Number of participants */}
            <Text style={{ ...styles.column, width: 100 }}>
              {activity.social.attendees?.length}/{activity.restrictions.attendeeLimit}
            </Text>

            {/* 🇫🇷 Nom de l’organisateur
                🇬🇧 Organizer's name */}
            <Text style={{
              ...styles.column,
              width: 100,
              overflow: "hidden",
              paddingLeft: 5,
              paddingRight: 5,
              borderColor: 'white',
              textAlign: 'left',
            }}>
              {activity.organizerName}
            </Text>
          </View>
        ))}
      </View>
    </View>
  )
}

export default ActivitiesProchaines;
