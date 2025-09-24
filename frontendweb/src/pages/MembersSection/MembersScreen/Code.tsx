// FR crée un écran de membres qui affiche une liste d'utilisateurs (FrameFigma022A)
// EN creates a members screen that displays a list of users (FrameFigma022A)

import React, {useEffect} from 'react';
import {FlatList, ActivityIndicator, NativeScrollEvent, NativeSyntheticEvent, useWindowDimensions} from 'react-native';
import UserCard from '../../../components/CardSection/UserCard/Code';
import {useSelector, useDispatch} from 'react-redux';
import {RootState} from '../../../redux/Store';
import {nanoid} from '@reduxjs/toolkit';
import {userServices} from '../../../services/user/UserServices';
import UserSlice from '../../../redux/Features/Users/userSlice';
import {User} from '../../../redux/Features/Users/userTypes'

interface MembersScreenProps {
  searchValue: string;
  subFilter: string;
  handleScrolling: (_event: NativeSyntheticEvent<NativeScrollEvent>) => void;
}

const MembersScreen: React.FC<MembersScreenProps> = ({searchValue, subFilter, handleScrolling}) => {
  const {user, users} = useSelector((state: RootState) => state.user);

  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const isTablet = width <= 768 && !isMobile;
  const actualUser = user ? user : null;
  const dispatch = useDispatch();
  const getAllUsers = userServices;

  const filteredUsers = users.filter((user:User) => {
    if (actualUser?._id === user._id) return false;
    if (actualUser?.usersBlockedMe?.includes(user._id)) return false;

    const userName = user.basicInfo.pseudo ? user.basicInfo.pseudo.toLowerCase() : '';
    const userSexe = user.profile.sexe ? user.profile.sexe.toLowerCase() : '';
    const userAccountType = user.profile.accountType ? user.profile.accountType.toLowerCase() : '';

    const cleanedSearchText = searchValue.trimStart().replace(/\s+/g, ' ').toLowerCase();
    const subFilterText = subFilter ? subFilter.toLowerCase() : '';

    //const macthesName = userName.includes(searchText);
    const macthesName = userName.includes(cleanedSearchText);
    const matchesSexe = subFilterText === '' || subFilterText === userSexe;
    const matchesAccountType = subFilterText === '' || subFilterText === userAccountType;
    const filter = matchesSexe || matchesAccountType;

    return macthesName && filter;
  });

  useEffect(() => {
    const fetchUsersIfEmpty = async () => {
      if (!users.length) {
        // Only fetch if allUsers is empty
        console.log('Fetching all users from MembersScreen...');
        const all = await userServices.getAllUsers();
        if (all) {
          dispatch(UserSlice.actions.setAllUsers({id: nanoid(), value: all}));
        }
      }
    };

    fetchUsersIfEmpty();
  }, [users.length, dispatch, getAllUsers]);

  return (
    <>
      {users.length === 0 && <ActivityIndicator size="large" />}
      <FlatList
        showsHorizontalScrollIndicator={true}
        data={filteredUsers}
        onScroll={handleScrolling}
        initialNumToRender={isTablet ? 6 : isMobile ? 6 : 12} // Render initial items faster
        maxToRenderPerBatch={isTablet ? 4 : isMobile ? 4 : 8} // Render new items in smaller batches
        renderItem={({item}) => (
          <UserCard
            userCard={{
              ...item,
              profileImage: item.profile.mainProfileImageUrl || 'defaultProfileImage.jpg',
              appPoints: item.basicInfo.appPoints || 0,
              rolePremium: item.preferences.rolePremium,
              _id: item._id,
              status: item.basicInfo.status,
              firstName: item.profile.firstName,
              userName: item.basicInfo.pseudo,
              city: item.profile.city,
            }}
          />
        )}
        keyExtractor={item => item._id.toString()}
        numColumns={isTablet ? Math.floor(width / 168) : isMobile ? 2 : 4}
      />
    </>
  );
};

export default MembersScreen;
