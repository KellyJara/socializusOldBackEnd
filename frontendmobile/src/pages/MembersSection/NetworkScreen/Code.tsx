// FR crée un écran du reseau de l'utilisateur qui affiche une liste d'utilisateurs (FrameFigma022B)
// 🇬🇧 Create a screen for the user's network that displays a list of users. (FrameFigma022B)

import React from 'react';
import { View, FlatList, Platform, NativeScrollEvent, Text } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import {User} from '../../../redux/Features/Users/userTypes';
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import { ProfileOwner } from '../../../types/Profile/MyProfile/MyProfileType';
import UserCardNetwork from '../../../components/CardSection/UserCardNetwork/Code';

// Import Styles (Android & Ios)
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

import { NativeSyntheticEvent } from 'react-native';

interface NetworkScreenProps {
  profileOwner: ProfileOwner | User;
  users: User[];
  userActivities: Activity[];
  handleScrolling: (_event: NativeSyntheticEvent<NativeScrollEvent>) => void;
}

const NetworkScreen = ({profileOwner, users, userActivities, handleScrolling}: NetworkScreenProps) => {
  const { translations } = useSelector((state: RootState) => state.language);

  // Get the list of users that the profile owner has met
  const userHasMet = userActivities?.flatMap((activity) => {
    const attendees = activity.social.attendees?.filter((attendee) => attendee !== profileOwner?._id);
    const uniqueUserHasMet = [...new Set(attendees)];
    return uniqueUserHasMet;
  });

  // Filter the network to include only users that the profile owner has met or are friends with
  const filteredNetwork = users?.filter((user) => userHasMet.includes(user._id) || (profileOwner?.friends ?? []).includes(user._id));
  const userNetwork = filteredNetwork?.map((user) => ({
      user: user,
      hasMet: userHasMet.includes(user._id),
      isFriend: (profileOwner?.friends ?? []).includes(user._id) || false,
  }))

  const userNetworkListIsEmpty = userNetwork?.length === 0;

  const renderUser = ({ item }: { item: { user: User; isFriend: boolean } }) => {
    return (
      <UserCardNetwork user={item.user} isFriend={item.isFriend}/>
    );
  };

  return (
    <View style={styles.container}>
      {userNetworkListIsEmpty && (
      <Text style={styles.emptyText}>
        {translations.JsonMembersScreen.JsonTabNetworkEmpty}
      </Text>
    )}
      {!userNetworkListIsEmpty && (
        <FlatList
          showsHorizontalScrollIndicator={false}
          scrollEnabled={true}
          data={userNetwork} 
          renderItem={renderUser}
          contentContainerStyle={styles.listContainer}
          onScroll={handleScrolling}
        />
      )}
    </View>
  );
};

export default NetworkScreen;
