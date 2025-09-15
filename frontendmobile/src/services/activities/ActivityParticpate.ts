// FR Service pour gérer la participation aux activités
// EN Service to manage participation in activities

import {ParticipantsServices} from './ParticipantsServices';
import {ActivityServices} from './ActivityServices';
import {userServices} from '../user/UserServices';
import IActivity from '../../types/Activity/IActivity';
import IUser from '../../types/User/IUser';

const joinActivity = async (
  activity: IActivity,
  user: IUser,
  navigation: {navigate: (_route: string) => void},
  setActivityView: (_activity: IActivity) => void,
) => {
  const userId = user._id;
  const activityJoin = {
    ...activity,
    attendees: [...(activity?.attendees ?? []), userId],
  };
  const userJoin = {
    ...user,
    activities: [...(user?.activities ?? []), activity._id],
    status: 'online',
  };
  try {
    await ActivityServices.updateActivity(activity._id, activityJoin);
    await userServices.updateUser(user._id, userJoin);
    setActivityView({
      ...activity,
      attendees: [...(activity?.attendees ?? []), user._id],
    }); // mets à jour le contexte
    {
      // activity.infoLine === '' ? navigation.navigate('Address') : navigation.navigate('Online')
      navigation.navigate('Activities');
    } // Cette ligne est à modifier
  } catch (error) {
    console.log('Error joining activity', error);
  }
};

const leaveActivity = async (
  activity: IActivity,
  user: IUser,
  navigation: {navigate: (_route: string) => void},
) => {
  const userId = user._id;
  const ActivityLeave = {
    ...activity,
    attendees: activity.attendees?.filter((id: string) => id !== userId),
    coOrganizers: activity.coOrganizers?.filter((id: string) => id !== userId),
  };
  const userLeave = {
    ...user,
    status: 'online',
    activities: user.activities?.filter((id: string) => id !== activity._id),
  };
  try {
    await ActivityServices.updateActivity(activity._id, ActivityLeave);
    await userServices.updateUser(user._id, userLeave);
    navigation.navigate('Activities');
  } catch (error) {
    console.log('Error leaving activity', error);
  }
};

const activityParticpate = async (
  activityView: IActivity,
  setActivityView: (_data: IActivity) => void,
  navigation: {navigate: (_route: string) => void},
  user: IUser,
  setModalWaitingListVisible: (_visible: boolean) => void,
) => {
  const response = await ActivityServices.getActivity(activityView._id);
  const activity = response.data;
  if (ParticipantsServices.isUserParticipate(activity, user._id)) {
    leaveActivity(activity, user, navigation);
    return;
  }
  if (
    (Array.isArray(activity.attendees) &&
      activity.attendees.length >= activity.attendeeLimit) ||
    !!activity.attendeesValidation
  ) {
    setModalWaitingListVisible(true);
  } else {
    joinActivity(activity, user, navigation, setActivityView);
  }
};

export const deleteActivityParticipate = async (
  activityView: IActivity,
  setActivityView: (_data: IActivity) => void,
  navigation: {navigate: (_arg0: string) => void},
  user: IUser,
  _setModalWaitingListVisible: unknown,
) => {
  try {
    const response = await ActivityServices.getActivity(activityView._id);
    const activity = response.data;

    if (ParticipantsServices.isUserParticipate(activity, user._id)) {
      await leaveActivity(activity, user, navigation);
      const updatedResponse = await ActivityServices.getActivity(activity._id);
      setActivityView(updatedResponse.data);
    } else {
      console.log('User is not participating in the activity.');
    }
  } catch (error) {
    console.error('Error deleting participation:', error);
  }
};

export default activityParticpate;
