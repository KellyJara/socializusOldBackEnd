// Fr Cette page affiche des details sur une activité pouvoir participer ou partager (FrameFigma041)
// En This page displays details about an activity able to participate or share it(FrameFigma041)

import React, {useEffect, useState} from 'react';
import {View, Text, Platform, Pressable, ScrollView, Modal} from 'react-native';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';

// Import Components
import ActivityDetailsAuthorComponent from '../../../../components/ActivitySection/ActivityDetailsAuthorOrganiser/Code';
import ActivityDetailsHeaderComponent from '../../../../components/ActivitySection/ActivityDetailsHeader/Code';
import CoOrganizeButton from '../../../../components/ButtonSection/CoOrganizeButton/Code';
import ActivityDetailsParticipantsDisplay from '../../../../components/ActivitySection/ActivityDetailsParticipantsDisplay/Code';
import CreateRequestModal from '../../../../components/ModalPopUpModule/ModalSection/BecomeCoOrganiserConfirmationModal/CreateRequestModal';
import ParticipateUnsubscribeInviteButton from '../../../../components/ButtonSection/ActivityParticipateButton/Code';

// Import services
import {ParticipantsServices} from '../../../../services/activities/ParticipantsServices';
import {CoOrganizerServices} from '../../../../services/activities/CoOrganizerServices';
import {authorServices} from '../../../../services/activities/auhorServices';
import {RootState} from '../../../../redux/Store';
import {userServices} from '../../../../services/user/UserServices';
import {User} from '../../../../redux/Features/Users/userTypes';
import {ActivityServices} from '../../../../services/activities/ActivityServices';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';
import {useDispatch, useSelector} from 'react-redux';
import ActivitiesSlice from '../../../../redux/Features/Activity/activitySlice';
import deleteActivityParticipate from '../../../../services/activities/ActivityParticpate';
import {updateUserPointsActivity} from '../../../../services/user/UserServices';

// 🇫🇷 Importation des styles
// 🇬🇧 Import of styles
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

