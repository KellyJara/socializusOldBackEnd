// 🇫🇷 Cette page contient les fonctionnalités suivantes : supprimer, dupliquer, modifier et inviter des utilisateurs à une activité (FrameFigma041)
// 🇬🇧 This page contains the following features: delete, duplicate, edit, and invite users to an activity (FrameFigma041)

import React, {useEffect, useState} from 'react';
import {
  View,
  Linking,
  Platform,
  Modal,
  Pressable,
  useWindowDimensions,
} from 'react-native';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import MyButtonPress from '../PressButton/Code';
import CoOrganizeButton from '../CoOrganizeButton/Code';

// Import Modals
import MyModal from '../../ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';
import ActivityDeleteModal from '../../ModalPopUpModule/ModalSection/ActivityDeleteModal/Code';

// Import vectors (icons)
import Vectors from '../../../constants/Vectors';

// Import contexts
import {useError} from '../../../contexts/ErrorContext';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import ActivitiesSlice, {
  CurrentActivityDate,
  CurrentActivitySwitch,
} from '../../../redux/Features/Activities/AtivitiesSlice';
// import { nanoid } from '@reduxjs/toolkit';
import {ActivityServices} from '../../../services/activities/ActivityServices';
import {userServices} from '../../../services/user/UserServices';
import IActivity from '../../../types/Activity/IActivity';
import ShadowBanModal from '../../ModalPopUpModule/ModalSection/ShadowBanModal/Code';
// Import Styles
import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';
import UnBanModal from '../../ModalPopUpModule/ModalSection/UnbanModal/Code';
import {CoOrganizerServices} from '../../../services/activities/CoOrganizerServices';
import CreateRequestModal from '../../ModalPopUpModule/ModalSection/BecomeCoOrganiserConfirmationModal/CreateRequestModal';
import ActivityDeleteRepeatModal from '../../ModalPopUpModule/ModalSection/ActivityDeleteRepeatModal/Code';
import ActivityEditRepeatModal from '../../ModalPopUpModule/ModalSection/ActivityEditRepeatModal/Code';
import {ParticipantsServices} from '../../../services/activities/ParticipantsServices';
import BuyTicketButton from '../BuyTicketButton/Code';

