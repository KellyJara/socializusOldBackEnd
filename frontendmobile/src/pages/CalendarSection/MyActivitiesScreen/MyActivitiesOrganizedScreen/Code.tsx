import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { View, Text, Platform, Animated } from 'react-native';
import MyActivityCard from '../../../../components/CardSection/MyActivityCard/Code';
import { useFocusEffect } from '@react-navigation/native';
import { formatDate, compareActivities, ActivitiesWithDate, activity } from '../../../../utils/Functions/functions';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';
import { ActivityServices } from '../../../../services/activities/ActivityServices'; 

// import styles (Android & Ios)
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

const OrganizedScreen = ({ route }: { route: { params: { setIsDisplayBannerVisible: (_value: boolean) => void } } }) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const { user } = useSelector((state: RootState) => state.user);
  const [activities, setActivities] = useState<Activity[]>([]);
  const { setIsDisplayBannerVisible } = route.params;
  const scrollY = useRef(new Animated.Value(0)).current;

  const bannerVisible = useRef(true); // ✅ évite les updates inutiles

  useFocusEffect(
    useCallback(() => {
      setIsDisplayBannerVisible(true);
      return () => {
        setActivities([]);
        setIsDisplayBannerVisible(false);
      };
    }, [])
  );

  useEffect(() => {
    const listener = scrollY.addListener(({ value }) => {
      const shouldBeVisible = value <= 0;
      if (shouldBeVisible !== bannerVisible.current) {
        bannerVisible.current = shouldBeVisible;
        setIsDisplayBannerVisible(shouldBeVisible);
      }
    });
    return () => scrollY.removeListener(listener);
  }, [scrollY]);

  const fetchActivities = async () => {
    try {
      const isAdmin = (user.basicInfo.roleApp === "admin" || user.basicInfo.roleApp === "moderatorUser");
      const result = await ActivityServices.getActivities(user._id, isAdmin);
      if (result && result.userOrganisedActivities) {
        setActivities(result.userOrganisedActivities);
      }
    } catch (error) {
      console.error("Error fetching organized activities:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchActivities();
    }, [])
  );

  const groupedActivities = useMemo(() => {
    const grouped = new Map();
    activities.forEach((activity: activity) => ActivitiesWithDate(activity, grouped));
    return new Map([...grouped.entries()].sort(([a], [b]) => new Date(a).valueOf() - new Date(b).valueOf()));
  }, [activities]);

  groupedActivities.forEach(acts => acts.sort(compareActivities));

  return (
    <View style={[styles.colorBackroundWhite, { flex: 1 }]}>
      <Animated.ScrollView
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
      >
        {groupedActivities.size > 0 ? (
          Array.from(groupedActivities).map(([date, activities]) => (
            <View key={date}>
              <Text style={styles.DisplayDate}>{formatDate(date)}</Text>
              {activities.map((activity: Activity) => (
                <View key={activity._id.toString() ?? activity.schedule.date.toString()}>
                  <MyActivityCard activity={activity} userId={user._id} />
                </View>
              ))}
          <View style={{ height: 1, backgroundColor: '#E0E0E0', marginTop: 20, marginBottom: 10 }} /> {/* ligne grise */}
            </View>
          ))
        ) : (
          <View style={styles.text}>
            <Text>{translations.JsonActivityPages.JsonMyActivitiesScreen.JsonOrganizedActivityEmpty}</Text>
          </View>
        )}
      </Animated.ScrollView>
    </View>
  );
};

export default OrganizedScreen;
