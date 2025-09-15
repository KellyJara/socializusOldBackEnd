// 🇫🇷  Cette page affiche le setings ( FrameFigma101)
// 🇬🇧  This page displays the settings ( FrameFigma101)

import { NavigationProp, ParamListBase, useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, Linking, ScrollView, Text, Pressable, View, Platform, TouchableOpacity } from 'react-native';
import { Vectors } from '../../../constants/Vectors';
import { createStackNavigator, StackNavigationOptions } from '@react-navigation/stack';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';


import EditProfileScreen from '../../ProfileModule/EditProfileSection/EditProfileNavigator';
import SettingsAnimatedGif from '../../../assets/Images/General/SettingsAnimated.gif';  // Importation correcte de l'image
import ContactUsScreen from '../../ContactUsScreen/Code';
import DeleteAccountStep1 from '../../DeleteAccountSection/DeleteAccountScreenStep1/Code';
import DeleteAccountStep2 from '../../DeleteAccountSection/DeleteAccountScreenStep2/Code';
import TermsAndConditionsScreen from '../../TermsAndConditionsScreen/Code';
import Rewards from '../../AchievementModule/RewardScreen/Code';
import NewsScreen from '../../NewsScreen/Code';
import VipBadges from '../../AchievementModule/VipBadgesSection/VipBadgeAdvantagesGoldScreen/Code';
import VipBadgesRuby from '../../AchievementModule/VipBadgesSection/VipBadgeAdvantagesRubyScreen/Code';
import VipBadgesEmerald from '../../AchievementModule/VipBadgesSection/VipBadgeAdvantagesEmeraldScreen/Code';
import VipBadgesDiamond from '../../AchievementModule/VipBadgesSection/VipBadgeAdvantagesDiamondScreen/Code';
import { default as NotificationNavigator } from '../../../components/NavigatorSection/NotificationNavigator/Code';
import InProcess from '../../InProcess/Code';
import CupsAndAwards from '../../AchievementModule/CupsAndAwardsScreen/Code';
import InviteFriend from '../../InviteFriendsScreen/Code';
import VipBoardExplanation from '../../AchievementModule/VipBoardExplanationScreen/Code';
import VipBadgesExplanation from '../../AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code';


// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};

