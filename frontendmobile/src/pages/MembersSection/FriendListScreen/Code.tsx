// FR crée un écran avec les amis de l'utilisateur qui affiche une liste d'utilisateurs (FrameFigma022C)
// 🇬🇧 Create a screen with the user's friends that displays a list of users. (FrameFigma022C)

import React, { useState, useEffect } from 'react';
import { FlatList, ActivityIndicator, Text } from 'react-native';
import UserCard from '../../../components/CardSection/UserCardFriend/Code';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import {User} from '../../../redux/Features/Users/userTypes';

interface FriendListScreenProps {
  allUsers: User[];
}

// FR Interface pour les props du composant FriendListScreen
// EN Interface for the props of the FriendListScreen component
const FriendListScreen = ({allUsers} : FriendListScreenProps) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const [users, setUsers] = useState<User[]>([]);
  const [userFriendsListIsEmpty, setUserFriendsListIsEmpty] = useState(false);
  const [loading, setLoading] = useState(true);
  const { user } = useSelector((state: RootState) => state.user);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const userFriends = user?.friends || [];
        const userFriendsList = allUsers.filter((user: { _id: string }) => userFriends.includes(user._id));
        setUsers(userFriendsList);
        setUserFriendsListIsEmpty(userFriendsList.length === 0);
      } catch (error) {
        console.error('Failed to fetch or process users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
    return () => {
      console.log('FriendListScreen cleanup');
      setUsers([]);
    };
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  return (
    <>
      {userFriendsListIsEmpty ? (
        <Text>{translations.JsonMembersScreen.JsonTabFriendEmpty}</Text>
      ) : (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={users}
          renderItem={({ item }) => <UserCard user={item} />}
          keyExtractor={item => item._id.toString()}
        />
      )}
    </>
  );
};

export default FriendListScreen;
