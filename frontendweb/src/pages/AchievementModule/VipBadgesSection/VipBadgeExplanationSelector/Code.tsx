// 🇫🇷 Cette page affiche les différents couples disponibles avec le nombre de points qu’il faut pour les avoir,
//      mais également votre tableau des scores ( FrameFigma050 )
// 🇬🇧 This page displays the different couples available with the number of points required to obtain them,
//      as well as your scoreboard. ( FrameFigma050 )

import React, {useState, useEffect} from "react";
import { Text, View, Pressable, ScrollView, useWindowDimensions, Image } from "react-native";

import RewardMedal from "../../../../components/RewardsSection/MedalRewards/Code";
import MedalsPopup from "../../../../components/RewardsSection/MedalsPopup/Code";
// 🇫🇷 import des Vectors
// 🇬🇧 import vectors icons/svg
import { Vectors } from "../../../../constants/Vectors";
import StarsDiamond from '../../../../../../frontendmobile/src/assets/Vectors/Achievements/Stars/Diamond.svg';
import StarsEmerald from '../../../../../../frontendmobile/src/assets/Vectors/Achievements/Stars/Emerald.svg';
import StarsGold from '../../../../../../frontendmobile/src/assets/Vectors/Achievements/Stars/Gold.svg';
import StarsRuby from '../../../../../../frontendmobile/src/assets/Vectors/Achievements/Stars/Ruby.svg';
// FR : Importer useSelector de Redux pour accéder à l'état global de l'application
// EN : Import useSelector from Redux to access the application's global state
import { useSelector, useDispatch } from "react-redux";
// FR : Importer RootState pour typer correctement l'accès à l'état global
// EN : Import RootState to properly type access to the global state
import { RootState } from "../../../../redux/Store";
import { userServices } from "../../../../services/user/UserServices";
import UserSlice from "../../../../redux/Features/User/UserSlice";

import Clipboard from '@react-native-clipboard/clipboard';
// FR : Importer les styles (Web)
// EN : Import styles (Web)
import StyleDesktop from './Styles/StyleDesktop';
//import StyleMobile from './Styles/StyleMobile';
//import StyleTablet from './Styles/StyleTablet';

import InviteFriendsButton from "../../../../components/ButtonSection/InviteFriendButton/Code";
import LevelCard from "../../../../components/CardSection/LevelCard/Code";
import DrawerWeb from '../../../../components/DrawerNavigator/DrawerWeb/Code';
import WhiteUpperTabBar  from '../../../../navigation/TopNavigator/Code';

