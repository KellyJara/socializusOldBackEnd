// 🇫🇷 Cette page permet à l'utilisateur de rejoindre ou quitter une activité en ligne, de voir les participants et de consulter les informations. Elle gère aussi l'état de chargement et la mise à jour des données via les services associés. (FrameFigma042)
// 🇬🇧 This page allows the user to join or leave an online activity, view participants, and check activity details. It also manages the loading state and updates data via the corresponding services. (FrameFigma042)

import React, {useState} from 'react';
import {View, Text, Pressable, ActivityIndicator, Animated, useWindowDimensions} from 'react-native';
import {NavigationProp, ParamListBase, useNavigation} from '@react-navigation/native';

// import components
import ActivityDetailsHeaderComponent from '../../../../../components/ActivitySection/ActivityDetailsHeader/Code';
import ActivityDetailsAuthorComponent from '../../../../../components/ActivitySection/ActivityDetailsAuthorOrganiser/Code';
import ActivityDetailsScrollBarParticipantsComponent from '../../../../../components/ActivitySection/ActivityDetailsScrollBarParticipants/Code';
import ActivityDetailsButtonTopComponent from '../../../../../components/ButtonSection/ActivityDetailsTopButton/Code';
import ActivityDetailsButtonsBottomComponent from '../../../../../components/ButtonSection/ActivityDetailsBottomButton/Code';
import ActivityDetailsAddressBannerComponent from '../../../../../components/BannerSection/ActivityDetailsAddressBanner/Code';
import ActivityDetailsDescriptionComponent from '../../../../../components/ActivitySection/ActivityDetailsDescription/Code';

//import context

//import vectors
import Vectors from '../../../../../constants/Vectors';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../../../redux/Store';
import ActivitiesSlice from '../../../../../redux/Features/Activity/activitySlice';
import {ActivityServices} from '../../../../../services/activities/ActivityServices';
import {userServices} from '../../../../../services/user/UserServices';
import {ParticipantsServices} from '../../../../../services/activities/ParticipantsServices';
import {Activity} from '../../../../../redux/Features/Activity/activityTypes';
import SeeMoreButton from '../../../../../components/ButtonSection/SeeMoreButton/Code';
import MyModal from '../../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';

// Import Styles
import stylesMobile from './Styles/StyleMobile';
import stylesTablet from './Styles/StyleTablet';

