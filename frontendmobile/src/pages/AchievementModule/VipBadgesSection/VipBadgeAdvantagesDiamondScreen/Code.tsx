// 🇫🇷 cette page affiche les informations sur le premium badges diamond star (FrameFigma052D)
// 🇬🇧 this page displays information about the premium diamond star badges (FrameFigma052D)

import React from "react";
import { Text, View, ScrollView, Platform } from "react-native";
//import { NavigationProp, ParamListBase, useNavigation } from "@react-navigation/native";
import VipBoardExplanationButton from "../../../../components/ButtonSection/VipBoardExplanationButton/Code";
import InviteFriendsButton from "../../../../components/ButtonSection/InviteFriendButton/Code";
// 🇫🇷 Import des illustrations vectorielles
// 🇬🇧 Import vector illustrations
import { Vectors } from "../../../../constants/Vectors";

// 🇫🇷 Import de Redux pour accéder à la langue sélectionnée
// 🇬🇧 Import Redux to access selected language
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/Store";

// 🇫🇷 Import des fichiers de styles selon la plateforme
// 🇬🇧 Import platform-specific style files
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

// 🇫🇷 Sélection du style en fonction de la plateforme actuelle
// 🇬🇧 Get appropriate style depending on current platform
const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};

const VipBadgesDiamond = () => {
  // 🇫🇷 Récupération des traductions depuis le store Redux
  // 🇬🇧 Get translations from Redux store
  const { translations } = useSelector((state: RootState) => state.language);

  // 🇫🇷 Application du style selon la plateforme
  // 🇬🇧 Apply platform-specific styles
  const styles = getStyles();

   // 🇫🇷 Récupération des informations utilisateur depuis le store redux
     // 🇬🇧 Fetch user information from redux store
     //const { user } = useSelector((state: RootState) => state.user);
     //const t = translations.JsonDrawerNavMenu;

  return (
    <View style={styles.container}>
      {/* 🇫🇷 Titre principal */}
      {/* 🇬🇧 Main title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>
          {translations.JsonAchievementsPages.JsonVipBadgesScreen.JsonBecomeADonator}
        </Text>
      </View>

      {/* 🇫🇷 Bouton d’invitation */}
      {/* 🇬🇧 Invite button */}
      <InviteFriendsButton style={styles.buttonInvite} />

      {/* 🇫🇷 Contenu défilable principal */}
      {/* 🇬🇧 Main scrollable content */}
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>

        {/* 🇫🇷 Carte contenant les infos du badge diamant */}
        {/* 🇬🇧 Card displaying diamond badge info */}
        <View style={styles.card}>
          <Vectors.DiamondBorder style={styles.backgroundImage} />

          <View style={styles.centerContainer}>
            <Vectors.StarsDiamond style={styles.img} />

            {/* 🇫🇷 Titre du badge */}
            {/* 🇬🇧 Badge title */}
            <Text style={styles.diamondTitle}>
              {translations.JsonAchievementsPages.JsonDiamondStar}
            </Text>

            {/* 🇫🇷 Séparateur visuel */}
            {/* 🇬🇧 Visual separator */}
            <View style={styles.separatorD} />

            {/* 🇫🇷 Description des fonctionnalités */}
            {/* 🇬🇧 Feature list description */}
            <View style={styles.textContainer}>
              <Text style={styles.cardText}>• Feature one lorem ipsum lorem ipsum lorem.</Text>
              <Text style={styles.cardText}>• Feature one lorem ipsum lorem ipsum lorem.</Text>
              <Text style={styles.cardText}>• Feature one lorem ipsum lorem ipsum lorem.</Text>
              <Text style={styles.cardText}>• Feature one lorem ipsum lorem ipsum lorem.</Text>
            </View>

            {/* 🇫🇷 Bouton secondaire pour plus d’informations */}
            {/* 🇬🇧 Secondary button for more information */}
            <View style={styles.cellButton}>
              <VipBoardExplanationButton/>
            </View>
          </View>
        </View>

        {/* 🇫🇷 Message final pour inciter à obtenir une étoile */}
        {/* 🇬🇧 Final message to encourage getting a star */}
        <Text style={styles.title}>
          {translations.JsonAchievementsPages.JsonPremiumBadgesPriceTableScreen.JsonDonatorToGetAStar}
        </Text>
      </ScrollView>
    </View>
  );
};

export default VipBadgesDiamond;
