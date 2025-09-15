// 🇫🇷 Ce composant affiche une barre de défilement avec les participants d'une activité, permettant d'accéder à leurs profils et de voir leur statut en ligne. (FrameFigma041)
// 🇬🇧 This component displays a scroll bar with activity participants, allowing access to their profiles and viewing their online status. (FrameFigma041)


import React from 'react';
import { View, FlatList, Image, Text, Pressable, Platform } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// Import contexts

// Import Services
import { ParticipantsServices } from '../../../services/activities/ParticipantsServices';
import { authorServices } from '../../../services/activities/auhorServices';

// Import Vectors
import Vectors from '../../../constants/Vectors';

import OnlineStatus from '../../GeneralSection/NotificationBulles/OnlineStatus';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import { userServices } from '../../../services/user/UserServices';
import UserSlice from '../../../redux/Features/User/UserSlice';
import { nanoid } from '@reduxjs/toolkit';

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

interface Participant {
    _id: string;
    firstName?: string;
    profileImage?: string;
    status?: string;
}

type RootStackParamList = {
    ProfileScreen: { userId: string, status: boolean };
    Participants: undefined;
};

type ProfileScreenNavigationProp = StackNavigationProp<RootStackParamList, 'ProfileScreen'>;

const ActivityDetailsScrollBarParticipants: React.FC = () => {
    const { translations } = useSelector((state: RootState) => state.language);

    const navigation = useNavigation<ProfileScreenNavigationProp>();
    const { allUsers } = useSelector((state: RootState) => state.user);
    const { getAllUsers } = userServices;
    const { activityView } = useSelector((state: RootState) => state.activities);
    const dispatch = useDispatch();

    const isOnline = (item: Participant) => {
        return item.status === 'online';
    }

    useFocusEffect(
        React.useCallback(() => {
            fetchAllUsers();
        }, [])
    );

    const fetchAllUsers = async () => {
        const all = await getAllUsers();
        console.log("All users set",all);
        if (all) dispatch(UserSlice.actions.setAllUsers({ id: nanoid(), value: all }));
    }

    const participants = ParticipantsServices.getParticipants(activityView, allUsers);

    // Ensure that participants is an array of Participant objects
    const validParticipants: Participant[] = Array.isArray(participants) && participants.every(participant => typeof participant === 'object')
        ? participants as Participant[]
        : [];

    return (
        <View style={styles.container}>
            <View style={styles.containerParticipants}>
                <View style={styles.containerScrollBarParticipants}>
                    <View style={styles.leftArrow}>
                        <Vectors.RightArrow />
                    </View>
                    <FlatList
                        contentContainerStyle={styles.containerParticipantsStatus}
                        data={validParticipants}
                        horizontal={true}
                        renderItem={({ item }: { item: Participant }) => (
                            item.firstName ? (
                                <Pressable style={styles.participantImage} onPress={() => navigation.navigate('ProfileScreen', { userId: item._id, status: isOnline(item) })}>
                                    <Image
                                        style={[styles.participantImage, { borderWidth: 2, borderColor: authorServices.isAuthor(activityView.author, item._id) ? '#05FF00' : 'grey' }]}
                                        source={{ uri: item.profileImage }}
                                    />
                                    {item.status === 'online' ? <OnlineStatus host={authorServices.isAuthor(activityView.author, item._id)} left={34} deg='48' /> : null}
                                </Pressable>
                            ) : <Text>{item.firstName}</Text>
                        )}
                        keyExtractor={item => item._id}
                    />
                    <View style={styles.rightArrow}>
                        <Vectors.RightArrow />
                    </View>
                </View>
                <View style={styles.containerParticipantsNumber}>
                    <Pressable onPress={() => navigation.navigate('Participants')}>
                        <View style={styles.logoParticipants}>
                            <Vectors.UsersInteractionBlackAndWhiteParticipants />
                        </View>
                    </Pressable>
                    <Text style={styles.numberOfParticipants}>
                        {activityView.attendeeLimit ? activityView.attendeeLimit === 1000000
                            ? activityView.attendees?.length : activityView.attendees?.length + '/' + activityView.attendeeLimit
                            : activityView.attendees?.length
                        }
                        {/* {activityView.attendees.length} {activityView.attendeeLimit && " / " + activityView.attendeeLimit} */}
                    </Text>
                </View>
            </View>
            <View style={styles.containerParticipantsDataForActivity}>
                <View style={styles.containerInterestedParticipants}>
                    <Text style={styles.DataForActivityText} numberOfLines={1}>{translations.JsonActivityPages.JsonActivityScreen.JsonInterested} :</Text>
                    <View style={styles.participantsInterestedForActivity}>
                        <Text style={styles.dataInterestedNumbers}>{activityView.interested?.length}</Text>
                    </View>
                </View>
                <View style={styles.containerActivityFollowers}>
                    <Text style={styles.DataForActivityText}> {translations.JsonActivityPages.JsonActivityScreen.JsonFollowers} :</Text>
                    <View style={styles.emptyHeart}>
                        <Vectors.UsersInteractionColorsHeartEmpty />
                        <Text style={styles.emptyHeartText}>0</Text>
                    </View>
                </View>
            </View>
            <View style={styles.separator} />
        </View>
    );
};

export default ActivityDetailsScrollBarParticipants;
