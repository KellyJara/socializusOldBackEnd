import React, {useEffect, useState} from 'react';
import {ActivityIndicator, View, useWindowDimensions, Text, TouchableOpacity} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {RootState} from '../../../redux/Store';
import {setToken} from '../../../../src/services/Axios/AxiosService';
import desktopStyles from './Styles/StyleLarge';
import mobileStyles from './Styles/StyleSmall';
import tabletStyles from './Styles/StyleTablet';
import Vectors from '../../../constants/Vectors';
// Importez vos composants existants
import DrawerWeb from '../../../../src/components/DrawerNavigator/DrawerWeb/Code';
import WhiteUpperTabBar from '../../../navigation/TopNavigator/Code';
import SettingsScreen from '../SettingsScreen/Code'; // Votre menu de réglages (unifié et responsive en interne)

// Importez toutes les pages de réglages
import EditProfileScreen from '../../ProfileModule/EditProfileSection/EditProfileNavigator';
import ContactUsScreen from '../../ContactUsScreen/Code';
import DeleteAccountStep1 from '../../DeleteAccountSection/DeleteAccountScreenStep1/Code';
import DeleteAccountStep2 from '../../DeleteAccountSection/DeleteAccountScreenStep2/Code';
import TermsAndConditionsScreen from '../../TermsAndConditionsScreen/Code';
import Rewards from '../../AchievementModule/RewardScreen/Code';
import NewsScreen from '../../NewsScreen/Code';
import VipBadges from '../../AchievementModule/VipBadgesSection/VipBadgeExplanationSelector/Code';
import NotificationNavigator from '../../NotificationsSection/NotificationsNavigator';
import CupsAndAwards from '../../AchievementModule/CupsAndAwardsScreen/Code';
import InviteFriend from '../../InviteFriendsScreen/Code';
import VipBadgesRuby from '../../AchievementModule/VipBadgesSection/VipBadgeAdvantagesRubyScreen/Code';
import VipBadgesEmerald from '../../AchievementModule/VipBadgesSection/VipBadgeAdvantagesEmeraldScreen/Code';
import VipBadgesDiamond from '../../AchievementModule/VipBadgesSection/VipBadgeAdvantagesDiamondScreen/Code';
import VipBoardExplanation from '../../AchievementModule/VipBoardExplanationScreen/Code';
import UserLikedBlocked from '../../UserLikedBlocked/Code';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationOptions} from '@react-navigation/stack';
import BurgerButton from '../../../components/ButtonSection/BurgerButton/Code';
import {useWebDrawer} from '../../../components/DrawerNavigator/DrawerWeb/WebDrawerContext';

interface CustomGreenHeaderProps {
  title: string;
  onBackPress?: () => void;
  isTablet: boolean;
}

