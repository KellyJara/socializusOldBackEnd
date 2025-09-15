import React, { useState} from 'react';
import { View, Pressable, StyleSheet, Text } from 'react-native';
import { ProfileOwner, User } from '../../../types/Profile/PublicProfile/MyProfileType';

import PublicProfileInfoScreen from './PublicProfileInfoScreen/Code';
import PublicProfileActivitiesScreen from './PublicProfileActivitiesScreen/Code';
import PublicProfileNetworkScreen from './PublicProfileNetworkScreen/Code';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import IActivity from '../../../types/Activity/IActivity';

  interface PublicProfileBottomNavigatorProps {
    profileOwner: ProfileOwner;
    allUsers: User[];
    userActivities: IActivity[];
  }
const PublicProfileBottomNavigator = ({allUsers, profileOwner, userActivities }:PublicProfileBottomNavigatorProps) => {
    const [screen, setScreen] = useState('Info');
  const {translations}=useSelector((state: RootState)=>state.language);

    const handleScreen = (screenName: 'Info' | 'Activities' | 'Network') => {
        setScreen(screenName);
    };

    const renderScreen = () => {
        switch (screen) {
            case 'Info':
                return <PublicProfileInfoScreen profileOwner={profileOwner} />;
            case 'Activities':
                return <PublicProfileActivitiesScreen profileOwner={profileOwner} allUsers={allUsers} userActivities={userActivities} />;
            case 'Network':
                return <PublicProfileNetworkScreen profileOwner={profileOwner} allUsers={allUsers} userActivities={userActivities} />;
            default:
                return <PublicProfileInfoScreen profileOwner={profileOwner} />;
        }
    };

    return (
        <View>
            <View style={styles.menuContainer}>
                <Pressable style={[styles.button, screen === 'Info' && { backgroundColor: '#59c09b' }]} onPress={() => handleScreen('Info')}>
                    <Text style={styles.text}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonInformations}</Text>
                </Pressable>

                <Pressable style={[styles.button, screen === 'Activities' && { backgroundColor: '#59c09b' }]} onPress={() => handleScreen('Activities')}>
                    <Text style={styles.text}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonActivities}</Text>
                </Pressable>

                <Pressable style={[styles.button, screen === 'Network' && { backgroundColor: '#59c09b' }]} onPress={() => handleScreen('Network')}>
                    <Text style={styles.text}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonNetwork}</Text>
                </Pressable>
            </View>
            <View>{renderScreen()}</View>
        </View>
    )
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    menuContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "gray",
        height:45,
        marginTop:10,
        marginBottom:10,
    },
    button: {
        flex: 1,
        padding: 10,
        justifyContent:"center",
        alignItems: "center",
        borderRightColor:"white",
        borderLeftColor:"white",
        borderRightWidth:1,
        borderLeftWidth:1,
        borderTopWidth:0,
        borderBottomWidth:0,
    },
    text: {
        color: "white",
    },
});

export default PublicProfileBottomNavigator;
