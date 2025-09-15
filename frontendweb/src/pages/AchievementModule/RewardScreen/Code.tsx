// 🇫🇷 Cette page affiche votre nombre de parrainage, votre code de parrainage et les récompenses obtenues.( FrameFigma054 )
// 🇬🇧 This page displays your number of referrals, your referral code, and the rewards you have earned.( FrameFigma054 )

import React, { useState } from 'react';
import { Text, View, Pressable, ScrollView, useWindowDimensions } from "react-native";
import { NavigationProp, ParamListBase, useNavigation } from "@react-navigation/native";
import LevelCard from '../../../components/CardSection/LevelCard/Code';
import StarsDiamond from '../../../../../frontendmobile/src/assets/Vectors/Achievements/Stars/Diamond.svg';
import StarsEmerald from '../../../../../frontendmobile/src/assets/Vectors/Achievements/Stars/Emerald.svg';
import StarsGold from '../../../../../frontendmobile/src/assets/Vectors/Achievements/Stars/Gold.svg';
import StarsRuby from '../../../../../frontendmobile/src/assets/Vectors/Achievements/Stars/Ruby.svg';
// 🇫🇷 Import des icônes Vectors
// 🇬🇧 Import Vectors icons
import { Vectors } from "../../../constants/Vectors";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/Store";

// 🇫🇷 Import des styles selon la plateforme
// 🇬🇧 Import styles depending on the platform
import StyleDesktop from "./Styles/StyleDesktop"; 
import StyleMobile from "./Styles/StyleMobile";
import StyleTablet from "./Styles/StyleTablet";



import Clipboard from '@react-native-clipboard/clipboard';

