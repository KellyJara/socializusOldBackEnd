// FR  rend l'écran des activités pour un profil utilisateur.
// EN  renders the activities screen for a user profile
import React, {useMemo} from 'react';
import {View, Text, useWindowDimensions} from 'react-native';
// import NextActivitiesBoard from './NextActivitiesBoard/Code';
import LastActionBoard from './LastActionBoard/Code';
import {activitiesIcon} from '../../../../constants/VectorsOnOff/ActivityListIcon';
import {User} from '../../../../redux/Features/Users/userTypes';
import ProfilActivitiesBanner from '../../../../components/BannerSection/ProfilActivitiesBanner/Code';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';
// Import Styles
import StylesDesktop from './Styles/StyleDesktop';
import StylesMobile from './Styles/StyleMobile';

interface ActivityIcon {
  id: number;
  activityIconOn: React.ReactNode;
}

interface MyProfileActivitiesScreenProps {
  profileOwner: User;
  users: User[];
  userActivities: Activity[];
}

const getStyles = (isMobile: boolean) => {
  return isMobile ? StylesMobile : StylesDesktop;
};

const MyProfileActivitiesScreen = ({profileOwner, users, userActivities}: MyProfileActivitiesScreenProps) => {
  const {width} = useWindowDimensions();
  const isMobile = width <= 768;
  const styles = getStyles(isMobile);
  const {translations} = useSelector((state: RootState) => state.language);

  const memoizedData = useMemo(() => {
    const now = new Date();
    const upcomingActivities = userActivities.filter(activity => {
      const timeElapsed = new Date(activity.schedule.date);
      return timeElapsed.getDate() > now.getDate();
    });

    const pastActivities = userActivities.filter(activity => {
      const timeElapsed = new Date(activity.schedule.date);
      return timeElapsed.getDate() <= now.getDate();
    });

    const userActivityVectors = activitiesIcon.filter((icon: ActivityIcon) => userActivities.some(activity => activity.features.topic === icon.id - 1));

    const iconCounts = userActivities.reduce<Record<number, number>>((acc, activity) => {
      acc[activity.features.topic + 1] = (acc[activity.features.topic + 1] || 0) + 1;
      return acc;
    }, {});

    return {upcomingActivities, pastActivities, userActivityVectors, iconCounts};
  }, [userActivities]);

  const {upcomingActivities, pastActivities, userActivityVectors, iconCounts} = memoizedData;
  const userName = profileOwner?.basicInfo.pseudo || 'unknown';

  return (
    <View style={styles.container}>
      <View style={styles.tabsContainer}>
        {upcomingActivities.length > 0 ? (
          <View>
            <ProfilActivitiesBanner
              Json={
                translations.JsonProfilePages.JsonMyProfileScreen.JsonNextJsonNoUpcomingActivities + " " +
                Math.min(5, upcomingActivities.length) + " " +
                translations.JsonProfilePages.JsonMyProfileScreen.JsonActivitiesParticipation + " " +
                userName
              }
            />
            <LastActionBoard users={users} userActivities={upcomingActivities} />
          </View>
        ) : (
          <Text>{userName + translations.JsonProfilePages.JsonMyProfileScreen.JsonNoUpcomingActivities}</Text>
        )}

        {pastActivities.length > 0 ? (
          <View>
            <ProfilActivitiesBanner Json={`${translations.JsonProfilePages.JsonMyProfileScreen.JsonLastAction} ${userName}`}/>
            <LastActionBoard users={users} userActivities={pastActivities} />
          </View>
        ) : (
          <Text>{userName + translations.JsonProfilePages.JsonMyProfileScreen.JsonDoesntParticipate}</Text>
        )}
      </View>
      <View style={styles.greyBar}>
        <Text style={styles.greyBarText}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonActivitiesDone} :</Text>
      </View>
      <View style={styles.bottomVectors}>
        {userActivityVectors.map((icon: ActivityIcon) => (
          <View key={icon.id}>
            {icon.activityIconOn}
            <View style={styles.notifCount}>
              <Text>{iconCounts[icon.id]}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default MyProfileActivitiesScreen;
