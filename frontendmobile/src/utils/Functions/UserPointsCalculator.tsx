//FR qui calcule et met à jour les points d'un utilisateur sur la base de diverses activités et interactions
//EN that calculates and updates a user's points based on various activities and interactions
import { useEffect, useState } from 'react';
import { hostname } from '../../../hostName/hostName';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';
import IActivity from '../../types/Activity/IActivity';

export const calculateUserPoints = (userId: string) => {
  const { allUsers } = useSelector((state: RootState) => state.user);
  const { userToken } = useSelector((state: RootState) => state.auth);
  const [userOrganisedActivities, setUserOrganisedActivities] = useState([]);
  const [userCoOrganisedActivities, setUserCoOrganisedActivities] = useState([]);
  const [userAttendedActivities, setUserAttendedActivities] = useState([]);

  const currentUser = allUsers.find(user => user._id === userId);

  useEffect(() => {
    const fetchLikes = async () => {
      console.log("Fetching likes")
    };

    const fetchActivities = async () => {
      try {
        const response = await fetch(`${hostname}/activities`, {
          headers: {
            Authorization: `Bearer ${userToken}`,
            'Content-Type': 'application/json',
          },
        });
        if (response.ok) {
          const data = await response.json();
          const userOrganisedActivities = data.filter((activity: IActivity) => activity.author === userId);
          const userCoOrganisedActivities = data.filter((activity: IActivity) => activity.coOrganizers?.includes(userId));
          const userAttendedActivities = data.filter((activity: IActivity) => activity.attendees?.includes(userId));
          setUserOrganisedActivities(userOrganisedActivities);
          setUserCoOrganisedActivities(userCoOrganisedActivities);
          setUserAttendedActivities(userAttendedActivities);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchLikes();
    fetchActivities();
  }, [userId]);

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
        const response = await fetch(`${hostname}/users/${userId}/updatePoints`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${userToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ appPoints: userPoints }),
        });

        if (response.ok) {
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
  }, [userPoints]);

  return userPoints;
};
