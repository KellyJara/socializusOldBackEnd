// 🇫🇷 creation du top tab navigator pour les details d'une activité : FrameFigma041
// 🇬🇧 create the top tab navigator for the details of an activity: FrameFigma041

import React, {ReactNode, useEffect, useState} from 'react';
import {createMaterialTopTabNavigator, MaterialTopTabNavigationEventMap} from '@react-navigation/material-top-tabs';
import {Text, TouchableOpacity, View, TouchableWithoutFeedback, useWindowDimensions} from 'react-native';
import {NavigationHelpers, NavigationProp, NavigationState, ParamListBase, Route, TabNavigationState, useNavigation} from '@react-navigation/native';

// Import Screens
import ActivityDetailsDescriptionScreen from '../../pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsDescriptionScreen/Code';
import ActivityDetailsAddressSecretScreen from '../../pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/ActivityDetailsAddressSecretScreen';
import ActivityDetailsAddressScreen from '../../pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAddressScreen/Code';
import ActivityDetailsOnlineScreen from '../../pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsOnlineScreen/Code';
import ActivityParticipantsScreen from '../../pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsAttendeesScreen/Code';
import ActivityDetailsChatScreen from '../../pages/ActivityModule/ActivityDetailsSection/ActivityDetailsScreens/ActivityDetailsChatScreen/Code';

// import Modals
import MyModal from '../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';
import ActivityAddressModal from '../../components/ModalPopUpModule/ModalSection/ActivityAdressModal/Code';
// import ActivityParticipantsModal from "../../components/Modal/ActivityDetails/ActivityParticipantsModal";
import ActivityJoinWaitingListModal from '../../components/ModalPopUpModule/ModalSection/ActivityJoinWaitingListModal/Code';

//import Vectors
import {Vectors} from '../../constants/Vectors';

//import services
import {ParticipantsServices} from '../../services/activities/ParticipantsServices';
import {ActivityServices} from '../../services/activities/ActivityServices';

// import fonction utils
import activityParticpate from '../../services/activities/ActivityParticpate';

// Import Contexts
import {useActivityModal} from '../../contexts/ActivityModalContext';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../redux/Store';
import ActivitiesSlice from '../../redux/Features/Activity/activitySlice';
import ChatModal from '../../components/ModalPopUpModule/ModalSection/ChatModal/Code';
import {useError} from '../../contexts/ErrorContext';
import {useActivityUpdate} from '../../contexts/ActivityUpdateContext';

import {Activity} from '../../redux/Features/Activity/activityTypes';
import {User} from '../../redux/Features/Users/userTypes';

// Import Styles
import styles from './Styles/Web';
import ActivityDetailsResponsive from '../../pages/ActivityModule/ActivityDetailsSection/ActivityDetailsResponsive/Code';
import {MaterialTopTabDescriptorMap} from '@react-navigation/material-top-tabs/lib/typescript/src/types';

const Tab = createMaterialTopTabNavigator();

interface CustomTabBarProps {
  state: TabNavigationState<ParamListBase>;
  navigation: NavigationHelpers<ParamListBase, MaterialTopTabNavigationEventMap>;
  descriptors: MaterialTopTabDescriptorMap;
  setModalAddressVisible: (_value: boolean) => void;
}

