// 🇫🇷 Cette page affiche les détails d'une activité, permet à l'utilisateur de participer ou de rejoindre la liste d'attente, et d'interagir avec les autres participants. (FrameFigma041) (FrameFigma042)
// 🇬🇧 This page displays details about an activity, allows the user to participate or join the waiting list, and interact with other participants. (FrameFigma041) (FrameFigma042)

import React, {useState, useEffect} from 'react';
import {Image, Pressable, ScrollView, Text, TouchableOpacity, useWindowDimensions, View} from 'react-native';
import {NavigationProp, ParamListBase, useNavigation, useRoute, useFocusEffect, Route} from '@react-navigation/native';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {MaterialTopTabBarProps} from '@react-navigation/material-top-tabs/lib/typescript/src/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';

// Import Contexts
import {useActivityUpdate} from '../../../../../contexts/ActivityUpdateContext';

// Import functions utils
import activityParticpate from '../../../../../services/activities/ActivityParticpate';
import deleteActivityParticipate from '../../../../../services/activities/ActivityParticpate';

// import services
import {ParticipantsServices} from '../../../../../services/activities/ParticipantsServices';
import {ActivityServices} from '../../../../../services/activities/ActivityServices';
import {updateUserPointsActivity} from '../../../../../services/user/UserServices';

// Import Components
import ActivityDetailsHeaderComponent from '../../../../../components/ActivitySection/ActivityDetailsHeader/Code';
import ActivityDetailsAuthorComponent from '../../../../../components/ActivitySection/ActivityDetailsAuthorOrganiser/Code';
import ActivityDetailsButtonTopComponent from '../../../../../components/ButtonSection/ActivityDetailsTopButton/Code';
import ActivityDetailsScrollBarParticipantsComponent from '../../../../../components/ActivitySection/ActivityDetailsScrollBarParticipants/Code';
import ActivityDetailsDescriptionComponent from '../../../../../components/ActivitySection/ActivityDetailsDescription/Code';
import ActivityDetailsButtonsBottomComponent from '../../../../../components/ButtonSection/ActivityDetailsBottomButton/Code';
import MetroOrPostalDisplayComponent from '../../../../../components/ActivitySection/ActivityDetailsMetroOrPostalDisplay/Code';
import ActivityDetailsParticipantsDisplay from '../../../../../components/ActivitySection/ActivityDetailsParticipantsDisplay/Code';
import BuyTicketButton from '../../../../../components/ButtonSection/BuyTicketButton/Code';
import SeeMoreButton from '../../../../../components/ButtonSection/SeeMoreButton/Code';
import SuccesModal from '../../../../../components/ModalPopUpModule/ModalSection/SuccesModal/Code';
import {CompleteProfileScreen} from '../../../../../components/ModalPopUpModule/AddFriendPopUpSection/CompleteProfileToChatScreen/Code';

// Import Modals
import MyModal from '../../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';
import ActivityWaitingListModal from '../../../../../components/ModalPopUpModule/ModalSection/ActivityJoinWaitingListModal/Code';

// import Vectors
import Vectors from '../../../../../constants/Vectors';
import {userServices} from '../../../../../services/user/UserServices';
import {RootState} from '../../../../../redux/Store';
import ActivitiesSlice from '../../../../../redux/Features/Activity/activitySlice';

// import Types
import {Activity} from '../../../../../redux/Features/Activity/activityTypes';
import {User} from '../../../../../redux/Features/Users/userTypes';

// Import Styles
import stylesMobile from './Styles/StyleMobile';
import stylesTablet from './Styles/StyleTablet';

const ListTab = createMaterialTopTabNavigator();

