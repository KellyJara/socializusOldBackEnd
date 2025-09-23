// 🇫🇷 Cette page affiche des details sur une activité pouvoir participer ou partager (FrameFigma041)
// 🇬🇧 This page displays details about an activity able to participate or share it(FrameFigma041)

import React from 'react';
import {View, Text, Platform, Pressable} from 'react-native';
import {NavigationProp, ParamListBase, useNavigation} from '@react-navigation/native';

// Import Components
import ActivityDetailsAuthorStaticComponent from '../../../../components/ActivitySection/ActivityDetailsAuthorOrganiser/Code';
import ActivityDetailsButtonTopStaticComponent from '../../../../components/ButtonSection/ActivityDetailsTopButton/Code';
import ActivityDetailsButtonsButtonComponent from '../../../../components/ButtonSection/ActivityDetailsBottomButton/Code';

// Import Contexts
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import { ILocation, ITime } from '../../../../types/Activity/IActivity';
import {Activity} from '../../../../redux/Features/Activity/activityTypes'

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

const ActivityDetailsChatScreen = () => {

    const navigation: NavigationProp<ParamListBase> = useNavigation();
    const {translations}=useSelector((state: RootState)=>state.language);
    const { activityView } = useSelector((state: RootState) => state.activities);

    // const [isLogged, setIsLogged] = useState(false);

    //TODO: Implementer les fonctions, variables et objets suivant qui étaient en "undefined".
    const cbParticipate = () => {/*TODO*/}
    const cbLeave = () => {/*TODO*/}
    const cbInvite = () => {/*TODO*/}
    const id = '1';
    const activity: Activity = {
        isShadowBanned: false,
        disabledLike: false,
        isPassed: false,
        isLiked: false,
        id: 'some-id',
        _id: '',
        title: '',
        author: '',
        date: '',
        startTime: {} as ITime,
        location: {} as ILocation,
        activityImage: '',
        topic: 0
    };;


    return (
        <>
        {activityView === undefined || activityView === null || !activityView? (
            <View style={styles.container}>
                <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityDeleted}</Text>
                <Pressable onPress={() => navigation.navigate('Activities')}>
                    <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonViewAllActivities}</Text>
                </Pressable>
            </View>
        ): (
            <View style={styles.container}>
                <View style={styles.top}>
                    <ActivityDetailsAuthorStaticComponent />
                    <ActivityDetailsButtonTopStaticComponent cbParticipate={cbParticipate} cbLeave={cbLeave} cbInvite={cbInvite} id={id} act={activity} />
                </View>
                <View style={styles.middle}>
                    <Text>Activity Details Chat Screen</Text>
                </View>
                <View style={styles.bottom}>
                    <ActivityDetailsButtonsButtonComponent id={id} /*style={styles.containerButtonBottom}*//>
                </View>
            </View>
        )}
        </>
    );
};

export default ActivityDetailsChatScreen;