const CustomTabBar = (props: CustomTabBarProps) => {
  const {state, descriptors, navigation, setModalAddressVisible} = props;
  const {user} = useSelector((state: RootState) => state.user);
  const {activityView} = useSelector((state: RootState) => state.activities);
  return (
    <View style={{flexDirection: 'row'}}>
      {state.routes.map((route: {key: string | number; name: string}, index: number) => {
        const {options} = descriptors[route.key];
        const label = options.tabBarLabel ?? options.title ?? route.name;
        const isFocused = state.index === index;

        const onPress = async () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key as string,
            canPreventDefault: true,
          });
          if (
            (route.name === 'Address' || route.name === 'Online') &&
            !ParticipantsServices.isUserParticipate(activityView, user._id) &&
            !!activityView.addressOnlyForAttendees
          ) {
            setModalAddressVisible(true);
            return;
          }

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={index}
            role="button"
            onPress={onPress}
            style={{
              backgroundColor: isFocused ? '#59C09B' : 'gray',
              borderLeftWidth: index > 0 ? 2 : 0,
              borderColor: 'white',
              ...styles.buttonNav,
            }}>
            <View style={{flexDirection: 'row', justifyContent: 'center'}}>
              {index === 0 ? (
                isFocused ? (
                  <Vectors.NavbarEditInfoColors width={28} height={28} />
                ) : (
                  <Vectors.NavbarEditInfo width={28} height={28} />
                )
              ) : null}
              {activityView.location.address === '' || activityView.location.address === null ? ( // FR Si l'activité est en ligne
                index === 1 ? (
                  isFocused ? (
                    <Vectors.GeneralColorsLinkChain width={28} height={28} />
                  ) : (
                    <Vectors.GeneralBlackAndWhiteLinkChain width={28} height={28} />
                  )
                ) : null
              ) : index === 1 ? ( // FR Si l'activité est physique
                isFocused ? (
                  <Vectors.PinPointColors width={28} height={28} />
                ) : (
                  <Vectors.NavbarPinPointMiddle width={28} height={28} />
                )
              ) : null}
              {index === 2 ? (
                isFocused ? (
                  <Vectors.NavbarMembersBottom width={28} height={28} />
                ) : (
                  <Vectors.NavbarMembersMiddle width={28} height={28} />
                )
              ) : null}

              <Text
                style={{
                  color: isFocused ? 'gray' : 'white',
                  ...styles.titleText,
                }}>
                {label as ReactNode}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const CustomTabletTabBar = (props: CustomTabBarProps) => {
  const {state, descriptors, navigation, setModalAddressVisible} = props;
  const {user} = useSelector((state: RootState) => state.user);
  const {activityView} = useSelector((state: RootState) => state.activities);
  return (
    <View style={{flexDirection: 'row'}}>
      {state.routes.map((route: Route<string>, index: number) => {
        const {options} = descriptors[route.key];
        const label = options.tabBarLabel ?? options.title ?? route.name;
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (
            (route.name === 'Address' || route.name === 'Online') &&
            !ParticipantsServices.isUserParticipate(activityView, user._id) &&
            !!activityView.addressOnlyForAttendees
          ) {
            setModalAddressVisible(true);
            return;
          }

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={index}
            role="button"
            onPress={onPress}
            style={{
              backgroundColor: isFocused ? '#59C09B' : 'gray',
              borderRightWidth: index <= 1 ? 2 : 0,
              ...styles.buttonNav,
            }}>
            <Text
              style={{
                color: isFocused ? 'gray' : 'white',
                ...styles.titleText,
              }}>
              {typeof label === 'string' ? label : label({focused: isFocused, color: isFocused ? 'gray' : 'white', children: label.toString()})}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const   ActivityDetailsTabNavigator = () => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const {width} = useWindowDimensions();
  const isMobile = width <= 425;
  const isTablet = width <= 768 && !isMobile;
  const {translations} = useSelector((state: RootState) => state.language);
  const {activityView} = useSelector((state: RootState) => state.activities);
  if (!activityView._id) navigation.navigate('CalendarResponsive');
  const {author} = useSelector((state: RootState) => state.activities);
  const {activityModalOpen, setActivityModalOpen} = useActivityModal();
  const {error, setError, clearError} = useError();
  const {newActivity, setNewActivity} = useActivityUpdate();
  const {user} = useSelector((state: RootState) => state.user);
  const [modalAddressVisible, setModalAddressVisible] = useState(false);
  const [modalWaitingListVisible, setModalWaitingListVisible] = useState(false);
  const dispatch = useDispatch();

  const setActivityView = (data: Activity) => {
    dispatch(ActivitiesSlice.actions.setActivityView({...data}));
  };

  const [activities, setActivities] = useState<Activity[]>([]);
  const [activitiesLoading, setActivitiesLoading] = useState<boolean>(true);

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
    if (newActivity && newActivity !== activityView) setActivityView(newActivity);
    fetchActivities();
  }, [newActivity]);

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
    .filter(activity => new Date(activity.date) >= new Date()); // le filtre qui permet d'exclure les activitées passé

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
      return true;
    } else if (activityView.attendees?.includes(user?._id) || valideDate()) {
      return true;
    }
    showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonConflictOfActivityErrorMessage);
    return false;
  };

  const handleParticipate = async (
    activityView: Activity,
    setActivityView: (_data: Activity) => void,
    navigation: Omit<NavigationProp<ReactNavigation.RootParamList>, 'getState'> & {
      getState(): NavigationState | undefined;
    },
    user: User,
    modalWaitingListVisible: boolean,
    setModalWaitingListVisible: {(_value: React.SetStateAction<boolean>): void},
  ) => {
    await activityParticpate(activityView, setActivityView, navigation, user, setModalWaitingListVisible);

    const activityResponse = await ActivityServices.getActivity(activityView._id);
    const updatedActivity = activityResponse.data;

    setNewActivity(updatedActivity);
  };

  const action = (
    activityView: Activity,
    user: {_id: string},
    setActivityView: (_data: Activity) => void,
    setModalWaitingListVisible: {(_value: React.SetStateAction<boolean>): void},
  ) => {
    if (!ParticipantsServices.isUserInWaitingList(activityView, user._id)) {
      ParticipantsServices.joinWaitingList(activityView, user._id, setActivityView, setModalWaitingListVisible);
      setModalWaitingListVisible(false);
      return;
    } else {
      ParticipantsServices.leaveWaitingList(activityView, user._id, setActivityView, setModalWaitingListVisible);
      setModalWaitingListVisible(false);
      return;
    }
  };

  const showErrorInHeader = (errorMessage: string) => {
    setModalAddressVisible(false);
    setError(errorMessage);
    navigation.setOptions({
      headerTitle: () => (
        <Text
          style={{
            fontSize: 20,
            color: 'white',
            fontWeight: 'bold',
            flexWrap: 'wrap',
            textAlign: 'center',
          }}>
          {errorMessage}
        </Text>
      ),
      headerStyle: {backgroundColor: 'red'},
    });
  };

  const resetHeader = () => {
    clearError();
    navigation.setOptions({
      headerTitle: null,
      title: author && author.firstName ? `${author.firstName.toUpperCase()} organize` : 'Unknown User organize',
      headerShown: isMobile,
      headerStyle: {backgroundColor: '#59C09B'},
      headerTintColor: 'white',
      headerTitleStyle: {fontWeight: 'bold', fontSize: 20},
      headerTitleAlign: 'center',
    });
  };

  return (
    <View style={{flex: 1, flexDirection: 'row'}}>
      {isTablet || isMobile ? (
        <TouchableWithoutFeedback onPress={resetHeader} disabled={!error}>
          <View style={{flex: 1}}>
            <MyModal modalVisible={modalAddressVisible} onClose={() => setModalAddressVisible(false)} w={400}>
              <ActivityAddressModal
                setModalVisible={setModalAddressVisible}
                action={() => {
                  if (validateContition()) {
                    handleParticipate(activityView, setActivityView, navigation, user, modalWaitingListVisible, setModalWaitingListVisible);
                  }
                  setModalAddressVisible(false);
                }}
              />
            </MyModal>
            <MyModal modalVisible={modalWaitingListVisible} onClose={() => setModalWaitingListVisible(false)} w={400}>
              <ActivityJoinWaitingListModal
                action={() => action(activityView, user, setActivityView, setModalWaitingListVisible)}
                setModalVisible={setModalWaitingListVisible}
                activity={activityView}
                user={user}
              />
            </MyModal>
            {ParticipantsServices.isUserParticipate(activityView, user._id) ? (
              <ChatModal
                isVisible={activityModalOpen}
                activityId={activityView._id}
                closeModal={() => setActivityModalOpen(false)}
                participants={activityView.attendees ?? []}
              />
            ) : ParticipantsServices.isUserInWaitingList(activityView, user._id) ? (
              <MyModal modalVisible={activityModalOpen} onClose={() => setActivityModalOpen(false)} w={400}>
                <ActivityJoinWaitingListModal
                  action={() => action(activityView, user, setActivityView, setActivityModalOpen)}
                  setModalVisible={setActivityModalOpen}
                  activity={activityView}
                  user={user}
                  text={
                    translations.JsonActivityPages.JsonActivityScreen.JsonActivityDetails.JsonActivityDetailsNavigator.JsonUserInWaitingListMessage
                  }
                />
              </MyModal>
            ) : (
              <MyModal modalVisible={activityModalOpen} onClose={() => setActivityModalOpen(false)} w={400}>
                <ActivityAddressModal
                  setModalVisible={setActivityModalOpen}
                  action={() => {
                    if (validateContition()) {
                      handleParticipate(activityView, setActivityView, navigation, user, modalWaitingListVisible, setModalWaitingListVisible);
                    }
                    setActivityModalOpen(false);
                  }}
                />
              </MyModal>
            )}
            <Tab.Navigator
              tabBar={props =>
                isTablet ? (
                  <CustomTabletTabBar setModalAddressVisible={setModalAddressVisible} {...props} />
                ) : (
                  <CustomTabBar setModalAddressVisible={setModalAddressVisible} {...props} />
                )
              }
              initialRouteName="Description">
              <Tab.Screen
                name="Description"
                options={{tabBarLabel: translations.JsonActivityPages.JsonActivityScreen.JsonDescription}}
                component={ActivityDetailsDescriptionScreen}
                initialParams={{showErrorInHeader}}
              />
              {!!activityView.addressOnlyForAttendees && !ParticipantsServices.isUserParticipate(activityView, user._id) ? (
                <Tab.Screen
                  name={activityView.infoLine !== '' ? 'Online' : 'Address'}
                  options={{
                    tabBarLabel:
                      activityView.infoLine !== ''
                        ? translations.JsonActivityPages.JsonActivityScreen.JsonOnline
                        : translations.JsonActivityPages.JsonActivityScreen.JsonAddress,
                  }}
                  component={ActivityDetailsAddressSecretScreen}
                />
              ) : activityView.infoLine === '' ? (
                <Tab.Screen
                  name="Address"
                  options={{tabBarLabel: translations.JsonActivityPages.JsonActivityScreen.JsonAddress}}
                  component={ActivityDetailsAddressScreen}
                />
              ) : (
                <Tab.Screen
                  name="Online"
                  options={{tabBarLabel: translations.JsonActivityPages.JsonActivityScreen.JsonOnline}}
                  component={ActivityDetailsOnlineScreen}
                />
              )}
              {!isTablet ? (
                <Tab.Screen
                  name="Participants"
                  options={{tabBarLabel: translations.JsonActivityPages.JsonActivityScreen.JsonParticipants}}
                  component={ActivityParticipantsScreen}
                />
              ) : (
                <Tab.Screen
                  name="Chat"
                  component={ActivityDetailsChatScreen}
                  options={{tabBarLabel: translations.JsonActivityPages.JsonActivityScreen.JsonChat}}
                  initialParams={{showErrorInHeader}}
                />
              )}
            </Tab.Navigator>
          </View>
        </TouchableWithoutFeedback>
      ) : (
        <ActivityDetailsResponsive />
      )}
    </View>
  );
};

export default ActivityDetailsTabNavigator;