const SettingsScreen = () => {
  const { translations } = useSelector((state: RootState) => state.language);
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const styles  = getStyles();


  const optionsData = [
    {
      title: translations.JsonSettingsScreen.JsonBlockedUsers,
      screen: 'BlockedUsers',
      icon: <Vectors.SettingsBlockedUser style={styles.SettingsIcon} />,
      textStyle: styles.containerTxt,
    },
    {
      title: translations.JsonSettingsScreen.JsonLikedUsers,
      screen: 'LikedUsers',
      icon: <Vectors.SettingsLikedUsers style={styles.SettingsIcon} />,
      textStyle: styles.containerTxt,
    },
    {
      title: translations.JsonSettingsScreen.JsonEditProfile,
      screen: 'EditProfile',
      icon: <Vectors.SettingsEditProfile style={styles.SettingsIcon} />,
      textStyle: styles.containerTxt,
    },
    {
      title: translations.JsonSettingsScreen.JsonMedals,
      screen: 'CupsAndAwards',
      icon: <Vectors.Level4GoldStar style={styles.SettingsIcon} />,
      textStyle: styles.containerTxt,
    },
    {
      title: translations.JsonSettingsScreen.JsonSponsorship,
      screen: 'Rewards',
      icon: <Vectors.Gift style={{width:90,height:90,marginTop:-10}} />,
      textStyle: [styles.containerTxt,{marginTop:-10}],
    },
    {
      title: translations.JsonSettingsScreen.JsonNotifications,
      screen: 'Notifications',
      icon: <Vectors.NotificationsBellOn style={{width:64,height:64}} />,
      textStyle: styles.containerTxt,
    },
    {
      title: translations.JsonSettingsScreen.JsonContactUs,
      icon: <Vectors.SettingsContactUs style={styles.SettingsIcon} />,
      screen: 'ContactUs',
      textStyle: styles.containerTxt,
    },
    {
      title: translations.JsonSettingsScreen.JsonNews,
      icon: <Vectors.SettingsNews style={styles.SettingsIcon} />,
      screen: 'News',
      textStyle: styles.containerTxt,
    },
    {
      title: translations.JsonSettingsScreen.JsonDeleteMyAccount,
      icon: <Vectors.SettingsDeleteAccount style={styles.SettingsIcon} />,
      screen: 'DeleteAccount',
      textStyle: styles.containerTxt,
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

  const navigateToScreen = (screenName: string) => {
    navigation.navigate(screenName);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={{ backgroundColor: 'white' }} showsVerticalScrollIndicator={false}>
        <View style={styles.logoContainer}>
          <Image source={SettingsAnimatedGif} style={styles.logo}/>
        </View>
        <View style={styles.socialContainer}>
          {optionsData.map((option, index) => (
            <React.Fragment key={index}>
              {index % 2 === 0 && (
                <View style={styles.row}>
                  <Pressable style={styles.socialWrapper} onPress={() => option.isExternal === true ?  Linking.openURL(option.screen) : navigateToScreen(option.screen)}>
                    <View style={styles.social}>
                      {option.icon}
                      <Text style={option.textStyle}>{option.title}</Text>
                    </View>
                  </Pressable>
                  {optionsData[index + 1] && (
                    <Pressable
                      style={styles.socialWrapper}
                      onPress={(() => optionsData[index + 1].isExternal === true ?  Linking.openURL(optionsData[index + 1].screen) : navigateToScreen(optionsData[index + 1].screen))}>
                      <View style={styles.social}>
                        {optionsData[index + 1].icon}
                        <Text style={optionsData[index + 1].textStyle}>{optionsData[index + 1].title}</Text>
                      </View>
                    </Pressable>
                  )}
                </View>
              )}
            </React.Fragment> 
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const headerLeftArrow = () => {
  const navigation: NavigationProp<ParamListBase>= useNavigation();
  return (<TouchableOpacity onPress={() => navigation.goBack()}>
    <View style={{ marginLeft: 15 }}>
      <Vectors.LeftArrow />
    </View>
  </TouchableOpacity>);
}

const Stack = createStackNavigator()

export const SettingsStack = () => {

  const defaultScreenOptions: StackNavigationOptions = {
    headerShown: true,
    headerStyle: { backgroundColor: '#59C09B' },
    headerTintColor: 'white',
    headerTitleStyle: { fontWeight: 'bold', fontSize: 20 },
    headerTitleAlign: "center",

    
  };

  // 🇫🇷 Récupération des traductions depuis le store Redux
    // 🇬🇧 Get translations from Redux store
    const { translations } = useSelector((state: RootState) => state.language);
    const t = translations.JsonDrawerNavMenu;

  return (
    <Stack.Navigator>
      <Stack.Screen component={SettingsScreen} name="setttings"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
      <Stack.Screen component={EditProfileScreen} name="EditProfile"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
      <Stack.Screen component={CupsAndAwards} name="CupsAndAwards"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
      <Stack.Screen component={Rewards} name="Rewards"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
      <Stack.Screen component={ContactUsScreen} name="ContactUs"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
      <Stack.Screen component={DeleteAccountStep1} name="DeleteAccount"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
      <Stack.Screen component={DeleteAccountStep2} name="DeleteAccountStep2"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
      <Stack.Screen component={NewsScreen} name="News"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
      <Stack.Screen component={NotificationNavigator} name="Notifications"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
      <Stack.Screen component={InProcess} name="BlockedUsers"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
      <Stack.Screen component={InProcess} name="LikedUsers"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
      <Stack.Screen component={VipBadges} name="VipBadgeGold"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
        <Stack.Screen component={VipBadgesRuby} name="VipBadgeRuby"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
        <Stack.Screen component={VipBadgesEmerald} name="VipBadgeEmerald"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
        <Stack.Screen component={VipBadgesDiamond} name="VipBadgeDiamond"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
         <Stack.Screen component={InviteFriend} name= {t.JsonInviteFriends}
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
         <Stack.Screen component={VipBoardExplanation} name= "VipBoardExplanation"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
         <Stack.Screen component={VipBadgesExplanation}  name= {translations.JsonAchievementsPages.JsonTitleVipBadges}
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />

        
      <Stack.Screen component={TermsAndConditionsScreen} name="TermsAndConditions"
        options={() => ({
          ...defaultScreenOptions,
          headerLeft: () => headerLeftArrow(),
        })} />
    </Stack.Navigator>
  )
}

export default SettingsScreen;
