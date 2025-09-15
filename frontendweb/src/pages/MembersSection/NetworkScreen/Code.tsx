// FR crée un écran du reseau de l'utilisateur qui affiche une liste d'utilisateurs (FrameFigma022B)
// 🇬🇧 Create a screen for the user's network that displays a list of users. (FrameFigma022B)

import React from 'react';
import {Text, FlatList, NativeScrollEvent, View} from 'react-native';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import IUser from '../../../types/User/IUser';
import IActivity from '../../../types/Activity/IActivity';
import {ProfileOwner} from '../../../types/Profile/MyProfile/MyProfileType';
import UserCardNetwork from '../../../components/CardSection/UserCardNetwork/Code';

// Import Styles Web
import styles from './Styles/Web';

import {NativeSyntheticEvent} from 'react-native';

interface NetworkScreenProps {
  profileOwner: ProfileOwner | IUser;
  allUsers: IUser[];
  userActivities: IActivity[];
  handleScrolling: (_event: NativeSyntheticEvent<NativeScrollEvent>) => void;
}

const NetworkScreen = ({profileOwner, allUsers, userActivities, handleScrolling}: NetworkScreenProps) => {
  const {translations} = useSelector((state: RootState) => state.language);

  // Get the list of users that the profile owner has met
  const userHasMet = userActivities?.flatMap(activity => {
    const attendees = activity.attendees?.filter(attendee => attendee !== profileOwner?._id);
    const uniqueUserHasMet = [...new Set(attendees)];
    return uniqueUserHasMet;
  });

  // Filter the network to include only users that the profile owner has met or are friends with
  const filteredNetwork = allUsers?.filter(user => userHasMet.includes(user._id) || (profileOwner?.friends ?? []).includes(user._id));
  const userNetwork = filteredNetwork?.map(user => ({
    user: user,
    hasMet: userHasMet.includes(user._id),
    isFriend: (profileOwner?.friends ?? []).includes(user._id) || false,
  }));

  const userNetworkListIsEmpty = userNetwork?.length === 0;

  const renderUser = ({item}: {item: {user: IUser; isFriend: boolean}}) => {
    return <UserCardNetwork user={item.user} isFriend={item.isFriend} />;
  };

  return (
    <View style={styles.container}>
      {userNetworkListIsEmpty ? <Text>{translations.JsonMembersScreen.JsonTabNetworkEmpty}</Text> : <FlatList
          showsHorizontalScrollIndicator={false}
          scrollEnabled={true}
          data={userNetwork}
          renderItem={renderUser}
          contentContainerStyle={styles.listContainer}
          onScroll={handleScrolling}
        />}
    </View>
  );
};

export default NetworkScreen;