const getStyles = () => {
  if (Platform.OS === 'ios') {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

// 🇫🇷 Composant du bouton de modification d'une activité.
// 🇬🇧 Component of the activity edit button.

interface ActivityDetailsButtonsBottomComponentProps {
  id: string;
  disabled?: boolean;
}

type RootStackParamList = {
  CopyActivity: undefined;
  EditActivity: undefined;
  Activities: undefined;
};

const ActivityDetailsButtonsBottomComponent: React.FC<
  ActivityDetailsButtonsBottomComponentProps
> = ({id, disabled = false}) => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const {translations} = useSelector((state: RootState) => state.language);
  const {width: screenWidth} = useWindowDimensions();
  const buttonWidth = (screenWidth - 48) / 2;

  const {setError: _setError} = useError();
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [deleteRepeatModalVisible, setDeleteRepeatModalVisible] =
    useState(false);
  const [editRepeatModalVisible, setEditRepeatModalVisible] = useState(false);
  const [shadowBanModalVisible, setShadowBanModalVisible] = useState(false);
  const [unbanModalVisible, setUnbanModalVisible] = useState(false);
  const [activityAuthorId] = useState<string | null>(null);

  const {user} = useSelector((state: RootState) => state.user);
  const {author, activityView, editAll} = useSelector(
    (state: RootState) => state.activities,
  );
  const dispatch = useDispatch();
  const leaveCoOrganisateur = () => {
    ParticipantsServices.leaveCoOrganisateurWaitingList(
      activityView,
      user._id,
      setActivityView,
      false,
    );
  };

  const setCurrentActivity = (data: IActivity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity({...data}));
  };
  const setCurrentActivityDate = (data: CurrentActivityDate) => {
    dispatch(
      ActivitiesSlice.actions.setCurrentActivityDate({
        ...data,
      }),
    );
  };
  const setCurrentActivitySwitch = (data: CurrentActivitySwitch) => {
    dispatch(
      ActivitiesSlice.actions.setCurrentActivitySwitch({
        ...data,
      }),
    );
  };

  const handleCopyToCreateActivity = () => {
    let {createdAt, updatedAt, _id, id, ...rest} = activityView;
    if (
      !activityView.coOrganizers?.length ||
      !activityView.unApprovedUsers?.length ||
      !activityView.unApprovedCoOrganizers?.length ||
      !activityView.waitingList?.length ||
      !activityView.interested?.length
    ) {
      if (!activityView.coOrganizers?.length) {
        const {coOrganizers, ...newRest} = rest;
        rest = newRest;
      }
      if (!activityView.unApprovedUsers?.length) {
        const {unApprovedUsers, ...newRest} = rest;
        rest = newRest;
      }
      if (!activityView.unApprovedCoOrganizers?.length) {
        const {unApprovedCoOrganizers, ...newRest} = rest;
        rest = newRest;
      }
      if (!activityView.waitingList?.length) {
        const {waitingList, ...newRest} = rest;
        rest = newRest;
      }
      if (!activityView.interested?.length) {
        const {interested, ...newRest} = rest;
        rest = newRest;
      }
      const updatedActivity = rest;
      const {
        coOrganizerRequests,
        coOrganizerOffers,
        ages,
        optionalFeaturesOptions,
        peopleLanguageOptions,
        repeatEventDays,
        ...endRest
      } = updatedActivity;
      setCurrentActivity({
        ...endRest,
        date: '',
      } as IActivity);
    } else {
      const updatedActivity = activityView;
      const {coOrganizerRequests, coOrganizerOffers, ...endRest} =
        updatedActivity;
      setCurrentActivity({
        ...endRest,
        date: '',
      } as IActivity);
    }
    setCurrentActivityDate({
      selectedDate: '',
      switchBtn: false,
      date: new Date().toISOString(),
      endTime: '',
      id: '',
      _id: '',
    });
    setCurrentActivitySwitch({
      butLoc: activityView.infoLine
        ? 'Online'
        : activityView.myPosition
        ? 'My GPS Position'
        : activityView.location.address
        ? 'Address'
        : activityView.googleUrl
        ? 'with link Url'
        : 'Edit activity',
      switchBtn: false,
      switchBtn1: !!activityView.addressOnlyForAttendees,
      switchBtn2: !!activityView.inviteCommunity,
      switchMetroBtn: !!activityView.metroStation,
      conditionNeedLoc: true,
      switchBtn3: !!(
        activityView.notifyPreviousAttendees ||
        activityView?.inviteMore ||
        activityView.requestCoOrga
      ),
      switchBtn4: !!activityView.notifyPreviousAttendees,
      switchBtn5: !!activityView.inviteMore,
      switchBtn6: !!activityView.requestCoOrga,
      switchBtn7: !!activityView.notifyPreviousAttendees,
      switchBtn8: false,
      switchBtn9: false,
      switchBtn10: false,
      switchBtn11: false,
      switchBtn12: false,
      switchBtn13: false,
      switchBtn14: !!(activityView.coOrganizerConditions?.includes('1')),
      switchBtn15: !!(activityView.coOrganizerConditions?.includes('2')),
      switchBtn16: !!(activityView.coOrganizerGifts?.includes('1')),
      switchBtn17: !!(activityView.coOrganizerGifts?.includes('2')),
      switchBtn18: !!(activityView.coOrganizerGifts?.includes('3')),
      price: !!activityView.hasPrice,
      ageRestriction: !!(activityView.ageRestriction),
      manageParityIsSelected: !!(activityView.manageParityIsSelected),
      switchBtnOption: !!activityView.optionalFeaturesOptions && (activityView.optionalFeaturesOptions.length > 0 ? true : false),
      guestWithFriends: !!activityView.manageParityFriendsAllowed,
      switchBtnUnlimitted:
        activityView.attendeeLimit === 1000000
          ? true
          : !activityView.attendeeLimit,
      date: undefined,
      endTime: '',
      googleResponse: undefined,
      id: '',
      _id: '',
      repeatEvent: activityView.repeatEvent || false,
    });
    navigation.navigate('CopyActivity');
  };

  const handleEditActivity = async (_editAll: boolean) => {
    setEditRepeatModalVisible(false);
    let rest = activityView;
    setEditAll(_editAll);
    console.log('_editAll', _editAll);
    console.log('editAll', editAll);
    if (
      !activityView.coOrganizers?.length ||
      !activityView.unApprovedUsers?.length ||
      !activityView.unApprovedCoOrganizers?.length ||
      !activityView.waitingList?.length ||
      !activityView.interested?.length
    ) {
      if (!activityView.coOrganizers?.length) {
        const {coOrganizers, ...newRest} = rest;
        rest = newRest;
      }
      if (!activityView.unApprovedUsers?.length) {
        const {unApprovedUsers, ...newRest} = rest;
        rest = newRest;
      }
      if (!activityView.unApprovedCoOrganizers?.length) {
        const {unApprovedCoOrganizers, ...newRest} = rest;
        rest = newRest;
      }
      if (!activityView.waitingList?.length) {
        const {waitingList, ...newRest} = rest;
        rest = newRest;
      }
      if (!activityView.interested?.length) {
        const {interested, ...newRest} = rest;
        rest = newRest;
      }
      const updatedActivity = rest;
      const {
        coOrganizerRequests,
        coOrganizerOffers,
        ages,
        optionalFeaturesOptions,
        peopleLanguageOptions,
        repeatEventDays,
        ...endRest
      } = updatedActivity;
      setCurrentActivity({
        ...endRest,
      });
    } else {
      const updatedActivity = activityView;
      const {coOrganizerRequests, coOrganizerOffers, ...endRest} =
        updatedActivity;
      setCurrentActivity({
        ...endRest,
      });
    }
    setCurrentActivityDate({
      selectedDate: activityView.date,
      switchBtn: !!activityView.endTime,
      date: new Date().toISOString(),
      endTime: '',
      id: '',
      _id: '',
    });
    setCurrentActivitySwitch({
      butLoc: activityView.infoLine
        ? 'Online'
        : activityView.myPosition
        ? 'My GPS Position'
        : activityView.location.address
        ? 'Address'
        : activityView.googleUrl
        ? 'with link Url'
        : 'Edit activity',
      switchBtn: !!activityView.endTime,
      switchBtn1: !!activityView.addressOnlyForAttendees,
      switchBtn2: !!activityView.inviteCommunity,
      switchMetroBtn: !!activityView.metroStation,
      conditionNeedLoc: true,
      switchBtn3: !!(
        activityView.notifyPreviousAttendees ||
        activityView?.inviteMore ||
        activityView.requestCoOrga
      ),
      switchBtn4: !!activityView.notifyPreviousAttendees,
      switchBtn5: !!activityView.inviteMore,
      switchBtn6: !!activityView.requestCoOrga,
      switchBtn7: !!activityView.notifyPreviousAttendees,
      switchBtn8: false,
      switchBtn9: false,
      switchBtn10: false,
      switchBtn11: false,
      switchBtn12: false,
      switchBtn13: false,
      switchBtn14: !!(activityView.coOrganizerConditions?.includes('1')),
      switchBtn15: !!(activityView.coOrganizerConditions?.includes('2')),
      switchBtn16: !!(activityView.coOrganizerGifts?.includes('1')),
      switchBtn17: !!(activityView.coOrganizerGifts?.includes('2')),
      switchBtn18: !!(activityView.coOrganizerGifts?.includes('3')),
      ageRestriction: !!(activityView.ageRestriction),
      manageParityIsSelected: !!(activityView.manageParityIsSelected),
      switchBtnOption: !!activityView.optionalFeaturesOptions && (activityView.optionalFeaturesOptions.length > 0 ? true : false),
      guestWithFriends: !!activityView.manageParityFriendsAllowed,
      price: !!activityView.hasPrice,
      switchBtnUnlimitted:
        activityView.attendeeLimit === 1000000
          ? true
          : !activityView.attendeeLimit,
      date: undefined,
      endTime: '',
      googleResponse: undefined,
      id: '',
      _id: '',
      repeatEvent: activityView.repeatEvent || false,
      editAll: editAll || false,
    });
    navigation.navigate('EditActivity');
  };

  // 🇫🇷 Fonction pour supprimer une activité
  // 🇬🇧 Function to delete ban  activity
  const handleDeleteButtonPress = () => {
    if (activityView.repeatEvent) {
      setDeleteRepeatModalVisible(true);
    } else {
      setDeleteModalVisible(true);
    }
  };

  // 🇫🇷 Fonction pour modifier une activité
  // 🇬🇧 Function to edit ban  activity
  const handleEditButtonPress = () => {
    if (activityView.repeatEvent) {
      setEditRepeatModalVisible(true);
    } else {
      handleEditActivity(false);
    }
  };

  // 🇫🇷 Fonction pour supprimer une activité
  // 🇬🇧 Function to delete ban  activity
  const trashActivity = async (activityId: string) => {
    try {      
      await ActivityServices.deleteActivity(activityId);
navigation.navigate('Activities');
    } catch (error) {
      console.error('Error deleting activity:', error);
    }
  };

  console.log('activityView', activityView);
  console.log('activityView.repeatGroupId', activityView.repeatGroupId);

  // 🇫🇷 Fonction pour supprimer toutes les activités récurrentes
  // 🇬🇧 Function to delete all recurring activities
  const trashAllRecurringActivities = async (repeatGroupId: string) => {
    try {
      console.log('repeatGroupId', repeatGroupId);
      await ActivityServices.deleteAllRecurringActivities(repeatGroupId);
      navigation.navigate('Activities');
    } catch (error) {
      console.error('Error deleting activity:', error);
    }
  };

  // 🇫🇷 Fonction pour shadow ban une activité
  // 🇬🇧 Function to shadow ban an activity
  const shadowBanActivity = async (id: string) => {
    try {
      await ActivityServices.shadowBanActivity(id);
      navigation.navigate('Activities');
    } catch (error) {
      console.error('Error deleting activity:', error);
    }
  };

  // 🇫🇷 Fonction pour unban une activité
  // 🇬🇧 Function to unban an activity
  const unBanActivity = async (id: string) => {
    try {
      await ActivityServices.unBanActivity(id);
      navigation.navigate('Activities');
    } catch (error) {
      console.error('Error deleting activity:', error);
    }
  };

  console.log("role de l'utilisateur", user.firstName, user.roleApp);

  const [showCoOrganizers, setShowCoOrganizers] = useState(false);
  const [requestCoOrga, setRequestCoOrga] = useState<boolean | null>(null);
  const [coOrganizerConditions, setCoOrganizerConditions] = useState<string[]>(
    [],
  );
  const [coOrganizerGifts, setCoOrganizerGifts] = useState<string[]>([]);
  const setActivityView = (data: IActivity) => {
    dispatch(ActivitiesSlice.actions.setActivityView({...data}));
  };

  const setEditAll = (bool: boolean) => {
    dispatch(ActivitiesSlice.actions.setEditAll(bool));
  };

  const openCoOrganizersPopup = () => {
    setShowCoOrganizers(true);
  };

  const closeCoOrganizersPopup = () => {
    setShowCoOrganizers(false);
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

  const [orgaFirstName, setOrgaFirstName] = useState<string | undefined>(
    undefined,
  );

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

  return (
    <>
      <MyModal
        modalVisible={deleteModalVisible}
        onClose={() => setDeleteModalVisible(false)}
        w={400}>
        <ActivityDeleteModal
          setModalVisible={setDeleteModalVisible}
          deleteAct={() => trashActivity(activityView._id)}
        />
      </MyModal>
      <MyModal
        modalVisible={deleteRepeatModalVisible}
        onClose={() => setDeleteRepeatModalVisible(false)}
        w={400}>
        <ActivityDeleteRepeatModal
          setModalVisible={setDeleteRepeatModalVisible}
          deleteOne={() => trashActivity(activityView._id)}
          deleteAll={() =>
            trashAllRecurringActivities(activityView.repeatGroupId ?? '')
          }
        />
      </MyModal>
      <MyModal
        modalVisible={editRepeatModalVisible}
        onClose={() => setEditRepeatModalVisible(false)}
        w={400}>
        <ActivityEditRepeatModal
          setModalVisible={setEditRepeatModalVisible}
          editOne={() => handleEditActivity(false)}
          editAll={() => handleEditActivity(true)}
        />
      </MyModal>
      <MyModal
        modalVisible={shadowBanModalVisible}
        onClose={() => setShadowBanModalVisible(false)}
        w={400}>
        <ShadowBanModal
          setModalVisible={setShadowBanModalVisible}
          shadowBanAct={() => shadowBanActivity(activityView._id)}
          type={'activity'}
        />
      </MyModal>
      <MyModal
        modalVisible={unbanModalVisible}
        onClose={() => setUnbanModalVisible(false)}
        w={400}>
        <UnBanModal
          setModalVisible={setUnbanModalVisible}
          unBanAct={() => unBanActivity(activityView._id)}
          type={'activity'}
        />
      </MyModal>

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
              closeCoOrganizersPopup();
              // FR Pour envoyer la demande de co-organisateur, à faire
              // EN To send the co-organizer request, to do
              // CoOrganizerServices.sendCoOrganiserRequest(activityView._id, user._id, () => {});
              CoOrganizerServices.sendCoOrganiserRequest(
                activityView._id,
                user._id,
                setActivityView,
                activityView,
                () => {
                  /*Todo*/
                },
              ); //à vérifier
            }}
            showCoOrganizers={showCoOrganizers}
            closeCoOrganizersPopup={closeCoOrganizersPopup}
            orgaFirstName={orgaFirstName}
          />
        </Pressable>
      </Modal>

      {/* 🇫🇷 Seuls les admins/modos et le créateur de l'activité peut modifier et supprimer l'activité et ont accès aux boutons edit et delete */}
      {/* 🇬🇧 Only admins/mods and the activity creator can edit and delete the activity and have access to the edit and delete buttons */}
      {author._id === id ||
      user.roleApp === 'adminUser' ||
      user.roleApp === 'moderatorUser' ? (
        <View style={styles.ButtonsContainer}>
          <MyButtonPress // Edit activity button
            disabled={activityView.isPassed}
            text={
              translations.JsonActivityPages.JsonActivityManagement
                .JsonExplainYourActivityScreen.JsonEditButton
            }
            txtCol="white"
            txtS={20}
            txtFW="bold"
            w={buttonWidth}
            h={47}
            bgC={disabled ? 'grey' : 'black'}
            br={10}
            cb={handleEditButtonPress}
            Icon={Vectors.ProfilesEdit}
          />
          <MyButtonPress // Duplicate activity button
            text={
              translations.JsonActivityPages.JsonActivityScreen
                .JsonCopyPasteActivity
            }
            txtCol="white"
            txtS={20}
            txtFW="bold"
            w={buttonWidth}
            h={47}
            bgC="#59c09b"
            br={10}
            cb={handleCopyToCreateActivity}
          />
          {activityView.hasPrice && (
            <BuyTicketButton
              onPress={() =>
                activityView.buyTicketsLink &&
                Linking.openURL(activityView.buyTicketsLink)
              }
            />
          )}
          <MyButtonPress // Delete activity button
            disabled={activityView.isPassed}
            text={translations.JsonAlert.JsonAlertDelete}
            txtCol="white"
            txtS={20}
            txtFW="bold"
            w={buttonWidth}
            h={47}
            bgC={disabled ? 'grey' : 'red'}
            br={10}
            cb={() => {
              handleDeleteButtonPress();
              setDeleteModalVisible(true);
            }}
            Icon={Vectors.SettingsDeleteAccount}
          />

          {user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser' ? (
            activityView.isShadowBanned ? (
              <MyButtonPress // Unban button
                disabled={activityView.isPassed}
                text={'Unban'}
                txtCol="black"
                txtS={20}
                txtFW="bold"
                w={buttonWidth}
                h={47}
                bgC={disabled ? 'grey' : '#C0C0C0'}
                br={10}
                cb={() => setUnbanModalVisible(true)}
                Icon={Vectors.SettingsShadowBan}
              />
            ) : (
              <MyButtonPress // Shadow ban button
                disabled={activityView.isPassed}
                text={'Shadow Ban'}
                txtCol="white"
                txtS={20}
                txtFW="bold"
                w={buttonWidth}
                h={47}
                bgC={disabled ? 'grey' : 'black'}
                br={10}
                cb={() => setShadowBanModalVisible(true)}
                Icon={Vectors.SettingsShadowBan}
              />
            )
          ) : null}
        </View>
      ) : (
        <View style={styles.ButtonsContainer}>
          {requestCoOrga && !activityView.coOrganizers?.includes(user._id) && (
            <CoOrganizeButton
              requestCoOrga={requestCoOrga}
              userId={user._id}
              activityAuthorId={activityAuthorId ?? ''}
              activityView={activityView}
              openCoOrganizersPopup={openCoOrganizersPopup}
              leaveCoOrganisateur={leaveCoOrganisateur}
              fromParticipantView={false}
            />
          )}

          <MyButtonPress // Duplicate activity button
            text={
              translations.JsonActivityPages.JsonActivityScreen
                .JsonCopyPasteActivity
            }
            txtCol="white"
            txtS={20}
            txtFW="bold"
            w={buttonWidth}
            h={47}
            bgC="#59c09b"
            br={10}
            cb={handleCopyToCreateActivity}
          />
          {activityView.hasPrice && (
            <BuyTicketButton
              onPress={() =>
                Linking.openURL(activityView?.buyTicketsLink ?? '')
              }
            />
          )}
        </View>
      )}
    </>
  );
};

export default ActivityDetailsButtonsBottomComponent;