const SettingsResponsive: React.FC = () => {
  const {user} = useSelector((state: RootState) => state.user);
  const {width} = useWindowDimensions();
  const isMobile = width <= 468;
  const isTablet = width > 468 && width <= 768;
  const dispatch = useDispatch();
  const {translations} = useSelector((state: RootState) => state.language);
  const navigation = useNavigation();

  const [selectedScreen, setSelectedScreen] = useState<string | null>(null);

  // Helper function to get the title for the selected screen
  const getTitleForSelectedScreen = (screenName: string | null) => {
    switch (screenName) {
      case 'EditProfile':
        return translations.JsonSettingsScreen?.JsonEditProfile || 'Edit Profile';
      case 'CupsAndAwards':
        return translations.JsonSettingsScreen?.JsonMedals || 'Medals';
      case 'Rewards':
        return translations.JsonSettingsScreen?.JsonSponsorship || 'Sponsorship';
      case 'ContactUs':
        return translations.JsonSettingsScreen?.JsonContactUs || 'Contact Us';
      case 'DeleteAccount':
        return translations.JsonSettingsScreen?.JsonDeleteMyAccount || 'Delete Account';
      case 'DeleteAccountStep2':
        return translations.JsonSettingsScreen?.JsonDeleteMyAccount || 'Delete Account'; // Or a specific title for step 2
      case 'News':
        return translations.JsonSettingsScreen?.JsonNews || 'News';
      case 'Notifications':
        return translations.JsonSettingsScreen?.JsonNotifications || 'Notifications';
      case 'LikedBlockedUsers':
        return `${translations.JsonSettingsScreen?.JsonLikedUsers || 'Liked Users'} / ${
          translations.JsonSettingsScreen?.JsonBlockedUsers || 'Blocked Users'
        }`;
      case 'VipBadgeGold':
        return translations.JsonAchievementsPages?.JsonTitleVipBadges || 'VIP Badges';
      case 'VipBadgeRuby':
        return 'VIP Badge Ruby'; // Add translation key if available
      case 'VipBadgeEmerald':
        return 'VIP Badge Emerald'; // Add translation key if available
      case 'VipBadgeDiamond':
        return 'VIP Badge Diamond'; // Add translation key if available
      case 'TermsAndConditions':
        return translations.JsonSettingsScreen?.JsonTermsOfSales || 'Terms and Conditions';
      case 'InviteFriend':
        return translations.JsonDrawerNavMenu?.JsonInviteFriends || 'Invite Friends';
      case 'VipBoardExplanation':
        return 'VIP Board Explanation'; // Add translation key if available
      default:
        return translations.JsonDrawerNavMenu?.JsonSettings || 'Settings'; // Default title for main menu
    }
  };

  const CustomGreenHeader: React.FC<CustomGreenHeaderProps> = ({title, onBackPress}) => (
    <View style={isTablet ? tabletStyles.headerContainer : mobileStyles.headerContainer}>
      <Text style={isTablet ? tabletStyles.headerTitle : mobileStyles.headerTitle}>{title}</Text>
      {onBackPress && ( // Affiche le bouton de retour seulement si onBackPress est fourni
        <TouchableOpacity onPress={onBackPress} style={isTablet ? tabletStyles.backButton : mobileStyles.backButton}>
          <View>
            <Vectors.LeftArrow />
          </View>
        </TouchableOpacity>
      )}
    </View>
  );

  const defaultScreenOptions: StackNavigationOptions = {
    headerShown: true,
    headerStyle: {backgroundColor: '#59C09B'},
    headerTintColor: 'white',
    headerTitleStyle: {fontWeight: 'bold', fontSize: 20},
    headerTitleAlign: 'center',
  };

  const headerLeftBurgerButton = () => {
    const {toggleDrawer} = useWebDrawer();
    return <BurgerButton onPress={() => toggleDrawer()} />;
  };
  // Function to render the content of the selected settings page
  const renderSelectedScreenContent = () => {
    navigation.setOptions({
      headerShown: false,
    });
    switch (selectedScreen) {
      case 'EditProfile':
        return <EditProfileScreen fromSettings={true} />;
      case 'CupsAndAwards':
        return <CupsAndAwards />;
      case 'Rewards':
        return <Rewards />;
      case 'ContactUs':
        return <ContactUsScreen />;
      case 'DeleteAccount':
        return <DeleteAccountStep1 />;
      case 'DeleteAccountStep2':
        return <DeleteAccountStep2 />;
      case 'News':
        return <NewsScreen />;
      case 'Notifications':
        return <NotificationNavigator />;
      case 'LikedBlockedUsers':
        return <UserLikedBlocked />;
      case 'VipBadgeGold':
        return <VipBadges />;
      case 'VipBadgeRuby':
        return <VipBadgesRuby />;
      case 'VipBadgeEmerald':
        return <VipBadgesEmerald />;
      case 'VipBadgeDiamond':
        return <VipBadgesDiamond />;
      // case 'TermsAndConditions':
      //   return <TermsAndConditionsScreen />;
      case 'InviteFriend':
        return <InviteFriend />;
      case 'VipBoardExplanation':
        return <VipBoardExplanation />;
      default:
        return (
          <Text style={{padding: 20, textAlign: 'center'}}>
            {translations.JsonSettingsScreen?.JsonSelectOption || 'Select an option from the menu.'}
          </Text>
        );
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = await AsyncStorage.getItem('authToken');
      if (storedToken) {
        dispatch({type: 'SET_TOKEN', payload: storedToken});
        setToken(storedToken);
      } else {
        dispatch({type: 'LOGOUT'});
        setToken('');
      }
    };
    initAuth();
  }, [dispatch]);

  if (!user?._id) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }

  return (
    <View style={isMobile ? mobileStyles.container : isTablet ? tabletStyles.container : desktopStyles.containerDesktop}>
      {!isMobile && !isTablet ? (
        // --- Desktop Layout ---
        <View style={desktopStyles.containerDesktop}>
          <View style={desktopStyles.drawerContainer}>
            <DrawerWeb />
          </View>
          <View style={desktopStyles.rightSideContainer}>
            <WhiteUpperTabBar />
            <View style={desktopStyles.screensRow}>
              <View style={desktopStyles.contentContainer}>
                <SettingsScreen onSelectScreen={setSelectedScreen} isMobile={isMobile} />
          </View>
              </View>
              <View style={desktopStyles.rightContentContainer}>{renderSelectedScreenContent()}</View>
            </View>
          </View>
      ) : (
        <View style={isTablet ? tabletStyles.mobileLayout : mobileStyles.mobileLayout}>
          {selectedScreen ? (
            <View style={isTablet ? tabletStyles.fullScreenContent : mobileStyles.fullScreenContent}>
              <CustomGreenHeader
                title={getTitleForSelectedScreen(selectedScreen)}
                onBackPress={() => {
                  navigation.setOptions({
                    headerShown: true,
                    ...defaultScreenOptions,
                    title: translations.JsonDrawerNavMenu.JsonSettings,
                    headerLeft: () => headerLeftBurgerButton(),
                  });
                  setSelectedScreen(null);
                }}
                isTablet={isTablet}
              />
              <View style={isTablet ? tabletStyles.selectedPageContent : mobileStyles.selectedPageContent}>{renderSelectedScreenContent()}</View>
            </View>
          ) : (
            <View style={isTablet ? tabletStyles.fullScreenContent : mobileStyles.fullScreenContent}>
              <View style={isTablet ? tabletStyles.settingsMenuContent : mobileStyles.settingsMenuContent}>
                <SettingsScreen onSelectScreen={setSelectedScreen} isMobile={isMobile} />
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

export default SettingsResponsive;
