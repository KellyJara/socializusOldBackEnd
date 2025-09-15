// FR  affiche une interface utilisateur avec une barre de navigation à onglets qui permet à l'utilisateur de visualiser ses activités à venir (FrameFigma021A)
// GB Display a user interface with a tab navigation bar that allows the user to view their upcoming activities. (FrameFigma021A)

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Platform, GestureResponderEvent, ActivityIndicator } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

// import DisplayBanner from '../../../components/MyActivityDisplayBanner/DisplayBanner';
import MyActivitiesDisplayBanner from '../../../components/BannerSection/MyActivitiesDisplayBanner/Code';
import LikedScreen from "./MyActivitiesLikedScreen/Code";
import OrganizedScreen from "./MyActivitiesOrganizedScreen/Code";
import PastScreen from "./MyActivitiesPastScreen/Code";
import UpcomingScreen from "./MyActivitiesUpcomingScreen/Code";
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { Route } from '@react-navigation/native';


// import styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

const Tab = createMaterialTopTabNavigator();

interface CustomTabBarProps {
  label: string;
  isSelected: boolean;
  onPress: (_event: GestureResponderEvent) => void;
}

const CustomTabBar: React.FC<CustomTabBarProps> = ({ label, isSelected, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        isSelected ? styles.buttonSelected : styles.buttonUnselected,
      ]}
    >
      <Text style={isSelected ? styles.activeLabel : styles.inactiveLabel}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const UpcomingScreenWrapper: React.FC<{ route?: { params?: { setIsDisplayBannerVisible: () => void } } }> = (props) => {
  const routeWithDefaults = {
    params: {
      setIsDisplayBannerVisible: () => {/*TODO*/},  
      ...props.route?.params,
    },
  };
  return <UpcomingScreen route={routeWithDefaults} />;
};

const PastScreenWrapper: React.FC<{ route?: { params?: { isDisplayBannerVisible: boolean; setIsDisplayBannerVisible: () => void } } }> = (props) => {
  const routeWithDefaults = {
    params: {
      isDisplayBannerVisible: true,
      setIsDisplayBannerVisible: () => {/*TODO*/},    
      ...props.route?.params,
    },
  };
  return <PastScreen route={routeWithDefaults} />;
};

const LikedScreenWrapper: React.FC<{ route?: { params?: { isDisplayBannerVisible?: boolean; setIsDisplayBannerVisible?: () => void } } }> = (props) => {
  const routeWithDefaults = {
    params: {
      isDisplayBannerVisible: true,
      setIsDisplayBannerVisible: () => {/*TODO*/},   
      ...props.route?.params,
    },
  };
  return <LikedScreen route={routeWithDefaults} />;
};

const OrganizedScreenWrapper: React.FC<{ route?: { params?: { setIsDisplayBannerVisible: () => void } } }> = (props) => {
  const routeWithDefaults = {
    params: {
      setIsDisplayBannerVisible: () => {/*TODO*/},
      ...props.route?.params,
    },
  };
  return <OrganizedScreen route={routeWithDefaults} />;
};

const MyActivitiesScreen = () => {

  // const { translations } = useLanguage();
  const { translations } = useSelector((state: RootState) => state.language);
  // const { user } = useUser();
  const { user } = useSelector((state: RootState) => state.user);

  const [activeTab, setActiveTab] = useState<string | undefined>();
  const [isDisplayBannerVisible, setIsDisplayBannerVisible] = useState(true);
  const getBannerJson = () => {
    switch (activeTab) {
      case translations.JsonTopNav.JsonMyActivitiesThirdLineUpcoming:
        return translations.JsonTopNav.JsonMyActivitiesExplanationUpcoming;
      case translations.JsonTopNav.JsonMyActivitiesThirdLinePast:
        return translations.JsonTopNav.JsonMyActivitiesExplanationPast;
      case translations.JsonTopNav.JsonMyActivitiesThirdLineLiked:
        return translations.JsonTopNav.JsonMyActivitiesExplanationLiked;
      case translations.JsonTopNav.JsonMyActivitiesThirdLineOrganized:
        return translations.JsonTopNav.JsonMyActivitiesExplanationOrganized;
      default:
        return translations.JsonTopNav.JsonMyActivitiesExplanationUpcoming;
    }
  };

  interface tabBarProps {
    state: {
      index: number;
      routes: { key: string; name: string }[];
    };
    navigation: {
      navigate: (_name: string) => void;
    };
  }

  return (
    <View style={styles.colorBackroundWhite}>
      {!user?._id ? <ActivityIndicator size="large" color="#0000ff" /> :
        <>
          {isDisplayBannerVisible && <MyActivitiesDisplayBanner Json={getBannerJson()} />}
          <Tab.Navigator
            tabBar={(props : tabBarProps) => (
              <View style={styles.tabBar}>
                {props.state.routes.map((route: Route<string>, index: number) => (
                  <View key={route.key} style={styles.tabBarButtonContainer}>
                    {index > 0 && <View style={styles.separator} />}
                    <CustomTabBar
                      label={route.name}
                      isSelected={props.state.routes[props.state.index].key === route.key}
                      onPress={() => {
                        props.navigation.navigate(route.name);
                        setActiveTab(route.name);
                      }}
                    />
                  </View>
                ))}
              </View>
            )}
          >
            <Tab.Screen
              name={translations.JsonTopNav.JsonMyActivitiesThirdLineUpcoming}
              component={UpcomingScreenWrapper}
              initialParams={{ setIsDisplayBannerVisible }}
            />
            <Tab.Screen
              name={translations.JsonTopNav.JsonMyActivitiesThirdLinePast}
              component={PastScreenWrapper}
              initialParams={{ setIsDisplayBannerVisible, isDisplayBannerVisible }}
            />
            <Tab.Screen
              name={translations.JsonTopNav.JsonMyActivitiesThirdLineLiked}
              component={LikedScreenWrapper}
              initialParams={{ setIsDisplayBannerVisible, isDisplayBannerVisible }}
            />
            <Tab.Screen
              name={translations.JsonTopNav.JsonMyActivitiesThirdLineOrganized}
              component={OrganizedScreenWrapper}
              initialParams={{ setIsDisplayBannerVisible }}
            />
          </Tab.Navigator>
        </>}
    </View>

  );
};

export default MyActivitiesScreen;
