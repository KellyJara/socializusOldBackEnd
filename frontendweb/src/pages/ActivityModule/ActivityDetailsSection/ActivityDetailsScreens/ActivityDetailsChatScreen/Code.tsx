// 🇫🇷 Cette page affiche des details sur une activité pouvoir participer ou partager (FrameFigma041)
// 🇬🇧 This page displays details about an activity able to participate or share it(FrameFigma041)

import React, {useState} from 'react';
import {View, Text, Pressable, useWindowDimensions} from 'react-native';
import {NavigationProp, ParamListBase, useNavigation, useRoute} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Import Components
import ActivityDetailsAuthorStaticComponent from '../../../../../components/ActivitySection/ActivityDetailsAuthorOrganiser/Code';
import ActivityDetailsButtonTopStaticComponent from '../../../../../components/ButtonSection/ActivityDetailsTopButton/Code';
import ActivityDetailsButtonsButtonComponent from '../../../../../components/ButtonSection/ActivityDetailsBottomButton/Code';
import SeeMoreButton from '../../../../../components/ButtonSection/SeeMoreButton/Code';
import Message from '../../../../../components/MessageSection/MessageBuddle/Code';
import ParticipateUnsubscribeInviteButton from '../../../../../components/ButtonSection/ActivityParticipateButton/Code';

import {ParticipantsServices} from '../../../../../services/activities/ParticipantsServices';
import activityParticpate from '../../../../../services/activities/ActivityParticpate';
import {ActivityServices} from '../../../../../services/activities/ActivityServices';
import {userServices, updateUserPointsActivity} from '../../../../../services/user/UserServices';

import {User} from '../../../../../redux/Features/Users/userTypes';
import {Activity} from '../../../../../redux/Features/Activity/activityTypes';
import MyModal from '../../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';
import ChatModal from '../../../../../components/ModalPopUpModule/ModalSection/ChatModal/Code';
import ActivityAddressModal from '../../../../../components/ModalPopUpModule/ModalSection/ActivityAdressModal/Code';
import ActivityJoinWaitingListModal from '../../../../../components/ModalPopUpModule/ModalSection/ActivityJoinWaitingListModal/Code';

// Import Contexts
import {useActivityModal} from '../../../../../contexts/ActivityModalContext';
import {useActivityUpdate} from '../../../../../contexts/ActivityUpdateContext';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../../../redux/Store';
import ActivitiesSlice from '../../../../../redux/Features/Activity/activitySlice';

// Import Styles
import styles from './Styles/Web';
import stylesDesktop from '../../ActivityDetailsResponsive/StyleDesktop';

