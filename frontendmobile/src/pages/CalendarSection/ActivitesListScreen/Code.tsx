//Fr Ce fichier permet d'afficher la liste des activités.(FrameFigma020)
//This file show activities Liste.(FrameFigma020)
import React, { useCallback, useState, useRef } from 'react';
import { nanoid } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { View, Platform, Text, TouchableOpacity, ActivityIndicator, Animated, useWindowDimensions } from 'react-native';

// import { useFocusEffect } from '@react-navigation/native';

// import components
import ActivityCard from '../../../components/CardSection/ActivityCard/Code';

// import Vectors Icons
import { RootState } from '../../../redux/Store';
import { Vectors } from '../../../constants/Vectors';
import { NavigationProp, ParamListBase, useFocusEffect } from '@react-navigation/native';
import UserSlice from '../../../redux/Features/Users/userSlice';
import { userServices } from '../../../services/user/UserServices';
import { formatDateWithDay } from '../../../utils/Functions/functions';
import { ActivityServices } from '../../../services/activities/ActivityServices';
import ActivitiesSlice from '../../../redux/Features/Activity/activitySlice';
import {User} from '../../../redux/Features/Users/userTypes';
import {Activity} from '../../../redux/Features/Activity/activityTypes';

// import styles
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

const ActivitiesScreen = ({ navigation }: { navigation: NavigationProp<ParamListBase> }) => {
  const { user, users } = useSelector((state: RootState) => state.user);
  const { activities } = useSelector((state: RootState) => state.activities);
  const { getAllUsers } = userServices;
  const { getActivities } = ActivityServices;
  const dispatch = useDispatch();
  const { width } = useWindowDimensions();
    const isSmallPhone = width < 400;

  const [loading, setLoading] = useState(true);
  const { language, translations } = useSelector((state: RootState) => state.language);
  const [currentTopSectionIndex, setCurrentTopSectionIndex] = useState(0);

  const sectionListRef = useRef(null);

  useFocusEffect(
    useCallback(() => {
      fetchActivitiesData();
      if (!users.length) fetchAllUser();

      setLoading(false);
    }, [])
  );

  const fetchAllUser = async () => {
    console.log("starting fetch all user");
    const all = await getAllUsers();
    console.log("the result of fetch all user ", all);
    if (all){
      dispatch(UserSlice.actions.setAllUsers({ id: nanoid(), value: all }));
    } 
  };

  const fetchActivitiesData = async () => {
    const isAdmin = (user.basicInfo.roleApp === "admin" || user.basicInfo.roleApp === "moderatorUser") ;

    const activitiesData = await getActivities(user._id, isAdmin);
    if (activitiesData) {
      dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities ));
      dispatch(ActivitiesSlice.actions.setUserOrganisedActivities({ id: nanoid(), value: activitiesData.userOrganisedActivities }));
      dispatch(ActivitiesSlice.actions.setUserCoOrganisedActivities({ id: nanoid(), value: activitiesData.userCoOrganisedActivities }));
      dispatch(ActivitiesSlice.actions.setNetworkUsers(
        activitiesData.networkUsers.map((user: User) => ({ id: user._id, name: user.userName }))
      ));

    }
    else console.log("failed to fetch activities data");
  };

  const numberUsersConnect: number = users.filter((user: User) => user.basicInfo.status !== 'offline').length;

  const isPrivilegedUser = user.basicInfo.roleApp === "admin" || user.basicInfo.roleApp === "moderatorUser";

  // 🇫🇷 Filtrage principal des activités à afficher dans la SectionList
  // 🇬🇧 Main filtering of activities to display in the SectionList
  const filteredActivities = activities.filter((activity: Activity) => {
    const activityDate = new Date(activity.schedule.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // 🇫🇷 Vérifie si l'utilisateur est approuvé pour cette activité
    // 🇬🇧 Checks if the user is approved for this activity
    const userIsApproved = !activity.social.unApprovedUsers?.includes(user._id);

    // 🇫🇷 Vérifie si l'activité est shadowban ou non
    // 🇬🇧 Checks if the activity is shadowbanned or not
    const activityIsVisible = !activity.basicInfo.isShadowBanned;

    const authorId = activity.basicInfo.author;
    const author = users.find((u: User) => u._id === authorId);

    // 🇫🇷 Vérifie si l'auteur est shadow ban
    // 🇬🇧 Checks if the author is shadowbanned
    const authorIsVisible = !(author?.basicInfo.isShadowBanned ?? false);

    const activityIsTodayOrFuture = activityDate >= today;

    // 🇫🇷 On affiche aussi les activités shadowban si l'utilisateur est admin/modérateur
    // 🇬🇧 Also show shadowbanned activities if user is admin/moderator
    const canSeeActivity = isPrivilegedUser || activityIsVisible || authorIsVisible;

    // 🇫🇷 Renvoie true si :
    //    - l'activité est aujourd'hui ou plus récente
    //    - l'utilisateur est approuvé
    //    - l'activité est visible (ou l'auteur, ou si l'utilisateur est admin)
    // 🇬🇧 Returns true if:
    //    - the activity is today or in the future
    //    - the user is approved
    //    - the activity or its author is visible (or the user is admin)
    return activityIsTodayOrFuture && userIsApproved && canSeeActivity;
  });

  const groupedActivities = [];

  // FR Traduit la date anglaise, il faut garder le format Jour Mois Numéro si on est en anglais
  // EN Translates the English, keep the format Day Month Number if we are in English
  const englishDateToTranslatedDate = (date: string) => {

    const cleanedDate = date.replace(/,/g, '');
    const dateArray = cleanedDate.split(' ');
    
    const translatedDay = translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures[`Json${dateArray[0]}`] || dateArray[0];
    const translatedMonth = translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth[`Json${dateArray[1]}`] || dateArray[1];

    return `${translatedDay} ${dateArray[2]} ${translatedMonth} ${dateArray[3]}`;
  }

  if (filteredActivities.length > 0) {
    const sortedActivities = filteredActivities.sort((a: Activity, b: Activity) => new Date(a.schedule.date).valueOf() - new Date(b.date).valueOf());
    const activitiesByDate = sortedActivities.reduce((acc: Record<string, Activity[]>, activity: Activity) => {
      const date = englishDateToTranslatedDate(formatDateWithDay(activity.schedule.date, language));
      if (!acc[date]) {
        acc[date] = [];
      }
      acc[date].push(activity);
      return acc;
    }, {});

    let index = 0;
    for (const [date, activities] of Object.entries(activitiesByDate)) {
      groupedActivities.push({ date, data: activities, index });
      index++;
    }
  }

  const scrollY = useRef(new Animated.Value(0)).current;

  const renderSectionHeader = ({ section }: { section: { date: string, index: number } }) => (
    <View style={styles.DateAndIconFilter}>
      <View style={styles.dateContainer} >
        <Vectors.Calendar width={30} height={30} />
        <Text style={[
          styles.DisplayDate,
          {
            color:
              section.index === currentTopSectionIndex
                ? '#F48A0D'
                : 'black',

            fontSize: isSmallPhone ? 17 : 16,
          },

        ]}>
          {section.date}
        </Text>
      </View>
    </View>
  );

  const renderItem = ({ item }: { item: Activity }) => (
    <View>
      <ActivityCard key={item._id} activity={item} userId={user._id} />
    </View >
  );


  const renderListHeader = () => (
    <View style={styles.listHeaderContainer}>
      <Text style={styles.centeredText}>
        {`${users.length} ${translations.JsonActivityPages.JsonActivityScreen.JsonMembers} ${numberUsersConnect} ${translations.JsonHomeScreen.JsonOnline}`}
      </Text>
    </View>
  );

  const translateY = scrollY.interpolate({
    inputRange: [0, 50],
    outputRange: [50, 1],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.container}>
      {loading && (!user?._id || !activities) ? <ActivityIndicator size={"large"} /> :
        <>  
          <Animated.SectionList
            ListHeaderComponent={renderListHeader}
            ref={sectionListRef}
            sections={groupedActivities as Array<{ date: string; data: Activity[]; index: number }>}
            keyExtractor={(item: Activity, index) => item._id + index.toString()}
            renderItem={renderItem}
            renderSectionHeader={renderSectionHeader}
            stickySectionHeadersEnabled
            showsVerticalScrollIndicator={false}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { y: scrollY } } }],
              { useNativeDriver: true }
            )}
            onViewableItemsChanged={({ viewableItems }) => {
              const sectionIndexesInView = viewableItems
                .filter(item => item.section)
                .map(item => item.section.index);

              if (sectionIndexesInView.length > 0) {
                const topMostSectionIndex = Math.min(...sectionIndexesInView);
                setCurrentTopSectionIndex(topMostSectionIndex);
              }
            }}
            viewabilityConfig={{
              itemVisiblePercentThreshold: 50,
            }}
            contentContainerStyle={{width:'100%'}}
          />

          <Animated.View style={[styles.fixedDateContainer, { transform: [{ translateY }] }]}>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('FilterScreen')}>
              <Vectors.GeneralBlackAndWhiteFilter width={18} height={18} color='white' />
              <Text style={styles.text}>{translations.JsonTopNav.JsonFilters}</Text>
            </TouchableOpacity>
          </Animated.View>


          <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate("CreateActivity")}>
            <View>
              <Vectors.Plus width={40} height={40} />
            </View>
          </TouchableOpacity>
        </>}
    </View>
  );
};

export default ActivitiesScreen;


