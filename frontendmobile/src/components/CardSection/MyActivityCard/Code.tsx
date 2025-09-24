// 🇫🇷 Carte affichant les détails d'une activité et gérant le statut utilisateur. (FrameFigma041)
// 🇬🇧 Card displaying activity details and managing user status. (FrameFigma041)

import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Pressable,
  Image,
  Platform,
  useWindowDimensions,
} from 'react-native';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { hostname } from '../../../../hostName/hostName';
import {Vectors} from '../../../constants/Vectors';
import {activitiesIcon} from '../../../constants/VectorsOnOff/ActivityListIcon';

//import services
import {authorServices} from '../../../services/activities/auhorServices';
import {ActivityServices} from '../../../services/activities/ActivityServices';
import {RootState} from '../../../redux/Store';
import {useDispatch, useSelector} from 'react-redux';
import ActivitiesSlice from '../../../redux/Features/Activity/activitySlice';
import {User} from '../../../redux/Features/Users/userTypes';
import {Activity} from '../../../redux/Features/Activity/activityTypes';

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

const MyActivityCard = ({
  activity,
  userId,
}: {
  activity: Activity;
  userId: string;
}) => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const [liked] = useState(false);
  const [authorDetails, setAuthorDetails] = useState<User | null>(null);
  const {translations} = useSelector((state: RootState) => state.language);
  const dispatch = useDispatch();
  const {width} = useWindowDimensions();
  const isSmallPhone = width < 400;

  const setAuthor = (data: User) => {
    dispatch(
      ActivitiesSlice.actions.setAuthor({
        ...data,
      }),
    );
  };
  const setActivityView = (data: Activity) => {
    dispatch(
      ActivitiesSlice.actions.setActivityView({
        ...data,
      }),
    );
  };

  const getActAuthor = async (authorID: string) => {
    try {
      const author = await authorServices.getAuthor(authorID);
      setAuthorDetails(author);
    } catch (error) {
      console.error(
        "Erreur lors de la récupération de l'auteur de l'activité:",
        error,
      );
    }
  };

  useEffect(() => {
    getActAuthor(activity.basicInfo.author);
    return () => {
      setAuthorDetails(null);
    };
  }, [activity.basicInfo.author]);

  const userStatus = {
    participant: activity?.social.attendees?.length
      ? activity.social.attendees.includes(userId)
      : false,
    inWaitingList: activity?.social.waitingList?.length
      ? activity.social.waitingList.includes(userId)
      : false,
  };

  const displayActivityDetails = async () => {
    if (authorDetails !== null) {
      setAuthor(authorDetails);
    }
    const response = await ActivityServices.getActivity(activity._id);
    const act = response.data;
    if (new Date(activity.schedule.date).getTime() > new Date().getTime()) setActivityView(activity);
    else setActivityView({...act, isPassed: true, disabledLike: true});
    navigation.navigate('Activity', {activityId: activity._id});
  };

  const formatString = (inputString: string, maxCharactersPerLine = 64) => {
    // Éliminer les retours à la ligne et les espaces en début et fin de chaîne
    const trimmedString = inputString.trim().replace(/\n/g, '');

    // Vérifier si la chaîne est plus longue que la limite par ligne
    if (trimmedString.length > maxCharactersPerLine) {
      // Tronquer la chaîne après 62 caractères et ajouter ".."
      return trimmedString.slice(0, maxCharactersPerLine - 2) + '..';
    } else {
      return trimmedString;
    }
  };

  const getPins = () => {
    return activity.features.infoLine ? (
      <Vectors.GeneralColorsLinkChain style={styles.NotificationsVectors} />
    ) : activity.location.metroStation ? (
      <Vectors.Metro style={styles.NotificationsVectors} />
    ) : (
      <Vectors.PinGoogleMaps style={styles.NotificationsVectors} />
    );
  };

  const getLocationInfo = (): string => {
    const postalCode: string = activity.location?.postalCode ?? '';
    let location = '';

    if (activity.features.infoLine) {
      location = 'Online';
    } else if (postalCode.length > 0) {
      location = postalCode;
    }

    return location;
  };

  return (
    <Pressable
      style={[
        styles.activityCard,
        liked && styles.activityCardLiked,
        userStatus.participant && styles.activityCardParticipant,
        userStatus.inWaitingList && styles.activityCardWaitingList,
      ]}
      onPress={displayActivityDetails}>
      <View style={styles.rightSide}>
        <View style={styles.iconContainer}>
          <View style={styles.circle}>
            <Text
              style={[
                styles.circleText,
                {fontSize: (activity?.restrictions.price ?? 0) > 0 ? 10 : 4},
              ]}>
              {(activity?.restrictions.price ?? 0) > 0 ? '$' : 'GRATUIT'}
            </Text>
          </View>
        </View>
        <View style={styles.centerItemUp}>
          <View style={styles.activityTitleContainer}>
            <Text style={styles.activityTitle}>
              ★ {formatString(activity.basicInfo.title)} ★
            </Text>
          </View>
          <View style={styles.authorImageView}>
            {authorDetails ? (
              <Image
                source={{uri: authorDetails.profile.mainProfileImageUrl}}
                style={styles.authorImage}
              />
            ) : null}
          </View>
        </View>
        <View style={styles.centerItem}>
          <View style={styles.userStatusTagContainer}>
            <View
              style={[
                styles.userStatusTag,
                userStatus.participant
                  ? styles.userStatusTagParticipant
                  : userStatus.inWaitingList
                  ? styles.userStatusTagWaitingList
                  : styles.userStatusTagTopic,
              ]}>
              <Text style={styles.userStatusTagText}>
                {userStatus.participant
                  ? translations.JsonActivityPages.JsonActivityScreen
                      .JsonActivityParticipantsScreen.JsonAttendeeCard
                  : userStatus.inWaitingList
                  ? translations.JsonActivityPages.JsonActivityScreen
                      .JsonActivityParticipantsScreen.JsonWaitingList
                  : activitiesIcon[activity.features.topic]?.activityTitle ||
                    translations.JsonActivityPages.JsonActivityScreen
                      .JsonActivityParticipantsScreen.JsonTitleActivity}
              </Text>
            </View>
          </View>
          <View style={styles.bottomItem}>
            <View style={[styles.bottomItemCenter, {minWidth: 70}]}>
              <View>
                <Vectors.NavbarMembersBottom
                  style={styles.NotificationsVectors}
                />
              </View>
              <Text style={styles.textParticipants}>
                {activity.restrictions.attendeeLimit != null
                  ? activity.restrictions.attendeeLimit === 1000000
                    ? activity.social.attendees?.length ?? 0
                    : `${activity.social.attendees?.length ?? 0}/${
                        activity.restrictions.attendeeLimit
                      }`
                  : activity.social.attendees?.length ?? 0}
                {/* {activity.attendeeLimit === 1000000 ? activity.attendees.length : `${activity.attendees.length}/${activity.attendeeLimit}`} */}
              </Text>
            </View>
            <View
              style={[
                styles.bottomItemCenter,
                {marginLeft: isSmallPhone ? 5 : 10},
              ]}>
              <View
                style={{
                  marginRight: isSmallPhone ? 2 : 5,
                  marginBottom: isSmallPhone ? 3 : 5,
                }}>
                {getPins()}
              </View>
              <Text
                style={{
                  fontSize: isSmallPhone ? 12 : 13,
                  marginRight: 10,
                  marginLeft: 5,
                }}>
                {getLocationInfo()}
              </Text>
            </View>
          </View>
          <View style={styles.timeContainer}>
            <Text style={styles.activityTime}>
              {activity.schedule.startTime?.hour}:
              {activity.schedule.startTime.minute > 9
                ? activity.schedule.startTime?.minute
                : `0${activity.schedule.startTime?.minute}`}
            </Text>
            {activity.schedule.endTime && (
              <>
                <Text style={styles.activityTime}> - </Text>
                <Text style={styles.activityTime}>
                  {activity.schedule.endTime?.hour}:
                  {activity.schedule.endTime.minute > 9
                    ? activity.schedule.endTime?.minute
                    : `0${activity.schedule.endTime?.minute}`}
                </Text>
              </>
            )}
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default MyActivityCard;
