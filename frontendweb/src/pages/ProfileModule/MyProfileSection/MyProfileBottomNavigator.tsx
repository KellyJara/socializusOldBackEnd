//  sert de navigateur inférieur pour l'écran de profil utilisateur (FrameFigma071A)
//  serves as a bottom navigator for the user profile screen (FrameFigma071A)
import React, { useState} from 'react';
import { View, Pressable, StyleSheet, Text } from 'react-native';
import { User } from '../../../../../frontendmobile/src/redux/Features/Users/userTypes'
import MyProfileFavoriteScreen from './MyProfileFavoriteScreen/Code';
import MyProfileInfoScreen from './MyProfileInfoScreen/Code';
import MyProfileActivitiesScreen from './MyProfileActivitiesScreen/Code';
import MyProfileNetworkScreen from './MyProfileNetworkScreen/Code';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import {Activity} from '../../../../../frontendmobile/src/redux/Features/Activity/activityTypes';

  interface MyProfileBottomNavigatorProps {
    profileOwner: User;
    users: User[];
    userActivities: Activity[];
  }

const MyProfileBottomNavigator = ({users, profileOwner, userActivities }:MyProfileBottomNavigatorProps) => {
    const [screen, setScreen] = useState('Info');
  const {translations}=useSelector((state: RootState)=>state.language);

    const handleScreen = (screenName: 'Info' | 'Activities' | 'Network') => {
        setScreen(screenName);
    };

    const renderScreen = () => {
        switch (screen) {
        case 'Info':
            return (
            <View>
            <MyProfileInfoScreen profileOwner={profileOwner} />
            <MyProfileFavoriteScreen profileOwner={profileOwner} />
            </View>
            );
        case 'Activities':
            return <MyProfileActivitiesScreen profileOwner={profileOwner} users={users} userActivities={userActivities} />;
        case 'Network':
            return <MyProfileNetworkScreen profileOwner={profileOwner} users={users} userActivities={userActivities} />;
        default:
            return <MyProfileInfoScreen profileOwner={profileOwner} />;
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
        height: 45,
        marginTop:10,
        marginBottom:10,
        flexDirection: "row",
        backgroundColor: "gray",
        justifyContent: "space-between",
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

export default MyProfileBottomNavigator;
