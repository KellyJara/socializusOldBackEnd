import React, {useEffect, useState} from 'react';
import {ActivityIndicator, View, Text, ScrollView, useWindowDimensions, TouchableWithoutFeedback} from 'react-native';
import {RootState} from '../../../../redux/Store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import stylesDesktop from './StyleDesktop';
import stylesMobile from './StyleMobile';
import {NavigationProp, ParamListBase, useFocusEffect, useNavigation, useRoute} from '@react-navigation/native';
import ActivityDetailsAddressBannerComponent from '../../../../components/BannerSection/ActivityDetailsAddressBanner/Code';
import ActivityDetailsAdressMap from '../../../../components/ActivitySection/ActivityDetailsAdressMap/Code';
import Vectors from '../../../../constants/Vectors';
import SeeMoreButton from '../../../../components/ButtonSection/SeeMoreButton/Code';
import ActivitiesSlice from '../../../../redux/Features/Activity/activitySlice';
import activityParticpate from '../../../../services/activities/ActivityParticpate';
import {ActivityServices} from '../../../../services/activities/ActivityServices';
import {ParticipantsServices} from '../../../../services/activities/ParticipantsServices';
import {userServices, updateUserPointsActivity} from '../../../../services/user/UserServices';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';
import {User} from '../../../../redux/Features/Users/userTypes';
import MyModal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';
import ActivityAddressModal from '../../../../components/ModalPopUpModule/ModalSection/ActivityAdressModal/Code';
import ActivityDetailsDescriptionScreen from '../ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code';
import ActivityDetailsTabNavigator from '../../../../navigation/ActivityDetailsNavigator/Code';
import WhiteUpperNavigator from '../../../../navigation/TopNavigator/Code';
import DrawerWeb from '../../../../components/DrawerNavigator/DrawerWeb/Code';
import ParticipateUnsubscribeInviteButton from '../../../../components/ButtonSection/ActivityParticipateButton/Code';
import {useActivityUpdate} from '../../../../contexts/ActivityUpdateContext';
import ActivityDetailsChatScreen from '../ActivityDetailsScreens/ActivityDetailsChatScreen/Code';
import { useWebDrawer } from '../../../../components/DrawerNavigator/DrawerWeb/WebDrawerContext';

