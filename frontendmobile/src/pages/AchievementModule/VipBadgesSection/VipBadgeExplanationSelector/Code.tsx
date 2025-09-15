// 🇫🇷 cette page affiche les informations sur différentes offres de badges premium pour une adhésion (FrameFigma051)
// 🇬🇧 This page displays information about various premium badge offers for a membership (FrameFigma051)

import React from "react";
import { Text, View, Pressable, ScrollView, Platform } from "react-native";
import { NavigationProp, ParamListBase, useNavigation } from "@react-navigation/native";


// 🇫🇷 Import des illustrations vectorielles
// 🇬🇧 Import vector illustrations
import { Vectors } from "../../../../constants/Vectors";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/Store";

// 🇫🇷 Sélection des styles adaptés à la plateforme (ios, android)
// 🇬🇧 Choose platform-specific styles (ios, android)
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

// 🇫🇷 Détermine les styles à appliquer selon la plateforme actuelle
// 🇬🇧 Determine which style to use depending on the current platform
const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};

const VipBadges = () => {
  // 🇫🇷 Récupération des traductions depuis le Redux store
  // 🇬🇧 Get translations from Redux store
  const { translations } = useSelector((state: RootState) => state.language);

  // 🇫🇷 Application du style correspondant à la plateforme
  // 🇬🇧 Apply platform-specific style
  const styles = getStyles();

  // 🇫🇷 Hook de navigation
  // 🇬🇧 Navigation hook
  const navigation: NavigationProp<ParamListBase> = useNavigation();

  // 🇫🇷 Composants séparateurs pour chaque type de badge
  // 🇬🇧 Separator components for each badge type
  const SeparatorG = () => <View style={styles.separatorG} />;
  const SeparatorR = () => <View style={styles.separatorR} />;
  const SeparatorE = () => <View style={styles.separatorE} />;
  const SeparatorD = () => <View style={styles.separatorD} />;

  return (
    <View style={styles.container}>
      {/* 🇫🇷 Titre principal de la page */}
      {/* 🇬🇧 Main page title */}

      <View style={styles.titleContainer}>
        <Text style={styles.title}>
          {translations.JsonAchievementsPages.JsonVipBadgesScreen.JsonBecomeADonator}
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ⭐ GOLD BADGE BUTTON */}
        <Pressable style={styles.button} onPress={() => navigation.navigate('VipBadgeGold')}>
          <View style={styles.buttonContainer}>
            <Vectors.GoldSmallBorder style={styles.imgBord} />
            <View style={styles.textContainer}>
              <Text style={styles.goldText}>
                {translations.JsonAchievementsPages.JsonGoldStar}
              </Text>
              <SeparatorG />
              <Text style={styles.goldText}>
                {translations.JsonAchievementsPages.JsonSponsorshipScreen.Json10Sponsorship}
              </Text>
            </View>
            <View style={{ marginRight: '5%', marginLeft:'5%' }}>
              {/* 🇫🇷 Illustration ou médaille associée au badge GOLD */}
              {/* 🇬🇧 Illustration or medal associated with the GOLD badge */}
              <Vectors.VipBadges1 />
            </View>
          </View>
        </Pressable>

        {/* 💎 RUBY BADGE BUTTON */}
        <Pressable style={styles.button} onPress={() => navigation.navigate('VipBadgeRuby')}>
          <View style={styles.buttonContainer}>
            <Vectors.RubySmallBorder style={styles.imgBord} />
            <View style={styles.textContainer}>
              <Text style={styles.rubyText}>
                {translations.JsonAchievementsPages.JsonRubyStar}
              </Text>
              <SeparatorR />
              <Text style={styles.rubyText}>
                {translations.JsonAchievementsPages.JsonSponsorshipScreen.Json20Sponsorship}
              </Text>
            </View>
            <View style={{marginRight: '5%', marginLeft:'5%' }}>
              <Vectors.VipBadges2 />
            </View>
          </View>
        </Pressable>

        {/* 💚 EMERALD BADGE BUTTON */}
        <Pressable style={styles.button} onPress={() => navigation.navigate('VipBadgeEmerald')}>
          <View style={styles.buttonContainer}>
            <Vectors.EmeraldSmallBorder style={styles.imgBord} />
            <View style={styles.textContainer}>
              <Text style={styles.emeraldText}>
                {translations.JsonAchievementsPages.JsonEmeraldStar}
              </Text>
              <SeparatorE />
              <Text style={styles.emeraldText}>
                {translations.JsonAchievementsPages.JsonSponsorshipScreen.Json50Sponsorship}
              </Text>
            </View>
            <View style={{ marginRight: '5%', marginLeft:'5%' }}>
              <Vectors.VipBadges3 />
            </View>
          </View>
        </Pressable>

        {/* 💠 DIAMOND BADGE BUTTON */}
        <Pressable style={styles.button} onPress={() => navigation.navigate('VipBadgeDiamond')}>
          <View style={styles.buttonContainer}>
            <Vectors.DiamandSmallBorder style={styles.imgBord} />
            <View style={styles.textContainer}>
              <Text style={styles.diamondText}>
                {translations.JsonAchievementsPages.JsonDiamondStar}
              </Text>
              <SeparatorD />
              <Text style={styles.diamondText}>
                {translations.JsonAchievementsPages.JsonSponsorshipScreen.Json100Sponsorship}
              </Text>
            </View>
            <View style={{marginRight: '5%', marginLeft:'5%' }}>
              <Vectors.VipBadges4 />
            </View>
          </View>
        </Pressable>
      </ScrollView>
    </View>
  );
};

export default VipBadges;
