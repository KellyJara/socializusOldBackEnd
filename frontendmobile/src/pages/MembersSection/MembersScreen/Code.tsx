// FR Crée un écran de membres qui affiche une liste d'utilisateurs (FrameFigma022A)
// EN Creates a members screen that displays a list of users (FrameFigma022A)

import React, {  } from 'react';
import { FlatList, ActivityIndicator, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import UserCard from '../../../components/CardSection/UserCard/Code';

import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';

// FR Interface pour les props du composant MembersScreen
// EN Interface for the props of the MembersScreen component
interface MembersScreenProps {
  searchValue: string;
  subFilter: string;
  handleScrolling: (_event: NativeSyntheticEvent<NativeScrollEvent>) => void;
}

const MembersScreen: React.FC<MembersScreenProps> = ({ searchValue, subFilter, handleScrolling }) => {
  
  console.log('MembersScreen.js: MembersScreen');

  const { user, users } = useSelector((state: RootState) => state.user);

  const actualUser = user ? user : null;

  const filteredUsers = users.filter((user: {_id: string; userName: string; sexe: string; accountType?: 'personal' | 'professional'; }) => {
    if (actualUser?._id === user._id) return false;
    if (actualUser?.usersBlockedMe?.includes(user._id)) return false;

    const userName = user.userName ? user.userName.toLowerCase() : '';
    const userSexe = user.sexe ? user.sexe.toLowerCase() : '';
    const userAccountType = user.accountType ? user.accountType.toLowerCase() : '';
    
    const searchText = searchValue ? searchValue.toLowerCase() : '';
    const subFilterText = subFilter ? subFilter.toLowerCase() : '';
    
    const macthesName = userName.includes(searchText);
    const matchesSexe = subFilterText === '' || subFilterText === userSexe;
    const matchesAccountType = subFilterText === '' || subFilterText === userAccountType;
    const filter = matchesSexe || matchesAccountType;

    return macthesName && filter;
  });

  return (
    <>
    {users.length === 0 && <ActivityIndicator size="large" />}
      <FlatList
        showsHorizontalScrollIndicator={true}
        data={filteredUsers}
        onScroll={handleScrolling}
        renderItem={({ item }) => (
          <UserCard 
            userCard={{ 
              ...item, 
              profileImage: item.profile.mainProfileImageUrl || 'defaultProfileImage.jpg', 
              appPoints : item.basicInfo.appPoints || 0,
              rolePremium: item.preferences.rolePremium
            }} 
          />
        )}
        keyExtractor={item => item._id.toString()}
        numColumns={2}
      />
    </>
  );
};

export default MembersScreen;