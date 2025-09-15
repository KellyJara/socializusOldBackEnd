import React from 'react';
import {
  createDrawerNavigator,
  DrawerNavigationOptions,
} from '@react-navigation/drawer';
import {useSelector} from 'react-redux';
import DrawerMobile from './Code';
import {RootState} from '../../../redux/Store';

//import of Screens
import ConceptSlidesScreen from '../../../pages/ConceptSlidesScreen/Code';
import MyProfileScreen from '../../../pages/ProfileModule/MyProfileSection/MyProfileParents';
import CreateActivityScreen from '../../../pages/ActivityModule/CreateActivitySection/Code';
import InviteFriendsScreen from '../../../pages/InviteFriendsScreen/Code';
import {SettingsStack} from '../../../pages/SettingsSection/SettingsScreen/Code';
import NewsScreen from '../../../pages/NewsScreen/Code';
import UpdateScreen from '../../../pages/UpdateScreen/Code';
import LogoutButton from '../../../components/ButtonSection/LogoutButton/Code';
import InProcess from '../../../pages/InProcess/Code';
import Drink from '../../../pages/ActivityModule/ActivityDetailsSection/ActivityDetailsFreeShooterScreen/Code';
import VipBadgeGold from '../../../pages/AchievementModule/VipBadgesSection/VipBadgeAdvantagesGoldScreen/Code';
import VipBadgeRuby from '../../../pages/AchievementModule/VipBadgesSection/VipBadgeAdvantagesRubyScreen/Code';
import VipBadgeEmerald from '../../../pages/AchievementModule/VipBadgesSection/VipBadgeAdvantagesEmeraldScreen/Code';
import VipBadgeDiamand from '../../../pages/AchievementModule/VipBadgesSection/VipBadgeAdvantagesDiamondScreen/Code';
import ProfileScreenParents from '../../../pages/ProfileModule/PublicProfileSection/PublicProfileParents';

import VipBoardExplanation from '../../../pages/AchievementModule/VipBoardExplanationScreen/Code';

//import the containers for the goBacks
//importer les contenaire pour les goBack
import BackToActivities from '../HeaderLeftArrow/BackToActivities';
import BackToVipBadges from '../HeaderLeftArrow/BackToVipBagdes';

//Nav
import BottomNav from '../../NavigatorSection/BottomNavigator/BottomGreenNavigator/Code';
import FilterScreen from '../../../pages/FilterScreen/Code';

const Drawer = createDrawerNavigator();

const defaultScreenOptions: DrawerNavigationOptions = {
  headerShown: true,
  headerStyle: {backgroundColor: '#59C09B'},
  headerTintColor: 'white',
  headerTitleStyle: {fontWeight: 'bold', fontSize: 20},
  headerTitleAlign: 'center',
};

