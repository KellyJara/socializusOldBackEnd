// 🇫🇷 Cette page permet à l'utilisateur de rejoindre ou quitter une activité en ligne, de voir les participants et de consulter les informations. Elle gère aussi l'état de chargement et la mise à jour des données via les services associés. (FrameFigma042)
// 🇬🇧 This page allows the user to join or leave an online activity, view participants, and check activity details. It also manages the loading state and updates data via the corresponding services. (FrameFigma042)

import React, {useState} from 'react';
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  Animated,
  Platform,
} from 'react-native';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';

// import components
import ActivityDetailsHeaderComponent from '../../../../components/ActivitySection/ActivityDetailsHeader/Code';
import ActivityDetailsAuthorComponent from '../../../../components/ActivitySection/ActivityDetailsAuthorOrganiser/Code';
import ActivityDetailsScrollBarParticipantsComponent from '../../../../components/ActivitySection/ActivityDetailsScrollBarParticipants/Code';
import ActivityDetailsButtonTopComponent from '../../../../components/ButtonSection/ActivityDetailsTopButton/Code';
import ActivityDetailsButtonsBottomComponent from '../../../../components/ButtonSection/ActivityDetailsBottomButton/Code';
import ActivityDetailsAddressBannerComponent from '../../../../components/BannerSection/ActivityDetailsAddressBanner/Code';
import ActivityDetailsDescriptionComponent from '../../../../components/ActivitySection/ActivityDetailsDescription/Code';

//import context

//import vectors
import Vectors from '../../../../constants/Vectors';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import ActivitiesSlice from '../../../../redux/Features/Activity/activitySlice';

import {ActivityServices} from '../../../../services/activities/ActivityServices';
import {userServices} from '../../../../services/user/UserServices';
import {ParticipantsServices} from '../../../../services/activities/ParticipantsServices';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';

// Import Styles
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

const ActivityDetailsOnlineScreen = () => {
  const {activityView} = useSelector((state: RootState) => state.activities);
  const {user} = useSelector((state: RootState) => state.user);
  const {translations} = useSelector((state: RootState) => state.language);
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  const setActivityView = (data: Activity) => {
    setIsLoading(true);
    dispatch(
      ActivitiesSlice.actions.setActivityView({
        ...data,
      }),
    );
    setIsLoading(false);
  };

  const joinActivity = async (activity: Activity, userId: string) => {
    const activityJoin = {
      ...activity,
      attendees: [...(activity?.social.attendees ?? []), userId],
    };
    const userJoin = {
      ...user,
      activities: user.activities
        ? [...user.activities, activity._id]
        : [activity._id],
      status: 'online',
    };
    try {
      await ActivityServices.updateActivity(activity._id, activityJoin);
      // await ActivityServices.joinActivity(activity._id, userId,  inWaitingList=false);
      await userServices.updateUser(user._id, userJoin);
      setActivityView({
        ...activity,
        attendees: [...(activity.social.attendees ?? []), user._id],
      }); // mets à jour le contexte
      if (activity.features.infoLine === '') {
        navigation.navigate('Address');
      } else {
        navigation.navigate('Online');
      }
    } catch (error) {
      console.log('Error joining activity', error);
    }
  };

  const leaveActivity = async (activity: Activity, userId: string) => {
    const ActivityLeave = {
      ...activity,
      attendees: activity?.social.attendees?.filter((id: string) => id !== userId),
    };
    const userLeave = {
      ...user,
      status: 'online',
      activities: user.media.activities
        ? user.media.activities.filter((id: string) => id !== activity._id)
        : [],
    };
    try {
      await ActivityServices.updateActivity(activity._id, ActivityLeave);
      // await ActivityServices.leaveActivity(activity._id, userId, inWaitingList=false);
      await userServices.updateUser(user._id, userLeave);
      navigation.navigate('Activities');
    } catch (error) {
      console.log('Error leaving activity', error);
    }
  };

  const handleParticipateAction = async (activity: Activity) => {
    try {
      if (ParticipantsServices.isUserParticipate(activity, user._id)) {
        await leaveActivity(activity, user._id);
        navigation.navigate('Activities');
      } else {
        await joinActivity(activity, user._id);
        setActivityView({
          ...activity,
          attendees: [...(activity?.social.attendees ?? []), user._id],
        }); // mets à jour le contexte
        if (activity.features.infoLine === '') {
          navigation.navigate('Address');
        } else {
          navigation.navigate('Online');
        }
      }
    } catch (error) {
      console.log('Error joining or leaving activity', error);
    }
  };

  return (
    <>
      {activityView === undefined || activityView === null || !activityView ? (
        <>
          <View style={styles.container}>
            <Text>
              {
                translations.JsonActivityPages.JsonActivityScreen
                  .JsonActivityDeleted
              }
            </Text>
            <Pressable onPress={() => navigation.navigate('Activities')}>
              <Text>
                {
                  translations.JsonActivityPages.JsonActivityScreen
                    .JsonViewAllActivities
                }
              </Text>
            </Pressable>
          </View>
        </>
      ) : (
        <>
          {isLoading ? (
            <ActivityIndicator />
          ) : (
            <>
              <Animated.ScrollView
                style={styles.container}
                showsVerticalScrollIndicator={false}>
                <View style={styles.top}>
                  <ActivityDetailsHeaderComponent />
                  <Vectors.GeneralColorsOnlineMeeting
                    width={450}
                    height={253}
                  />

                  <ActivityDetailsAddressBannerComponent
                    address={activityView.location.address}
                    postal={activityView.location.postalCode}
                    infoLine={activityView.infoLine}
                    participate={activityView.attendees?.includes(user._id)}
                  />

                  <ActivityDetailsAuthorComponent />
                  <ActivityDetailsScrollBarParticipantsComponent />
                  <View style={styles.OnlineOnlyBanner}>
                    <Text style={styles.onlineOnlyText}>
                      {
                        translations.JsonActivityPages.JsonMyActivitiesScreen
                          .JsonOnlineMeetingOnly
                      }
                    </Text>
                  </View>
                  <ActivityDetailsButtonTopComponent
                    cbParticipate={() => {
                      console.log('we are in trouble 3');
                      handleParticipateAction(activityView);
                    }}
                    cbLeave={() => console.log('Leave')}
                    cbInvite={() => console.log('Invite')}
                    id={user._id}
                    act={activityView}
                  />
                </View>
                <View style={styles.middle}>
                  <ActivityDetailsDescriptionComponent
                    aboutTitle={
                      translations.JsonActivityPages.JsonActivityScreen
                        .JsonActivityAddressScreen.JsonHowToFindUs
                    }
                    content={activityView.howToFind ?? ''}
                  />
                </View>
                <View style={styles.bottom}>
                  <View style={styles.containerButtonBottom}>
                    <ActivityDetailsButtonsBottomComponent id={user._id} />
                  </View>
                </View>
              </Animated.ScrollView>
            </>
          )}
        </>
      )}
    </>
  );
};

export default ActivityDetailsOnlineScreen;
