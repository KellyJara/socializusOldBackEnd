//FR il affiche une liste d'activités à venir pour l'utilisateur actuel (FrameFigma21A)
//GB it displays a list of upcoming activities for the current user." (FrameFigma21A)
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { View, Text, Platform, Animated } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

//import components
import MyActivityCard from '../../../../components/CardSection/MyActivityCard/Code';

// import utils
import { formatDate, ActivitiesWithDate } from '../../../../utils/Functions/functions';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';
import { ActivityServices } from '../../../../services/activities/ActivityServices';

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

const UpcomingScreen = ({ route }: { route: { params: { setIsDisplayBannerVisible: (_value: boolean) => void } } }) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const { user } = useSelector((state: RootState) => state.user);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const { setIsDisplayBannerVisible } = route.params;
  const scrollY = useRef(new Animated.Value(0)).current;

  const fetchActivities = async () => {
    try {
      const currentUserId = user?._id;
      if (!currentUserId) {
        console.error("User ID is null or undefined.");
        return;
      }

      setUserId(currentUserId);
      const isAdmin = (user.basicInfo.roleApp === "admin" || user.basicInfo.roleApp === "moderatorUser") ;

      const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
      if (!activityData) return;

      const upcoming = activityData.userAttendedActivities.filter((activity: Activity) =>
        new Date(activity.schedule.date) >= new Date()
      );

      setActivities(upcoming);
    } catch (error) {
      if (error instanceof TypeError && error.message === 'Network request failed') {
        console.error("Network request failed:", error);
      } else {
        console.error("Error fetching activities:", error);
      }
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  useEffect(() => {
    const listener = scrollY.addListener(({ value }) => {
      setIsDisplayBannerVisible(value <= 0);
    });
    return () => {
      scrollY.removeListener(listener);
    };
  }, [scrollY]);

  useFocusEffect(
    useCallback(() => {
      fetchActivities();
    }, [])
  );

  const groupedActivities = useMemo(() => {
    const grouped = new Map();
    activities.forEach(activity => ActivitiesWithDate(activity, grouped));
    const sortedGroupedActivities = Array.from(grouped.entries()).sort(
      ([date1], [date2]) => new Date(date1).valueOf() - new Date(date2).valueOf()
    );

    sortedGroupedActivities.forEach(([_, acts]) => {
      acts.sort((a: Activity, b: Activity) => {
        const t1 = a.schedule.startTime.hour * 60 + a.schedule.startTime.minute;
        const t2 = b.schedule.startTime.hour * 60 + b.schedule.startTime.minute;
        return t1 - t2;
      });
    });

    return new Map(sortedGroupedActivities);
  }, [activities]);

  return (
    <View style={styles.colorBackroundWhite}>
      <Animated.ScrollView
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        showsVerticalScrollIndicator={false}
      >
        {groupedActivities.size > 0 ? (
          Array.from(groupedActivities.entries()).map(([date, activities]) => (
            <View key={date} data-date={date}>
              <Text style={styles.DisplayDate}>{formatDate(date)}</Text>
              {activities.map((activity: Activity) => (
                <View key={activity._id.toString() ?? activity.schedule.date.toString()}>
                  <MyActivityCard activity={activity} userId={userId ?? ''} />
                  <View style={{ height: 1, backgroundColor: '#E0E0E0', marginTop: 20, marginBottom: 10 }} /> {/* ligne grise */}
                </View>
              ))}
            </View>
          ))
        ) : (
          <View>
            <Text style={styles.textTwo}>
              {translations.JsonActivityPages.JsonMyActivitiesScreen.JsonUpcomingActivityEmpty}
            </Text>
          </View>
        )}
      </Animated.ScrollView>
    </View>
  );
};

export default UpcomingScreen;