export default function DrawerNavigation() {
  const {translations} = useSelector((state: RootState) => state.language);

  // 🇬🇧 Use of BackToActivities and BackToVipBadges components for goBack navigation handling
  // 🇫🇷 Utilisation des conteneurs BackToActivities et BackToVipBadges pour la navigation avec goBack (headerLeft)
  return (
    <Drawer.Navigator
      initialRouteName={translations.JsonDrawerNavMenu.JsonConcept}
      drawerContent={() => <DrawerMobile />}
      screenOptions={{drawerStyle: {width: '75%'}}}>
      <Drawer.Screen
        name="Activities"
        component={BottomNav}
        options={{headerShown: false}}
      />
      <Drawer.Screen
        name="Concept"
        component={ConceptSlidesScreen}
        options={({navigation}) => ({
          title: translations.JsonDrawerNavMenu.JsonConcept,
          headerShown: false,
          headerLeft: () => <BackToActivities goBack={navigation.goBack} />,
        })}
      />
      <Drawer.Screen
        // name={translations.JsonDrawerNavMenu.JsonMyProfile}
        name="MyProfileScreen"
        component={MyProfileScreen}
        options={() => ({
          ...defaultScreenOptions,
          headerShown: false,
        })}
      />
      <Drawer.Screen
        name="ProfileScreen"
        component={ProfileScreenParents}
        options={({navigation}) => ({
          title:
            translations.JsonProfilePages.JsonMyProfileScreen.JsonTitleProfile,
          ...defaultScreenOptions,
          headerLeft: () => <BackToActivities goBack={navigation.goBack} />,
        })}
      />
      <Drawer.Screen
        name="CreateActivity"
        component={CreateActivityScreen}
        options={({navigation}) => ({
          title: translations.JsonDrawerNavMenu.JsonCreateEvent,
          ...defaultScreenOptions,
          headerLeft: () => <BackToActivities goBack={navigation.goBack} />,
        })}
      />
      <Drawer.Screen
        name="InviteFriends"
        component={InviteFriendsScreen}
        options={({navigation}) => ({
          title: translations.JsonDrawerNavMenu.JsonInviteFriends,
          ...defaultScreenOptions,
          headerLeft: () => <BackToActivities goBack={navigation.goBack} />,
        })}
      />

      <Drawer.Screen
        name="Settings"
        component={SettingsStack}
        options={() => ({
          title: translations.JsonDrawerNavMenu.JsonSettings,
          ...defaultScreenOptions,
          headerShown: false,
        })}
      />
      <Drawer.Screen
        name="InProcess"
        component={InProcess}
        options={({navigation}) => ({
          title: translations.JsonDrawerNavMenu.JsonInProcess,
          ...defaultScreenOptions,
          headerLeft: () => <BackToActivities goBack={navigation.goBack} />,
        })}
      />
      <Drawer.Screen
        name="News"
        component={NewsScreen}
        options={({navigation}) => ({
          title: translations.JsonDrawerNavMenu.JsonNews,
          ...defaultScreenOptions,
          headerLeft: () => <BackToActivities goBack={navigation.goBack} />,
        })}
      />
      <Drawer.Screen
        name="Update"
        component={UpdateScreen}
        options={({navigation}) => ({
          title: translations.JsonDrawerNavMenu.JsonUpdate,
          ...defaultScreenOptions,
          headerLeft: () => <BackToActivities goBack={navigation.goBack} />,
        })}
      />
      <Drawer.Screen
        name="Logout"
        component={LogoutButton}
        options={({navigation}) => ({
          title: translations.JsonDrawerNavMenu.JsonLogout,
          ...defaultScreenOptions,
          headerLeft: () => <BackToActivities goBack={navigation.goBack} />,
        })}
      />
      <Drawer.Screen
        name="Drink"
        component={Drink}
        options={({navigation}) => ({
          ...defaultScreenOptions,
          headerLeft: () => <BackToActivities goBack={navigation.goBack} />,
        })}
      />
      <Drawer.Screen
        name="FilterScreen"
        component={FilterScreen}
        options={({navigation}) => ({
          ...defaultScreenOptions,
          headerLeft: () => <BackToActivities goBack={navigation.goBack} />,
        })}
      />
      <Drawer.Screen
        name="VipBadgeGold"
        component={VipBadgeGold}
        options={({navigation}) => ({
          title: translations.JsonAchievementsPages.JsonGoldStar,
          ...defaultScreenOptions,
          headerLeft: () => (
            <BackToVipBadges navigateTo={navigation.navigate} />
          ),
        })}
      />
      <Drawer.Screen
        name="VipBadgeRuby"
        component={VipBadgeRuby}
        options={({navigation}) => ({
          title: translations.JsonAchievementsPages.JsonRubyStar,
          ...defaultScreenOptions,
          headerLeft: () => (
            <BackToVipBadges navigateTo={navigation.navigate} />
          ),
        })}
      />
      <Drawer.Screen
        name="VipBadgeEmerald"
        component={VipBadgeEmerald}
        options={({navigation}) => ({
          title: translations.JsonAchievementsPages.JsonEmeraldStar,
          ...defaultScreenOptions,
          headerLeft: () => (
            <BackToVipBadges navigateTo={navigation.navigate} />
          ),
        })}
      />
      <Drawer.Screen
        name="VipBadgeDiamond"
        component={VipBadgeDiamand}
        options={({navigation}) => ({
          title: translations.JsonAchievementsPages.JsonDiamondStar,
          ...defaultScreenOptions,
          headerLeft: () => (
            <BackToVipBadges navigateTo={navigation.navigate} />
          ),
        })}
      />
      {/* Ajoute de la rédirection vers VipBoardExplanation */}
      <Drawer.Screen
        name="VipBoardExplanation"
        component={VipBoardExplanation}
        options={({navigation}) => ({
          title: translations.JsonAchievementsPages.JsonVIPBoardExplanation,
          ...defaultScreenOptions,
           headerLeft: () => <BackToActivities goBack={navigation.goBack} />,
        })}
      />

      {/* Ajoutez ici les autres écrans pour les utilisateurs connectés */}
    </Drawer.Navigator>
  );
}
