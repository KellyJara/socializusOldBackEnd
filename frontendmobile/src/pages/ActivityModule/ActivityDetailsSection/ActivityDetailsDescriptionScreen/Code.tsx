// 🇫🇷 Cette page affiche les détails d'une activité, permet à l'utilisateur de participer ou de rejoindre la liste d'attente, et d'interagir avec les autres participants. (FrameFigma041) (FrameFigma042)
// 🇬🇧 This page displays details about an activity, allows the user to participate or join the waiting list, and interact with other participants. (FrameFigma041) (FrameFigma042)

import React, {useState, useEffect} from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
  useRoute,
  useFocusEffect,
} from '@react-navigation/native';

// Import Contexts

// Import functions utils
import activityParticpate from '../../../../services/activities/ActivityParticpate';
import deleteActivityParticipate from '../../../../services/activities/ActivityParticpate';

// import services
import {ParticipantsServices} from '../../../../services/activities/ParticipantsServices';
import {ActivityServices} from '../../../../services/activities/ActivityServices';

// Import Components
import ActivityDetailsHeaderComponent from '../../../../components/ActivitySection/ActivityDetailsHeader/Code';
import ActivityDetailsAuthorComponent from '../../../../components/ActivitySection/ActivityDetailsAuthorOrganiser/Code';
import ActivityDetailsButtonTopComponent from '../../../../components/ButtonSection/ActivityDetailsTopButton/Code';
import ActivityDetailsScrollBarParticipantsComponent from '../../../../components/ActivitySection/ActivityDetailsScrollBarParticipants/Code';
import ActivityDetailsDescriptionComponent from '../../../../components/ActivitySection/ActivityDetailsDescription/Code';
import ActivityDetailsButtonsBottomComponent from '../../../../components/ButtonSection/ActivityDetailsBottomButton/Code';
import MetroOrPostalDisplayComponent from '../../../../components/ActivitySection/ActivityDetailsMetroOrPostalDisplay/Code';

// Import Modals
import MyModal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';
import ActivityWaitingListModal from '../../../../components/ModalPopUpModule/ModalSection/ActivityJoinWaitingListModal/Code';

// import Vectors
import Vectors from '../../../../constants/Vectors';
import {userServices} from '../../../../services/user/UserServices';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import ActivitiesSlice from '../../../../redux/Features/Activity/activitySlice';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';
import {User} from '../../../../redux/Features/Users/userTypes';
import {useActivityUpdate} from '../../../../contexts/ActivityUpdateContext';

import {updateUserPointsActivity} from '../../../../services/user/UserServices';

import {CompleteProfileScreen} from '../../../../components/ModalPopUpModule/AddFriendPopUpSection/CompleteProfileToChatScreen/Code';
import SuccesModal from '../../../../components/ModalPopUpModule/ModalSection/SuccesModal/Code';
import AsyncStorage from '@react-native-async-storage/async-storage';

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