const ActivityDetailsResponsive: React.FC = () => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const {isOpen, toggleDrawer} = useWebDrawer()
  const {width} = useWindowDimensions();
  const isMobile = width <= 425;
  const isTablet = width <= 768 && !isMobile;
  const {translations} = useSelector((state: RootState) => state.language);
  const {user, users} = useSelector((state: RootState) => state.user);
  const activityView = useSelector((state: RootState) => state.activities.activityView);
  if (activityView._id === undefined) navigation.navigate('CalendarResponsive');

  const [activity, setActivity] = useState<Activity | null>(null);

  const setActivityView = (data: Activity) => {
    dispatch(
      ActivitiesSlice.actions.setActivityView({
        ...data,
      }),
    );
  };

  const [modalWaitingListVisible, setModalWaitingListVisible] = useState(false);
  const [modalAddressVisible, setModalAddressVisible] = useState(false);
  const toggleCompleteModal = () => setShowCompleteModal(!showCompleteModal);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [_showSuccesModal, setShowSuccesModal] = useState(false);
  const route = useRoute();
  const {showErrorInHeader} = route.params as {showErrorInHeader: (_message: string) => void};
  const [activities, setActivities] = useState<Activity[]>([]);
  const [activitiesLoading, setActivitiesLoading] = useState<boolean>(true);
  const dispatch = useDispatch();
  const activityLocation = activityView.location ? activityView.location : undefined;
  const [_isScriptMapLoad, setIsScriptMapLoad] = useState(false);
  const [_activityCount, setActivityCount] = useState(0);
  const [_userUpdate, setUserUpdate] = useState<User>();
  const {newActivity, setNewActivity} = useActivityUpdate();
  const [showSeeMoreHowToFindUsModal, setShowSeeMoreHowToFindUsModal] = useState(false);
  const [showSeeMoreDescriptionModal, setShowSeeMoreDescriptionModal] = useState(false);
  const participants = ParticipantsServices.getParticipants(activityView, users);

  const authorUser = participants.find(p => p._id === activityView.author);

  let minAge = 0;
  let maxAge = 0;

  const today = new Date();

  function getAgeFromDOB(dateOfBirth: string | Date): number {
    const birthDate = new Date(dateOfBirth);
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    return monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate()) ? age - 1 : age;
  }

  let authorAge: number | null = null;

  if (authorUser?.profile.dateOfBirth) {
    authorAge = getAgeFromDOB(authorUser.profile.dateOfBirth);
    minAge = Math.max(18, authorAge - 10);
    maxAge = authorAge + 10;
  } else {
    const firstWithAge = participants.find(p => p.profile.dateOfBirth);
    if (firstWithAge?.profile.dateOfBirth) {
      const fallbackAge = getAgeFromDOB(firstWithAge.profile.dateOfBirth);
      minAge = Math.max(18, fallbackAge - 10);
      maxAge = fallbackAge + 10;
      authorAge = fallbackAge;
    }
  }

  if (authorAge !== null) {
    participants.forEach(participant => {
      if (participant._id !== authorUser?._id && participant.profile.dateOfBirth) {
        const age = getAgeFromDOB(participant.profile.dateOfBirth);
        if (age < authorAge) {
          minAge = Math.min(minAge, Math.max(18, age));
        } else if (age > authorAge) {
          maxAge = Math.max(maxAge, age);
        }
      }
    });
  }

  const fetchActivities = async () => {
    try {
      const currentUserId = user?._id;
      if (!currentUserId) {
        console.error('User ID is null or undefined.');
        return;
      }

      const isAdmin = user.basicInfo.roleApp === 'admin' || user.basicInfo.roleApp === 'moderatorUser';
      const activityData = await ActivityServices.getActivities(currentUserId, isAdmin);
      if (!activityData) return;

      const upcoming = activityData.userAttendedActivities.filter((activity: Activity) => new Date(activity.date) >= new Date());

      setActivities(upcoming);
    } catch (error) {
      if (error instanceof TypeError && error.message === 'Network request failed') {
        console.error('Network request failed:', error);
      } else {
        console.error('Error fetching activities:', error);
      }
    } finally {
      setActivitiesLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  useEffect(() => {
    setActivityCount(user?.media.activities?.length ?? 0);
  }, [activity?._id]);

  useEffect(() => {
    if (newActivity) setActivityView(newActivity);
    fetchActivities();
  }, [newActivity]);

  const [_isAdded, setIsAdded] = useState(false);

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

  // 🇫🇷 Récupération des activitées de l'utilisateur (qui ne sont pas passé) pour ensuite voir si il y'a des conflits avec la nouvelle activité
  const userActivities = activities
    .map(event => {
      const date = new Date(event.schedule.date);
      const startTime = event.schedule.startTime || {hour: null, minute: null};
      const endTime = event.schedule.endTime || {hour: null, minute: null};
      // 🇫🇷 On ne récupére que les données dont on a besoin
      return {
        date: date,
        startTime: startTime,
        endTime: endTime,
      };
    })
    .filter(activity => new Date(activity.date).getTime() >= new Date().getTime()); // le filtre qui permet d'exclure les activitées passé

  // 🇫🇷 Fonction qui vérifie que la date et l'horaire saisie n'entre pas en conflit avec les autres activité de l'utilisateur
  const valideDate = () => {
    let nbconflit = 0;

    userActivities.forEach(a => {
      // 🇫🇷 On ajoute 1 jour à l'activité pour voir si elle se passe 1 jour avant
      const previousDay = new Date(a.date);
      previousDay.setDate(previousDay.getDate() + 1);

      // 🇫🇷 On enlève 1 jour à l'activité pour voir si elle se passe 1 jour après
      const nextDay = new Date(a.date);
      nextDay.setDate(nextDay.getDate() - 1);

      // 🇫🇷 Convertion en minutes toutes les horaires pour facilité les calculs
      let newStartTimeInMinutes = activityView.startTime.hour * 60 + activityView.startTime.minute;
      let newEndTimeInMinutes = activityView.endTime // 🇫🇷 si l'activité qu'on est entrain de rejoindre n'a pas heure de fin on prend l'heure de début + une marche de 30min
        ? activityView.endTime.hour * 60 + activityView.endTime.minute
        : newStartTimeInMinutes + 30;

      if (newStartTimeInMinutes > newEndTimeInMinutes) {
        // 🇫🇷 Si l'heure de début est supérieur à celle de fin cela veut dire que la fin est le lendemain
        newEndTimeInMinutes += 24 * 60;
      }

      let oldStartTimeInMinutes = a.startTime.hour * 60 + a.startTime.minute;
      let oldEndTimeInMinutes =
        a.endTime.hour !== null && a.endTime.minute !== null // 🇫🇷 si l'activité n'a pas heure de fin on prend l'heure de début + une marche de 30min
          ? a.endTime.hour * 60 + a.endTime.minute
          : oldStartTimeInMinutes + 30;

      if (oldStartTimeInMinutes > oldEndTimeInMinutes) {
        // 🇫🇷 Si l'heure de début est supérieur à celle de fin cela veut dire que la fin est le lendemain
        oldEndTimeInMinutes += 24 * 60;
      }

      // 🇫🇷 si les activitées se passent le même jour
      if (activityView.date.slice(0, 10) === a.date.toISOString().slice(0, 10)) {
        // 🇫🇷 Vérifiaction des conflits horaires
        if (newStartTimeInMinutes > oldStartTimeInMinutes) {
          // 🇫🇷 si l'activité qu'on est entrain de rejoindre commence après l'ancienne activité
          nbconflit += newStartTimeInMinutes - oldEndTimeInMinutes >= 60 ? 0 : 1; // 🇫🇷 on vérifie un écart d'au moins 1h en partant de la fin de l'activité
        } else {
          nbconflit += oldStartTimeInMinutes - newEndTimeInMinutes >= 60 ? 0 : 1; // 🇫🇷 on vérifie un écart d'au moins 1h en partant de la fin de l'activité
        }
      } else if (activityView.date.slice(0, 10) === previousDay.toISOString().slice(0, 10)) {
        newStartTimeInMinutes += 60 * 24; // 🇫🇷 On rajoute le jour d'écart
        nbconflit += newStartTimeInMinutes - oldEndTimeInMinutes >= 60 ? 0 : 1; // 🇫🇷 on vérifie un écart d'au moins 1h en partant de la fin de l'activité
      } else if (activityView.date.slice(0, 10) === nextDay.toISOString().slice(0, 10)) {
        oldStartTimeInMinutes += 60 * 24; // 🇫🇷 On rajoute le jour d'écart
        nbconflit += oldStartTimeInMinutes - newEndTimeInMinutes >= 60 ? 0 : 1; // 🇫🇷 on vérifie un écart d'au moins 1h en partant de la fin de l'activité
      }
    });

    return nbconflit === 0;
  };

  const validateContition = () => {
    if (activitiesLoading) {
      return false;
    } else if (activityView.attendees?.includes(user?._id) || valideDate()) {
      return true;
    }
    showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonConflictOfActivityErrorMessage);
    return false;
  };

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
      const userFetch = await userServices.getUserById(user?._id);
      if (!userFetch) throw new Error('User not found');

      setUserUpdate(userFetch);
      const activityLen = userFetch.activities?.length ?? 0;
      setActivityCount(activityLen);

      if (activityLen === 4 && !userFetch.dateOfBirth) {
        toggleCompleteModal();
        return;
      }

      // Fr Afficher un modal de profil si 'À propos de moi', langue parlée ou centres d’intérêt sont vides après la 9e, 14e ou 19e activité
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

      if (updatedActivity.infoLine === '' || updatedActivity.infoLine === null) navigation.navigate('Address');
      else navigation.navigate('Online');

      if (!updatedActivity.attendeesValidation) {
        await updateUserPointsActivity(user?._id, 'Add');
      }
    } catch (error) {
      console.error('Error participating in activity:', error);
    }
  };

  if (!user?._id) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }
  return (
    <>
      <View style={{flex: 1}}>
        <MyModal modalVisible={modalAddressVisible} onClose={() => setModalAddressVisible(false)} w={400}>
          <ActivityAddressModal
            setModalVisible={setModalAddressVisible}
            action={() => {
              if (validateContition()) {
                handleParticipate(activityView, () => setActivityView, navigation, modalWaitingListVisible, setModalWaitingListVisible);
              }
              setModalAddressVisible(false);
            }}
          />
        </MyModal>
        {!isMobile && !isTablet ? (
          <View style={stylesDesktop.mainContainer}>
            {isOpen ? (
              <TouchableWithoutFeedback onPress={() => toggleDrawer()}>
                <View style={{position: 'absolute', height: '100%', width: '100%', top: 0, zIndex: isOpen ? 2 : 0}}>
                  <DrawerWeb />
                </View>
              </TouchableWithoutFeedback>
            ) : null}
            <View style={{flex: 1}}>
              <MyModal modalVisible={showSeeMoreDescriptionModal} onClose={() => setShowSeeMoreDescriptionModal(false)} w="60%" pad={5}>
                <View style={[stylesDesktop.descriptionContainer, {width: '90%'}]}>
                  <Text style={stylesDesktop.descriptionText}>{activityView.description}</Text>
                </View>
              </MyModal>
              <MyModal modalVisible={showSeeMoreHowToFindUsModal} onClose={() => setShowSeeMoreHowToFindUsModal(false)} w="60%" pad={5}>
                <View style={[stylesDesktop.descriptionContainer, {width: '90%'}]}>
                  <Text style={stylesDesktop.howToFindUsText}>{activityView.howToFind}</Text>
                </View>
              </MyModal>
              <WhiteUpperNavigator withBurgerButton={true} />
              <View style={stylesDesktop.splitDisplay}>
                <View style={stylesDesktop.activityInfos}>
                  <ScrollView
                    scrollEnabled={true}
                    style={{flex: 1, backgroundColor: 'white'}}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{flexGrow: 1}}>
                    <ActivityDetailsDescriptionScreen />
                  </ScrollView>
                </View>
                <View style={stylesDesktop.activityAddressComments}>
                  <View style={stylesDesktop.addressTitleContainer}>
                    <Text style={stylesDesktop.addressTitle}>
                      {activityView.infoLine
                        ? translations.JsonActivityPages.JsonActivityScreen.JsonOnline
                        : translations.JsonActivityPages.JsonActivityScreen.JsonAddress}
                    </Text>
                  </View>
                  {activityView.addressOnlyForAttendees && !ParticipantsServices.isUserParticipate(activityView, user._id) ? (
                    <View style={stylesDesktop.secretAddressContainer}>
                      <Text style={stylesDesktop.secretAddress}>{translations.JsonActivityPages.JsonActivityScreen.JsonSecretAdress}</Text>
                      {ParticipantsServices.isUserInWaitingList(activityView, user._id) ? (
                        <ParticipateUnsubscribeInviteButton
                          disabled={activityView.isPassed}
                          activity={activityView}
                          user={user}
                          type="leave"
                          handleClick={() => setModalWaitingListVisible(true)}
                          scale={0.8}
                        />
                      ) : (
                        <ParticipateUnsubscribeInviteButton
                          disabled={activityView.isPassed}
                          activity={activityView}
                          user={user}
                          type="participate"
                          handleClick={() =>
                            handleParticipate(activityView, () => setActivityView, navigation, modalWaitingListVisible, setModalWaitingListVisible)
                          }
                          scale={0.8}
                        />
                      )}
                    </View>
                  ) : (
                    <View>
                      <View style={stylesDesktop.mapsOnlineIconContainer}>
                        {activityView.infoLine !== '' ? <Vectors.GeneralColorsOnlineMeeting /> : null}
                        {activityView.infoLine === '' ? (
                          <ActivityDetailsAdressMap activity={activityView} setIsScriptMapLoad={setIsScriptMapLoad} />
                        ) : null}
                      </View>
                      <View style={stylesDesktop.addressFooterContainer}>
                        <ActivityDetailsAddressBannerComponent
                          address={activityLocation?.address}
                          postal={activityLocation?.postalCode}
                          infoLine={activityView.infoLine}
                          participate={activityView.attendees?.includes(user._id)}
                        />
                      </View>
                      <View style={stylesDesktop.howToFindUsTitleContainer}>
                        <Text style={stylesDesktop.howToFindUsTitle}>
                          {translations.JsonActivityPages.JsonActivityScreen.JsonActivityAddressScreen.JsonHowToFindUs}
                        </Text>
                      </View>
                      <View style={stylesDesktop.howToFindUsContainer}>
                        <View style={stylesDesktop.howToFindUsTextContainer}>
                          <Text style={stylesDesktop.howToFindUsText} numberOfLines={3}>
                            {activityView.howToFind}
                          </Text>
                        </View>
                        <View style={stylesDesktop.howToFindUsSeeMoreContainer}>
                          <SeeMoreButton onPress={() => setShowSeeMoreHowToFindUsModal(true)} />
                        </View>
                      </View>
                    </View>
                  )}
                  <View style={stylesDesktop.commentsTitleContainer}>
                    <Text style={stylesDesktop.commentsTitle}>{translations.JsonActivityPages.JsonActivityScreen.JsonChat}</Text>
                  </View>
                  <ActivityDetailsChatScreen />
                </View>
              </View>
            </View>
          </View>
        ) : (
          <View style={!isTablet ? stylesMobile.mobileContent : stylesDesktop.mainContainer}>
            <ActivityDetailsTabNavigator />
          </View>
        )}
      </View>
    </>
  );
};

export default ActivityDetailsResponsive;
