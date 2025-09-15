// 🇫🇷 cette page affiche les informations sur le premium badges Emrald star (FrameFigma051C)
// 🇫🇷 this page displays information about the premium Emrald star badges (FrameFigma051C)

import React from "react";
import { Text, View, ScrollView } from "react-native";
//import {NavigationProp, ParamListBase, useNavigation} from "@react-navigation/native";
import VipBoardExplanationButton from "../../../../components/ButtonSection/VipBoardExplanationButton/Code";
import InviteFriendsButton from "../../../../components/ButtonSection/InviteFriendButton/Code";

// 🇫🇷 Import des illustrations vectorielles
// 🇬🇧 Import vector illustrations
import { Vectors } from "../../../../constants/Vectors";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/Store";


// 🇫🇷 Sélection du style en fonction de la plateforme actuelle
// 🇬🇧 Get appropriate style depending on current platform
import styles from "./Styles/Web";



const VipBadgesEmerald = () => {
    // 🇫🇷 Récupération des traductions depuis le store Redux
    // 🇬🇧 Get translations from Redux store
    const {translations}=useSelector((state: RootState)=>state.language);

    // 🇫🇷 Navigation entre écrans
    // 🇬🇧 Navigation between screens
    //const navigation: NavigationProp<ParamListBase> = useNavigation();

    // 🇫🇷 Récupération des informations utilisateur depuis le store redux
    // 🇬🇧 Fetch user information from redux store
    //const { user } = useSelector((state: RootState) => state.user);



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
        {/* 🇫🇷 Carte contenant les infos du badge emrauld */}
        {/* 🇬🇧 Card displaying ermauld badge info */}
      <View style={styles.card}>
        <Vectors.EmeraldBorder style={styles.backgroundImage} />
        <View style={styles.centerContainer}>
          <Vectors.StarsEmerald style={styles.img} />

          {/* 🇫🇷 Titre du badge */}
            {/* 🇬🇧 Badge title */}

          <Text style={styles.emeraldTitle} > 
              {translations.JsonAchievementsPages.JsonEmeraldStar}
          </Text>
          {/* 🇫🇷 Séparateur visuel */}
          {/* 🇬🇧 Visual separator */}
          <View style={styles.separatorE} />
          {/* 🇫🇷 Description des fonctionnalités */}
            {/* 🇬🇧 Feature list description */}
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


export default VipBadgesEmerald;
