// 🇫🇷 Ce composant affiche le menu des réglages et adapte son style en fonction du mode (Web/Mobile/Tablet).
// 🇬🇧 This component displays the settings menu and adapts its style based on the mode (Web/Mobile/Tablet).

import React from 'react';
import { Image, ScrollView, Text, Pressable, View, useWindowDimensions, Linking,} from 'react-native'; // Importe useWindowDimensions
import { Vectors } from '../../../constants/Vectors';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
//import SettingsGif from '',

// Importez les styles spécifiques pour le Web, Mobile et maintenant Tablette
import StyleDesktop from "./Styles/StyleDesktop"; // Styles pour le mode Web (desktop)
import StyleMobile from "./Styles/StyleMobile"; // Styles pour le mode Mobile
import StyleTablet from "./Styles/StyleTablet"; // pour le mode Tablette

// Définition des props que ce composant accepte
type SettingsScreenProps = {
  onSelectScreen: (_screen: string, _url?: string) => void; // Fonction pour notifier le parent de la page sélectionnée
  isMobile: boolean; //n'est plus nécessaire ici car useWindowDimensions gère la logique
};

const SettingsScreen: React.FC<SettingsScreenProps> = ({ onSelectScreen }) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const { width } = useWindowDimensions(); // Récupère la largeur de la fenêtre

  // Détermine le mode d'affichage basé sur la largeur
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

  // La fonction navigateToScreen notifie le composant parent (SettingsResponsive)
  // de la page sélectionnée, au lieu de naviguer directement.
  const navigateToScreen = (screenName: string, isExternal?: boolean) => {
    if (isExternal) {
      // Instead of Linking.openURL, pass the URL to the parent
      onSelectScreen('WebView', screenName); // 'WebView' can be a placeholder screen name
    } else if (typeof onSelectScreen === 'function') {
      onSelectScreen(screenName);
    }
  };

  // Définition de toutes les options possibles
  const allOptions = [
    {
      id: 'likedBlockedCombined',
      title: `${translations.JsonSettingsScreen.JsonLikedUsers} / ${translations.JsonSettingsScreen.JsonBlockedUsers}`,
      screen: 'LikedBlockedUsers',
      icon: (
        // Les styles des icônes ici doivent aussi être dynamiques
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: isTablet ? 90 : (isMobile ? 70 : 110), // Ajusté pour tablette
          marginLeft: isTablet ? -10 : (isMobile ? -15 : -20), // Ajusté pour tablette
        }}>
          <Vectors.SettingsLikedUsers style={isTablet ? { width: 54, height: 54 } : (isMobile ? { width: 50, height: 50 } : styles.SettingsIcon)} />
          <Vectors.SettingsBlockedUser style={isTablet ? { width: 54, height: 54 } : (isMobile ? { width: 50, height: 50 } : styles.SettingsIcon)} />
        </View>
      ),
      textStyle: [styles.containerTxt, { width: isTablet ? 220 : (isMobile ? 190 : 250) }], // Ajusté pour tablette
      visibility: { web: true, mobile: true, tablet: true }, // Ajout de la visibilité pour tablette
    },
    {
      id: 'editProfile',
      title: translations.JsonSettingsScreen.JsonEditProfile,
      screen: 'EditProfile',
      icon: <Vectors.SettingsEditProfile style={styles.SettingsIcon} />,
      textStyle: styles.containerTxt,
      visibility: { web: true, mobile: true, tablet: true },
    },
    {
      id: 'medals',
      title: translations.JsonSettingsScreen.JsonMedals,
      screen: 'CupsAndAwards',
      icon: <Vectors.Level4GoldStar style={isTablet ? { width: 80, height: 80, marginBottom: -10 } : (isMobile ? { width: 70, height: 70, marginBottom: -10 } : styles.SettingsIcon)} />, // Ajusté pour tablette
      textStyle: styles.containerTxt,
      visibility: { web: true, mobile: true, tablet: true },
    },
    {
      id: 'sponsorship',
      title: translations.JsonSettingsScreen.JsonSponsorship,
      screen: 'Rewards',
      icon: <Vectors.Gift style={isTablet ? { width: 100, height:100, marginTop: -18, marginBottom: -20, marginRight: 5 } : (isMobile ? { width: 86, height: 86, marginTop: -20, marginBottom: -20, marginRight: 5 } : styles.SponsorIcon)} />, // Ajusté pour tablette
      textStyle: styles.containerTxt,
      visibility: { web: true, mobile: true, tablet: true },
    },
    {
      id: 'notifications',
      title: translations.JsonSettingsScreen.JsonNotifications,
      screen: 'Notifications',
      icon: <Vectors.NotificationsBellOn style={isTablet ? { width: 76 , height: 76, marginLeft: 20, marginBottom: -20 } : (isMobile ? { width: 70, height: 70, marginLeft: 22, marginBottom: -20 } : styles.SettingsIcon)} />, // Ajusté pour tablette
      textStyle: styles.containerTxt,
      visibility: { web: false, mobile: true, tablet: true }, // Les notifications devraient être visibles sur tablette aussi
    },
    {
      id: 'contactUs',
      title: translations.JsonSettingsScreen.JsonContactUs,
      icon: <Vectors.SettingsContactUs style={styles.SettingsIcon} />,
      screen: 'ContactUs',
      textStyle: styles.containerTxt,
      visibility: { web: true, mobile: true, tablet: true },
    },
    {
      id: 'news',
      title: translations.JsonSettingsScreen.JsonNews,
      icon: <Vectors.SettingsNews style={styles.SettingsIcon} />,
      screen: 'News',
      textStyle: styles.containerTxt,
      visibility: { web: true, mobile: true, tablet: true },
    },
    {
      id: 'deleteAccount',
      title: translations.JsonSettingsScreen.JsonDeleteMyAccount,
      icon: <Vectors.SettingsDeleteAccount style={styles.SettingsIcon} />,
      screen: 'DeleteAccount',
      textStyle: styles.containerTxt,
      visibility: { web: true, mobile: true, tablet: true },
    },
    {
      id: 'legalNotice',
      title: translations.JsonSettingsScreen.JsonLegalNotice,
      // Utilise process.env.PRIVACY_LEGAL_NOTICE_LINK pour l'URL
      screen: process.env.PRIVACY_LEGAL_NOTICE_LINK as string,
      isExternal: true, // Indique que c'est un lien externe
      icon: <Vectors.SettingsLegalNotice style={styles.SettingsIcon} />,
      textStyle: styles.containerTxt,
      visibility: { web: true, mobile: true, tablet: true },
    },
    {
      id: 'privacyPolicy',
      title: translations.JsonSettingsScreen.JsonPrivacyPolicy,
      // Utilise process.env.PRIVACY_POLICY_LINK pour l'URL
      screen:process.env.PRIVACY_POLICY_LINK as string,
      isExternal: true, // Indique que c'est un lien externe
      icon: <Vectors.SettingsPrivacyPolicy style={styles.SettingsIcon} />,
      textStyle: styles.containerTxt,
      visibility: { web: true, mobile: true, tablet: true },
    },
    {
      id: 'termsOfSales',
      title: translations.JsonSettingsScreen.JsonTermsOfSales,
   screen:process.env.PRIVACY_TERMS_CONDITIONS_LINK as string,
      isExternal: true, // Indique que c'est un lien externe
      icon: <Vectors.SettingsTermsOfSales style={styles.SettingsIcon} />,
      textStyle: styles.containerTxt,
      visibility: { web: true, mobile: true, tablet: true },
    },
  ];

  // Filtrer les options en fonction du mode
  const filteredOptions = allOptions.filter(option =>
    isMobile ? option.visibility.mobile : (isTablet ? option.visibility.tablet : option.visibility.web)
  );

  // Déterminer la source de l'image du logo en fonction du mode
  const logoSource = isTablet 
    ? require('../../../assets/Images/General/SettingsGif.gif') // Utilise le GIF desktop pour la tablette
    : (isMobile 
        ? require('../../../../../frontendmobile/src/assets/Images/General/SettingsAnimated.gif') 
        : require('../../../assets/Images/General/SettingsGif.gif'));

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.logoContainer}>
          <Image source={logoSource} style={styles.logo} />
        </View>
        <View style={styles.socialContainer}>
          
          {filteredOptions.map((option, index) => {
            // Logique de rendu pour mobile (deux colonnes) ou desktop/tablette (une colonne)
            // On peut aussi décider de faire 2 colonnes pour la tablette, c'est un choix de design.
            const isTwoColumnLayout = isMobile || isTablet; // Peut-être que la tablette utilise aussi 2 colonnes
            const isThreeColumnLayout = isTablet;
            if (isThreeColumnLayout) {
              if (index % 3 === 0) { 
                const option1 = filteredOptions[index];
                const option2 = filteredOptions[index + 1];
                const option3 = filteredOptions[index + 2];// Group by pairs for rows
                return (
                  <View key={option.id} style={styles.row}>

                    <Pressable style={styles.socialWrapper} onPress={() => option1.isExternal === true ?  Linking.openURL(option1.screen) : navigateToScreen(option1.screen,option1.isExternal)}>
                      <View style={styles.social}>
                        {option.icon}
                        <Text style={option1.textStyle}>{option1.title}</Text>
                      </View>
                    </Pressable>
                    {option2 && (
                      <Pressable
                        style={styles.socialWrapper}
                        onPress={() => option2.isExternal === true ?  Linking.openURL(option2.screen) : navigateToScreen(option2.screen,option2.isExternal)}>
                        <View style={styles.social}>
                          {option2.icon}
                          <Text style={option2.textStyle}>{option2.title}</Text>
                        </View>
                      </Pressable>
                    )}
                    {option3 && (
                      <Pressable
                        style={styles.socialWrapper}
                        onPress={() => option3.isExternal === true ?  Linking.openURL(option3.screen) :navigateToScreen(option3.screen,option3.isExternal)}>
                        <View style={styles.social}>
                          {option3.icon}
                          <Text style={option3.textStyle}>{option3.title}</Text>
                        </View>
                      </Pressable>
                            )}
                     </View>);
              }
              return null; // Don't render the second item separately
            }             
            else if (isTwoColumnLayout) {
              if (index % 2 === 0) { 
                const nextOption = filteredOptions[index + 1];
                return (
                  <View key={option.id} style={styles.row}>
                    <Pressable style={styles.socialWrapper} onPress={() => option.isExternal === true ?  Linking.openURL(option.screen) : navigateToScreen(option.screen,option.isExternal)}>
                      <View style={styles.social}>
                        {option.icon}
                        <Text style={option.textStyle}>{option.title}</Text>
                      </View>
                    </Pressable>
                    {nextOption && (
                      <Pressable
                        style={styles.socialWrapper}
                       onPress={() => option.isExternal === true ?  Linking.openURL(option.screen) : navigateToScreen(nextOption.screen,nextOption.isExternal)}>
                        <View style={styles.social}>
                          {nextOption.icon}
                          <Text style={nextOption.textStyle}>{nextOption.title}</Text>
                        </View>
                      </Pressable>
                    )}
               
                  </View>
                  
                );
              }
              return null; // Don't render the second item separately
            } 
            else {
              // Desktop rendering (single column)
              return (
                <Pressable
                  key={option.id}
                  style={styles.optionRow}
                  onPress={() => option.isExternal === true ?  Linking.openURL(option.screen) : navigateToScreen(option.screen,option.isExternal)}
                >
                  <View style={styles.optionContent}>
                    <View style={styles.iconContainer}>
                      {option.icon}
                    </View>
                    <Text style={option.textStyle}>{option.title}</Text>
                    <Vectors.RightArrow style={styles.arrowIcon} />
                  </View>
                </Pressable>
              );
            }
          })}
        </View> 
        
                  
      </ScrollView>
    </View>
  );
};

export default SettingsScreen;