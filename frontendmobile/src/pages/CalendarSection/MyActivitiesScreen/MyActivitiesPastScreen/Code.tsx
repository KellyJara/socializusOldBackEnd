//FR il affiche une liste d'activités passées pour l'utilisateur actuel (FrameFigma21B)
//GB it displays a list of past activities for the current user." (FrameFigma21B)
import React, {useState, useEffect, useCallback, useMemo, useRef} from 'react';
import {View, Text, Platform, Animated} from 'react-native';
import MyActivityCard from '../../../../components/CardSection/MyActivityCard/Code';
import {useFocusEffect} from '@react-navigation/native';
import {
  formatDate,
  ActivitiesWithDate,
} from '../../../../utils/Functions/functions';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';
import {ActivityServices} from '../../../../services/activities/ActivityServices';

// import styles
import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';

const getStyles = () => {
  if (Platform.OS === 'ios') {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

const PastScreen = ({
  route,
}: {
  route: {
    params: {
      isDisplayBannerVisible: boolean;
      setIsDisplayBannerVisible: (_value: boolean) => void;
    };
  };
}) => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const {translations} = useSelector((state: RootState) => state.language);
  const [userId, setUserId] = useState<string | null>(null);
  const {user} = useSelector((state: RootState) => state.user);
  const {setIsDisplayBannerVisible} = route.params;
  const scrollY = useRef(new Animated.Value(0)).current;

  useFocusEffect(
    useCallback(() => {
      setIsDisplayBannerVisible(true);
    }, []),
  );

  useEffect(() => {
    const listener = scrollY.addListener(({value}) => {
      if (value > 0) {
        setIsDisplayBannerVisible(false);
      } else {
        setIsDisplayBannerVisible(true);
      }
    });

    return () => {
      scrollY.removeListener(listener);
    };
  }, [scrollY]);

  const fetchActivities = async () => {
    try {
      const currentUserId = user?._id;
      if (!currentUserId) return;

      setUserId(currentUserId);
      const isAdmin =
        user.basicInfo.roleApp === 'admin' || user.basicInfo.roleApp === 'moderatorUser';

      const activityData = await ActivityServices.getActivities(
        currentUserId,
        isAdmin,
      );
      if (!activityData) return;

      const past = activityData.userAttendedActivities.filter(
        (activity: Activity) => new Date(activity.schedule.date) < new Date(),
      );

      setActivities(past);
    } catch (error) {
      if (
        error instanceof TypeError &&
        error.message === 'Network request failed'
      ) {
        console.error('Network request failed:', error);
      } else {
        console.error('Error fetching activities:', error);
      }
    }
  };

  useFocusEffect(
    useCallback(() => {
      console.log('useFocusEffect');
      fetchActivities();
      return () => {
        fetchActivities();
      };
    }, [activities.length]),
  );

  const groupedActivities = useMemo(() => {
    const grouped = new Map();
    activities.forEach(activity => ActivitiesWithDate(activity, grouped));
    const sortedGroupedActivities = Array.from(grouped.entries()).sort(
      ([date1], [date2]) => {
        return new Date(date1).valueOf() - new Date(date2).valueOf();
      },
    );

    sortedGroupedActivities.forEach(([_date, activities]) => {
      activities.sort(
        (
          a: {startTime: {hour: number; minute: number}},
          b: {startTime: {hour: number; minute: number}},
        ) => {
          const startTimeA = a.startTime.hour * 60 + a.startTime.minute;
          const startTimeB = b.startTime.hour * 60 + b.startTime.minute;
          return startTimeA - startTimeB;
        },
      );
    });

    return new Map(sortedGroupedActivities);
  }, [activities]);

  return (
    <View style={styles.colorBackroundWhite}>
      <Animated.ScrollView
        onScroll={Animated.event(
          [{nativeEvent: {contentOffset: {y: scrollY}}}],
          {useNativeDriver: false},
        )}
        showsVerticalScrollIndicator={false}>
        {groupedActivities.size > 0 ? (
          Array.from(groupedActivities.entries()).map(([date, activities]) => (
            <View key={date} data-date={date}>
              <Text style={styles.DisplayDate}>{formatDate(date)}</Text>
              {activities.map((activity: Activity) => (
                <View key={activity._id.toString() ?? activity.schedule.date.toString()}>
                  <MyActivityCard activity={activity} userId={userId ?? ''} />
                </View>
              ))}
              <View
                style={{
                  height: 1,
                  backgroundColor: '#E0E0E0',
                  marginTop: 20,
                  marginBottom: 10,
                }}
              />{' '}
              {/* ligne grise */}
            </View>
          ))
        ) : (
          <View>
            <Text style={styles.textTwo}>
              {
                translations.JsonActivityPages.JsonMyActivitiesScreen
                  .JsonPastActivityEmpty
              }
            </Text>
          </View>
        )}
      </Animated.ScrollView>
    </View>
  );
};

export default PastScreen;
