// 🇫🇷  Cette page affiche les différents couples disponibles avec le nombre de points qu’il faut pour les avoir,  
//       mais également votre tableau des scores ( FrameFigma050 )
// 🇬🇧   This page displays the different couples available with the number of points required to obtain them, 
//       as well as your scoreboard. ( FrameFigma050 )

import React from "react";
import { Text, View, Pressable, ScrollView, Platform } from "react-native";
import { useNavigation, NavigationProp, ParamListBase } from "@react-navigation/native";
import _StarsDiamond from '../../../Vectors/Achievements/Stars/Diamond.svg'; // Image des Etoiles a importer avec le composant LevelCard
import _StarsEmerald from '../../../assets/Vectors/Achievements/Stars/Emerald.svg';
import _StarsGold from '../../../assets/Vectors/Achievements/Stars/Gold.svg';
import _StarsRuby from '../../../assets/Vectors/Achievements/Stars/Ruby.svg';
import _LevelCard from '../../../components/CardSection/LevelCard/Code'; // Import du composant LevelCard
import _RewardMedal from "../../../components/RewardsSection/MedalRewards/Code";
import _MedalsPopup from "../../../components/RewardsSection/MedalsPopup/Code";
// 🇫🇷 import des Vectors
//🇬🇧 import vectors icons/svg
import { Vectors } from "../../../constants/Vectors";

// FR : Importer useSelector de Redux pour accéder à l'état global de l'application
// EN : Import useSelector from Redux to access the application's global state
import { useSelector } from "react-redux";
// FR : Importer RootState pour typer correctement l'accès à l'état global
// EN : Import RootState to properly type access to the global state
import { RootState } from "../../../redux/Store";

// FR : Importer les styles spécifiques selon la plateforme (Android, iOS)
// EN : Import platform-specific styles (Android, iOS)

import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

// 🇫🇷 Fonction pour récupérer les styles selon la plateforme (ios, android)
// 🇬🇧 Function to get styles depending on the platform (ios, android)
const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};

