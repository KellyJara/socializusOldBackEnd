// Fr Cette page affiche des details sur une activité pouvoir participer ou partager (FrameFigma041)
// En This page displays details about an activity able to participate or share it(FrameFigma041)

import React, {useEffect, useState} from 'react';
import {View, Text, Pressable, ScrollView, useWindowDimensions} from 'react-native';
import {NavigationProp, ParamListBase, useNavigation, useFocusEffect} from '@react-navigation/native';

// Import Services
// import { activityServices } from '../../../../_services/dataServices/activityServices';

// Import Contexts
import {useActivityUpdate} from '../../../../../contexts/ActivityUpdateContext';

// Page de l'auteur créateur de l'activité
// Import Components
import ActivityDetailsHeaderComponent from '../../../../../components/ActivitySection/ActivityDetailsHeader/Code';
import ActivityDetailsAdressMap from '../../../../../components/ActivitySection/ActivityDetailsAdressMap/Code';
import ActivityDetailsAuthorComponent from '../../../../../components/ActivitySection/ActivityDetailsAuthorOrganiser/Code';
import ActivityDetailsScrollBarParticipants from '../../../../../components/ActivitySection/ActivityDetailsScrollBarParticipants/Code';
import ActivityDetailsButtonTopComponent from '../../../../../components/ButtonSection/ActivityDetailsTopButton/Code';
import ActivityDetailsDescriptionComponent from '../../../../../components/ActivitySection/ActivityDetailsDescription/Code';
import ActivityDetailsButtonsBottomComponent from '../../../../../components/ButtonSection/ActivityDetailsBottomButton/Code';
import ActivityDetailsAddressBannerComponent from '../../../../../components/BannerSection/ActivityDetailsAddressBanner/Code';
import MetroOrPostalDisplayComponent from '../../../../../components/ActivitySection/ActivityDetailsMetroOrPostalDisplay/Code';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../../../redux/Store';
import {Activity} from '../../../../../redux/Features/Activity/activityTypes';
import ActivitiesSlice from '../../../../../redux/Features/Activity/activitySlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {userServices} from '../../../../../services/user/UserServices';
import {User} from '../../../../../redux/Features/Users/userTypes';
import activityParticpate from '../../../../../services/activities/ActivityParticpate';
import deleteActivityParticipate from '../../../../../services/activities/ActivityParticpate';
// import services
import {ActivityServices} from '../../../../../services/activities/ActivityServices';
import {updateUserPointsActivity} from '../../../../../services/user/UserServices';
import {CompleteProfileScreen} from '../../../../../components/ModalPopUpModule/AddFriendPopUpSection/CompleteProfileToChatScreen/Code';
import SuccesModal from '../../../../../components/ModalPopUpModule/ModalSection/SuccesModal/Code';
import SeeMoreButton from '../../../../../components/ButtonSection/SeeMoreButton/Code';
import MyModal from '../../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';

// import ActivityDetailsAttendeesContentComponent from '../../../../components/ActivityDetails/attendees/ActivityDetailsAttendeesContentComponent';

// Import Styles
import stylesMobile from './Styles/StyleMobile';
import stylesTablet from './Styles/StyleTablet';