const RewardsExplanation = () => {
  // 🇫🇷 Récupération des traductions depuis le store redux
  // 🇬🇧 Fetch translations from the redux store
  const { translations } = useSelector((state: RootState) => state.language);

          const { width } = useWindowDimensions(); 
          const isMobile = width < 468;
          const isTablet = width >= 468 && width < 1024; // Définition du breakpoint tablette
          // Si ce n'est ni mobile ni tablette, c'est desktop
        
          // Détermine le style à utiliser en fonction du mode
          let styles;
          if (isMobile) {
            styles = StyleMobile;
          } else if (isTablet) {
            styles = StyleTablet; // Applique les styles de la tablette
          } else {
            styles = StyleDesktop; // Applique les styles du desktop par défaut
          }
  // 🇫🇷 Récupération des informations utilisateur depuis le store redux
  // 🇬🇧 Fetch user information from redux store
  const { user } = useSelector((state: RootState) => state.user);

    const currentUserSponsorships = 94 ;
  // 🇫🇷 Formate le memberId au format (AAA 11)
  // 🇬🇧 Format the memberId to (AAA 11) format
  const formatMemberId = (memberId: string) => {
    return memberId.replace(/(\d)([A-Za-z])/g, '$1 $2');
  };

  const navigation: NavigationProp<ParamListBase> = useNavigation();

  // 🇫🇷 Seuils nécessaires pour obtenir chaque récompense
  // 🇬🇧 Thresholds needed to earn each reward
  const GoldNumber = 10;
  const RubyNumber = 20;
  const EmeraldNumber = 50;
  const DiamondNumber = 100;

  // 🇫🇷 Nombre actuel de parrainages, venant du back-end
  // 🇬🇧 Current number of sponsorships, fetched from backend
  const SponsorshipNumber = user.sponsorshipCount ?? 0;

  // 🇫🇷 Calcul du nombre de parrainages manquants pour chaque récompense
  // 🇬🇧 Calculate the missing sponsorships needed for each reward
  const GoldMissing = GoldNumber - SponsorshipNumber;
  const RubyMissing = RubyNumber - SponsorshipNumber;
  const EmeraldMissing = EmeraldNumber - SponsorshipNumber;
  const DiamondMissing = DiamondNumber - SponsorshipNumber;

  // 🇫🇷 Détermine la valeur affichée selon si la récompense est obtenue ou non
  // 🇬🇧 Determine the displayed value depending on reward completion
  const GoldResultat = GoldNumber <= SponsorshipNumber ? SponsorshipNumber : GoldMissing;
  const RubyResultat = RubyNumber <= SponsorshipNumber ? SponsorshipNumber : RubyMissing;
  const EmeraldResultat = EmeraldNumber <= SponsorshipNumber ? SponsorshipNumber : EmeraldMissing;
  const DiamondResultat = DiamondNumber <= SponsorshipNumber ? SponsorshipNumber : DiamondMissing;

  // 🇫🇷 Choix de l'image à afficher en fonction du niveau atteint
  // 🇬🇧 Choose the image to display based on the level achieved
  const imgGift = DiamondNumber <= SponsorshipNumber
    ? <Vectors.GiftDiamondStars style={styles.img} />
    : EmeraldNumber <= SponsorshipNumber
      ? <Vectors.GiftEmeraldStars style={styles.img} />
      : RubyNumber <= SponsorshipNumber
        ? <Vectors.GiftRubyStars style={styles.img} />
        : GoldNumber <= SponsorshipNumber
          ? <Vectors.GiftGoldStars style={styles.img} />
          : <Vectors.FreeGift style={styles.img} />;
{/*
  // 🇫🇷 Styles conditionnels pour chaque niveau de récompense (Gold, Ruby, Emerald, Diamond)
  // 🇬🇧 Conditional styles for each reward level (Gold, Ruby, Emerald, Diamond)
  const GoldBox = SponsorshipNumber === 0 ? styles.buttonGoldOff : GoldResultat >= GoldNumber ? styles.buttonGoldOn : styles.buttonGoldOff;
  const GoldText = SponsorshipNumber === 0 ? styles.TextBoxGoldOff : GoldResultat >= GoldNumber ? styles.TextBoxGoldOn : styles.TextBoxGoldOff;
  const MissingOrCompletedGold = SponsorshipNumber === 0
    ? <Text style={GoldText}>{GoldResultat} {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipMissing}</Text>
    : GoldResultat >= GoldNumber
      ? <Text style={GoldText}>{GoldResultat} {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipCompleted}</Text>
      : <Text style={GoldText}>{GoldResultat} {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipMissing}</Text>;

  const RubyBox = SponsorshipNumber === 0 ? styles.boxRubyOff : RubyResultat >= RubyNumber ? styles.boxRubyOn : styles.boxRubyOff;
  const RubyText = SponsorshipNumber === 0 ? styles.TextBoxRubyOff : RubyResultat >= RubyNumber ? styles.TextBoxRubyOn : styles.TextBoxRubyOff;
  const MissingOrCompletedRuby = SponsorshipNumber === 0
    ? <Text style={RubyText}>{RubyResultat} {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipMissing}</Text>
    : RubyResultat >= RubyNumber
      ? <Text style={RubyText}>{RubyResultat} {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipCompleted}</Text>
      : <Text style={RubyText}>{RubyResultat} {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipMissing}</Text>;

  const EmeraldBox = SponsorshipNumber === 0 ? styles.buttonEmeraldOff : EmeraldResultat >= EmeraldNumber ? styles.buttonEmeraldOn : styles.buttonEmeraldOff;
  const EmeraldText = SponsorshipNumber === 0 ? styles.TextBoxEmeraldOff : EmeraldResultat >= EmeraldNumber ? styles.TextBoxEmeraldOn : styles.TextBoxEmeraldOff;
  const MissingOrCompletedEmerald = SponsorshipNumber === 0
    ? <Text style={EmeraldText}>{EmeraldResultat} {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipMissing}</Text>
    : EmeraldResultat >= EmeraldNumber
      ? <Text style={EmeraldText}>{EmeraldResultat} {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipCompleted}</Text>
      : <Text style={EmeraldText}>{EmeraldResultat} {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipMissing}</Text>;

  const DiamondBox = SponsorshipNumber === 0 ? styles.boxDiamondOff : DiamondResultat >= DiamondNumber ? styles.boxDiamondOn : styles.boxDiamondOff;
  const DiamondText = SponsorshipNumber === 0 ? styles.TextBoxDiamondOff : DiamondResultat >= DiamondNumber ? styles.TextBoxDiamondOn : styles.TextBoxDiamondOff;
  const MissingOrCompletedDiamond = SponsorshipNumber === 0
    ? <Text style={DiamondText}>{DiamondResultat} {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipMissing}</Text>
    : DiamondResultat >= DiamondNumber
      ? <Text style={DiamondText}>{DiamondResultat} {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipCompleted}</Text>
      : <Text style={DiamondText}>{DiamondResultat} {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipMissing}</Text>;
*/}

      const [copied, setCopied] = useState(false);
// Fr : Cette fonction copie l'ID du membre dans le presse-papiers et affiche un état temporaire indiquant que la copie est réussie.
// En : This function copies the member ID to the clipboard and temporarily shows a state indicating the copy was successful.
      const handleCopyText = async () => {
        try {
           Clipboard.setString(user.memberId);
          console.log(Clipboard, user.memberId);
          setCopied(true);
          
          setTimeout(() => setCopied(false), 10000);
        } catch (error) {
          console.error('Error copying text:', error);
         
        }
      };
      

  // 🇫🇷 Retour du JSX pour afficher le contenu de la page
  // 🇬🇧 Return JSX to render the page content
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        <View style={styles.rowText}>

          {/* 🇫🇷 Texte principal expliquant le VIP packs */}
          {/* 🇬🇧 Main text explaining VIP packs */}
          <Text style={styles.text}>
            {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonGetVipPacks}
          </Text>

          {/* 🇫🇷 Image du cadeau correspondant au niveau */}
          {/* 🇬🇧 Gift image corresponding to current level */}
          {imgGift}

          {/* 🇫🇷 Affichage du code parrainage formaté */}
          {/* 🇬🇧 Display formatted referral code */}
          <View style={styles.conteneurMemeberId}>
              <Text style={styles.text}>
                {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorCode}
                {user?.memberId ? ` ${formatMemberId(user.memberId)}` : ''}
              </Text>

              <Pressable onPress={handleCopyText}>
                {copied 
                  ? <Vectors.GeneralColorsCopy style={{ marginLeft: 5 }} />
                  : <Vectors.GeneralBlackAndWhiteCopy style={{ marginLeft: 5 }} />
                }
              </Pressable>
            </View>

          
         <Pressable
                   style={styles.buttonInvite}
                   onPress={() => navigation.navigate('InviteFriends',{userId: user?._id,})}>
                   <Text style={styles.textbutton}>
                     {translations.JsonAchievementsPages.JsonVipBadgesScreen.JsonInvite}
                   </Text>
        </Pressable>
          

          {/* 🇫🇷 Affichage du nombre de parrainages */}
          {/* 🇬🇧 Display sponsorship number */}
          <View style={styles.conteneurSponsorship} >
          <Vectors.RectangularDesign   />
          <Text style={styles.textSponsorShip}>
            {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipNumber}: {SponsorshipNumber} 
          </Text>
          </View>

          {/* 🇫🇷 Box 1 : Partager le code avec des amis */}
          {/* 🇬🇧 Box 1: Share the code with friends */}
          <View style={styles.Box}>
            <Text style={styles.NumberBox}>1</Text>
            <Text style={styles.TextBox}>
              {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonShareSponsorCodeToFriend}
            </Text>
          </View>

          {/* 🇫🇷 Box 2 : Accumuler des parrainages */}
          {/* 🇬🇧 Box 2: Accumulate sponsorships */}
          <View style={styles.Box}>
            <Text style={styles.NumberBox}>2</Text>
            <Text style={styles.TextBox}>
              {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonAccumulateSponsorship}
            </Text>
          </View>

          {/* 🇫🇷 Box 3 : Cliquer sur le cadeau */}
          {/* 🇬🇧 Box 3: Click on the gift */}
          <View style={styles.Box}>
            <Text style={styles.NumberBox}>3</Text>
            <Text style={styles.TextBox}>
              {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonClickOnTheGift}
            </Text>
          </View>

          {/* 🇫🇷 Titre des récompenses */}
          {/* 🇬🇧 Rewards title */}
          <Text style={styles.Text}>
            {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonRewards}
          </Text>

          {/* 🇫🇷 Tableau des boutons pour chaque niveau de badge */}
          {/* 🇬🇧 Table of buttons for each badge level */}


<View style={styles.levelProgressContainer}>
          <LevelCard
            title={translations.JsonAchievementsPages.JsonGoldStar}
            imageSource={StarsGold}
            requiredSponsorships={10}
            userSponsorships={currentUserSponsorships}
            unlockedDate="12/04/25" // Cette date devrait venir de l'état de l'utilisateur si elle est dynamique
          />
          <LevelCard
            title={translations.JsonAchievementsPages.JsonRubyStar}
            imageSource={StarsRuby}
            requiredSponsorships={20} 
            userSponsorships={currentUserSponsorships}
            unlockedDate="20/05/25" // Cette date devrait venir de l'état de l'utilisateur si elle est dynamique
          />
          <LevelCard
            title={translations.JsonAchievementsPages.JsonEmeraldStar}
            imageSource={StarsEmerald} // Changer l'image si débloqué
            requiredSponsorships={50} 
            userSponsorships={currentUserSponsorships}
          />
          <LevelCard
            title={translations.JsonAchievementsPages.JsonDiamondStar}
            imageSource={StarsDiamond} // Changer l'image si débloqué
            requiredSponsorships={100} 
            userSponsorships={currentUserSponsorships}
          />
        </View>
      </View>
      </View>
    </ScrollView>
  );
};

export default RewardsExplanation;
