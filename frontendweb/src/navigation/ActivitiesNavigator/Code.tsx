import React, {useEffect, useState} from 'react';
import {ActivityIndicator, Text, TouchableOpacity, View, useWindowDimensions, ScrollView} from 'react-native';
import {createMaterialTopTabNavigator, MaterialTopTabBarProps} from '@react-navigation/material-top-tabs';
import {useSelector} from 'react-redux';
import {RootState} from '../../redux/Store';

// import contexts

// import screens components
import MyActivitiesScreen from '../../pages/CalendarSection/MyActivitiesScreen/MyActivitiesNavigator';
import ActivitiesScreen from '../../pages/CalendarSection/ActivitesListScreen/Code';
import MyActivitiesDisplayBanner from '../../components/BannerSection/MyActivitiesDisplayBanner/Code';
import {ActivityServices} from '../../../src/services/activities/ActivityServices';
import {Activity} from '../../redux/Features/Activity/activityTypes';
import {formatDate} from '../../../src/utils/Functions/functions';
import MyActivityCard from '../../../src/components/CardSection/MyActivityCard/Code';

// Import Styles
import styles from './Styles/Web';

type CustomTabBarProps = MaterialTopTabBarProps;

const CustomTabBar: React.FC<CustomTabBarProps> = props => {
  const {state, descriptors, navigation} = props;

  return (
    <View style={{flexDirection: 'row'}}>
      {state.routes.map((route, index) => {
        const {options} = descriptors[route.key];
        const label = options.tabBarLabel ?? options.title ?? route.name;
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={index}
            role="button"
            onPress={onPress}
            style={{
              backgroundColor: isFocused ? '#59C09B' : 'gray',
              borderRightWidth: index === 0 ? 2 : 0,
              ...styles.buttonNav,
            }}>
            <Text
              style={{
                color: isFocused ? 'gray' : 'white',
                ...styles.titleText,
              }}>
              {label as React.ReactNode}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const Tab = createMaterialTopTabNavigator();

const ActivitiesNavbar: React.FC = () => {
  const {translations} = useSelector((state: RootState) => state.language);
  const {user} = useSelector((state: RootState) => state.user);
  const {width} = useWindowDimensions();
  const isMobile = width <= 1024;

  const NavBar = () => {
    return (
      <View style={styles.navbar}>
        <Text style={styles.title}>{translations.JsonTopNav.JsonSecondLineRight}</Text>
      </View>
    );
  };

  const ScreenOne = () => {
    const tabKeys = {
      [translations.JsonTopNav.JsonMyActivitiesThirdLineUpcoming]: 'A venir',
      [translations.JsonTopNav.JsonMyActivitiesThirdLinePast]: 'Passés',
      [translations.JsonTopNav.JsonMyActivitiesThirdLineLiked]: 'Aimés',
      [translations.JsonTopNav.JsonMyActivitiesThirdLineOrganized]: 'Organiser',
    };

    const tabLabels = Object.keys(tabKeys);

    const [activeTab, setActiveTab] = useState(tabLabels[0]);
    const [isDisplayBannerVisible, _setIsDisplayBannerVisible] = useState(true);
    const [_allActivities, setAllActivities] = useState<Activity[]>([]);
    const [attendedActivities, setAttendedActivities] = useState<Activity[]>([]);
    const [organisedActivities, setOrganisedActivities] = useState<Activity[]>([]);
    const [likedActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const fetchActivities = async () => {
        setLoading(true);
        const isAdmin = user.basicInfo.roleApp=== 'admin' || user.basicInfo.roleApp=== 'moderatorUser';
        const result = await ActivityServices.getActivities(user._id, isAdmin);
        if (result && typeof result === 'object' && Array.isArray(result.userAttendedActivities)) {
          setAllActivities(result.activities);
          setAttendedActivities(result.userAttendedActivities);
          setOrganisedActivities(result.userOrganisedActivities);
        } else {
          setAllActivities([]);
          setAttendedActivities([]);
          setOrganisedActivities([]);
        }
        setLoading(false);
      };

      if (user?._id) {
        fetchActivities();
      }
    }, [user?._id]);

    const getActivitiesForTab = () => {
      switch (activeTab) {
        case translations.JsonTopNav.JsonMyActivitiesThirdLineUpcoming:
          return attendedActivities.filter(act => new Date(act.schedule.date) >= new Date());
        case translations.JsonTopNav.JsonMyActivitiesThirdLinePast:
          return attendedActivities.filter(act => new Date(act.schedule.date) < new Date());
        case translations.JsonTopNav.JsonMyActivitiesThirdLineLiked:
          return likedActivities;
        case translations.JsonTopNav.JsonMyActivitiesThirdLineOrganized:
          return organisedActivities;
        default:
          return [];
      }
    };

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
          return '';
      }
    };

    const activities = getActivitiesForTab();

    const groupedActivities = activities.reduce((groups: Record<string, Activity[]>, activity) => {
      const dateKey = activity.schedule.date.split('T')[0];
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(activity);
      return groups;
    }, {});

    const groupedActivitiesArray = Object.entries(groupedActivities).sort(
      ([dateA], [dateB]) => new Date(dateA).getTime() - new Date(dateB).getTime(),
    );

    return (
      <View style={styles.screenContainer}>
        {/* Barre d'onglets */}
        <View style={styles.tabBar}>
          {tabLabels.map((tab, index) => (
            <View key={tab} style={styles.tabBarButtonContainer}>
              {index > 0 && <View style={styles.separator} />}
              <TouchableOpacity
                onPress={() => setActiveTab(tab)}
                style={[styles.button, activeTab === tab ? styles.buttonSelected : styles.buttonUnselected]}>
                <Text style={activeTab === tab ? styles.activeLabel : styles.inactiveLabel}>{tab}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Bannière explicative */}
        {isDisplayBannerVisible && <MyActivitiesDisplayBanner Json={getBannerJson()} />}

        {/* Loader ou message quand aucune activité */}
        {loading ? (
          <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />
        ) : activities.length === 0 ? (
          <Text style={styles.noActivitiesText}>{translations.JsonTopNav.JsonNoActivity}</Text>
        ) : (
          <ScrollView contentContainerStyle={styles.scrollContent}>
            {groupedActivitiesArray.map(([date, activitiesForDate]) => (
              <View key={date}>
                <Text style={styles.DisplayDate}>{formatDate(date)}</Text>
                {activitiesForDate.map((activity: Activity) => (
                  <MyActivityCard key={activity._id} activity={activity} userId={user._id ?? ''} />
                ))}
              </View>
            ))}
          </ScrollView>
        )}
      </View>
    );
  };

  return (
    <>
      {!user?._id ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <View style={{flex: 1, flexDirection: 'row'}}>
          <Tab.Navigator
            screenOptions={{
              tabBarScrollEnabled: false,
            }}
            tabBar={props => <CustomTabBar {...props} />}>
            <Tab.Screen name={translations.JsonTopNav.JsonSecondLineLeft} component={ActivitiesScreen} />

            {isMobile && <Tab.Screen name={translations.JsonTopNav.JsonSecondLineRight} component={MyActivitiesScreen} />}
          </Tab.Navigator>
          {!isMobile && (
            <View style={{width: 450}}>
              <NavBar />
              <ScreenOne />
            </View>
          )}
        </View>
      )}
    </>
  );
};

export default ActivitiesNavbar;