const toPascalCase = (string: string) => {
  return string
    .toLowerCase()
    .split(' ')
    .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const CustomTabBar: React.FC<MaterialTopTabBarProps> = ({state, descriptors, navigation}) => {
  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const isTablet = width <= 768 && !isMobile;

  return (
    <View style={stylesTablet.buttonsRow}>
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

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        let color;

        switch (index) {
          case 0:
            color = '#DAF1E9';
            break;
          case 1:
            color = '#FFDC6461';
            break;
          case 2:
            color = '#F4812442';
            break;
          case 3:
            color = '#FF2A0038';
            break;
          default:
            color = '#DAF1E9';
            break;
        }

        return (
          <TouchableOpacity
            key={index}
            role="button"
            onPress={onPress}
            style={{
              backgroundColor: color,
              width: `${22.5 * (isTablet ? 0.9 : 1)}%`,
              ...stylesTablet.buttonNav,
            }}>
            <View style={stylesTablet.buttonContent}>
              <Text style={{...stylesTablet.titleText, fontSize: 14 * (isTablet ? 0.9 : 1)}} adjustsFontSizeToFit={true}>
                {typeof label === 'string' ? label : label({focused: isFocused, color: isFocused ? 'gray' : 'white', children: label.toString()})}
              </Text>
              <View style={[stylesTablet.arrowDown, isFocused === true && {transform: [{rotate: '90deg'}]}]}>
                <Vectors.RightArrow />
              </View>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const groupItems = (data: string[] | Array<User>, itemsPerRow: number) => {
  const groupedItems = [];
  for (let i = 0; i < data.length; i += itemsPerRow) {
    groupedItems.push(data.slice(i, i + itemsPerRow));
  }
  return groupedItems;
};

// FR Affiche la liste des participants selon un filtre
// EN Show the attendees list with filters applied
const AttendeesListWrapper = () => {
  const {translations} = useSelector((state: RootState) => state.language);
  const {user, users} = useSelector((state: RootState) => state.user);
  const activityView = useSelector((state: RootState) => state.activities.activityView);
  const participants = ParticipantsServices.getParticipants(activityView, users);
  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const isTablet = width <= 768 && !isMobile;
  const [showAttendees, setShowAttendees] = useState(true);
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

  const groupedParticipants = groupItems(participants, isTablet ? Math.floor(width / 130) : Math.floor(((width - 300) * 0.65) / 130));
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{backgroundColor: '#ffffff', alignItems: 'center'}}>
      <ActivityDetailsParticipantsDisplay
        title={translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonAttendees}
        activity={activityView}
        data={participants}
        groupeData={groupedParticipants as unknown as User[]}
        setter={setShowAttendees}
        getter={() => showAttendees}
        isUserAuthor={user?._id === activityView.author}
        type="attendees"
        friendsNumber={activityView.friendsNumber ?? 0}
        minAge={minAge}
        maxAge={maxAge}
        hideTitle={true}
        style={{height: 480}}
      />
    </ScrollView>
  );
};
const WaitingListWrapper = () => {
  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const isTablet = width <= 768 && !isMobile;
  const {translations} = useSelector((state: RootState) => state.language);
  const {user, users} = useSelector((state: RootState) => state.user);
  const activityView = useSelector((state: RootState) => state.activities.activityView);
  const participants = ParticipantsServices.getParticipants(activityView, users);
  const waitingList = ParticipantsServices.getParticipantwaitingList(activityView, users);

  const [showAttendees, setShowAttendees] = useState(true);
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
  const groupedWaitingList = groupItems(waitingList, isTablet ? Math.floor(width / 130) : Math.floor(((width - 300) * 0.65) / 130));

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{backgroundColor: '#ffffff', alignItems: 'center'}}>
      <ActivityDetailsParticipantsDisplay
        title={translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonAttendees}
        activity={activityView}
        data={waitingList}
        groupeData={groupedWaitingList as unknown as User[]}
        setter={setShowAttendees}
        getter={() => showAttendees}
        isUserAuthor={user?._id === activityView.author}
        type="waitingList"
        friendsNumber={activityView.friendsNumber ?? 0}
        minAge={minAge}
        maxAge={maxAge}
        hideTitle={true}
        style={{height: 480}}
      />
    </ScrollView>
  );
};
const CoOrganizersWaitingListWrapper = () => {
  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const isTablet = width <= 768 && !isMobile;
  const {translations} = useSelector((state: RootState) => state.language);
  const {user, users} = useSelector((state: RootState) => state.user);
  const activityView = useSelector((state: RootState) => state.activities.activityView);
  const participants = ParticipantsServices.getParticipants(activityView, users);
  const [showAttendees, setShowAttendees] = useState(true);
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
  const CoOrganizersWaitingList = ParticipantsServices.getCoOrganizersWaitingList(activityView, users);

  const groupedCoOrganizersWaitingList = groupItems(CoOrganizersWaitingList, isTablet ? Math.floor(width / 130) : ((width - 300) * 0.65) / 130);

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{backgroundColor: '#ffffff', alignItems: 'center'}}>
      <ActivityDetailsParticipantsDisplay
        title={translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonAttendees}
        activity={activityView}
        data={CoOrganizersWaitingList}
        groupeData={groupedCoOrganizersWaitingList as unknown as User[]}
        setter={setShowAttendees}
        getter={() => showAttendees}
        isUserAuthor={user?._id === activityView.author}
        type="coOrganizersWaitingList"
        friendsNumber={activityView.friendsNumber ?? 0}
        minAge={minAge}
        maxAge={maxAge}
        hideTitle={true}
        style={{height: 480}}
      />
    </ScrollView>
  );
};
const UnapprovedListWrapper = () => {
  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const isTablet = width <= 768 && !isMobile;
  const {translations} = useSelector((state: RootState) => state.language);
  const {user, users} = useSelector((state: RootState) => state.user);
  const activityView = useSelector((state: RootState) => state.activities.activityView);
  const participants = ParticipantsServices.getParticipants(activityView, users);
  const unApprovedParticipants = ParticipantsServices.getUnApprovedParticipants(activityView, users);
  const [showAttendees, setShowAttendees] = useState(true);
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
  const groupedUnApprovedParticipants = groupItems(
    unApprovedParticipants,
    isTablet ? Math.floor(width / 130) : Math.floor(((width - 300) * 0.65) / 130),
  );
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{backgroundColor: '#ffffff', alignItems: 'center'}}>
      <ActivityDetailsParticipantsDisplay
        title={translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonAttendees}
        activity={activityView}
        data={unApprovedParticipants}
        groupeData={groupedUnApprovedParticipants as unknown as User[]}
        setter={setShowAttendees}
        getter={() => showAttendees}
        isUserAuthor={user?._id === activityView.author}
        type="unapprovedList"
        friendsNumber={activityView.friendsNumber ?? 0}
        minAge={minAge}
        maxAge={maxAge}
        hideTitle={true}
        style={{height: 480}}
      />
    </ScrollView>
  );
};

