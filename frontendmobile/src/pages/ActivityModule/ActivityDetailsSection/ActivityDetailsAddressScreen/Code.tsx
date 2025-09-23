// Fr Cette page affiche des details sur une activité pouvoir participer ou partager (FrameFigma041)
// En This page displays details about an activity able to participate or share it(FrameFigma041)

import React, {useEffect, useState} from 'react';
import {View, Text, Platform, Pressable, ScrollView} from 'react-native';
import {
  NavigationProp,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';

// Import Services
// import { activityServices } from '../../../../_services/dataServices/activityServices';

// Page de l'auteur créateur de l'activité
// Import Components
import ActivityDetailsHeaderComponent from '../../../../components/ActivitySection/ActivityDetailsHeader/Code';
import ActivityDetailsAdressMap from '../../../../components/ActivitySection/ActivityDetailsAdressMap/Code';
import ActivityDetailsAuthorComponent from '../../../../components/ActivitySection/ActivityDetailsAuthorOrganiser/Code';
import ActivityDetailsScrollBarParticipants from '../../../../components/ActivitySection/ActivityDetailsScrollBarParticipants/Code';
import ActivityDetailsButtonTopComponent from '../../../../components/ButtonSection/ActivityDetailsTopButton/Code';
import ActivityDetailsDescriptionComponent from '../../../../components/ActivitySection/ActivityDetailsDescription/Code';
import ActivityDetailsButtonsBottomComponent from '../../../../components/ButtonSection/ActivityDetailsBottomButton/Code';
import ActivityDetailsAddressBannerComponent from '../../../../components/BannerSection/ActivityDetailsAddressBanner/Code';
import MetroOrPostalDisplayComponent from '../../../../components/ActivitySection/ActivityDetailsMetroOrPostalDisplay/Code';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
// import ActivityDetailsAttendeesContentComponent from '../../../../components/ActivityDetails/attendees/ActivityDetailsAttendeesContentComponent';

// Import Styles
import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';
import {useActivityUpdate} from '../../../../contexts/ActivityUpdateContext';
import ActivitiesSlice from '../../../../redux/Features/Activity/activitySlice';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';
import {User} from '../../../../redux/Features/Users/userTypes';
import {ActivityServices} from '../../../../services/activities/ActivityServices';
import AsyncStorage from '@react-native-async-storage/async-storage';
import activityParticpate, {
  deleteActivityParticipate,
} from '../../../../services/activities/ActivityParticpate';
import {
  userServices,
  updateUserPointsActivity,
} from '../../../../services/user/UserServices';
import {ParticipantsServices} from '../../../../services/activities/ParticipantsServices';

const getStyles = () => {
  if (Platform.OS === 'ios') {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

const ActivityDetailsAddressScreen = () => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const {translations} = useSelector((state: RootState) => state.language);
  const {activityView} = useSelector((state: RootState) => state.activities);
  const {user} = useSelector((state: RootState) => state.user);
  const {newActivity, setNewActivity} = useActivityUpdate();

  const [_isScriptMapLoad, setIsScriptMapLoad] = useState(false);

  const [_isAdded, setIsAdded] = useState(false);
  const [_userUpdate, setUserUpdate] = useState<User>();
  const [_activityCount, setActivityCount] = useState(0);
  const toggleCompleteModal = () => setShowCompleteModal(!showCompleteModal);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [_activity, setActivity] = useState<Activity | null>(null);

  const [modalWaitingListVisible, setModalWaitingListVisible] = useState(false);

  const dispatch = useDispatch();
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

  useEffect(() => {
    if (newActivity) setActivityView(newActivity);
  }, [newActivity]);

  const cbInvite = () => {
    navigation.navigate(translations.JsonInviteFriends, {userId: user?._id});
  };
  const cbParticipate = async (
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
  const cbLeave = async (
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
  const cbDeleteParticipate = async (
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

  return (
    <>
      {activityView === undefined || activityView === null || !activityView ? (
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
      ) : (
        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}>
          <View style={styles.top}>
            <ActivityDetailsHeaderComponent />
            {/*Dimension de la Map dans Maps.js*/}
            {activityView.location.address ? (
              <ActivityDetailsAdressMap
                activity={activityView}
                setIsScriptMapLoad={setIsScriptMapLoad}
              />
            ) : null}
            <ActivityDetailsAddressBannerComponent
              address={activityView.location.address}
              postal={activityView.location.postalCode}
              infoLine={activityView.infoLine}
              participate={activityView.attendees?.includes(user._id)}
            />
            <ActivityDetailsAuthorComponent />
            <ActivityDetailsScrollBarParticipants />
            {!!activityView.metroStation ||
            !!activityView.location.postalCode ? (
              <MetroOrPostalDisplayComponent
                postal={activityView?.location?.postalCode ?? ''}
                metroStation={activityView?.metroStation ?? ''}
              />
            ) : null}
            <ActivityDetailsButtonTopComponent
              id={user._id}
              act={activityView}
              cbParticipate={() =>
                cbParticipate(
                  activityView,
                  () => setActivityView,
                  navigation,
                  modalWaitingListVisible,
                  setModalWaitingListVisible,
                )
              }
              cbLeave={() =>
                cbLeave(
                  activityView,
                  () => setActivityView,
                  user,
                  setModalWaitingListVisible,
                )
              }
              cbDeleteParticipate={() => cbDeleteParticipate(activityView, () => setActivityView, navigation)}
              cbInvite={cbInvite}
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
            {/* //TODO: Remplacer l'id par celui de l'utilisateur connecté */}
            <ActivityDetailsButtonsBottomComponent
              id={user._id} /*style={styles.containerButtonBottom}*/
            />
          </View>
        </ScrollView>
      )}
    </>
  );
};

export default ActivityDetailsAddressScreen;
