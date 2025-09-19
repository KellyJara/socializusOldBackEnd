// 🇫🇷 Cette page affiche des details sur une activité pouvoir participer ou partager (FrameFigma041)
// 🇬🇧 This page displays details about an activity able to participate or share it(FrameFigma041)

import React, {useEffect, useState} from 'react';
import {View, Text} from 'react-native';
import {NavigationProp, ParamListBase, useNavigation, useFocusEffect} from '@react-navigation/native';

//import components
// import MyButtonPress from '../../../../../components/ButtonSection/PressButton/Code';
import ParticipateUnsubscribeInviteButton from '../../../../../components/ButtonSection/ActivityParticipateButton/Code';

//import Modals
import MyModal from '../../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';
import ActivityWaitingListModal from '../../../../../components/ModalPopUpModule/ModalSection/ActivityJoinWaitingListModal/Code';

//import utils functions
import activityParticpate from '../../../../../services/activities/ActivityParticpate';

//import services
import {ParticipantsServices} from '../../../../../services/activities/ParticipantsServices';

// import contexts
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../../../redux/Store.js';
import ActivitiesSlice from '../../../../../redux/Features/Activity/activitySlice.js';
import {Activity} from '../../../../../redux/Features/Activity/activityTypes.js';
import {User} from '../../../../../redux/Features/Users/userTypes.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {userServices} from '../../../../../services/user/UserServices';
import {ActivityServices} from '../../../../../services/activities/ActivityServices';
import {updateUserPointsActivity} from '../../../../../services/user/UserServices';
import {CompleteProfileScreen} from '../../../../../components/ModalPopUpModule/AddFriendPopUpSection/CompleteProfileToChatScreen/Code';
import SuccesModal from '../../../../../components/ModalPopUpModule/ModalSection/SuccesModal/Code';
import {useActivityUpdate} from '../../../../../contexts/ActivityUpdateContext';

import styles from './Styles/StyleMobile';

const ActivityDetailsAddressSecretScreen = () => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const {translations} = useSelector((state: RootState) => state.language);
  const {activityView} = useSelector((state: RootState) => state.activities);
  const {user} = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();
  const setActivityView = (data: Activity) => {
    dispatch(
      ActivitiesSlice.actions.setActivityView({
        ...data,
      }),
    );
  };

  const [modalWaitingListVisible, setModalWaitingListVisible] = useState(false);
  const [_isAdded, setIsAdded] = useState(false);
  const [userUpdate, setUserUpdate] = useState<User>();
  const [activityCount, setActivityCount] = useState(0);
  const toggleCompleteModal = () => setShowCompleteModal(!showCompleteModal);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [activity, setActivity] = useState<Activity | null>(null);
  const [showSuccesModal, setShowSuccesModal] = useState(false);
  const {newActivity, setNewActivity} = useActivityUpdate();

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

  useEffect(() => {
    if (newActivity) setActivityView(newActivity);
  }, [newActivity]);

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

      // 🇫🇷 Afficher un modal de profil si 'À propos de moi', langue parlée ou centres d’intérêt sont vides après la 9e, 14e ou 19e activité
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
          await AsyncStorage.setItem('activityId', JSON.stringify(activity?._id));
          toggleCompleteModal();
          return;
        }
      }

      await activityParticpate(activityView, setActivityView, navigation, userFetch, setModalWaitingListVisible);

      const activityResponse = await ActivityServices.getActivity(activityView._id);
      const updatedActivity = activityResponse.data;

      console.log('Updated activity:', updatedActivity);
      setNewActivity(updatedActivity);
      setActivity(updatedActivity);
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

  const action = (
    activityView: Activity,
    user: {_id: string},
    setActivityView: (_activity: Activity) => void,
    setModalWaitingListVisible: {(_value: React.SetStateAction<boolean>): void; (_arg0: boolean): void},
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
      <MyModal modalVisible={modalWaitingListVisible} onClose={() => setModalWaitingListVisible(false)} w={400}>
        <ActivityWaitingListModal
          action={() => action(activityView, user, setActivityView, setModalWaitingListVisible)}
          setModalVisible={setModalWaitingListVisible}
          activity={activityView}
          user={user}
        />
      </MyModal>

      <View style={styles.secretAdressContainer}>
        <Text style={styles.textStyle}>{translations.JsonActivityPages.JsonActivityScreen.JsonSecretAdress}</Text>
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
      {/* 🇫🇷 Ce modal s'affiche si l'utilisateur participe à sa 5ᵉ activité sans date de naissance (profil secret),ou à sa 10ᵉ, 15ᵉ ou 20ᵉ activité pour compléter la section « À propos de moi ». */}
      {/* 🇬🇧 This modal appears if the user joins their 5th activity without a date of birth (secret profile),or at their 10th, 15th, or 20th activity to complete the "About Me" section. */}
      <CompleteProfileScreen
        onClose={toggleCompleteModal}
        isVisible={showCompleteModal}
        userFriendId={user._id}
        action="participateActivity"
        activityId={activityView?._id}
        dateOfBirth={(userUpdate?.media.activities?.length ?? 0) === 4 && !userUpdate?.profile.dateOfBirth}
        moreAboutYou={activityCount === 9 || activityCount === 14 || activityCount === 19}
      />

      {/* 🇫🇷 Ce modal sert à notifier l'utilisateur que la mise à jour de son profil a été effectuée avec succès.
                  🇬🇧 This modal is used to notify the user that their profile has been successfully updated. */}
      <SuccesModal
        modalVisible={showSuccesModal}
        setModalVisible={setShowSuccesModal}
        message={translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonUpdateDone}
        action="participateActivity"
      />
    </>
  );
};

export default ActivityDetailsAddressSecretScreen;