// FR Code responsable de l'affichage de la liste des participant de l'activité
// EN Code responsible of displaying the attendees list of the activity
const ParticipantsTab = () => {
  const {translations} = useSelector((state: RootState) => state.language);
  const {users} = useSelector((state: RootState) => state.user);
  const activityView = useSelector((state: RootState) => state.activities.activityView);
  const participants = ParticipantsServices.getParticipants(activityView, users);
  const waitingList = ParticipantsServices.getParticipantwaitingList(activityView, users);
  const CoOrganizersWaitingList = ParticipantsServices.getCoOrganizersWaitingList(activityView, users);
  const unApprovedParticipants = ParticipantsServices.getUnApprovedParticipants(activityView, users);

  return (
    <ListTab.Navigator
      screenOptions={{
        tabBarScrollEnabled: false,
      }}
      tabBar={props => <CustomTabBar {...props} />}>
      <ListTab.Screen
        name="Attendees"
        component={AttendeesListWrapper}
        options={{
          title: `${translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonAttendees} - (${participants.length})`,
        }}
      />
      <ListTab.Screen
        name="WaitingList"
        component={WaitingListWrapper}
        options={{
          title: `${translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonWaitingList} - (${waitingList.length})`,
        }}
      />
      <ListTab.Screen
        name="CoOrganizerWaitingList"
        component={CoOrganizersWaitingListWrapper}
        options={{
          title: `${translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonCoOrganizerWaitingList} - (${CoOrganizersWaitingList.length})`,
        }}
      />
      <ListTab.Screen
        name="UnapprovedList"
        component={UnapprovedListWrapper}
        options={{
          title: `${translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonUnapprovedList} - (${unApprovedParticipants.length})`,
        }}
      />
    </ListTab.Navigator>
  );
};