const ActivityDetailsAddressScreen = () => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const {width} = useWindowDimensions();
  const isMobile = width <= 425;
  const {translations} = useSelector((state: RootState) => state.language);
  const {activityView} = useSelector((state: RootState) => state.activities);
  const {user} = useSelector((state: RootState) => state.user);

  const [_isScriptMapLoad, setIsScriptMapLoad] = useState(false);

  const [_isAdded, setIsAdded] = useState(false);
  const [userUpdate, setUserUpdate] = useState<User>();
  const [activityCount, setActivityCount] = useState(0);
  const toggleCompleteModal = () => setShowCompleteModal(!showCompleteModal);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [activity, setActivity] = useState<Activity | null>(null);
  const [showSuccesModal, setShowSuccesModal] = useState(false);
  const [showSeeMoreHowToFindUsModal, setShowSeeMoreHowToFindUsModal] = useState(false);
  const {newActivity, setNewActivity} = useActivityUpdate();

  const [modalWaitingListVisible, setModalWaitingListVisible] = useState(false);
  const dispatch = useDispatch();
  const setActivityView = (data: Activity) => {
    dispatch(
      ActivitiesSlice.actions.setActivityView({
        ...data,
      }),
    );
  };

  // 🇫🇷 Permet de vérifier si l'utilisateur a rempli la section « À propos de moi » dans l'écran de modification du profil.
  // 🇬🇧 Used to check if the user has completed the "About Me" section in the profile editing screen.
  useFocusEffect(
    React.useCallback(() => {
      const checkIsAdded = async () => {
        try {
          const value = await AsyncStorage.getItem('isAdded');
          if (value === 'true') {
            setShowSuccesModal(true);
          }
        } catch (error) {
          console.error('Error reading isAdded from AsyncStorage:', error);
        }
      };

      checkIsAdded();
    }, []),
  );

  useEffect(() => {
    if (newActivity) setActivityView(newActivity);
  }, [newActivity]);

  // 🇫🇷 Méthode pour faire participer un utilisateur à une activité, mettre à jour ses points et lui demander de compléter son profil si nécessaire.
  // 🇬🇧 Method to register a user’s participation in an activity, update their points,and prompt them to complete their profile if required.

  const handleParticipate = async (
    activityView: Activity,
    setActivityView: React.Dispatch<React.SetStateAction<Activity | null>>,
    navigation: NavigationProp<ParamListBase>,
    modalWaitingListVisible: boolean,
    setModalWaitingListVisible: React.Dispatch<React.SetStateAction<boolean>>,
  ) => {
    try {
      const value = await AsyncStorage.getItem('isAdded');
      if (value === 'true') {
        setIsAdded(true);
        await AsyncStorage.setItem('isAdded', 'false');
      }
      const userFetch = await userServices.getUserById(user._id);
      if (!userFetch) throw new Error('User not found');

      setUserUpdate(userFetch);
      const activityLen = userFetch.activities?.length ?? 0;
      setActivityCount(activityLen);

      if (activityLen === 4 && !userFetch.dateOfBirth) {
        toggleCompleteModal();
        return;
      }

      // 🇫🇷 Afficher un modal de profil si 'À propos de moi', langue parlée ou centres d’intérêt sont vides après la 9e, 14e ou 19e activité
      // 🇬🇧 Show profile completion modal if 'About Me', spoken language, or interests are missing after the 9th, 14th, or 19th activity.
      if (value !== 'true' && (activityLen === 9 || activityLen === 14 || activityLen === 19)) {
        if (
          !userFetch.activitiesTopic ||
          userFetch.activitiesTopic.length === 0 ||
          !userFetch.spokenLanguage ||
          userFetch.spokenLanguage.length === 0 ||
          !userFetch.about
        ) {
          await AsyncStorage.setItem('action', JSON.stringify('participateActivity'));
          await AsyncStorage.setItem('activityId', JSON.stringify(activity?._id));
          toggleCompleteModal();
          return;
        }
      }

      await activityParticpate(activityView, setActivityView, navigation, userFetch, setModalWaitingListVisible);

      const activityResponse = await ActivityServices.getActivity(activityView._id);
      const updatedActivity = activityResponse.data;
      setNewActivity(updatedActivity);

      console.log('Updated activity:', updatedActivity);
      setActivity(updatedActivity);
      setActivityView(updatedActivity);

      if (!updatedActivity.attendeesValidation) {
        await updateUserPointsActivity(user._id, 'Add');
      }

      navigation.navigate('Description');
    } catch (error) {
      console.error('Error participating in activity:', error);
    }
  };

  // 🇫🇷 Méthode pour faire quitter un utilisateur à une activité et mettre à jour ses points.
  // 🇬🇧 Method to make a user leave an activity and update their points.
  const handleDeleteParticipate = async (
    activityView: Activity,
    setActivityView: React.Dispatch<React.SetStateAction<Activity | null>>,
    navigation: NavigationProp<ParamListBase>,
  ) => {
    try {
      const activityCopie = activityView;
      const userFetch = await userServices.getUserById(user._id);
      if (userFetch) {
        await deleteActivityParticipate(activityView, setActivityView, navigation, userFetch, setModalWaitingListVisible);
      }

      const activity = await ActivityServices.getActivity(activityView._id);
      const activityData = activity.data;

      if (activityData) {
        if (activityCopie.social.coOrganizers?.includes(user._id)) {
          await updateUserPointsActivity(user._id, 'DeleteCoOrga');
        } else {
          await updateUserPointsActivity(user._id, 'Delete');
        }
        setNewActivity(activityData);
        navigation.navigate('Description');
      }
    } catch (error) {
      console.error('Error participating in activity:', error);
    }
  };

  return (
    <>
      {activityView === undefined || activityView === null || !activityView ? (
        <View style={stylesMobile.container}>
          <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityDeleted}</Text>
          <Pressable onPress={() => navigation.navigate('CalendarResponsive')}>
            <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonViewAllActivities}</Text>
          </Pressable>
        </View>
      ) : isMobile ? (
        <ScrollView style={stylesMobile.container} showsVerticalScrollIndicator={false}>
          <View style={stylesMobile.top}>
            <ActivityDetailsHeaderComponent />
            {/* Dimension de la Map dans Maps.js */}
            {!activityView.isOnline ? <ActivityDetailsAdressMap activity={activityView} setIsScriptMapLoad={setIsScriptMapLoad} /> : null}
            <ActivityDetailsAddressBannerComponent
              address={activityView.location.address}
              postal={activityView.location.postalCode}
              infoLine={activityView.infoLine}
              participate={activityView.attendees?.includes(user._id)}
            />
            <ActivityDetailsAuthorComponent />
            <ActivityDetailsScrollBarParticipants />
            {!!activityView.metroStation || !!activityView.location.postalCode ? (
              <MetroOrPostalDisplayComponent postal={activityView?.location?.postalCode ?? ''} metroStation={activityView?.metroStation ?? ''} />
            ) : null}
            <ActivityDetailsButtonTopComponent
              act={activityView}
              id={user._id}
              cbParticipate={() => {
                handleParticipate(activityView, () => setActivityView, navigation, modalWaitingListVisible, setModalWaitingListVisible);
              }}
              cbLeave={() => setModalWaitingListVisible(true)}
              cbInvite={() => navigation.navigate('InviteFriends', {userId: user?._id, activityTitle: activityView.title})}
              disabled={activityView.isPassed}
              cbDeleteParticipate={() => {
                handleDeleteParticipate(activityView, () => setActivityView, navigation);
              }}
            />
          </View>
          <View style={stylesMobile.middle}>
            <ActivityDetailsDescriptionComponent
              aboutTitle={translations.JsonActivityPages.JsonActivityScreen.JsonActivityAddressScreen.JsonHowToFindUs}
              content={activityView.howToFind ?? ''}
            />
          </View>
          <View style={stylesMobile.bottom}>
            <ActivityDetailsButtonsBottomComponent id={user._id} /*style={stylesMobile.containerButtonBottom}*/ />
          </View>
        </ScrollView>
      ) : (
        <View style={stylesTablet.addressContainer}>
          <MyModal modalVisible={showSeeMoreHowToFindUsModal} onClose={() => setShowSeeMoreHowToFindUsModal(false)} w="60%" pad={5}>
            <View style={[stylesTablet.descriptionContainer, {width: '90%'}]}>
              <Text style={stylesTablet.howToFindUsText}>{activityView.howToFind}</Text>
            </View>
          </MyModal>
          <View>
            <View style={stylesTablet.mapsContainer}>
              <ActivityDetailsAdressMap activity={activityView} setIsScriptMapLoad={setIsScriptMapLoad} />
            </View>
            <View style={stylesTablet.addressFooterContainer}>
              <ActivityDetailsAddressBannerComponent
                address={activityView.location?.address}
                postal={activityView.location?.postalCode}
                infoLine={activityView.infoLine}
                participate={activityView.attendees?.includes(user._id)}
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
        </View>
      )}
      {/* 🇫🇷 Ce modal s'affiche si l'utilisateur participe à sa 5ᵉ activité sans date de naissance (profil secret),ou à sa 10ᵉ, 15ᵉ ou 20ᵉ activité pour compléter la section « À propos de moi ». */}
      {/* 🇬🇧 This modal appears if the user joins their 5th activity without a date of birth (secret profile),or at their 10th, 15th, or 20th activity to complete the "About Me" section. */}
      <CompleteProfileScreen
        onClose={toggleCompleteModal}
        isVisible={showCompleteModal}
        userFriendId={user._id}
        action="participateActivity"
        activityId={activityView?._id}
        dateOfBirth={(userUpdate?.media.activities?.length ?? 0) === 4 && !userUpdate?.profile.dateOfBirth}
        moreAboutYou={activityCount === 9 || activityCount === 14 || activityCount === 19}
      />

      {/* 🇫🇷 Ce modal sert à notifier l'utilisateur que la mise à jour de son profil a été effectuée avec succès.
                     🇬🇧 This modal is used to notify the user that their profile has been successfully updated. */}
      <SuccesModal
        modalVisible={showSuccesModal}
        setModalVisible={setShowSuccesModal}
        message={translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonUpdateDone}
        action="participateActivity"
      />
    </>
  );
};

export default ActivityDetailsAddressScreen;