const ActivityDetailsOnlineScreen = () => {
  const {activityView} = useSelector((state: RootState) => state.activities);
  const {width} = useWindowDimensions();
  const isMobile = width <= 425;
  const {user} = useSelector((state: RootState) => state.user);
  const {translations} = useSelector((state: RootState) => state.language);
  const dispatch = useDispatch();
  const [showSeeMoreHowToFindUsModal, setShowSeeMoreHowToFindUsModal] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation<NavigationProp<ParamListBase>>();

  const setActivityView = (data: Activity) => {
    setIsLoading(true);
    dispatch(
      ActivitiesSlice.actions.setActivityView({
        ...data,
      }),
    );
    setIsLoading(false);
  };

  const joinActivity = async (activity: Activity, userId: string) => {
    const activityJoin = {...activity, attendees: [...(activity?.social.attendees ?? []), userId]};
    const userJoin = {...user, activities: user?.media.activities ? [...user.media.activities, activity._id] : [activity._id], status: 'online'};
    try {
      await ActivityServices.updateActivity(activity._id, activityJoin);
      // await ActivityServices.joinActivity(activity._id, userId,  inWaitingList=false);
      await userServices.updateUser(user?._id, userJoin);
      setActivityView({...activity, attendees: [...(activity.social.attendees ?? []), user?._id]}); // mets à jour le contexte
      if (activity.infoLine === '') navigation.navigate('Address');
      else navigation.navigate('Online');
    } catch (error) {
      console.log('Error joining activity', error);
    }
  };

  const leaveActivity = async (activity: Activity, userId: string) => {
    const ActivityLeave = {...activity, attendees: activity?.social.attendees?.filter((id: string) => id !== userId)};
    const userLeave = {...user, status: 'online', activities: user?.media.activities ? user.media.activities.filter((id: string) => id !== activity._id) : []};
    try {
      await ActivityServices.updateActivity(activity._id, ActivityLeave);
      // await ActivityServices.leaveActivity(activity._id, userId, inWaitingList=false);
      await userServices.updateUser(user?._id, userLeave);
      navigation.navigate('Activities');
    } catch (error) {
      console.log('Error leaving activity', error);
    }
  };

  const handleParticipateAction = async (activity: Activity) => {
    try {
      if (ParticipantsServices.isUserParticipate(activity, user?._id)) {
        await leaveActivity(activity, user?._id);
        navigation.navigate('Activities');
      } else {
        await joinActivity(activity, user?._id);
        setActivityView({...activity, attendees: [...(activity?.social.attendees ?? []), user?._id]}); // mets à jour le contexte
        if (activity.infoLine === '') navigation.navigate('Address');
        else navigation.navigate('Online');
      }
    } catch (error) {
      console.log('Error joining or leaving activity', error);
    }
  };

  return (
    <>
      {activityView === undefined || activityView === null || !activityView ? (
        <>
          <View style={stylesMobile.container}>
            <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityDeleted}</Text>
            <Pressable onPress={() => navigation.navigate('Activities')}>
              <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonViewAllActivities}</Text>
            </Pressable>
          </View>
        </>
      ) : (
        <>
          {isLoading ? (
            <ActivityIndicator />
          ) : isMobile ? (
            <>
              <Animated.ScrollView style={stylesMobile.container} showsVerticalScrollIndicator={false}>
                <View style={stylesMobile.top}>
                  <ActivityDetailsHeaderComponent />
                  <Vectors.GeneralColorsOnlineMeeting width={450} height={253} />

                  <ActivityDetailsAddressBannerComponent
                    address={activityView.location.address}
                    postal={activityView.location.postalCode}
                    infoLine={activityView.infoLine}
                    participate={activityView.attendees?.includes(user?._id)}
                  />

                  <ActivityDetailsAuthorComponent />
                  <ActivityDetailsScrollBarParticipantsComponent />
                  <View style={stylesMobile.OnlineOnlyBanner}>
                    <Text style={stylesMobile.onlineOnlyText}>{translations.JsonActivityPages.JsonMyActivitiesScreen.JsonOnlineMeetingOnly}</Text>
                  </View>
                  <ActivityDetailsButtonTopComponent
                    cbParticipate={() => {
                      console.log('we are in trouble 3');
                      handleParticipateAction(activityView);
                    }}
                    cbLeave={() => alert('Leave')}
                    cbInvite={() => alert('Invite')}
                    id={user?._id}
                    act={activityView}
                  />
                </View>
                <View style={stylesMobile.middle}>
                  <ActivityDetailsDescriptionComponent
                    aboutTitle={translations.JsonActivityPages.JsonActivityScreen.JsonActivityAddressScreen.JsonHowToFindUs}
                    content={activityView.howToFind ?? ''}
                  />
                </View>
                <View style={stylesMobile.bottom}>
                  <View style={stylesMobile.containerButtonBottom}>
                    <ActivityDetailsButtonsBottomComponent id={user?._id} />
                  </View>
                </View>
              </Animated.ScrollView>
            </>
          ) : (
            <>
              <MyModal modalVisible={showSeeMoreHowToFindUsModal} onClose={() => setShowSeeMoreHowToFindUsModal(false)} w="60%" pad={5}>
                <View style={[stylesTablet.descriptionContainer, {width: '90%'}]}>
                  <Text style={stylesTablet.howToFindUsText}>{activityView.description}</Text>
                </View>
              </MyModal>
              <View>
                <View style={stylesTablet.onlineIconContainer}>
                  <Vectors.GeneralColorsOnlineMeeting />
                </View>
                <View style={stylesTablet.onlineFooterContainer}>
                  <ActivityDetailsAddressBannerComponent
                    address={activityView.location?.address}
                    postal={activityView.location?.postalCode}
                    infoLine={activityView.infoLine}
                    participate={activityView.attendees?.includes(user?._id)}
                  />
                </View>
              </View>
              <View style={{marginTop: '12%'}}>
                <View style={stylesTablet.howToFindUsTitleContainer}>
                  <Text style={stylesTablet.howToFindUsTitle}>
                    {translations.JsonActivityPages.JsonActivityScreen.JsonActivityAddressScreen.JsonHowToFindUs}
                  </Text>
                </View>
                <View style={stylesTablet.howToFindUsContainer}>
                  <View style={stylesTablet.howToFindUsTextContainer}>
                    <Text style={stylesTablet.howToFindUsText} numberOfLines={3}>
                      {activityView.howToFind}
                    </Text>
                  </View>
                  <View style={stylesTablet.howToFindUsSeeMoreContainer}>
                    <SeeMoreButton onPress={() => setShowSeeMoreHowToFindUsModal(true)} />
                  </View>
                </View>
              </View>
            </>
          )}
        </>
      )}
    </>
  );
};

export default ActivityDetailsOnlineScreen;