const ActivityDetailsDescriptionScreen = () => {
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const {width} = useWindowDimensions();
  const isMobile = width <= 480;
  const isTablet = width <= 768 && !isMobile;
  const {translations} = useSelector((state: RootState) => state.language);
  const [activity, setActivity] = useState<Activity | null>(null);
  const {activityView} = useSelector((state: RootState) => state.activities);
  const {user} = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  const setActivityView = (data: Activity) => {
    dispatch(
      ActivitiesSlice.actions.setActivityView({
        ...data,
      }),
    );
  };

  const setActivityViewClone = (data: Activity) => {
    // Clonage profond pour forcer le changement
    const clonedData = JSON.parse(JSON.stringify(data));
    dispatch(ActivitiesSlice.actions.setActivityView(clonedData));
  };

  const [modalWaitingListVisible, setModalWaitingListVisible] = useState(false);
  const toggleCompleteModal = () => setShowCompleteModal(!showCompleteModal);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [showSuccesModal, setShowSuccesModal] = useState(false);
  const route = useRoute();
  const {showErrorInHeader} = route.params as {showErrorInHeader: (_message: string) => void};
  const [activities, setActivities] = useState<Activity[]>([]);
  const [activitiesLoading, setActivitiesLoading] = useState<boolean>(true);
  const [activityCount, setActivityCount] = useState(0);
  const [userUpdate, setUserUpdate] = useState<User>();
  const {newActivity, setNewActivity} = useActivityUpdate();
  const startTimeHour = activityView.startTime ? activityView.startTime.hour : 0;
  const startTimeMinute = activityView.startTime ? activityView.startTime.minute : 0;
  const activityImage = activityView.activityImage ? activityView.activityImage : undefined;
  const [showSeeMoreModal, setShowSeeMoreModal] = useState(false);
  const langage = user?.preferences.appDisplayLanguages !== undefined ? user?.preferences.appDisplayLanguages : navigator.language;
  const activityDateString = toPascalCase(
    new Date(activityView.date).toLocaleDateString(`${langage.toLowerCase()}`, {
      dateStyle: 'full',
      formatMatcher: 'basic',
    }),
  );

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
      const date = new Date(event.date);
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

  // 🇫🇷 Méthode pour faire quitter un utilisateur à une activité et mettre à jour ses points.
  // 🇬🇧 Method to make a user leave an activity and update their points.
  const handleDeleteParticipate = async (
    activityView: Activity,
    setActivityView: React.Dispatch<React.SetStateAction<Activity | null>>,
    navigation: NavigationProp<ParamListBase>,
  ) => {
    try {
      const activityCopie = activityView;
      const userFetch = await userServices.getUserById(user?._id);
      if (userFetch) {
        await deleteActivityParticipate(activityView, setActivityView, navigation, userFetch, setModalWaitingListVisible);
      }

      const activity = await ActivityServices.getActivity(activityView._id);
      const activityData = activity.data;

      if (activityData) {
        if (activityCopie.social.coOrganizers?.includes(user?._id)) {
          await updateUserPointsActivity(user?._id, 'DeleteCoOrga');
        } else {
          await updateUserPointsActivity(user?._id, 'Delete');
        }
      }

      setNewActivity(activityData);
      setActivity(activityData);
      setActivityView(activityData);

      navigation.navigate('Description');
    } catch (error) {
      console.error('Error participating in activity:', error);
    }
  };

  const action = async (
    activityView: Activity,
    setActivityView: React.Dispatch<React.SetStateAction<Activity | null>>,
    user: User,
    setModalWaitingListVisible: React.Dispatch<React.SetStateAction<boolean>>,
  ) => {
    if (!ParticipantsServices.isUserInWaitingList(activityView, user._id)) {
      await ParticipantsServices.joinWaitingList(activityView, user._id, setActivityView, setModalWaitingListVisible);
      setModalWaitingListVisible(false);
      const activityResponse = await ActivityServices.getActivity(activityView._id);
      const updatedActivity = activityResponse.data;
      setActivityViewClone(updatedActivity);
      return;
    } else {
      await ParticipantsServices.leaveWaitingList(activityView, user._id, setActivityView, setModalWaitingListVisible);
      setModalWaitingListVisible(false);
      const activityResponse = await ActivityServices.getActivity(activityView._id);
      const updatedActivity = activityResponse.data;
      setActivityViewClone(updatedActivity);
      return;
    }
  };

  let widthButtons = 30;
  if (activityView.requestCoOrga) widthButtons = 50;
  if (activityView.coOrganizers?.includes(user?._id)) widthButtons = 70;
  if (user?._id === activityView.author) widthButtons = 25;

  return (
    <>
      <MyModal modalVisible={modalWaitingListVisible} onClose={() => setModalWaitingListVisible(false)} w={400}>
        <ActivityWaitingListModal
          action={() => (validateContition() ? action(activityView, () => setActivityView, user, setModalWaitingListVisible) : null)}
          setModalVisible={setModalWaitingListVisible}
          activity={activityView}
          user={user}
        />
      </MyModal>
      {!activityView ? (
        <ScrollView style={stylesMobile.container} showsVerticalScrollIndicator={false}>
          <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityDeleted}</Text>
          <Pressable onPress={() => navigation.navigate('CalendarResponsive')}>
            <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonViewAllActivities}</Text>
          </Pressable>
        </ScrollView>
      ) : isMobile ? (
        <ScrollView style={stylesMobile.container} showsVerticalScrollIndicator={false}>
          <View style={stylesMobile.top}>
            <ActivityDetailsHeaderComponent />
            {activityView.activityImage && <Image source={{uri: activityView.activityImage.toString()}} style={stylesMobile.image} />}

            <Pressable style={stylesMobile.heart} onPress={() => console.log('Pressed')}>
              <Vectors.UsersInteractionBlackAndWhiteHeartGrey width={32} height={32} />
            </Pressable>

            <ActivityDetailsAuthorComponent />
            <ActivityDetailsScrollBarParticipantsComponent />
            {!!activityView.metroStation || !!activityView.location?.postalCode ? (
              <MetroOrPostalDisplayComponent postal={activityView.location?.postalCode ?? ''} metroStation={activityView.metroStation ?? ''} />
            ) : null}
            <ActivityDetailsButtonTopComponent
              act={activityView}
              id={user?._id}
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
              aboutTitle={translations.JsonActivityPages.JsonActivityScreen.JsonActivityDescriptionScreen.JsonAboutEvent}
              content={activityView.description || ''}
            />
          </View>
          {/* </ScrollView> */}
          <View style={stylesMobile.bottom}>
            <ActivityDetailsButtonsBottomComponent id={user?._id} disabled={activityView.isPassed} />
          </View>
        </ScrollView>
      ) : (
        <>
          <ScrollView style={stylesTablet.mainContainer} showsVerticalScrollIndicator={false}>
            <View style={{flex: 1}}>
              <MyModal modalVisible={showSeeMoreModal} onClose={() => setShowSeeMoreModal(false)} w="60%" pad={5}>
                <View style={[stylesTablet.descriptionContainer, {width: '90%'}]}>
                  <Text style={stylesTablet.descriptionText}>{activityView.description}</Text>
                </View>
              </MyModal>
              <View style={stylesTablet.activityInfos}>
                <ScrollView
                  scrollEnabled={true}
                  style={{flex: 1, backgroundColor: 'white'}}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{flexGrow: 1}}>
                  <View style={stylesTablet.activityTitleContainer}>
                    <Text style={stylesTablet.activityTitleText}>{activityView.title}</Text>
                  </View>
                  <View style={stylesTablet.activityDateContainer}>
                    <View style={stylesTablet.activityStartHourDateContainer}>
                      <Text style={stylesTablet.activityStartHour}>
                        {' '}
                        {startTimeHour}:{startTimeMinute}{' '}
                      </Text>
                    </View>
                    <View style={stylesTablet.activityStartHourDateContainer}>
                      <Text style={stylesTablet.activityDate}>{activityDateString}</Text>
                    </View>
                  </View>
                  <View style={stylesTablet.buttonTranslateContainer}>
                    <Pressable style={stylesTablet.buttonTranslate} onPress={() => alert('selectionner langue')}>
                      <Text>{translations.JsonActivityPages.JsonActivityScreen.JsonTranslate}</Text>
                    </Pressable>
                  </View>
                  <View style={stylesTablet.imageDescriptionContainer}>
                    <View style={stylesTablet.activityImageOrgaContainer}>
                      <Image source={{uri: activityImage?.toString()}} style={stylesTablet.activityImage} resizeMode="stretch" />
                      <ActivityDetailsAuthorComponent />
                    </View>
                    <View style={stylesTablet.descriptionContainer}>
                      <Text style={stylesTablet.descriptionText} numberOfLines={12} ellipsizeMode="tail">
                        {activityView.description}
                      </Text>
                      <View style={stylesTablet.descriptionButtonsContainer}>
                        {activityView.hasPrice ?? <BuyTicketButton onPress={() => alert('Achat ticket')} style={{marginTop: 4}} />}
                        <SeeMoreButton onPress={() => setShowSeeMoreModal(true)} />
                      </View>
                    </View>
                  </View>
                  <View style={stylesTablet.buttonsRow}>
                    <ActivityDetailsButtonTopComponent
                      act={activityView}
                      id={user?._id}
                      cbParticipate={() => {
                        handleParticipate(activityView, () => setActivityView, navigation, modalWaitingListVisible, setModalWaitingListVisible);
                      }}
                      cbLeave={() => {
                        setModalWaitingListVisible(true);
                      }}
                      cbInvite={() => navigation.navigate('InviteFriends', {userId: user?._id, activityTitle: activityView.title})}
                      disabled={activityView.isPassed}
                      cbDeleteParticipate={() => {
                        handleDeleteParticipate(activityView, () => setActivityView, navigation);
                      }}
                      style={activityView ? {flexDirection: 'row', gap:2} : {width: `${widthButtons}%`, flexDirection: 'row',marginLeft: 250, gap:2}}
                      scale={isTablet ? 0.75 : 1}
                    />
                    <ActivityDetailsButtonsBottomComponent
                      id={user?._id}
                      disabled={activityView.isPassed}
                      style={activityView ? { flexDirection: 'row' , marginLeft:2, gap:2} : {width: `${100 - widthButtons}%`, flexDirection: 'row',marginLeft: 25, gap:2}}
                      scale={isTablet ? 0.75 : 1}
                    />
                  </View>
                  <ParticipantsTab />
                </ScrollView>
              </View>
            </View>
          </ScrollView>
        </>
      )}
      {/* 🇫🇷 Ce modal s'affiche si l'utilisateur participe à sa 5ᵉ activité sans date de naissance (profil secret),ou à sa 10ᵉ, 15ᵉ ou 20ᵉ activité pour compléter la section « À propos de moi ». */}
      {/* 🇬🇧 This modal appears if the user joins their 5th activity without a date of birth (secret profile),or at their 10th, 15th, or 20th activity to complete the "About Me" section. */}
      <CompleteProfileScreen
        onClose={toggleCompleteModal}
        isVisible={showCompleteModal}
        userFriendId={user?._id}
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

export default ActivityDetailsDescriptionScreen;
