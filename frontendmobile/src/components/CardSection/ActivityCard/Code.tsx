// fr pour afficher des activités de manière attrayante et permettre aux utilisateurs d'interagir avec elles de manière intuitive(FrameFigma020)
// En To display activities in an attractive manner and allow users to interact with them intuitively.(FrameFigma020)
import React from 'react';
import {useState, useEffect} from 'react';
import {
  View,
  Text,
  Pressable,
  Image,
  Platform,
  ActivityIndicator,
} from 'react-native';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';

//import vectors (anciennement icons)
import {Vectors} from '../../../constants/Vectors';
import {activitiesIcon} from '../../../constants/VectorsOnOff/ActivityListIcon';

//import services
import {authorServices} from '../../../services/activities/auhorServices';
import {InterestedServices} from '../../../services/activities/InterestedServices';
import {ActivityServices} from '../../../services/activities/ActivityServices';
import {useDispatch, useSelector} from 'react-redux';
import ActivitiesSlice from '../../../redux/Features/Activity/activitySlice';
import {RootState} from '../../../redux/Store';
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import {User} from '../../../redux/Features/Users/userTypes';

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

interface ActivityCardProps {
  activity: Activity;
  userId: string;
}

const ActivityCard = ({activity, userId}: ActivityCardProps) => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const {translations} = useSelector((state: RootState) => state.language);

  const dispatch = useDispatch();
  const setAuthor = (data: User) => {
    dispatch(
      ActivitiesSlice.actions.setAuthor({
        ...data,
        _id: data._id,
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

  const setActivityTopicTitle = (data: string) => {
    dispatch(ActivitiesSlice.actions.setActivityTopicTitle(data));
  };

  const [isLiked] = useState<boolean>(false);
  // const [isUserParticpate, setIsUserParticpate] = useState<boolean>(false);
  const [authorDetails, setAuthorDetails] = useState<User | null>(null);


  const getActAuthor = async (authorID: string) => {
    try {
      const author = await authorServices.getAuthor(authorID);
      setAuthorDetails(author);
      return author;
    } catch (error) {
      console.log('Error from getActAuthor', error);
    }
  };

  const userStatus = {
    // Retourne boolean si l'utilisateur est participant ou dans la liste d'attente pour modifier le style de la carte
    participant:
      (activity?.social.attendees?.length
        ? activity.social.attendees.includes(userId)
        : false) ||
      (activity?.social.coOrganizers?.length
        ? activity.social.coOrganizers.includes(userId)
        : false),
    inWaitingList:
      (activity?.social.waitingList?.length
        ? activity.social.waitingList.includes(userId)
        : false) ||
      (activity?.social.coOrganizerRequests?.length
        ? activity.social.coOrganizerRequests.includes(userId)
        : false),
  };

  // logique des données contexts et navigation vers details de l activité
  async function displayActivityDetails(activityId: string) {
    const response = await ActivityServices.getActivity(activityId);
    const activity = response.data;
    await InterestedServices.addUserIdToInterestedArray(activity);
    setActivityView({...activity, isLiked: isLiked});
    if (authorDetails) {
      setAuthor(authorDetails);
    }
    const topicTitleKey = activitiesIcon[activity.topic]?.activityTitle;
    const translatedTopicTitle =
      translations.JsonActivityPages.JsonActivityScreen
        .JsonActivityParticipantsScreen[topicTitleKey] ||
      topicTitleKey ||
      'Activity';
    setActivityTopicTitle(translatedTopicTitle);
    navigation.navigate('Activity', {activityId: activity._id});
  }

  //Gestion de l'affichage de l'heure de l'activité
  const [formattedStartTime, setFormattedStartTime] = useState('');

  useEffect(() => {
    console.log('useEffectAuthor');
    getActAuthor(activity.basicInfo.author);
  }, []);

  useEffect(() => {
    if (activity.schedule.date) {
      // Convertir la chaîne de caractères en objet Date
      const dateObject = new Date(activity.schedule.date);

      // Vérifier si la conversion a réussi
      if (!isNaN(dateObject.getTime())) {
        const hours = dateObject.getUTCHours().toString().padStart(2, '0');
        const minutes = dateObject.getUTCMinutes().toString().padStart(2, '0');
        setFormattedStartTime(`${hours}:${minutes}`);
      } else {
        console.error('Date invalide');
      }
    }
    /* if (activity.endDate) {
      // Convertir la chaîne de caractères en objet Date
      const endDateObject = new Date(activity.endDate);

      // Vérifier si la conversion a réussi
      if (!isNaN(endDateObject.getTime())) {
        const hours = endDateObject.getUTCHours().toString().padStart(2, '0');
        const minutes = endDateObject.getUTCMinutes().toString().padStart(2, '0');
        setFormattedEndTime(`${hours}:${minutes}`);
      } else {
        console.error('Date invalide');
      }
    }*/
  }, [activity]);

  const isAuthorShadowBanned = authorDetails?.basicInfo.isShadowBanned ?? false;
  const isAuthor = activity.basicInfo.author === userId;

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
      location =
        translations.JsonActivityPages.JsonActivityScreen.JsonOnline ||
        'Online';
    } else if (postalCode.length > 0) {
      location = postalCode;
    }

    return location;
  };

  return (
    <>
      {authorDetails ? (
        <>
          <Pressable
            style={[
              styles.activityCard,
              isLiked && styles.activityCardLiked,
              userStatus.participant && styles.activityCardParticipant,
              userStatus.inWaitingList && styles.activityCardWaitingList,
              (activity.basicInfo.isShadowBanned || isAuthorShadowBanned) &&
                !isAuthor &&
                styles.shadowBannedCard,
            ]}
            onPress={() => displayActivityDetails(activity._id)}>
            <View style={styles.leftSide}>
              <View style={styles.activityImage}>
                <View style={styles.imageContainer}>
                  <Image
                    source={{
                      uri:
                        typeof activity.features.mainActivityImageUrl=== 'string'
                          ? activity.features.mainActivityImageUrl
                          : '',
                    }}
                    style={styles.activityImageOne}
                  />
                </View>
                <View
                  style={[
                    styles.userStatusTag,
                    userStatus.participant
                      ? styles.participant
                      : userStatus.inWaitingList
                      ? styles.waitingList
                      : styles.topic,
                  ]}>
                  <Text style={styles.text}>
                    {userStatus.participant
                      ? translations.JsonActivityPages.JsonActivityScreen
                          .JsonActivityParticipantsScreen.JsonAttendeeCard
                      : userStatus.inWaitingList
                      ? translations.JsonActivityPages.JsonActivityScreen
                          .JsonActivityParticipantsScreen.JsonWaitingList
                      : translations.JsonAllTopics[
                          activitiesIcon[activity.topic]?.activityTitle
                        ] || 'Activity'}
                  </Text>
                </View>
              </View>
              <View style={styles.componentHeart}>
                <Pressable onPress={() => console.log("liked")}>
                  {isLiked ? (
                    <Vectors.UsersInteractionColorsHeartRed />
                  ) : (
                    <Vectors.UsersInteractionBlackAndWhiteHeartGrey />
                  )}
                </Pressable>
              </View>
            </View>
            <View style={styles.rightSide}>
              <View style={styles.centerItemUp}>
                <View style={styles.activityTitleContainer}>
                  <Text
                    style={[
                      styles.activityTitle,
                      (activity.basicInfo.isShadowBanned || isAuthorShadowBanned) &&
                        !isAuthor &&
                        styles.shadowBannedText,
                    ]}>
                    {activity.basicInfo.title}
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
                <View style={styles.bottomItem}>
                  <View style={[styles.bottomItemCenter, {minWidth: 70}]}>
                    <View>
                      <Vectors.NavbarMembersBottom
                        style={styles.NotificationsVectors}
                      />
                    </View>
                    <Text style={styles.textParticipants}>
                      {`${activity.social.attendees?.length ?? 1}${
                        activity.restrictions.attendeeLimit === 1000000 ||
                        !activity.restrictions.attendeeLimit
                          ? ''
                          : '/' + activity.restrictions.attendeeLimit
                      }`}
                    </Text>
                  </View>
                  <View style={[styles.bottomItemCenter, {marginLeft: 20}]}>
                    <View style={{marginRight: 5, marginBottom: 5}}>
                      {getPins()}
                    </View>
                    <Text>{getLocationInfo()}</Text>
                  </View>
                </View>
                <View style={styles.timeContainer}>
                  <Text style={styles.activityTime}>{formattedStartTime}</Text>
                  {activity.schedule.endTime && (
                    <>
                      <Text style={styles.activityTime}> - </Text>
                      <Text style={styles.activityTime}>
                        {activity.schedule.endTime?.hour}:
                        {activity.schedule.endTime.minute > 9
                          ? activity.schedule.endTime?.minute
                          : '0' + activity.schedule.endTime?.minute}
                      </Text>
                    </>
                  )}
                </View>
              </View>
            </View>
          </Pressable>
        </>
      ) : (
        <ActivityIndicator size="large" color="#0000ff" />
      )}
    </>
  );
};

export default ActivityCard;
