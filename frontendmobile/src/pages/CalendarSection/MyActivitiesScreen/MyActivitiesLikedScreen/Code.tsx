import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { View, Text, Platform, Animated } from 'react-native';
import MyActivityCard from '../../../../components/CardSection/MyActivityCard/Code';
import { useFocusEffect } from '@react-navigation/native';
import { formatDate, ActivitiesWithDate } from '../../../../utils/Functions/functions';
import { ActivityServices } from '../../../../services/activities/ActivityServices';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import IActivity from '../../../../types/Activity/IActivity';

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

const LikedScreen = ({
  route,
}: {
  route: {
    params: {
      isDisplayBannerVisible: boolean;
      setIsDisplayBannerVisible: (_value: boolean) => void;
    };
  };
}) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const { user } = useSelector((state: RootState) => state.user);

  const [likedActivities] = useState<IActivity[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const { setIsDisplayBannerVisible } = route.params;
  const scrollY = useRef(new Animated.Value(0)).current;

  const bannerVisible = useRef(true); // ✅ pour éviter les répétitions inutiles

  useFocusEffect(
    useCallback(() => {
      setIsDisplayBannerVisible(true);
      return () => {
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
      const currentUserId = user?._id;
      if (!currentUserId) return;
      setUserId(currentUserId);

      const isAdmin = (user.roleApp === "adminUser" || user.roleApp === "moderatorUser");
      const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
      if (!activityData) return;

    } catch (error) {
      console.error('Erreur lors de la récupération des activités aimées :', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchActivities();
    }, [])
  );

  const groupedActivities = useMemo(() => {
    const grouped = new Map();
    likedActivities.forEach(activity => ActivitiesWithDate(activity, grouped));
    const sortedGroupedActivities = Array.from(grouped.entries()).sort(([date1], [date2]) => {
      return new Date(date1).valueOf() - new Date(date2).valueOf();
    });

    sortedGroupedActivities.forEach(([_date, activities]) => {
      activities.sort((a: IActivity, b: IActivity) => {
        const startTimeA = a.startTime.hour * 60 + a.startTime.minute;
        const startTimeB = b.startTime.hour * 60 + b.startTime.minute;
        return startTimeA - startTimeB;
      });
    });

    return new Map(sortedGroupedActivities);
  }, [likedActivities]);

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
        {likedActivities.length > 0 ? (
          Array.from(groupedActivities).map(([date, activities]) => (
            <View key={date}>
              <Text style={styles.DisplayDate}>{formatDate(date)}</Text>
              {activities.map((activity: IActivity) => (
                <MyActivityCard key={activity._id} activity={activity} userId={userId ?? ''} />
              ))}
          <View style={{ height: 1, backgroundColor: '#E0E0E0', marginTop: 20, marginBottom: 10 }} /> {/* ligne grise */}
            </View>
          ))
        ) : (
          <View style={styles.textTwo}>
            <Text>{translations.JsonActivityPages.JsonMyActivitiesScreen.JsonLikedActivityEmpty}</Text>
          </View>
        )}
      </Animated.ScrollView>
    </View>
  );
};

export default LikedScreen;
