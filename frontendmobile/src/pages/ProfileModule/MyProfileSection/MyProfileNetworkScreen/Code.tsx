// FR rend l'écran du réseau d'un profil utilisateur.
// EN renders the network screen of a user's profile
import React from 'react';
import {Platform, Pressable, Text, View} from 'react-native';
import NetworkUserCard from '../../../../components/CardSection/UserCardBasic/Code';
import {ProfileOwner, User} from '../../../../types/Profile/MyProfile/MyProfileType'
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';
// Import Styles

import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

interface MyProfileNetworkScreenProps {
    profileOwner: ProfileOwner;
    users: User[];
    userActivities: Activity[];
}

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};

  

const MyProfileNetworkScreen = ({profileOwner, users, userActivities}: MyProfileNetworkScreenProps) => {
    const styles = getStyles();
    const {translations}=useSelector((state: RootState)=>state.language);

    const userHasMet = userActivities?.flatMap((activity) => {
        // Trouver les rencontres depuis les listes attendees
        const attendees = activity.social.attendees?.filter((attendee) => attendee !== profileOwner?._id);
        // Enlever les doublons dans la liste userHasMet
        const uniqueUserHasMet = [...new Set(attendees)];
        return uniqueUserHasMet;
    });
    const filteredNetwork = users?.filter((user) => userHasMet.includes(user._id) || profileOwner?.friends.includes(user._id));
    const userNetwork = filteredNetwork?.map((user) => ({
        user: user,
        hasMet: userHasMet.includes(user._id),
        isFriend: profileOwner?.friends.includes(user._id),
    }))

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <View style={styles.networkNumber}>
                        <Text 
                            style={styles.membersTitle}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonNetwork}</Text>
                        <Text style={styles.networkCount}>{userNetwork?.length}</Text>
                    </View>
                    {/* Manque les traductions pour 'members met' */}
                    {/* <Text>{translations.JsonProfilePages.JsonMyProfileScreen.JsonNetwork}</Text> */}
                    <Text
                        style={styles.legendText}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonMembersMet}</Text>
                </View>
                <View style={styles.headerRight}>
                    <View style={styles.legendItem}>
                        <View style={styles.legendCircleGray}></View>
                        <Text
                            style={styles.legendText}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonPeopleMet}</Text>
                    </View>
                    <View style={styles.legendItem}>
                        <View style={styles.legendCircleBlue}></View>
                        <Text
                            style={styles.legendText}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonPeopleFriend}</Text>
                    </View>
                    {/* <RightArrow width={20} height={20} viewBox={'0 0 20 20'}/> */}
                </View>
            </View>
            <View>
                <View style={styles.network}>
                    {userNetwork.length > 0 ? userNetwork.map((user) => (
                        <View style={styles.networkItem} key={user.user._id}>
                            <NetworkUserCard user={user} />
                        </View>
                    )) : <View><Text>{translations.JsonProfilePages.JsonMyProfileScreen.JsonNoConnection}</Text></View>}
                </View>
            </View>
            <Pressable>
                <Text
                    style={styles.seeAll}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonSeeAll}</Text>
            </Pressable>
        </View>
    );
};


export default MyProfileNetworkScreen;
