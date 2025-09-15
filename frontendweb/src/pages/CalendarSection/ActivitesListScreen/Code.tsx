//Fr Ce fichier permet d'afficher la liste des activités.(FrameFigma020)
//This file show activities Liste.(FrameFigma020)
import React, {useCallback, useState, useRef} from 'react';
import {nanoid} from '@reduxjs/toolkit';
import {useDispatch, useSelector} from 'react-redux';
import {View, Text, TouchableOpacity, ActivityIndicator, Animated, ScrollView} from 'react-native';

// import { useFocusEffect } from '@react-navigation/native';

// import components
import ActivityCard from '../../../components/CardSection/ActivityCard/Code';

// import contexts

// import sevrices

// import Vectors Icons
import {RootState} from '../../../redux/Store';
import {Vectors} from '../../../constants/Vectors';
import {NavigationProp, ParamListBase, useFocusEffect} from '@react-navigation/native';
import UserSlice from '../../../redux/Features/User/UserSlice';
import {userServices} from '../../../services/user/UserServices';
import {formatDateWithDay} from '../../../utils/Functions/functions';
import {ActivityServices} from '../../../services/activities/ActivityServices';
import ActivitiesSlice from '../../../redux/Features/Activities/AtivitiesSlice';
// import ImageCropperWeb from '../../../components/ImageCropperSection/ImageActivityCrop/Code';
import IUser from '../../../types/User/IUser';
import IActivity from '../../../types/Activity/IActivity';

// import styles
import StylesWeb from './Styles/Web';

const getStyles = () => {
  return StylesWeb;
};
const styles = getStyles();