const ActivityDetailsChatScreen = () => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const {translations} = useSelector((state: RootState) => state.language);
  const {activityView} = useSelector((state: RootState) => state.activities);
  const {user, users} = useSelector((state: RootState) => state.user);
  const participants = ParticipantsServices.getParticipants(activityView, users);
  const [_userUpdate, setUserUpdate] = useState<User>();
  const [modalWaitingListVisible, setModalWaitingListVisible] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [_activityCount, setActivityCount] = useState(0);
  const {activityModalOpen, setActivityModalOpen} = useActivityModal();
  const [activities, _setActivities] = useState<Activity[]>([]);
  const route = useRoute();
  const [activitiesLoading, _setActivitiesLoading] = useState<boolean>(true);
  const {showErrorInHeader} = route.params as {showErrorInHeader: (_message: string) => void};
  const toggleCompleteModal = () => setShowCompleteModal(!showCompleteModal);
  const [_isAdded, setIsAdded] = useState(false);
  const {setNewActivity} = useActivityUpdate();
  const dispatch = useDispatch();

  const setActivityView = (data: Activity) => {
    dispatch(
      ActivitiesSlice.actions.setActivityView({
        ...data,
      }),
    );
  };

  // const [isLogged, setIsLogged] = useState(false);

  //TODO: Implementer les fonctions, variables et objets suivant qui étaient en "undefined".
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

      // Fr Afficher un modal de profil si 'À propos de moi', langue parlée ou centres d’intérêt sont vides après la 9e, 14e ou 19e activité
      // 🇬🇧 Show profile completion modal if 'About Me', spoken language, or interests are missing after the 9th, 14th, or 19th activity.
      if (value !== 'true' && (activityLen === 9 || activityLen === 14 || activityLen === 19)) {
        if (
          !userFetch.activitiesTopic ||
          userFetch.activitiesTopic.length === 0 ||
          !userFetch.spokenLanguage ||
          userFetch.spokenLanguage.length === 0 ||
          !userFetch.about
        ) {
          await AsyncStorage.setItem('action', JSON.stringify('participateActivity'));
          await AsyncStorage.setItem('activityId', JSON.stringify(activityView?._id));
          toggleCompleteModal();
          return;
        }
      }

      await activityParticpate(activityView, setActivityView, navigation, userFetch, setModalWaitingListVisible);
      const activityResponse = await ActivityServices.getActivity(activityView._id);
      const updatedActivity = activityResponse.data;

      setNewActivity(updatedActivity);

      console.log('Updated activity:', updatedActivity);
      setActivityView(updatedActivity);

      if (updatedActivity.infoLine === '' || updatedActivity.infoLine === null) navigation.navigate('Address');
      else navigation.navigate('Online');

      if (!updatedActivity.attendeesValidation) {
        await updateUserPointsActivity(user._id, 'Add');
      }
    } catch (error) {
      console.error('Error participating in activity:', error);
    }
  };

  const cbLeave = () => {
    // TODO Désinscription de l'utilisateur à l'activité
  };
  const cbInvite = () => {
    // TODO Invitation d'autres personnes à l'activité
  };

  const userActivities = activities
    .map(event => {
      const date = new Date(event.date);
      const startTime = event.schedule.startTime || {hour: null, minute: null};
      const endTime = event.schedule.endTime || {hour: null, minute: null};
      // 🇫🇷 On ne récupére que les données dont on a besoin
      return {
        date: date,
        startTime: startTime,
        endTime: endTime,
      };
    })
    .filter(activity => new Date(activity.date).getTime() >= new Date().getTime()); // le filtre qui permet d'exclure les activitées passé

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
      let newStartTimeInMinutes = activityView.startTime.hour * 60 + activityView.startTime.minute;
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
      if (activityView.date.slice(0, 10) === a.date.toISOString().slice(0, 10)) {
        // 🇫🇷 Vérifiaction des conflits horaires
        if (newStartTimeInMinutes > oldStartTimeInMinutes) {
          // 🇫🇷 si l'activité qu'on est entrain de rejoindre commence après l'ancienne activité
          nbconflit += newStartTimeInMinutes - oldEndTimeInMinutes >= 60 ? 0 : 1; // 🇫🇷 on vérifie un écart d'au moins 1h en partant de la fin de l'activité
        } else {
          nbconflit += oldStartTimeInMinutes - newEndTimeInMinutes >= 60 ? 0 : 1; // 🇫🇷 on vérifie un écart d'au moins 1h en partant de la fin de l'activité
        }
      } else if (activityView.date.slice(0, 10) === previousDay.toISOString().slice(0, 10)) {
        newStartTimeInMinutes += 60 * 24; // 🇫🇷 On rajoute le jour d'écart
        nbconflit += newStartTimeInMinutes - oldEndTimeInMinutes >= 60 ? 0 : 1; // 🇫🇷 on vérifie un écart d'au moins 1h en partant de la fin de l'activité
      } else if (activityView.date.slice(0, 10) === nextDay.toISOString().slice(0, 10)) {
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
    showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonConflictOfActivityErrorMessage);
    return false;
  };

  const action = (
    activityView: Activity,
    user: {_id: string},
    setActivityView: (_data: Activity) => void,
    setModalWaitingListVisible: {(_value: React.SetStateAction<boolean>): void},
  ) => {
    if (!ParticipantsServices.isUserInWaitingList(activityView, user._id)) {
      ParticipantsServices.joinWaitingList(activityView, user._id, setActivityView, setModalWaitingListVisible);
      setModalWaitingListVisible(false);
      return;
    } else {
      ParticipantsServices.leaveWaitingList(activityView, user._id, setActivityView, setModalWaitingListVisible);
      setModalWaitingListVisible(false);
      return;
    }
  };

  return (
    <>
      {isMobile ? (
        <>
          {activityView === undefined || activityView === null || !activityView ? (
            <View style={styles.container}>
              <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityDeleted}</Text>
              <Pressable onPress={() => navigation.navigate('Activities')}>
                <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonViewAllActivities}</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.container}>
              <View style={styles.top}>
                <ActivityDetailsAuthorStaticComponent />
                <ActivityDetailsButtonTopStaticComponent
                  cbParticipate={() =>
                    handleParticipate(activityView, () => setActivityView, navigation, modalWaitingListVisible, setModalWaitingListVisible)
                  }
                  cbLeave={cbLeave}
                  cbInvite={cbInvite}
                  id={activityView._id}
                  act={activityView}
                />
              </View>
              <View style={styles.middle}>
                <Text>Activity Details Chat Screen</Text>
              </View>
              <View style={styles.bottom}>
                <ActivityDetailsButtonsButtonComponent id={activityView._id} /*style={styles.containerButtonBottom}*/ />
              </View>
            </View>
          )}
        </>
      ) : ParticipantsServices.isUserParticipate(activityView, user._id) ? (
        <View style={stylesDesktop.commentsContainer}>
          <View style={stylesDesktop.messageContainer}>
            {participants.length > 0 && <Message />}
            {participants.length > 1 && <Message />}
            <Message />
          </View>
          <View style={stylesDesktop.commentsSeeMoreButton}>
            <SeeMoreButton style={{alignSelf: 'flex-end'}} onPress={() => setActivityModalOpen(true)} />
          </View>
          {ParticipantsServices.isUserParticipate(activityView, user._id) ? (
            <ChatModal
              isVisible={activityModalOpen}
              activityId={activityView._id}
              closeModal={() => setActivityModalOpen(false)}
              participants={activityView.attendees ?? []}
            />
          ) : ParticipantsServices.isUserInWaitingList(activityView, user._id) ? (
            <MyModal modalVisible={activityModalOpen} onClose={() => setActivityModalOpen(false)} w={400}>
              <ActivityJoinWaitingListModal
                action={() => action(activityView, user, setActivityView, setActivityModalOpen)}
                setModalVisible={setActivityModalOpen}
                activity={activityView}
                user={user}
                text={translations.JsonActivityPages.JsonActivityScreen.JsonActivityDetails.JsonActivityDetailsNavigator.JsonUserInWaitingListMessage}
              />
            </MyModal>
          ) : (
            <MyModal modalVisible={activityModalOpen} onClose={() => setActivityModalOpen(false)} w={400}>
              <ActivityAddressModal
                setModalVisible={setActivityModalOpen}
                action={() => {
                  if (validateContition()) {
                    handleParticipate(activityView, () => setActivityView, navigation, modalWaitingListVisible, setModalWaitingListVisible);
                  }
                  setActivityModalOpen(false);
                }}
              />
            </MyModal>
          )}
        </View>
      ) : (
        <View style={styles.secretChatContainer}>
          <Text style={styles.secretChatText}>{translations.JsonActivityPages.JsonActivityScreen.JsonSecretChat}</Text>
          {ParticipantsServices.isUserInWaitingList(activityView, user._id) ? (
            <ParticipateUnsubscribeInviteButton
              disabled={activityView.isPassed}
              activity={activityView}
              user={user}
              type="leave"
              handleClick={() => setModalWaitingListVisible(true)}
              scale={0.8}
            />
          ) : (
            <ParticipateUnsubscribeInviteButton
              disabled={activityView.isPassed}
              activity={activityView}
              user={user}
              type="participate"
              handleClick={() =>
                handleParticipate(activityView, () => setActivityView, navigation, modalWaitingListVisible, setModalWaitingListVisible)
              }
              scale={0.8}
            />
          )}
        </View>
      )}
    </>
  );
};

export default ActivityDetailsChatScreen;