const MemberShipScreen = () => {
  // 🇫🇷 Récupération des traductions depuis le store Redux (state global)
  // 🇬🇧 Getting translations from Redux store (global state)
  const { translations } = useSelector((state: RootState) => state.language);

  // 🇫🇷 Récupération des styles adaptés à la plateforme
  // 🇬🇧 Get platform specific styles
  const styles = getStyles();

  // 🇫🇷 Composants séparateurs pour une meilleure lisibilité des tableaux
  // 🇬🇧 Separator components for better table readability
  const Separator = () => <View style={styles.separator} />;
  const SeparatorPlat = () => <View style={styles.separatorPlat} />;
  const SeparatorNoir = () => <View style={styles.SeparatorNoir} />;

  // 🇫🇷 Navigation pour changer d'écran
  // 🇬🇧 Navigation for screen change
  const navigation: NavigationProp<ParamListBase> = useNavigation();

  // 🇫🇷 Variables représentant le nombre d'actions effectuées par l'utilisateur
  // 🇬🇧 Variables representing the number of user actions
  const Profilevisits = 1;
  const Numberoffriends = 1;
  const Activitiesattendance = 1;
  const Coorganiserofactivities = 1;
  const Organiserofactivities = 1;
  const Sponsorship = 1;

  // 🇫🇷 Calcul des points gagnés par action
  // 🇬🇧 Calculating points earned per action
  const ProfilevisitsResultat = Profilevisits * 5;
  const NumberoffriendsResultat = Numberoffriends * 20;
  const ActivitiesattendanceResultat = Activitiesattendance * 25;
  const CoorganiserofactivitiesResultat = Coorganiserofactivities * 50;
  const OrganiserofactivitiesResultat = Organiserofactivities * 100;
  const SponsorshipResultat = Sponsorship * 250;

  // 🇫🇷 Partie principale du composant affichant les récompenses et le tableau des scores
  // 🇬🇧 Main part of the component displaying rewards and score table
  return (
    <ScrollView>
      {/* 🇫🇷 Section Cups et points affichant les médailles et leurs descriptions */}
      {/* 🇬🇧 Cups and points section displaying medals and descriptions */}
      <View style={styles.container}>
        <View style={styles.rowText}>
          <Text style={styles.text}>
            {translations.JsonAchievementsPages.JsonMedalsScreen.JsonMedalsPresentation}
          </Text>
        </View>

        {/* 🇫🇷 Affichage en ligne des cartes de récompenses (médailles) */}
        {/* 🇬🇧 Display row of reward cards (medals) */}
        <View style={styles.row}>
          <View style={styles.card}>
            {/* 🇫🇷 Icône/coupe niveau 1 */}
            {/* 🇬🇧 Icon/cup level 1 */}
            <Vectors.CupsAndAwards1 style={styles.img} />
            <View style={styles.cardContent}>
              <Text style={styles.textCard}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.Json1000Points}
              </Text>
              <Text style={styles.textCard}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonBronze1}
              </Text>
            </View>
          </View>

          <View style={styles.card}>
            {/* 🇫🇷 Icône/coupe niveau 2 */}
            {/* 🇬🇧 Icon/cup level 2 */}
            <Vectors.CupsAndAwards2 style={styles.img} />
            <View style={styles.cardContent}>
              <Text style={styles.textCard}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.Json2000Points}
              </Text>
              <Text style={styles.textCard}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonBronze2}
              </Text>
            </View>
          </View>

          <View style={styles.card}>
            {/* 🇫🇷 Icône/coupe niveau 3 */}
            {/* 🇬🇧 Icon/cup level 3 */}
            <Vectors.CupsAndAwards3 style={styles.img} />
            <View style={styles.cardContent}>
              <Text style={styles.textCard}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.Json5000Points}
              </Text>
              <Text style={styles.textCard}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonSilver1}
              </Text>
            </View>
          </View>
        </View>

        {/* 🇫🇷 Deuxième ligne des cartes de récompenses */}
        {/* 🇬🇧 Second row of reward cards */}
        <View style={styles.row}>
          <View style={styles.card}>
            <Vectors.CupsAndAwards4 style={styles.img} />
            <View style={styles.cardContent}>
              <Text style={styles.textCard}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.Json10000Points}
              </Text>
              <Text style={styles.textCard}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonSilver2}
              </Text>
            </View>
          </View>
          <View style={styles.card}>
            <Vectors.CupsAndAwards5 style={styles.img} />
            <View style={styles.cardContent}>
              <Text style={styles.textCard}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.Json20000Points}
              </Text>
              <Text style={styles.textCard}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonMaster}
              </Text>
            </View>
          </View>
          <View style={styles.card}>
            <Vectors.CupsAndAwards6 style={styles.img} />
            <View style={styles.cardContent}>
              <Text style={styles.textCard}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.Json50000Points}
              </Text>
              <Text style={styles.textCard}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonGrandMaster}
              </Text>
            </View>
          </View>
        </View>

        {/* 🇫🇷 Bouton pour naviguer vers les badges VIP */}
        {/* 🇬🇧 Button to navigate to VIP badges */}
        <View style={styles.cardButton}>
          <Pressable
            style={styles.button}
            onPress={() => navigation.navigate(translations.JsonAchievementsPages.JsonTitleVipBadges)}
          >
            <Text style={styles.buttonText}>
              {translations.JsonAchievementsPages.JsonMedalsScreen.JsonGetVIPBadges}
            </Text>
          </Pressable>

          {/* 🇫🇷 Texte explicatif en dessous du bouton */}
          {/* 🇬🇧 Explanatory text below the button */}
          <View style={{ marginTop: 20 }}>
            <Text style={styles.text}>
              {translations.JsonAchievementsPages.JsonMedalsScreen.JsonHowToGetMorePoints}
            </Text>
          </View>
        </View>

        {/* 🇫🇷 Tableau affichant les sources, nombre, points et total */}
        {/* 🇬🇧 Table showing sources, number, points, and total */}
        <View style={styles.table}>
          {/* 🇫🇷 Ligne d'entête du tableau */}
          {/* 🇬🇧 Table header row */}
          <View style={styles.rowTab}>
            <View style={styles.cell}>
              <Text style={styles.cellText}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonSources}
              </Text>
            </View>
            <Separator />
            <View style={styles.cell}>
              <Text style={styles.cellText}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonNumber}
              </Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellText}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonPoints}
              </Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellText}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonTotal}
              </Text>
            </View>
          </View>

          {/* 🇫🇷 Lignes de données du tableau (une ligne par source de points) */}
          {/* 🇬🇧 Table data rows (one row per points source) */}
          <View style={styles.row}>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonProfileVisit}
              </Text>
            </View>
            <SeparatorNoir />
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>{Profilevisits}</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>5</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>{ProfilevisitsResultat}</Text>
            </View>
          </View>

          <SeparatorPlat />

          <View style={styles.row}>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonFriendsNumber}
              </Text>
            </View>
            <SeparatorNoir />
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>{Numberoffriends}</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>20</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>{NumberoffriendsResultat}</Text>
            </View>
          </View>

          <SeparatorPlat />

          <View style={styles.row}>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonActivitiesParticipation}
              </Text>
            </View>
            <SeparatorNoir />
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>{Activitiesattendance}</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>25</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>{ActivitiesattendanceResultat}</Text>
            </View>
          </View>

          <SeparatorPlat />

          <View style={styles.row}>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonActivitiesOrganisation}
              </Text>
            </View>
            <SeparatorNoir />
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>{Coorganiserofactivities}</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>50</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>{CoorganiserofactivitiesResultat}</Text>
            </View>
          </View>

          <SeparatorPlat />

          <View style={styles.row}>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonActivitiesCoOrganisation}
              </Text>
            </View>
            <SeparatorNoir />
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>{Organiserofactivities}</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>100</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>{OrganiserofactivitiesResultat}</Text>
            </View>
          </View>

          <SeparatorPlat />

          <View style={styles.row}>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>
                {translations.JsonAchievementsPages.JsonMedalsScreen.JsonSponsorship}
              </Text>
            </View>
            <SeparatorNoir />
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>{Sponsorship}</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>250</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellTextCentre}>{SponsorshipResultat}</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default MemberShipScreen;
