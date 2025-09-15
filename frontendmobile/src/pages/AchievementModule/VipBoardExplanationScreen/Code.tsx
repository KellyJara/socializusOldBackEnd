// 🇫🇷 Cette page vous explique la différence entre tous les packs (FrameFigma052)
// 🇬🇧 This page explains the difference between all packs (FrameFigma052)

import React from "react";
import { Text, View, Pressable, ScrollView, Platform } from "react-native";
import { NavigationProp, ParamListBase, useNavigation } from "@react-navigation/native";

// 🇫🇷 Import des styles selon la plateforme (iOS, Android)
// 🇬🇧 Import styles depending on the platform (iOS, Android)
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

// 🇫🇷 Fonction pour récupérer les styles en fonction de la plateforme utilisée
// 🇬🇧 Function to get styles depending on the current platform
const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};

// 🇫🇷 Import des icônes vectorielles
// 🇬🇧 Import vector icons
import { Vectors } from "../../../constants/Vectors";

// 🇫🇷 Import du hook useSelector pour accéder au store Redux
// 🇬🇧 Import useSelector hook to access the Redux store
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/Store";

const VipBoardExplanation = () => {
  // 🇫🇷 Récupération des traductions depuis le store Redux (langue choisie)
  // 🇬🇧 Retrieve translations from the Redux store (selected language)
  const { translations } = useSelector((state: RootState) => state.language);

  // 🇫🇷 Chargement des styles adaptés à la plateforme actuelle
  // 🇬🇧 Load styles adapted to the current platform
  const styles = getStyles();

  // 🇫🇷 Composants internes pour créer des séparateurs visuels dans le tableau
  // 🇬🇧 Internal components to create visual separators in the table
  const Separator = () => <View style={styles.separator} />;
  const SeparatorNoir = () => <View style={styles.SeparatorNoir} />;

  // 🇫🇷 Hook navigation pour naviguer vers d'autres écrans
  // 🇬🇧 Navigation hook to navigate to other screens
  const navigation: NavigationProp<ParamListBase> = useNavigation();

  return (
    <ScrollView>
      <View style={styles.container}>
        <View style={styles.rowText}>
          {/* 🇫🇷 Titre explicatif principal, affiché selon la langue choisie */}
          {/* 🇬🇧 Main explanatory title, displayed according to the selected language */}
          <Text style={styles.text}>
            {translations.JsonAchievementsPages.JsonVipBadgesScreen.JsonBecomeADonator}
          </Text>
        </View>
      </View>

      {/* 🇫🇷 Tableau des différents packs avec icônes et textes */}
      {/* 🇬🇧 Table showing different packs with icons and texts */}
      <View style={styles.table}>
        {/* 🇫🇷 Ligne d'entête du tableau */}
        {/* 🇬🇧 Table header row */}
        <View style={styles.rowTab}>
          <View style={styles.cell}>
            <Text style={styles.cellTextTitle}>
              {translations.JsonAchievementsPages.JsonPremiumBadgesPriceTableScreen.JsonPrivileges}
            </Text>
          </View>

          {/* 🇫🇷 Colonnes avec icônes et noms des packs */}
          {/* 🇬🇧 Columns with icons and pack names */}

          {/* GoldStar + Gold */}
          <View style={styles.cell}>
            <View style={styles.iconContainer}>
              <Vectors.StarsGold style={styles.imgsmall} />
              <Text style={styles.cellText}>
                {translations.JsonAchievementsPages.JsonPremiumBadgesPriceTableScreen.JsonGold}
              </Text>
            </View>
          </View>

          {/* RubyStar + Ruby */}
          <View style={styles.cell}>
            <View style={styles.iconContainer}>
              <Vectors.StarsRuby style={styles.imgsmall} />
              <Text style={styles.cellText}>
                {translations.JsonAchievementsPages.JsonPremiumBadgesPriceTableScreen.JsonRuby}
              </Text>
            </View>
          </View>

          {/* EmeraldStar + Emerald */}
          <View style={styles.cell}>
            <View style={styles.iconContainer}>
              <Vectors.StarsEmerald style={styles.imgsmall} />
              <Text style={styles.cellText}>
                {translations.JsonAchievementsPages.JsonPremiumBadgesPriceTableScreen.JsonEmerald}
              </Text>
            </View>
          </View>

          {/* DiamondStar + Diamond */}
          <View style={styles.cell}>
            <View style={styles.iconContainer}>
              <Vectors.StarsDiamond style={styles.imgsmall} />
              <Text style={styles.cellText}>
                {translations.JsonAchievementsPages.JsonPremiumBadgesPriceTableScreen.JsonDiamond}
              </Text>
            </View>
          </View>
        </View>

        {/* 🇫🇷 Ligne indiquant le niveau d'étoile pour chaque pack */}
        {/* 🇬🇧 Row showing star level for each pack */}
        <View style={styles.row}>
          <View style={styles.cell}>
            <Text style={styles.cellTextCentre}>
              {translations.JsonAchievementsPages.JsonPremiumBadgesPriceTableScreen.JsonStarLevel}
            </Text>
          </View>

          <SeparatorNoir />
          <View style={styles.cell}>
            <Text style={styles.cellTextNumber}>1</Text>
          </View>

          <SeparatorNoir />
          <View style={styles.cell}>
            <Text style={styles.cellTextNumber}>2</Text>
          </View>

          <SeparatorNoir />
          <View style={styles.cell}>
            <Text style={styles.cellTextNumber}>3</Text>
          </View>

          <SeparatorNoir />
          <View style={styles.cell}>
            <Text style={styles.cellTextNumber}>4</Text>
          </View>
        </View>

        <Separator />

        {/* 🇫🇷 Exemple de lignes avec texte descriptif et icônes (check ou croix) */}
        {/* 🇬🇧 Example rows with descriptive text and icons (check or cross) */}

        {/* Ligne 2 */}
        <View style={styles.row}>
          <View style={styles.cell}>
            <Text style={styles.cellTextCentre}>
              Lorem ipsum lorem ips Lorem ipsum.
            </Text>
          </View>

          <SeparatorNoir />
          <View style={styles.cell}>
            <Vectors.CheckSign style={styles.img} />
          </View>

          <SeparatorNoir />
          <View style={styles.cell}>
            <Vectors.CheckSign style={styles.img} />
          </View>

          <SeparatorNoir />
          <View style={styles.cell}>
            <Vectors.CheckSign style={styles.img} />
          </View>

          <SeparatorNoir />
          <View style={styles.cell}>
            <Vectors.CheckSign style={styles.img} />
          </View>
        </View>

        <Separator />

        {/* Ligne 3 */}
        <View style={styles.row}>
          <View style={styles.cell}>
            <Text style={styles.cellTextCentre}>
              Lorem ipsum lorem ips Lorem ipsum.
            </Text>
          </View>
          <SeparatorNoir />
          <View style={styles.cell}>
            <Vectors.SignRed style={styles.img} />
          </View>

          <SeparatorNoir />
          <View style={styles.cell}>
            <Vectors.CheckSign style={styles.img} />
          </View>

          <SeparatorNoir />
          <View style={styles.cell}>
            <Vectors.CheckSign style={styles.img} />
          </View>

          <SeparatorNoir />
          <View style={styles.cell}>
            <Vectors.CheckSign style={styles.img} />
          </View>
        </View>

        {/* ... autres lignes similaires ... */}

        {/* Fin du tableau */}

      </View>

      {/* 🇫🇷 Section des boutons permettant d’accéder aux détails de chaque pack */}
      {/* 🇬🇧 Button section to access details for each pack */}
      <View style={styles.rowWrap}>

        {/* Bouton Gold */}
        <View style={styles.cellButton}>
          <Pressable style={styles.buttonGrey} onPress={() => navigation.navigate('Rewards')}>
            <Vectors.StarsGold style={styles.buttonimg} />
            <Text style={styles.buttonText}>
              {translations.JsonAchievementsPages.JsonPremiumBadgesPriceTableScreen.JsonGoldLevel}
            </Text>
          </Pressable>
        </View>

        {/* Bouton Ruby */}
        <View style={styles.cellButton}>
          <Pressable style={styles.buttonGrey} onPress={() => navigation.navigate('Rewards')}>
            <Vectors.StarsRuby style={styles.buttonimg} />
            <Text style={styles.buttonText}>
              {translations.JsonAchievementsPages.JsonPremiumBadgesPriceTableScreen.JsonRubyLevel}
            </Text>
          </Pressable>
        </View>

        {/* Bouton Emerald */}
        <View style={styles.cellButton}>
          <Pressable style={styles.buttonGrey} onPress={() => navigation.navigate('Rewards')}>
            <Vectors.StarsEmerald style={styles.buttonimg} />
            <Text style={styles.buttonText}>
              {translations.JsonAchievementsPages.JsonPremiumBadgesPriceTableScreen.JsonEmeraldLevel}
            </Text>
          </Pressable>
        </View>

        {/* Bouton Diamond */}
        <View style={styles.cellButton}>
          <Pressable style={styles.buttonGrey} onPress={() => navigation.navigate('Rewards')}>
            <Vectors.StarsDiamond style={styles.buttonimg} />
            <Text style={styles.buttonText}>
              {translations.JsonAchievementsPages.JsonPremiumBadgesPriceTableScreen.JsonDiamondLevel}
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
};

export default VipBoardExplanation;