const ActivitiesScreen = ({navigation}: {navigation: NavigationProp<ParamListBase>}) => {
  // const { activities, getActivities } = useActivity();
  // const { user, allUsers, getAllUsers } = useUser();
  const {user, allUsers} = useSelector((state: RootState) => state.user);
  const {activities} = useSelector((state: RootState) => state.activities);
  const {getAllUsers} = userServices;
  const {getActivities} = ActivityServices;
  const dispatch = useDispatch();

  // const { language, translations } = useLanguage();
  const [loading, setLoading] = useState(true);
  const {language, translations} = useSelector((state: RootState) => state.language);
  const [currentTopSectionIndex, setCurrentTopSectionIndex] = useState(0);
  // console.log("the user from the slice ", user)

  const sectionListRef = useRef(null);

  useFocusEffect(
    useCallback(() => {
      fetchActivitiesData();
      if (!allUsers.length) fetchAllUser();

      setLoading(false);
    }, []),
  );

  const fetchAllUser = async () => {
    console.log('starting fetch all user');
    const all = await getAllUsers();
    console.log('the result of fetch all user ', all);
    if (all) {
      dispatch(UserSlice.actions.setAllUsers({id: nanoid(), value: all}));
    }
  };

  const fetchActivitiesData = async () => {
    const isAdmin = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';

    const activitiesData = await getActivities(user._id, isAdmin);
    if (activitiesData) {
      dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));
      dispatch(ActivitiesSlice.actions.setUserOrganisedActivities({id: nanoid(), value: activitiesData.userOrganisedActivities}));
      dispatch(ActivitiesSlice.actions.setUserCoOrganisedActivities({id: nanoid(), value: activitiesData.userCoOrganisedActivities}));
      dispatch(ActivitiesSlice.actions.setNetworkUsers(activitiesData.networkUsers.map((user: IUser) => ({id: user._id, name: user.userName}))));
    } else console.log('failed to fetch activities data');
  };

  const numberUsersConnect: number = allUsers.filter((user: IUser) => user.status !== 'offline').length;

  const isPrivilegedUser = user.roleApp === 'adminUser' || user.roleApp === 'moderatorUser';

  // 🇫🇷 Filtrage principal des activités à afficher dans la SectionList
  // 🇬🇧 Main filtering of activities to display in the SectionList
  const filteredActivities = activities.filter((activity: IActivity) => {
    const activityDate = new Date(activity.date);
    const endDate = activity.endDate ? new Date(activity.endDate) : new Date(activityDate.setHours(activityDate.getHours() + 3));
    const today = new Date();

    // 🇫🇷 Vérifie si l'utilisateur est approuvé pour cette activité
    // 🇬🇧 Checks if the user is approved for this activity
    const userIsApproved = !activity.unApprovedUsers?.includes(user._id);

    // 🇫🇷 Vérifie si l'activité est shadowban ou non
    // 🇬🇧 Checks if the activity is shadowbanned or not
    const activityIsVisible = !activity.isShadowBanned;

    const authorId = activity.author;
    const author = allUsers.find((u: IUser) => u._id === authorId);

    // 🇫🇷 Vérifie si l'auteur est shadow ban
    // 🇬🇧 Checks if the author is shadowbanned
    const authorIsVisible = !(author?.isShadowBanned ?? false);

    const activityIsTodayOrFuture = endDate >= today;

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

    const translatedDay =
      translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures[`Json${dateArray[0]}`] || dateArray[0];
    const translatedMonth = translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth[`Json${dateArray[1]}`] || dateArray[1];

    return `${translatedDay} ${dateArray[2]} ${translatedMonth} ${dateArray[3]}`;
  };

  if (filteredActivities.length > 0) {
    const sortedActivities = filteredActivities.sort((a: IActivity, b: IActivity) => new Date(a.date).valueOf() - new Date(b.date).valueOf());
    const activitiesByDate = sortedActivities.reduce((acc: Record<string, IActivity[]>, activity: IActivity) => {
      const date = englishDateToTranslatedDate(formatDateWithDay(activity.date, language));
      if (!acc[date]) {
        acc[date] = [];
      }
      acc[date].push(activity);
      return acc;
    }, {});

    let index = 0;
    for (const [date, activities] of Object.entries(activitiesByDate)) {
      groupedActivities.push({date, data: activities, index});
      index++;
    }
  }

  const scrollY = useRef(new Animated.Value(0)).current;

  const renderSectionHeader = ({section}: {section: {date: string; index: number}}) => (
    <View style={styles.DateAndIconFilter}>
      <View style={styles.dateContainer}>
        <Vectors.Calendar width={25} height={25} />
        <Text
          style={[
            styles.DisplayDate,
            {
              color: section.index === currentTopSectionIndex ? '#F48A0D' : 'black',
            },
          ]}>
          {section.date}
        </Text>
      </View>
    </View>
  );

  const renderItem = ({item}: {item: IActivity}) => (
    <View>
      <ActivityCard key={item._id} activity={item} userId={user._id} />
    </View>
  );

  const renderListHeader = () => (
    <View style={styles.listHeaderContainer}>
      <Text style={styles.centeredText}>
        {`${allUsers.length} ${translations.JsonActivityPages.JsonActivityScreen.JsonMembers} ${numberUsersConnect} ${translations.JsonHomeScreen.JsonOnline}`}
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
      {loading && (!user?._id || !activities) ? (
        <ActivityIndicator size={'large'} />
      ) : (
        <ScrollView>
          <Animated.SectionList
            ListHeaderComponent={renderListHeader}
            ref={sectionListRef}
            sections={groupedActivities as Array<{date: string; data: IActivity[]; index: number}>}
            keyExtractor={(item: IActivity, index) => item._id + index.toString()}
            renderItem={renderItem}
            renderSectionHeader={renderSectionHeader}
            stickySectionHeadersEnabled
            showsVerticalScrollIndicator={false}
            onScroll={Animated.event([{nativeEvent: {contentOffset: {y: scrollY}}}], {useNativeDriver: true})}
            onViewableItemsChanged={({viewableItems}) => {
              const sectionIndexesInView = viewableItems.filter(item => item.section).map(item => item.section.index);

              if (sectionIndexesInView.length > 0) {
                const topMostSectionIndex = Math.min(...sectionIndexesInView);
                setCurrentTopSectionIndex(topMostSectionIndex);
              }
            }}
            viewabilityConfig={{
              itemVisiblePercentThreshold: 50,
            }}
            contentContainerStyle={{width: '100%'}}
          />

          <Animated.View style={[styles.fixedDateContainer, {transform: [{translateY}]}]}>
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('FilterScreen')}>
              <Vectors.GeneralBlackAndWhiteFilter width={25} height={25} color="white" />
              <Text style={styles.text}>{translations.JsonTopNav.JsonFilters}</Text>
            </TouchableOpacity>
          </Animated.View>

          <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('CreateActivity')}>
            <View>
              <Vectors.Plus width={40} height={40} />
            </View>
          </TouchableOpacity>
        </ScrollView>
      )}
    </View>
  );
};

export default ActivitiesScreen;
