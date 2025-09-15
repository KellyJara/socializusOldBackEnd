// 🇫🇷 Ce composant affiche une liste horizontale d'utilisateurs sous forme de cartes, avec des interactions possibles via les fonctions prop1 et prop2. 
// 🇬🇧 This component displays a horizontal list of user cards, allowing interactions via the prop1 and prop2 functions. 


import React from 'react';
import { View, Platform, FlatList, ListRenderItemInfo } from 'react-native';

// Import Components
import UserCardHorizontal from '../../CardSection/UserCardBasic/Code';

// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

interface User {
  isFriend: boolean;
  hasMet: boolean;
  user: 
  {
    _id: string;
    profileImage: string;
    userName: string;
    sexe: string;
  };
}

interface UserListHorizontalProps {
  userList: User[];
}

const UserListHorizontal: React.FC<UserListHorizontalProps> = ({userList}) => {
  const renderItem = ({item}: ListRenderItemInfo<User>) => (
      <View key={item.user._id} style={styles.listContainer}>
        <UserCardHorizontal user={item}  />
      </View>
  );

  return (
      <FlatList
          data={userList}
          renderItem={renderItem}
          keyExtractor={(item) => item.user._id.toString()}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
      />
  );
};

export default UserListHorizontal;