const ActivityDetailsParticipantsScreen = () => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const {translations} = useSelector((state: RootState) => state.language);
  const {activityView} = useSelector((state: RootState) => state.activities);
  const {user, users} = useSelector((state: RootState) => state.user);
  const [showAttendees, setShowAttendees] = useState(true);
  const [showWaitingList, setShowWaitingList] = useState(false);
  const [showCoOrganizersWaitingList, setShowCoOrganizersWaitingList] =
    useState(false);
  const [showUnApprovedParticipants, setShowUnApprovedParticipants] =
    useState(false);
  const dispatch = useDispatch();
  const setActivityView = (data: Activity) => {
    dispatch(ActivitiesSlice.actions.setActivityView({...data}));
  };
  const [_modalWaitingListVisible, setModalWaitingListVisible] =
    useState(false);

  const groupItems = (data: string[] | Array<User>, itemsPerRow: number) => {
    const groupedItems = [];
    for (let i = 0; i < data.length; i += itemsPerRow) {
      groupedItems.push(data.slice(i, i + itemsPerRow));
    }
    return groupedItems;
  };

  const isAutor = authorServices.isAuthor(activityView.author, user._id);
  const participants = ParticipantsServices.getParticipants(
    activityView,
    users,
  );
  const groupedParticipants = groupItems(participants, 3);
  const waitingList = ParticipantsServices.getParticipantwaitingList(
    activityView,
    users,
  );
  const groupedWaitingList = groupItems(waitingList, 3);
  const [orgaFirstName, setOrgaFirstName] = useState<string | undefined>(
    undefined,
  );
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (user.basicInfo.roleApp === 'admin') {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  }, [user]);

  useEffect(() => {
    const fetchOrgaFirstName = async () => {
      try {
        const user = await userServices.getUserById(activityView.author);
        setOrgaFirstName(user?.firstName);
      } catch (error) {
        setOrgaFirstName(undefined);
        console.error(`Error fetching organizer's first name:`, error);
      }
    };
    if (activityView.author) {
      fetchOrgaFirstName();
    }
  }, [activityView.author]);

  const CoOrganizers = ParticipantsServices.getCoOrganizers(
    activityView,
    users,
  );
  const _groupedCoOrganizers = groupItems(CoOrganizers, 3);
  const CoOrganizersWaitingList =
    ParticipantsServices.getCoOrganizersWaitingList(activityView, users);
  const groupedCoOrganizersWaitingList = groupItems(CoOrganizersWaitingList, 3);
  const unApprovedParticipants = ParticipantsServices.getUnApprovedParticipants(
    activityView,
    users,
  );
  const groupedUnApprovedParticipants = groupItems(unApprovedParticipants, 3);
  // 🔍 Trouver l'auteur parmi les participants pour définir minAge et maxAge dynamiquement
  const authorUser = participants.find(p => p._id === activityView.author);

  let minAge = 0;
  let maxAge = 0;
  const today = new Date();

  function getAgeFromDOB(dateOfBirth: string | Date): number {
    const birthDate = new Date(dateOfBirth);
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      return age - 1;
    } else {
      return age;
    }
  }

  let authorAge: number | null = null;

  if (authorUser?.profile.dateOfBirth) {
    authorAge = getAgeFromDOB(authorUser.profile.dateOfBirth);
    minAge = Math.max(18, authorAge - 10);
    maxAge = authorAge + 10;
  } else {
    const firstWithAge = participants.find(p => p.profile.dateOfBirth);
    if (firstWithAge?.profile.dateOfBirth) {
      const fallbackAge = getAgeFromDOB(firstWithAge.profile.dateOfBirth);
      minAge = Math.max(18, fallbackAge - 10);
      maxAge = fallbackAge + 10;
      authorAge = fallbackAge;
    }
  }

  if (authorAge !== null) {
    participants.forEach(participant => {
      if (participant._id !== authorUser?._id && participant.profile.dateOfBirth) {
        const age = getAgeFromDOB(participant.profile.dateOfBirth);
        if (age < authorAge) {
          minAge = Math.min(minAge, Math.max(18, age));
        } else if (age > authorAge) {
          maxAge = Math.max(maxAge, age);
        }
      }
    });
  }

  //const [showCoOrganizersList, setShowCoOrganizersList] = useState(false);
  const [showCoOrganizers, setShowCoOrganizers] = useState(false);
  const [requestCoOrga, setRequestCoOrga] = useState<boolean | null>(null);
  const [coOrganizerConditions, setCoOrganizerConditions] = useState<string[]>(
    [],
  );
  const [coOrganizerGifts, setCoOrganizerGifts] = useState<string[]>([]);
  const [activityAuthorId, setActivityAuthorId] = useState<string | null>(null);

  const openCoOrganizersPopup = () => {
    setShowCoOrganizers(true);
  };

  const closeCoOrganizersPopup = () => {
    setShowCoOrganizers(false);
  };

  const leaveCoOrganisateur = () => {
    ParticipantsServices.leaveCoOrganisateurWaitingList(
      activityView,
      user._id,
      setActivityView,
      false,
    );
  };

  const cbDeleteParticipate = async () => {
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
        if (activityCopie.coOrganizers?.includes(user._id)) {
          await updateUserPointsActivity(user._id, 'DeleteCoOrga');
        } else {
          await updateUserPointsActivity(user._id, 'Delete');
        }
      }
    } catch (error) {
      console.error('Error participating in activity:', error);
    }
    // ParticipantsServices.leaveAttendeesList(activityView, user._id, setActivityView);
  };

  useEffect(() => {
    const fetchActivityData = async () => {
      try {
        const response = await ActivityServices.getActivity(activityView._id);
        if (response.status === 200) {
          if (response.data) {
            console.log('response.data', response.data);
            setRequestCoOrga(response.data.requestCoOrga);
            setCoOrganizerConditions(response.data.coOrganizerConditions);
            setCoOrganizerGifts(response.data.coOrganizerGifts);
            setActivityAuthorId(response.data.author);
          }
        }
      } catch (error) {
        console.error(
          `Error fetching activity data for ID ${activityView._id}:`,
          error,
        );
      }
    };
    fetchActivityData();
  }, []);

  return (
    <>
      {!activityView ? (
        <View style={styles.container}>
          <Text>
            {
              translations.JsonActivityPages.JsonActivityScreen
                .JsonActivityDeleted
            }
          </Text>
          <Pressable onPress={() => navigation.navigate('Activities')}>
            <Text>{translations.DeleteAccountStep2.JsonHelpOrganiser}</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView>
          <View style={styles.container}>
            <Modal
              visible={showCoOrganizers}
              animationType="slide"
              transparent={true}
              onRequestClose={closeCoOrganizersPopup}>
              <Pressable style={{flex: 1}} onPress={closeCoOrganizersPopup}>
                <CreateRequestModal
                  conditions={coOrganizerConditions} // FR Conditions pour devenir co-organisateur (ex: 'Recevoir un message privé', 'Arriver 5 minutes en avance)
                  gifts={coOrganizerGifts} // FR Cadeaux à offrir (ex: 'Boisson gratuite', 'Pass gratuit', 'Autre cadeau')
                  onConfirm={() => {
                    // FR Pour envoyer la demande de co-organisateur, à faire
                    // EN To send the co-organizer request, to do
                    CoOrganizerServices.sendCoOrganiserRequest(
                      activityView._id,
                      user._id,
                      setActivityView,
                      activityView,
                      () => {
                        /*Todo*/
                      },
                    );
                  }}
                  showCoOrganizers={showCoOrganizers}
                  closeCoOrganizersPopup={closeCoOrganizersPopup}
                  orgaFirstName={orgaFirstName}
                />
              </Pressable>
            </Modal>

            <View style={styles.top}>
              <View style={styles.header}>
                <ActivityDetailsHeaderComponent />
              </View>
              <ActivityDetailsAuthorComponent />
            </View>

            {requestCoOrga && user._id !== activityAuthorId ? (
              !activityView.coOrganizers?.includes(user._id) ? (
                <View
                  style={{
                    flexDirection: 'column',
                    alignItems: 'center',
                    paddingHorizontal: 20,
                    paddingTop: 20,
                  }}>
                  <CoOrganizeButton
                    requestCoOrga={requestCoOrga}
                    userId={user._id}
                    activityAuthorId={activityAuthorId ?? ''}
                    activityView={activityView}
                    openCoOrganizersPopup={openCoOrganizersPopup}
                    leaveCoOrganisateur={leaveCoOrganisateur}
                    fromParticipantView={true}
                  />
                </View>
              ) : (
                <View
                  style={{
                    flexDirection: 'column',
                    alignItems: 'center',
                    paddingHorizontal: 20,
                    paddingTop: 20,
                  }}>
                  <ParticipateUnsubscribeInviteButton
                    disabled={activityView.isPassed}
                    activity={activityView}
                    user={user}
                    type={'delete'}
                    handleClick={cbDeleteParticipate}
                  />
                </View>
              )
            ) : null}

            <View style={styles.middle}>
              <ActivityDetailsParticipantsDisplay
                title={
                  translations.JsonActivityPages.JsonActivityScreen
                    .JsonActivityParticipantsScreen.JsonAttendees
                }
                activity={activityView}
                data={participants}
                groupeData={groupedParticipants as unknown as User[]}
                setter={setShowAttendees}
                getter={() => showAttendees}
                isUserAuthor={isAutor}
                type="attendees"
                friendsNumber={activityView.friendsNumber ?? 0}
                minAge={minAge}
                maxAge={maxAge}
              />
              {requestCoOrga ? (
                <View>
                  {/* <ActivityDetailsParticipantsDisplay
                                    title={translations.ParticipantsUser.JsonCoOrganiser} activity={activityView}
                                    data={CoOrganizers} groupeData={groupedCoOrganizers as unknown as User[]}
                                    setter={setShowCoOrganizersList} getter={() => showCoOrganizersList}
                                    isUserAuthor={isAutor}
                                    type="coOrganizers"
                                /> */}
                  <ActivityDetailsParticipantsDisplay
                    title={
                      translations.ParticipantsUser.JsonCoOrganiserWaitingList
                    }
                    activity={activityView}
                    data={CoOrganizersWaitingList}
                    groupeData={
                      groupedCoOrganizersWaitingList as unknown as User[]
                    }
                    setter={setShowCoOrganizersWaitingList}
                    getter={() => showCoOrganizersWaitingList}
                    isUserAuthor={isAutor}
                    type="coOrganizersWaitingList"
                  />
                </View>
              ) : null}
              <ActivityDetailsParticipantsDisplay
                title={
                  translations.JsonActivityPages.JsonActivityScreen
                    .JsonActivityParticipantsScreen.JsonWaitingList
                }
                activity={activityView}
                data={waitingList}
                groupeData={groupedWaitingList as unknown as User[]}
                setter={setShowWaitingList}
                getter={() => showWaitingList}
                isUserAuthor={isAutor}
                type="waitingList"
                friendsNumber={activityView.friendsNumber ?? 0}
              />

              {(isAutor || isAdmin) && (
                <ActivityDetailsParticipantsDisplay
                  title={translations.ParticipantsUser.JsonUnApproved}
                  activity={activityView}
                  data={unApprovedParticipants}
                  groupeData={
                    groupedUnApprovedParticipants as unknown as User[]
                  }
                  setter={setShowUnApprovedParticipants}
                  getter={() => showUnApprovedParticipants}
                  isUserAuthor={isAutor}
                  type="unapprovedList"
                />
              )}
            </View>
          </View>
        </ScrollView>
      )}
    </>
  );
};

export default ActivityDetailsParticipantsScreen;