const VipBadges = () => {
  // 🇫🇷 Récupération des traductions depuis le store Redux (state global)
  // 🇬🇧 Getting translations from Redux store (global state)
  const { translations } = useSelector((state: RootState) => state.language);
  const dispatch = useDispatch();

  const { width } = useWindowDimensions();
  const isMobile = width < 468; // Pour les téléphones
  //const isTablet = width >= 468 && width < 1024; // Pour les tablettes
  //const isDesktop = width >= 1024; // Pour les ordinateurs de bureau

  const styles = StyleDesktop;
  // Choix des styles en fonction de la largeur
  /*let styles;
  if (isMobile) {
    styles = StyleMobile;
  } else if (isTablet) {
    styles = StyleTablet; // Utilise tes styles de tablette ici
  } else {
    styles = StyleDesktop;
  }*/

  // 🇫🇷 Navigation pour changer d'écran
  // 🇬🇧 Navigation for screen change
  //const navigation: NavigationProp<ParamListBase> = useNavigation();
  const { user } = useSelector((state: RootState) => state.user);
  const [appPoints, setAppPoints] = useState<number>(user.basicInfo.appPoints ?? 0);
   const [_sponsorshipCount, setSponsorshipCount] = useState<number>(15);

      useEffect(() => {
       // FR : Fonction asynchrone pour récupérer les données de l'utilisateur et mettre à jour le store Redux
       // EN : Async function to fetch user data and update the Redux store
       const fetchUserAndUpdate = async () => {
         if (user?._id) {
           try {
             // FR : Appel au service pour récupérer l'utilisateur par son ID
             // EN : Call the service to fetch the user by their ID
             const responseData = await userServices.getUserById(user._id);
             if (responseData) {
               // FR : Mise à jour du user dans le store Redux avec les nouvelles données
               // EN : Update the user in the Redux store with the new data
               dispatch(UserSlice.actions.updateUser({
                 id: user._id,
                 value: responseData,
               }));
               // FR : Mise à jour du nombre de points de l'application
               // EN : Update the app points value
               setAppPoints(responseData.appPoints ?? 0);
             }
           } catch (error) {
             // FR : Gestion des erreurs lors de la récupération de l'utilisateur
             // EN : Error handling while fetching the user
             console.error("Erreur lors de la récupération du user", error);
           }
         }
       };
     
       // FR : Exécution de la fonction lors de l'ouverture et si l'ID utilisateur est disponible
       // EN : Execute the function when opened and if the user ID is available
       fetchUserAndUpdate();
     }, [user?._id, dispatch]);
   
   
     useEffect(() => {
       // FR : Fonction asynchrone pour récupérer les données de l'utilisateur et mettre à jour le store Redux
       // EN : Async function to fetch user data and update the Redux store
       const fetchUserAndUpdate = async () => {
         if (user?._id) {
           try {
             // FR : Appel au service pour récupérer l'utilisateur par son ID
             // EN : Call the service to fetch the user by their ID
             const responseData = await userServices.getUserById(user._id);
             if (responseData) {
               // FR : Mise à jour du user dans le store Redux avec les nouvelles données
               // EN : Update the user in the Redux store with the new data
               dispatch(UserSlice.actions.updateUser({
                 id: user._id,
                 value: responseData,
               }));
               // FR : Mise à jour du nombre de points de l'application
               // EN : Update the app points value
               setAppPoints(responseData.appPoints ?? 0);
             }
           } catch (error) {
             // FR : Gestion des erreurs lors de la récupération de l'utilisateur
             // EN : Error handling while fetching the user
             console.error("Erreur lors de la récupération du user", error);
           }
         }
       };
     
       // FR : Exécution de la fonction lors de l'ouverture et si l'ID utilisateur est disponible
       // EN : Execute the function when opened and if the user ID is available
       fetchUserAndUpdate();
     }, [user?._id, dispatch]);
  // Utilisez useEffect pour récupérer le sponsorshipCount au chargement du composant
  useEffect(() => {
    const fetchSponsorshipCount = async () => {
      if (user?._id) { // Assurez-vous que l'ID utilisateur est disponible
        try {
          const response = await userServices.getSponsorshipCount(user._id);
          if (response && response.sponsorshipCount !== undefined) {
            setSponsorshipCount(response.sponsorshipCount);
          } else {
            console.error("❌ sponsorshipCount is missing in response for Medalcreen");
          }
        } catch (error) {
          console.error("❌ Failed to fetch sponsorship count for MedalScreen", error);
        }
      }
    };

    fetchSponsorshipCount();
  }, [user?._id]); // Déclenchez l'effet si l'ID utilisateur change
    const [isPopupVisible, setIsPopupVisible] = useState(false);
  
  // --- FONCTIONS POUR OUVRIR ET FERMER LA POPUP ---
  const handleOpenPopup = () => {
    setIsPopupVisible(true);
  };

  const handleClosePopup = () => {
    setIsPopupVisible(false);
  };
  // Utiliser une valeur par défaut de 0 si sponsorshipCount est null pendant le chargement
  const currentUserSponsorships = 94 ;

  function splitMemberId(memberId: string): string {
    const regex = /^(\d+)([A-Z]+)$/;
    const match = memberId.match(regex);
    return match ? `${match[1]} ${match[2]}` : '';
  }

    const [copied, setCopied] = useState(false);
  // Fr : Cette fonction copie l'ID du membre dans le presse-papiers et affiche un état temporaire indiquant que la copie est réussie.
  // En : This function copies the member ID to the clipboard and temporarily shows a state indicating the copy was successful.
        const handleCopyText = async () => {
          try {
             Clipboard.setString(user?.memberId);
            console.log(Clipboard, user?.memberId);
            setCopied(true);
            
            setTimeout(() => setCopied(false), 10000);
          } catch (error) {
            console.error('Error copying text:', error);
           
          }
        };
  // 🇫🇷 Partie principale du composant affichant les récompenses et le tableau des scores
  // 🇬🇧 Main part of the component displaying rewards and score table
 return (
    <View style={styles.container}>
      {!isMobile ? (
        <View style={StyleDesktop.rowContainer}>
          <View style={StyleDesktop.drawerContainer}>
            <DrawerWeb />
          </View>

          <View style={StyleDesktop.rightContentContainer}>
            <WhiteUpperTabBar />

            <ScrollView style={styles.scrollView}>
              <View style={styles.container}>
                <Text style={styles.titleText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipTitle}</Text>
                <Text style={styles.subtitleText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipText}</Text>
                
                <View style={styles.sponsorCodeContainer}>
                  <Text style={styles.sponsorCodeLabel}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorCode}</Text>
                  <Text style={styles.sponsorCodeValue}>{splitMemberId(user?.memberId)}</Text>
                  <Pressable onPress={handleCopyText} style={styles.copyIcon}>
                    {copied
                      ? <Vectors.GeneralColorsCopy style={{ marginLeft: 5 }} />
                      : <Vectors.GeneralBlackAndWhiteCopy style={{ marginLeft: 5 }} />
                    }
                  </Pressable>
                  <Pressable onPress={() => { /* copy code logic here */ }}>
                    <Image source={Vectors.Paste} style={styles.copyIcon} />
                  </Pressable>
                </View>

                <View style={styles.medalsDisplayContainer}>
                  <View style={styles.mainMedalContainer}>
                    <RewardMedal
                      role={user.preferences.rolePremium}
                      points={appPoints}
                      size={180}
                      showAdjacentLevels={true}
                    />
                  </View>
                </View>
                <Text style={styles.pointsText}>{appPoints}{translations.JsonActivityPages.JsonActivityScreen.JsonPoints}</Text>

                <Text style={styles.wingsText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonActiveRewards}</Text>

                <View style={styles.sponsorshipInfoContainer}>
                  <Text style={styles.sponsorshipNumber}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipNumber} {currentUserSponsorships}</Text>
                  <Text style={styles.sponsorshipRemaining}>6 {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipLeft}</Text>
                </View>

                <View style={styles.actionButtonsContainer}>
                  <InviteFriendsButton />
                  <Pressable style={styles.seeAllMedalsButton} onPress={handleOpenPopup}>
                    <Text style={styles.seeAllMedalsButtonText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonMedalsButton}</Text>
                  </Pressable>
                </View>

                <Text style={styles.historySuccessText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonGainPointsReward}</Text>
                <Pressable onPress={() => { /* */ }}>
                  <Text style={styles.historySuccessLink}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonHistorySuccess}</Text>
                </Pressable>

                <View style={styles.levelProgressContainer}>
                  <LevelCard
                    title={translations.JsonAchievementsPages.JsonGoldStar}
                    imageSource={StarsGold}
                    requiredSponsorships={10}
                    userSponsorships={currentUserSponsorships}
                    unlockedDate="12/04/25"
                  />
                  <LevelCard
                    title={translations.JsonAchievementsPages.JsonRubyStar}
                    imageSource={StarsRuby}
                    requiredSponsorships={20}
                    userSponsorships={currentUserSponsorships}
                    unlockedDate="20/05/25"
                  />
                  <LevelCard
                    title={translations.JsonAchievementsPages.JsonEmeraldStar}
                    imageSource={StarsEmerald}
                    requiredSponsorships={50}
                    userSponsorships={currentUserSponsorships}
                  />
                  <LevelCard
                    title={translations.JsonAchievementsPages.JsonDiamondStar}
                    imageSource={StarsDiamond}
                    requiredSponsorships={100}
                    userSponsorships={currentUserSponsorships}
                  />
                </View>

                <View style={styles.howToContainer}>
                  <View style={styles.howToStep}>
                    <Text style={styles.howToStepNumber}>1</Text>
                    <Text style={styles.howToStepText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonShareSponsorCodeToFriend}</Text>
                  </View>
                  <View style={styles.howToStep}>
                    <Text style={styles.howToStepNumber}>2</Text>
                    <Text style={styles.howToStepText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonAccumulateSponsorship}</Text>
                  </View>
                  <View style={styles.howToStep}>
                    <Text style={styles.howToStepNumber}>3</Text>
                    <Text style={styles.howToStepText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonClickOnTheGift}</Text>
                  </View>
                </View>

                <Text style={styles.topSponsorsTitle}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonBestSponsors} En Cours de dev...</Text>
                <View style={styles.topSponsorsList}>
                  <View style={styles.sponsorColumn}>
                    <View style={styles.sponsorRow}>
                      <Text style={styles.sponsorRank}>1.</Text>
                      <Text style={styles.sponsorName}>En cours...</Text>
                      <Text style={styles.sponsorCount}>- de dev...</Text>
                    </View>
                    <View style={styles.sponsorRow}>
                      <Text style={styles.sponsorRank}>2.</Text>
                      <Text style={styles.sponsorName}>En cours...</Text>
                      <Text style={styles.sponsorCount}>- 24 sponsors</Text>
                    </View>
                    <View style={styles.sponsorRow}>
                      <Text style={styles.sponsorRank}>3.</Text>
                      <Text style={styles.sponsorName}>En cours...</Text>
                      <Text style={styles.sponsorCount}>- 20 sponsors</Text>
                    </View>
                  </View>
                  <View style={styles.sponsorColumn}>
                    <View style={styles.sponsorRow}>
                      <Text style={styles.sponsorRank}>4.</Text>
                      <Text style={styles.sponsorName}>En cours...</Text>
                      <Text style={styles.sponsorCount}>- 20 sponsors</Text>
                    </View>
                    <View style={styles.sponsorRow}>
                      <Text style={styles.sponsorRank}>5.</Text>
                      <Text style={styles.sponsorName}>En cours...</Text>
                      <Text style={styles.sponsorCount}>- 19 sponsors</Text>
                    </View>
                    <View style={styles.sponsorRow}>
                      <Text style={styles.sponsorRank}>6.</Text>
                      <Text style={styles.sponsorName}>En cours...</Text>
                      <Text style={styles.sponsorCount}>- 17 sponsors</Text>
                    </View>
                  </View>
                  <View style={styles.sponsorColumn}>
                    <View style={styles.sponsorRow}>
                      <Text style={styles.sponsorRank}>7.</Text>
                      <Text style={styles.sponsorName}>En cours...</Text>
                      <Text style={styles.sponsorCount}>- 67 sponsors</Text>
                    </View>
                    <View style={styles.sponsorRow}>
                      <Text style={styles.sponsorRank}>8.</Text>
                      <Text style={styles.sponsorName}>En cours...</Text>
                      <Text style={styles.sponsorCount}>- 24 sponsors</Text>
                    </View>
                    <View style={styles.sponsorRow}>
                      <Text style={styles.sponsorRank}>9.</Text>
                      <Text style={styles.sponsorName}>Alex R.</Text>
                      <Text style={styles.sponsorCount}>- 20 sponsors</Text>
                    </View>
                  </View>
                  <View style={styles.sponsorColumn}>
                    <View style={styles.sponsorRow}>
                      <Text style={styles.sponsorRank}>10.</Text>
                      <Text style={styles.sponsorName}>En cours....</Text>
                      <Text style={styles.sponsorCount}>- 20 sponsors</Text>
                    </View>
                    <View style={styles.sponsorRow}>
                      <Text style={styles.sponsorRank}>11.</Text>
                      <Text style={styles.sponsorName}>En cours...</Text>
                      <Text style={styles.sponsorCount}>- 19 sponsors</Text>
                    </View>
                    <View style={styles.sponsorRow}>
                      <Text style={styles.sponsorRank}>12.</Text>
                      <Text style={styles.sponsorName}>En cours...</Text>
                      <Text style={styles.sponsorCount}>- 17 sponsors</Text>
                    </View>
                  </View>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      ) : (
        // Version Mobile
        <ScrollView style={styles.scrollView}>
          <View style={styles.container}>
            <Text style={styles.titleText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipTitle}</Text>
            <Text style={styles.subtitleText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipText}</Text>
            
            <View style={styles.sponsorCodeContainer}>
              <Text style={styles.sponsorCodeLabel}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorCode}</Text>
              <Text style={styles.sponsorCodeValue}>{splitMemberId(user?.memberId)}</Text>
              <Pressable onPress={handleCopyText} style={styles.copyIcon}>
                {copied
                  ? <Vectors.GeneralColorsCopy style={{ marginLeft: 5 }} />
                  : <Vectors.GeneralBlackAndWhiteCopy style={{ marginLeft: 5 }} />
                }
              </Pressable>
              <Pressable onPress={() => { /* copy code logic here */ }}>
                <Image source={Vectors.Paste} style={styles.copyIcon} />
              </Pressable>
            </View>

            <View style={styles.medalsDisplayContainer}>
              <View style={styles.mainMedalContainer}>
                <RewardMedal
                  role={user?.preferences.rolePremium}
                  points={appPoints}
                  size={180}
                  showAdjacentLevels={true}
                />
              </View>
            </View>
            <Text style={styles.pointsText}>{appPoints}{translations.JsonActivityPages.JsonActivityScreen.JsonPoints}</Text>

            <Text style={styles.wingsText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonActiveRewards}</Text>

            <View style={styles.sponsorshipInfoContainer}>
              <Text style={styles.sponsorshipNumber}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipNumber} {currentUserSponsorships}</Text>
              <Text style={styles.sponsorshipRemaining}>6 {translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonSponsorshipLeft}</Text>
            </View>

            <View style={styles.actionButtonsContainer}>
              <InviteFriendsButton />
              <Pressable style={styles.seeAllMedalsButton} onPress={handleOpenPopup}>
                <Text style={styles.seeAllMedalsButtonText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonMedalsButton}</Text>
              </Pressable>
            </View>

            <Text style={styles.historySuccessText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonGainPointsReward}</Text>
            <Pressable onPress={() => { /* */ }}>
              <Text style={styles.historySuccessLink}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonHistorySuccess}</Text>
            </Pressable>

            <View style={styles.levelProgressContainer}>
              <LevelCard
                title={translations.JsonAchievementsPages.JsonGoldStar}
                imageSource={StarsGold}
                requiredSponsorships={10}
                userSponsorships={currentUserSponsorships}
                unlockedDate="12/04/25"
              />
              <LevelCard
                title={translations.JsonAchievementsPages.JsonRubyStar}
                imageSource={StarsRuby}
                requiredSponsorships={20}
                userSponsorships={currentUserSponsorships}
                unlockedDate="20/05/25"
              />
              <LevelCard
                title={translations.JsonAchievementsPages.JsonEmeraldStar}
                imageSource={StarsEmerald}
                requiredSponsorships={50}
                userSponsorships={currentUserSponsorships}
              />
              <LevelCard
                title={translations.JsonAchievementsPages.JsonDiamondStar}
                imageSource={StarsDiamond}
                requiredSponsorships={100}
                userSponsorships={currentUserSponsorships}
              />
            </View>

            <View style={styles.howToContainer}>
              <View style={styles.howToStep}>
                <Text style={styles.howToStepNumber}>1</Text>
                <Text style={styles.howToStepText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonShareSponsorCodeToFriend}</Text>
              </View>
              <View style={styles.howToStep}>
                <Text style={styles.howToStepNumber}>2</Text>
                <Text style={styles.howToStepText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonAccumulateSponsorship}</Text>
              </View>
              <View style={styles.howToStep}>
                <Text style={styles.howToStepNumber}>3</Text>
                <Text style={styles.howToStepText}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonClickOnTheGift}</Text>
              </View>
            </View>

            <Text style={styles.topSponsorsTitle}>{translations.JsonAchievementsPages.JsonSponsorshipScreen.JsonBestSponsors} En Cours de dev...</Text>
            <View style={styles.topSponsorsList}>
              <View style={styles.sponsorColumn}>
                <View style={styles.sponsorRow}>
                  <Text style={styles.sponsorRank}>1.</Text>
                  <Text style={styles.sponsorName}>En cours...</Text>
                  <Text style={styles.sponsorCount}>- de dev...</Text>
                </View>
                <View style={styles.sponsorRow}>
                  <Text style={styles.sponsorRank}>2.</Text>
                  <Text style={styles.sponsorName}>En cours...</Text>
                  <Text style={styles.sponsorCount}>- 24 sponsors</Text>
                </View>
                <View style={styles.sponsorRow}>
                  <Text style={styles.sponsorRank}>3.</Text>
                  <Text style={styles.sponsorName}>En cours...</Text>
                  <Text style={styles.sponsorCount}>- 20 sponsors</Text>
                </View>
              </View>
              <View style={styles.sponsorColumn}>
                <View style={styles.sponsorRow}>
                  <Text style={styles.sponsorRank}>4.</Text>
                  <Text style={styles.sponsorName}>En cours...</Text>
                  <Text style={styles.sponsorCount}>- 20 sponsors</Text>
                </View>
                <View style={styles.sponsorRow}>
                  <Text style={styles.sponsorRank}>5.</Text>
                  <Text style={styles.sponsorName}>En cours...</Text>
                  <Text style={styles.sponsorCount}>- 19 sponsors</Text>
                </View>
                <View style={styles.sponsorRow}>
                  <Text style={styles.sponsorRank}>6.</Text>
                  <Text style={styles.sponsorName}>En cours...</Text>
                  <Text style={styles.sponsorCount}>- 17 sponsors</Text>
                </View>
              </View>
              <View style={styles.sponsorColumn}>
                <View style={styles.sponsorRow}>
                  <Text style={styles.sponsorRank}>7.</Text>
                  <Text style={styles.sponsorName}>En cours...</Text>
                  <Text style={styles.sponsorCount}>- 67 sponsors</Text>
                </View>
                <View style={styles.sponsorRow}>
                  <Text style={styles.sponsorRank}>8.</Text>
                  <Text style={styles.sponsorName}>En cours...</Text>
                  <Text style={styles.sponsorCount}>- 24 sponsors</Text>
                </View>
                <View style={styles.sponsorRow}>
                  <Text style={styles.sponsorRank}>9.</Text>
                  <Text style={styles.sponsorName}>Alex R.</Text>
                  <Text style={styles.sponsorCount}>- 20 sponsors</Text>
                </View>
              </View>
              <View style={styles.sponsorColumn}>
                <View style={styles.sponsorRow}>
                  <Text style={styles.sponsorRank}>10.</Text>
                  <Text style={styles.sponsorName}>En cours....</Text>
                  <Text style={styles.sponsorCount}>- 20 sponsors</Text>
                </View>
                <View style={styles.sponsorRow}>
                  <Text style={styles.sponsorRank}>11.</Text>
                  <Text style={styles.sponsorName}>En cours...</Text>
                  <Text style={styles.sponsorCount}>- 19 sponsors</Text>
                </View>
                <View style={styles.sponsorRow}>
                  <Text style={styles.sponsorRank}>12.</Text>
                  <Text style={styles.sponsorName}>En cours...</Text>
                  <Text style={styles.sponsorCount}>- 17 sponsors</Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      )}
      <MedalsPopup isVisible={isPopupVisible} onClose={handleClosePopup} />
    </View>
  );
};

export default VipBadges;