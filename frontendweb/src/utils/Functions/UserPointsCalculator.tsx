import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';
import apiClient from '../../services/apiClient';
import IActivity from '../../types/Activity/IActivity';

export const calculateUserPoints = (userId: string) => {
  const { allUsers } = useSelector((state: RootState) => state.user);
  const { authToken } = useSelector((state: RootState) => state.auth); // Corrigé : userToken → authToken
  const [userOrganisedActivities, setUserOrganisedActivities] = useState([]);
  const [userCoOrganisedActivities, setUserCoOrganisedActivities] = useState([]);
  const [userAttendedActivities, setUserAttendedActivities] = useState([]);
  const currentUser = allUsers.find(user => user._id === userId);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await apiClient.get('/activities', {
          headers: { Authorization: `Bearer ${authToken}`, 'Content-Type': 'application/json' },
        });
        const data = response.data;
        const userOrganisedActivities = data.filter((activity: IActivity) => activity.author === userId);
        const userCoOrganisedActivities = data.filter((activity: IActivity) => activity.coOrganizers?.includes(userId));
        const userAttendedActivities = data.filter((activity: IActivity) => activity.attendees?.includes(userId));
        setUserOrganisedActivities(userOrganisedActivities);
        setUserCoOrganisedActivities(userCoOrganisedActivities);
        setUserAttendedActivities(userAttendedActivities);
      } catch (error) {
        console.error(error);
      }
    };
    fetchActivities();
  }, [userId, authToken]);

  const userActivitiesOrganising = userOrganisedActivities?.length > 0 ? userOrganisedActivities.length : 0;
  const userActivitiesCoOrganising = userCoOrganisedActivities?.length > 0 ? userCoOrganisedActivities.length : 0;
  const userActivitiesAttending = userAttendedActivities?.length > 0 ? userAttendedActivities.length : 0;
  const userFriends = (currentUser?.friends ?? []).length;
  const userSponsoredUsers = (currentUser?.sponsoredUsers ?? []).length;
  const userPoints =
    userFriends * 20 +
    userActivitiesOrganising * 100 +
    userActivitiesAttending * 25 +
    userActivitiesCoOrganising * 50 +
    userSponsoredUsers * 250;

  useEffect(() => {
    const updateUserPoints = async () => {
      try {
        const response = await apiClient.post(
          `/users/${userId}/updatePoints`,
          { appPoints: userPoints },
          { headers: { Authorization: `Bearer ${authToken}`, 'Content-Type': 'application/json' } }
        );
        if (response.status === 200) {
          console.info('User Points Updated');
        } else {
          console.error('Failed to update user points:', response.status, response.statusText);
        }
      } catch (error) {
        console.error('Error updating user points:', error);
      }
    };
    if (userPoints !== 0) {
      updateUserPoints();
    }
  }, [userPoints, userId, authToken]);

  return userPoints;
};