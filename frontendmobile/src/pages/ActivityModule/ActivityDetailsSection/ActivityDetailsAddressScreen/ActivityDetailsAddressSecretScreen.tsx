// 🇫🇷 Cette page affiche des details sur une activité pouvoir participer ou partager (FrameFigma041)
// 🇬🇧 This page displays details about an activity able to participate or share it(FrameFigma041)

import React, {useState} from 'react';
import {View} from 'react-native';
import {
  NavigationProp,
  NavigationState,
  ParamListBase,
  useNavigation,
} from '@react-navigation/native';

//import components
import ParticipateUnsubscribeInviteButton from '../../../../components/ButtonSection/ActivityParticipateButton/Code';

//import Modals
import MyModal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';
import ActivityWaitingListModal from '../../../../components/ModalPopUpModule/ModalSection/ActivityJoinWaitingListModal/Code';

//import utils functions
import activityParticpate from '../../../../services/activities/ActivityParticpate';

//import services
import {ParticipantsServices} from '../../../../services/activities/ParticipantsServices';

// import contexts
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store.js';
import ActivitiesSlice from '../../../../redux/Features/Activity/activitySlice.js';
import {Activity} from '../../../../redux/Features/Activity/activityTypes.js';
import {User} from '../../../../redux/Features/Users/userTypes.js';

const ActivityDetailsAddressSecretScreen = () => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  // const { translations } = useSelector((state: RootState) => state.language);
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

  const handleParticipate = (
    activityView: Activity,
    setActivityView: (_activity: Activity) => void,
    navigation: Omit<
      NavigationProp<ReactNavigation.RootParamList>,
      'getState'
    > & {
      getState(): NavigationState | undefined;
    },
    user: User,
    modalWaitingListVisible: boolean,
    setModalWaitingListVisible: React.Dispatch<React.SetStateAction<boolean>>,
  ) => {
    activityParticpate(
      activityView,
      setActivityView,
      navigation,
      user,
      setModalWaitingListVisible,
    );
  };

  const action = (
    activityView: Activity,
    user: {_id: string},
    setActivityView: (_activity: Activity) => void,
    setModalWaitingListVisible: {
      (_value: React.SetStateAction<boolean>): void;
      (_arg0: boolean): void;
    },
  ) => {
    if (!ParticipantsServices.isUserInWaitingList(activityView, user._id)) {
      ParticipantsServices.joinWaitingList(
        activityView,
        user._id,
        setActivityView,
        setModalWaitingListVisible,
      );
      setModalWaitingListVisible(false);
      return;
    } else {
      ParticipantsServices.leaveWaitingList(
        activityView,
        user._id,
        setActivityView,
        setModalWaitingListVisible,
      );
      setModalWaitingListVisible(false);
      return;
    }
  };
  return (
    <>
      <MyModal
        modalVisible={modalWaitingListVisible}
        onClose={() => setModalWaitingListVisible(false)}
        w={400}>
        <ActivityWaitingListModal
          action={() =>
            action(
              activityView,
              user,
              setActivityView,
              setModalWaitingListVisible,
            )
          }
          setModalVisible={setModalWaitingListVisible}
          activity={activityView}
          user={user}
        />
      </MyModal>
      <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
        {ParticipantsServices.isUserInWaitingList(activityView, user._id) ? (
          <ParticipateUnsubscribeInviteButton
            handleClick={() => {
              setModalWaitingListVisible(true);
            }}
            disabled={activityView.isPassed}
            activity={activityView}
            user={user}
            type={'leave'}
          />
        ) : (
          <ParticipateUnsubscribeInviteButton
            handleClick={() => {
              console.log('we are in trouble 2');
              handleParticipate(
                activityView,
                setActivityView,
                navigation,
                user,
                modalWaitingListVisible,
                setModalWaitingListVisible,
              );
            }}
            disabled={activityView.isPassed}
            activity={activityView}
            user={user}
            type={'participate'}
          />
        )}
      </View>
    </>
  );
};

export default ActivityDetailsAddressSecretScreen;
