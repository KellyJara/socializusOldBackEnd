import React, {useEffect, useState} from 'react';
import {ActivityIndicator, View, useWindowDimensions, TouchableOpacity, Text, ScrollView} from 'react-native';
import {RootState} from '../../../redux/Store';
import DrawerWeb from '../../../../src/components/DrawerNavigator/DrawerWeb/Code';
import BottomGreenNavigator from '../../../navigation/BottomNavigator/BottomGreenNavigator/Code'

import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import {setToken} from '../../../../src/services/Axios/AxiosService';
import {largeStyles} from './StyleLarge'; // Import des smallStyles
import {smallStyles} from './StyleSmall'; // Import des smallStyles pour mobile
import {ActivityServices} from '../../../../src/services/activities/ActivityServices';
import MyActivityCard from '../../../../src/components/CardSection/MyActivityCard/Code';
import MyActivitiesDisplayBanner from '../../../components/BannerSection/MyActivitiesDisplayBanner/Code';
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import {formatDate} from '../../../../src/utils/Functions/functions';
import WhiteUpperNavigator from '../../../navigation/TopTabNavigator/Code';
import { ParamListBase, RouteProp, useRoute } from '@react-navigation/native';



const CalendarResponsive: React.FC = () => {
  const route = useRoute<RouteProp<ParamListBase>>();
  const {user} = useSelector((state: RootState) => state.user);
  const {width} = useWindowDimensions();
  const isDesktop = width > 1060;
  const dispatch = useDispatch();
  const {translations} = useSelector((state: RootState) => state.language);

  const _ScreenOne = () => {
    const tabKeys = {
      [translations.JsonTopNav.JsonMyActivitiesThirdLineUpcoming]: 'A venir',
      [translations.JsonTopNav.JsonMyActivitiesThirdLinePast]: 'Passés',
      [translations.JsonTopNav.JsonMyActivitiesThirdLineLiked]: 'Aimés',
      [translations.JsonTopNav.JsonMyActivitiesThirdLineOrganized]: 'Organiser',
    };

    const tabLabels = Object.keys(tabKeys);

    const [activeTab, setActiveTab] = useState(tabLabels[0]);
    const [isDisplayBannerVisible, _setIsDisplayBannerVisible] = useState(true);
    const [allActivities, setAllActivities] = useState<Activity[]>([]);
    const [organisedActivities, setOrganisedActivities] = useState<Activity[]>([]);
    const [likedActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const fetchActivities = async () => {
        setLoading(true);
        const isAdmin = user.basicInfo.roleApp === 'admin' || user.basicInfo.roleApp === 'moderatorUser';
        const result = await ActivityServices.getActivities(user._id, isAdmin);

        if (result && typeof result === 'object' && Array.isArray(result.userAttendedActivities)) {
          setAllActivities(result.userAttendedActivities);
          setOrganisedActivities(result.userOrganisedActivities);
        } else {
          setAllActivities([]);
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
          return allActivities.filter(act => new Date(act.schedule.date) >= new Date());
        case translations.JsonTopNav.JsonMyActivitiesThirdLinePast:
          return allActivities.filter(act => new Date(act.schedule.date) < new Date());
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
      <View style={largeStyles.screenContainer}>
        {/* Barre d'onglets */}
        <View style={largeStyles.tabBar}>
          {tabLabels.map((tab, index) => (
            <View key={tab} style={largeStyles.tabBarButtonContainer}>
              {index > 0 && <View style={largeStyles.separator} />}
              <TouchableOpacity
                onPress={() => setActiveTab(tab)}
                style={[largeStyles.button, activeTab === tab ? largeStyles.buttonSelected : largeStyles.buttonUnselected]}>
                <Text style={activeTab === tab ? largeStyles.activeLabel : largeStyles.inactiveLabel}>{tab}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Bannière explicative */}
        {isDisplayBannerVisible && <MyActivitiesDisplayBanner Json={getBannerJson()} />}

        {/* Loader ou message quand aucune activité */}
        {loading ? (
          <ActivityIndicator size="large" color="#0000ff" style={largeStyles.loader} />
        ) : activities.length === 0 ? (
          <Text style={largeStyles.noActivitiesText}>{translations.JsonTopNav.JsonNoActivity}</Text>
        ) : (
          <ScrollView contentContainerStyle={largeStyles.scrollContent}>
            {groupedActivitiesArray.map(([date, activitiesForDate]) => (
              <View key={date}>
                <Text style={largeStyles.DisplayDate}>{formatDate(date)}</Text>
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

  //Au montage, récupère le token et hydrate Redux + Axios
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
    <View style={smallStyles.container}>
      {isDesktop ? (
        <View style={largeStyles.containerDesktop}>
          {/* Drawer à gauche */}
          <View style={largeStyles.drawerContainer}>
            <DrawerWeb />
          </View>

          {/* Colonne centrale : BottomGreenNavigator */}
          <View style={largeStyles.contentContainer}>
            {route.params === undefined ? <WhiteUpperNavigator /> : <WhiteUpperNavigator initialRouteName={route.params} />}
          </View>

        </View>
      ) : (
        <View style={smallStyles.mobileContent}>
          <BottomGreenNavigator />
        </View>
      )}
    </View>
  );
};

export default CalendarResponsive;
