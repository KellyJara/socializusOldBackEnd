import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';
import apiClient from '../../services/apiClient';

export const CalculateUserPointsDrawer = (userId: string) => {
  const { allUsers } = useSelector((state: RootState) => state.user);
  const { authToken } = useSelector((state: RootState) => state.auth); // Corrigé : userToken → authToken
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
        await apiClient.post(
          `/users/${userId}/updatePoints`,
          { appPoints: calculatedPoints },
          { headers: { Authorization: `Bearer ${authToken}`, 'Content-Type': 'application/json' } }
        );
      } catch (error) {
        console.error('Error fetching user details:', error);
      }
    };
    fetchUserDetails();
  }, [userId, authToken, allUsers]);

  return userPoints;
};