// 🇫🇷 cette page affiche les informations sur le premium badges ruby star (FrameFigma052B)
// 🇫🇷 this page displays information about the premium ruby star badges (FrameFigma052B)

import React from "react";
import { Text, View, ScrollView, Platform } from "react-native";
import VipBoardExplanationButton from "../../../../components/ButtonSection/VipBoardExplanationButton/Code";
import InviteFriendsButton from "../../../../components/ButtonSection/InviteFriendButton/Code";

// 🇫🇷 Import des illustrations vectorielles
// 🇬🇧 Import vector illustrations
import { Vectors } from "../../../../constants/Vectors";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/Store";



// 🇫🇷 Sélection du style en fonction de la plateforme actuelle
// 🇬🇧 Get appropriate style depending on current platform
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


const VipBadgesRuby = () => {
  // 🇫🇷 Récupération des traductions depuis le store Redux
  // 🇬🇧 Get translations from Redux store
  const {translations}=useSelector((state: RootState)=>state.language);

  // 🇫🇷 Application du style selon la plateforme
  // 🇬🇧 Apply platform-specific styles 
  const styles = getStyles();
  // 🇫🇷 Navigation entre écrans
  // 🇬🇧 Navigation between screens
    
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

      <View style={styles.card}>
        <Vectors.RubyBorder style={styles.backgroundImage} />
        <View style={styles.centerContainer}>
          <Vectors.StarsRuby style={styles.img} />
          {/* 🇫🇷 Titre du badge */}
            {/* 🇬🇧 Badge title */}
          <Text style={styles.rubyTitle} > 
              {translations.JsonAchievementsPages.JsonRubyStar}
          </Text>
          {/* 🇫🇷 Séparateur visuel */}
          {/* 🇬🇧 Visual separator */}
          <View style={styles.separatorR} />
          <View style={styles.textContainer}>
          {/*texte random*/}
              <Text style={styles.cardText}>
              • Feature one lorem ipsum lorem ipsum lorem.
              </Text>


              <Text style={styles.cardText}>
              • Feature one lorem ipsum lorem ipsum lorem.
              </Text>

              <Text style={styles.cardText}>
              • Feature one lorem ipsum lorem ipsum lorem.
              </Text>


              <Text style={styles.cardText}>
              • Feature one lorem ipsum lorem ipsum lorem.
              </Text>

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


export default VipBadgesRuby;
