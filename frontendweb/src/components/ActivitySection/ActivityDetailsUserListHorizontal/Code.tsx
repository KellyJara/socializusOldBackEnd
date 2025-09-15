// 🇫🇷 Ce composant affiche une liste horizontale d'utilisateurs sous forme de cartes, avec des interactions possibles via les fonctions prop1 et prop2.
// 🇬🇧 This component displays a horizontal list of user cards, allowing interactions via the prop1 and prop2 functions.

import React from 'react';
import {View, FlatList, ListRenderItemInfo} from 'react-native';

// Import Components
import UserCardHorizontal from '../../CardSection/UserCardBasic/Code';

// Import Styles
import styles from './Styles/Web';

interface User {
  isFriend: boolean;
  hasMet: boolean;
  user: {
    _id: string;
    profileImage: string;
    userName: string;
    sexe: string;
  };
}

interface UserListHorizontalProps {
  userList: User[];
  prop1: (_id: string) => void;
  prop2: (_id: string) => void;
}

const UserListHorizontal: React.FC<UserListHorizontalProps> = ({userList}) => {
  const renderItem = ({item}: ListRenderItemInfo<User>) => (
    <View key={item.user._id} style={styles.listContainer}>
      <UserCardHorizontal user={item} />
    </View>
  );

  return (
    <FlatList
      data={userList}
      renderItem={renderItem}
      keyExtractor={item => item.user._id.toString()}
      horizontal={true}
      showsHorizontalScrollIndicator={false}
    />
  );
};

export default UserListHorizontal;