const ActivityDetailsDescriptionScreen = () => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const {translations} = useSelector((state: RootState) => state.language);
  const [activity, setActivity] = useState<Activity | null>(null);
  const {activityView} = useSelector((state: RootState) => state.activities);
  const {user} = useSelector((state: RootState) => state.user);
  const [isLiked, setIsLiked] = useState(false);
  const dispatch = useDispatch();
  const {width} = useWindowDimensions();
  const isSmallPhone = width < 400;
  const t = translations.JsonDrawerNavMenu;
  const setActivityView = (data: Activity) => {
    dispatch(
      ActivitiesSlice.actions.setActivityView({
        ...data,
      }),
    );
  };

  const setActivityViewClone = (data: Activity) => {
    // Clonage profond pour forcer le changement
    const clonedData = JSON.parse(JSON.stringify(data));

    dispatch(ActivitiesSlice.actions.setActivityView(clonedData));
  };

  const [modalWaitingListVisible, setModalWaitingListVisible] = useState(false);
  const toggleCompleteModal = () => setShowCompleteModal(!showCompleteModal);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [showSuccesModal, setShowSuccesModal] = useState(false);
  const route = useRoute();
  const {showErrorInHeader} = route.params as {
    showErrorInHeader: (_message: string) => void;
  };
  const [activities, setActivities] = useState<Activity[]>([]);
  const [activitiesLoading, setActivitiesLoading] = useState<boolean>(true);
  const [activityCount, setActivityCount] = useState(0);
  const [userUpdate, setUserUpdate] = useState<User>();
  const {newActivity, setNewActivity} = useActivityUpdate();

  const fetchActivities = async () => {
    try {
      const currentUserId = user?._id;
      if (!currentUserId) {
        console.error('User ID is null or undefined.');
        return;
      }

      const isAdmin =
        user.basicInfo.roleApp === 'admin' || user.basicInfo.roleApp === 'moderatorUser';
      const activityData = await ActivityServices.getActivities(
        currentUserId,
        isAdmin,
      );
      if (!activityData) return;

      const upcoming = activityData.userAttendedActivities.filter(
        (activity: Activity) => new Date(activity.schedule.date) >= new Date(),
      );

      setActivities(upcoming);
    } catch (error) {
      if (
        error instanceof TypeError &&
        error.message === 'Network request failed'
      ) {
        console.error('Network request failed:', error);
      } else {
        console.error('Error fetching activities:', error);
      }
    } finally {
      setActivitiesLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  useEffect(() => {
    setActivityCount(user.activities?.length ?? 0);
  }, [activity?._id]);

  useEffect(() => {
    if (newActivity) setActivityView(newActivity);
    fetchActivities();
  }, [newActivity]);

  const [_isAdded, setIsAdded] = useState(false);

  // 🇫🇷 Permet de vérifier si l'utilisateur a rempli la section « À propos de moi » dans l'écran de modification du profil.
  // 🇬🇧 Used to check if the user has completed the "About Me" section in the profile editing screen.
  useFocusEffect(
    React.useCallback(() => {
      const checkIsAdded = async () => {
        try {
          const value = await AsyncStorage.getItem('isAdded');
          if (value === 'true') {
            setShowSuccesModal(true);
          }
        } catch (error) {
          console.error('Error reading isAdded from AsyncStorage:', error);
        }
      };

      checkIsAdded();
    }, []),
  );

  // 🇫🇷 Récupération des activitées de l'utilisateur (qui ne sont pas passé) pour ensuite voir si il y'a des conflits avec la nouvelle activité
  const userActivities = activities
    .map(event => {
      const date = new Date(event.schedule.date);
      const startTime = event.schedule.startTime || {hour: null, minute: null};
      const endTime = event.schedule.endTime || {hour: null, minute: null};
      // 🇫🇷 On ne récupére que les données dont on a besoin
      return {
        date: date,
        startTime: startTime,
        endTime: endTime,
      };
    })
    .filter(activity => activity.date >= new Date()); // le filtre qui permet d'exclure les activitées passé

  // 🇫🇷 Fonction qui vérifie que la date et l'horaire saisie n'entre pas en conflit avec les autres activité de l'utilisateur
  const valideDate = () => {
    let nbconflit = 0;

    userActivities.forEach(a => {
      // 🇫🇷 On ajoute 1 jour à l'activité pour voir si elle se passe 1 jour avant
      const previousDay = new Date(a.date);
      previousDay.setDate(previousDay.getDate() + 1);

      // 🇫🇷 On enlève 1 jour à l'activité pour voir si elle se passe 1 jour après
      const nextDay = new Date(a.date);
      nextDay.setDate(nextDay.getDate() - 1);

      // 🇫🇷 Convertion en minutes toutes les horaires pour facilité les calculs
      let newStartTimeInMinutes =
        activityView.startTime.hour * 60 + activityView.startTime.minute;
      let newEndTimeInMinutes = activityView.endTime // 🇫🇷 si l'activité qu'on est entrain de rejoindre n'a pas heure de fin on prend l'heure de début + une marche de 30min
        ? activityView.endTime.hour * 60 + activityView.endTime.minute
        : newStartTimeInMinutes + 30;

      if (newStartTimeInMinutes > newEndTimeInMinutes) {
        // 🇫🇷 Si l'heure de début est supérieur à celle de fin cela veut dire que la fin est le lendemain
        newEndTimeInMinutes += 24 * 60;
      }

      let oldStartTimeInMinutes = a.startTime.hour * 60 + a.startTime.minute;
      let oldEndTimeInMinutes =
        a.endTime.hour !== null && a.endTime.minute !== null // 🇫🇷 si l'activité n'a pas heure de fin on prend l'heure de début + une marche de 30min
          ? a.endTime.hour * 60 + a.endTime.minute
          : oldStartTimeInMinutes + 30;

      if (oldStartTimeInMinutes > oldEndTimeInMinutes) {
        // 🇫🇷 Si l'heure de début est supérieur à celle de fin cela veut dire que la fin est le lendemain
        oldEndTimeInMinutes += 24 * 60;
      }

      // 🇫🇷 si les activitées se passent le même jour
      if (
        activityView.date.slice(0, 10) === a.date.toISOString().slice(0, 10)
      ) {
        // 🇫🇷 Vérifiaction des conflits horaires
        if (newStartTimeInMinutes > oldStartTimeInMinutes) {
          // 🇫🇷 si l'activité qu'on est entrain de rejoindre commence après l'ancienne activité
          nbconflit +=
            newStartTimeInMinutes - oldEndTimeInMinutes >= 60 ? 0 : 1; // 🇫🇷 on vérifie un écart d'au moins 1h en partant de la fin de l'activité
        } else {
          nbconflit +=
            oldStartTimeInMinutes - newEndTimeInMinutes >= 60 ? 0 : 1; // 🇫🇷 on vérifie un écart d'au moins 1h en partant de la fin de l'activité
        }
      } else if (
        activityView.date.slice(0, 10) ===
        previousDay.toISOString().slice(0, 10)
      ) {
        newStartTimeInMinutes += 60 * 24; // 🇫🇷 On rajoute le jour d'écart
        nbconflit += newStartTimeInMinutes - oldEndTimeInMinutes >= 60 ? 0 : 1; // 🇫🇷 on vérifie un écart d'au moins 1h en partant de la fin de l'activité
      } else if (
        activityView.date.slice(0, 10) === nextDay.toISOString().slice(0, 10)
      ) {
        oldStartTimeInMinutes += 60 * 24; // 🇫🇷 On rajoute le jour d'écart
        nbconflit += oldStartTimeInMinutes - newEndTimeInMinutes >= 60 ? 0 : 1; // 🇫🇷 on vérifie un écart d'au moins 1h en partant de la fin de l'activité
      }
    });

    return nbconflit === 0;
  };

  const validateContition = () => {
    if (activitiesLoading) {
      return false;
    } else if (activityView.attendees?.includes(user._id) || valideDate()) {
      return true;
    }
    showErrorInHeader(
      translations.JsonActivityPages.JsonActivityManagement
        .JsonMainInformationScreen.JsonConflictOfActivityErrorMessage,
    );
    return false;
  };
  // 🇫🇷 Méthode pour faire participer un utilisateur à une activité, mettre à jour ses points et lui demander de compléter son profil si nécessaire.
  // 🇬🇧 Method to register a user’s participation in an activity, update their points,and prompt them to complete their profile if required.

  const handleParticipate = async (
    activityView: Activity,
    setActivityView: React.Dispatch<React.SetStateAction<Activity | null>>,
    navigation: NavigationProp<ParamListBase>,
    modalWaitingListVisible: boolean,
    setModalWaitingListVisible: React.Dispatch<React.SetStateAction<boolean>>,
  ) => {
    try {
      const value = await AsyncStorage.getItem('isAdded');
      if (value === 'true') {
        setIsAdded(true);
        await AsyncStorage.setItem('isAdded', 'false');
      }
      const userFetch = await userServices.getUserById(user._id);
      if (!userFetch) throw new Error('User not found');

      setUserUpdate(userFetch);
      const activityLen = userFetch.activities?.length ?? 0;
      setActivityCount(activityLen);

      if (activityLen === 4 && !userFetch.dateOfBirth) {
        toggleCompleteModal();
        return;
      }

      if (
        value !== 'true' &&
        (activityLen === 9 || activityLen === 14 || activityLen === 19)
      ) {
        await AsyncStorage.setItem(
          'action',
          JSON.stringify('participateActivity'),
        );
        await AsyncStorage.setItem(
          'activityId',
          JSON.stringify(activityView?._id),
        );
        toggleCompleteModal();
        return;
      }

      await activityParticpate(
        activityView,
        setActivityView,
        navigation,
        userFetch,
        setModalWaitingListVisible,
      );

      const activityResponse = await ActivityServices.getActivity(
        activityView._id,
      );
      const updatedActivity = activityResponse.data;

      console.log('Updated activity:', updatedActivity);
      setNewActivity(updatedActivity);
      setActivity(updatedActivity);
      setActivityView(updatedActivity);

      if (!updatedActivity.attendeesValidation) {
        await updateUserPointsActivity(user._id, 'Add');
      }
    } catch (error) {
      console.error('Error participating in activity:', error);
    }
  };

  // 🇫🇷 Méthode pour faire quitter un utilisateur à une activité et mettre à jour ses points.
  // 🇬🇧 Method to make a user leave an activity and update their points.
  const handleDeleteParticipate = async (
    activityView: Activity,
    setActivityView: React.Dispatch<React.SetStateAction<Activity | null>>,
    navigation: NavigationProp<ParamListBase>,
  ) => {
    try {
      const activityCopie = activityView;
      const userFetch = await userServices.getUserById(user._id);
      if (userFetch) {
        await deleteActivityParticipate(
          activityView,
          setActivityView,
          navigation,
          userFetch,
          setModalWaitingListVisible,
        );
      }

      const activity = await ActivityServices.getActivity(activityView._id);
      const activityData = activity.data;

      if (activityData) {
        if (activityCopie.social.coOrganizers?.includes(user._id)) {
          await updateUserPointsActivity(user._id, 'DeleteCoOrga');
        } else {
          await updateUserPointsActivity(user._id, 'Delete');
        }
      }
      setNewActivity({...activityData});
    } catch (error) {
      console.error('Error participating in activity:', error);
    }
  };

  const action = async (
    activityView: Activity,
    setActivityView: React.Dispatch<React.SetStateAction<Activity | null>>,
    user: User,
    setModalWaitingListVisible: React.Dispatch<React.SetStateAction<boolean>>,
  ) => {
    if (!ParticipantsServices.isUserInWaitingList(activityView, user._id)) {
      await ParticipantsServices.joinWaitingList(
        activityView,
        user._id,
        setActivityView,
        setModalWaitingListVisible,
      );
      setModalWaitingListVisible(false);
      const activityResponse = await ActivityServices.getActivity(
        activityView._id,
      );
      const updatedActivity = activityResponse.data;
      setActivityViewClone(updatedActivity);
      return;
    } else {
      await ParticipantsServices.leaveWaitingList(
        activityView,
        user._id,
        setActivityView,
        setModalWaitingListVisible,
      );
      setModalWaitingListVisible(false);
      const activityResponse = await ActivityServices.getActivity(
        activityView._id,
      );
      const updatedActivity = activityResponse.data;
      setActivityViewClone(updatedActivity);
      return;
    }
  };

  const actionLike = async (_activityView: Activity) => {
    setIsLiked(!isLiked);
  };

  return (
    <>
      {!activityView ? (
        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}>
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
        </ScrollView>
      ) : (
        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}>
          <MyModal
            modalVisible={modalWaitingListVisible}
            onClose={() => setModalWaitingListVisible(false)}
            w={400}>
            <ActivityWaitingListModal
              action={() =>
                validateContition()
                  ? action(
                      activityView,
                      () => setActivityView,
                      user,
                      setModalWaitingListVisible,
                    )
                  : null
              }
              setModalVisible={setModalWaitingListVisible}
              activity={activityView}
              user={user}
            />
          </MyModal>

          <View style={styles.top}>
            <ActivityDetailsHeaderComponent />
            {activityView.activityImage && (
              <Image
                source={{uri: activityView.activityImage.toString()}}
                style={styles.image}
              />
            )}

            <Pressable
              style={styles.heart}
              onPress={() => actionLike(activityView)}
              disabled={activityView.disabledLike}>
              {isLiked ? (
                <Vectors.UsersInteractionColorsHeartRed
                  width={32}
                  height={32}
                />
              ) : (
                <Vectors.UsersInteractionBlackAndWhiteHeartGrey
                  width={32}
                  height={32}
                />
              )}
            </Pressable>

            <ActivityDetailsAuthorComponent />
            <ActivityDetailsScrollBarParticipantsComponent />
            {!!activityView.metroStation ||
            !!activityView.location?.postalCode ? (
              <MetroOrPostalDisplayComponent
                postal={activityView.location?.postalCode ?? ''}
                metroStation={activityView.metroStation ?? ''}
              />
            ) : null}
            <ActivityDetailsButtonTopComponent
              act={activityView}
              id={user._id}
              cbParticipate={() => {
                handleParticipate(
                  activityView,
                  () => setActivityView,
                  navigation,
                  modalWaitingListVisible,
                  setModalWaitingListVisible,
                );
              }}
              cbLeave={() => setModalWaitingListVisible(true)}
              cbInvite={() =>
                navigation.navigate(t.JsonInviteFriends, {userId: user?._id})
              }
              disabled={activityView.isPassed}
              cbDeleteParticipate={() => {
                handleDeleteParticipate(
                  activityView,
                  () => setActivityView,
                  navigation,
                );
              }}
            />
          </View>
          <View style={[styles.middle, {marginBottom: isSmallPhone ? 24 : 36}]}>
            <ActivityDetailsDescriptionComponent
              aboutTitle={
                translations.JsonActivityPages.JsonActivityScreen
                  .JsonActivityDescriptionScreen.JsonAboutEvent
              }
              content={activityView.description || ''}
            />
          </View>
          {/* </ScrollView> */}
          <View style={styles.bottom}>
            <ActivityDetailsButtonsBottomComponent
              id={user._id}
              disabled={activityView.isPassed}
            />
          </View>
        </ScrollView>
      )}
      {/* 🇫🇷 Ce modal s'affiche si l'utilisateur participe à sa 5ᵉ activité sans date de naissance (profil secret),ou à sa 10ᵉ, 15ᵉ ou 20ᵉ activité pour compléter la section « À propos de moi ». */}
      {/* 🇬🇧 This modal appears if the user joins their 5th activity without a date of birth (secret profile),or at their 10th, 15th, or 20th activity to complete the "About Me" section. */}
      <CompleteProfileScreen
        onClose={toggleCompleteModal}
        isVisible={showCompleteModal}
        userFriendId={user._id}
        action="participateActivity"
        activityId={activityView?._id}
        dateOfBirth={
          (userUpdate?.activities?.length ?? 0) === 4 &&
          !userUpdate?.profile.dateOfBirth
        }
        moreAboutYou={
          activityCount === 9 || activityCount === 14 || activityCount === 19
        }
      />

      {/* 🇫🇷 Ce modal sert à notifier l'utilisateur que la mise à jour de son profil a été effectuée avec succès.
                  🇬🇧 This modal is used to notify the user that their profile has been successfully updated. */}
      <SuccesModal
        modalVisible={showSuccesModal}
        setModalVisible={setShowSuccesModal}
        message={
          translations.JsonActivityPages.JsonActivityManagement
            .JsonMainInformationScreen.JsonUpdateDone
        }
      />
    </>
  );
};

export default ActivityDetailsDescriptionScreen;
