// FR calcule et met à jour les points d'un utilisateur en fonction de diverses activités et interactions pour Drawer
// EN calculates and updates a user's points based on various activities and interactions for Drawer

import { useEffect, useState } from 'react';
import { hostname } from '../../../hostName/hostName';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';

export const CalculateUserPointsDrawer = (userId: string) => {
  const { allUsers } = useSelector((state: RootState) => state.user);
  const { userToken } = useSelector((state: RootState) => state.auth);
  const [userPoints, setUserPoints] = useState(0);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const user = allUsers.find(user => user._id === userId);

        if (!user) return;

              const userFriends = (user?.friends ?? []).length;
        const userSponsoredUsers = (user?.sponsoredUsers ?? []).length;
        const activitiesOrganising = user.activitiesOrganising ?? 0;
        const activitiesAttending = user.activitiesAttending ?? 0;
        const activitiesCoOrganising = user.activitiesCoOrganising ?? 0;

        const calculatedPoints =
          userFriends * 20 +
          activitiesOrganising * 100 +
          activitiesAttending * 25 +
          activitiesCoOrganising * 50 +
          userSponsoredUsers * 250;
        setUserPoints(calculatedPoints);

        // Update user points on the server
        await fetch(`${hostname}/users/${userId}/updatePoints`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${userToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ appPoints: calculatedPoints }),
        });
      } catch (error) {
        console.error('Error fetching user details:', error);
      }
    };

    fetchUserDetails();
  }, [userId, userToken, allUsers]);

  return userPoints;
};
