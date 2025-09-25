// Fr  Styles de CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )
// En  Styles of CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )

import React, { useState } from 'react';
import { View, Text, Platform } from 'react-native';
import Web from './Styles/Web';
import { useSelector, useDispatch } from 'react-redux';
import {nanoid} from '@reduxjs/toolkit';

//import {NavigationProp, ParamListBase, useNavigation} from '@react-navigation/native';
import { RootState } from '../../../../redux/Store';
import { CreateActivityTopicDescriptionScreenProps } from '../../../../types/Activity/CreateActivityTypes';
import BottomWhiteNavigator from '../../../../navigation/BottomNavigator/BottomWhiteNavigator/Code';
import ActivityDetailsInputTextDescription from '../../../../components/ActivitySection/ActivityDetailsInputTextDescription/Code';
import CreateActivityTopicScreen from '../../../../components/ActivitySection/ActivityDetailsTopic/Code';
import ActivityDetailsPhoto from '../../../../components/ActivitySection/ActivityDetailsPhoto/Code';
import {ActivityCRUD, ActivityImage} from '../../../../services/activities/ActivityCRUD';
import {ActivityServices} from '../../../../services/activities/ActivityServices';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';
import ActivitiesSlice, {CurrentActivityDate, CurrentActivitySwitch} from '../../../../redux/Features/Activities/AtivitiesSlice';
import {User} from '../../../../redux/Features/Users/userTypes';

//navigateToCalendar
type Props = CreateActivityTopicDescriptionScreenProps & {
  navigateToCalendar: () => void;
};

const CreateActivityTopicDescriptionScreen = ({ onPrevStep, navigateToCalendar }: Props) => {

  const { translations } = useSelector((state: RootState) => state.language);
  const [isDescription1, setIsDescription1] = useState<boolean>(false);
  const [isDescription2, setIsDescription2] = useState<boolean>(false);
  const [isTopic, setIsTopic] = useState<boolean>(false);
  const [isPhoto, setIsPhoto] = useState<boolean>(false);
  const [isHeaderTitle, setIsHeaderTitle] = useState<boolean>(false);
  const [titleDescriptionTopic, setTitleDescriptionTopic] = useState<string>(translations.JsonActivityPages.JsonActivityScreen.JsonDescriptionTopicActivity);
  //const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const {currentActivity} = useSelector((state: RootState) => state.activities);
  const {user} = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();
  const setCurrentActivity = (data: Activity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  };
  const setCurrentActivityDate = (data: CurrentActivityDate) => {
    dispatch(
      ActivitiesSlice.actions.setCurrentActivityDate({
        ...data,
      }),
    );
  };

  const setCurrentActivitySwitch = (data: CurrentActivitySwitch) => {
    dispatch(
      ActivitiesSlice.actions.setCurrentActivitySwitch({
        ...data,
      }),
    );
  };
  const initialActivityImage: ActivityImage = currentActivity?.activityImage
    ? typeof currentActivity.activityImage === 'string'
      ? currentActivity.activityImage
      : {
          file: currentActivity.activityImage.file
            ? {uri: URL.createObjectURL(currentActivity.activityImage.file), mime: currentActivity.activityImage.file.type}
            : undefined,
          imageUrl: currentActivity.activityImage.imageUrl,
        }
    : '';
  const [activityImage, setActivityImage] = useState<ActivityImage>(initialActivityImage);
  const topicTitle = translations.JsonActivityPages.JsonActivityManagement.JsonChooseTopicScreen.JsonChooseTopic;
  //const descriptionTitle = 
  // 🇫🇷 fonction qui permet d'obtenir le type de l'image
  const getImageType = (uri: string): string => {
    const extension = uri.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'png':
        return 'image/png';
      case 'gif':
        return 'image/gif';
      default:
        return 'image/jpeg'; // par défaut
    }
  };
  const fetchActivitiesData = async () => {
    const isAdmin = user.basicInfo.roleApp === 'admin' || user.basicInfo.roleApp === 'moderatorUser';
    const activitiesData = await ActivityServices.getActivities(user._id, isAdmin);
    if (activitiesData) {
      dispatch(ActivitiesSlice.actions.setActivities(activitiesData.activities));
      dispatch(ActivitiesSlice.actions.setUserOrganisedActivities({id: nanoid(), value: activitiesData.userOrganisedActivities}));
      dispatch(ActivitiesSlice.actions.setUserCoOrganisedActivities({id: nanoid(), value: activitiesData.userCoOrganisedActivities}));
      dispatch(
        ActivitiesSlice.actions.setNetworkUsers(activitiesData.networkUsers.map((user: User) => ({id: user._id, name: user.basicInfo.pseudo, ...user}))),
      );
    }
    // dispatch(ActivitiesSlice.actions.setStateValue({ id: nanoid(), value: { activities: activitiesData.activities } }));
    else console.log('failed to fetch activities data');
  };
  const [isSavingActivity, setIsSavingActivity] = useState(false);
  const saveActivity = async () => {
    setIsSavingActivity(true);
    try {
      const activityImageFile = (activityImage as {file: File; imageUrl: string}).file;
      const activityImageUrl = (activityImage as {file: File; imageUrl: string}).imageUrl;

      let image = null;
      if (Platform.OS === 'web') {
        image = activityImageFile;
      } else {
        // 🇫🇷 Extraction du nom de fichier depuis l'URI
        const fileName = activityImageUrl.split('/').pop();
        // 🇫🇷 Détermination du type de l'image
        const fileType = getImageType(activityImageUrl);

        image = {
          uri: activityImageUrl,
          name: fileName || `activity_${Date.now()}.jpg`,
          type: fileType || 'image/jpeg',
        };
      }

      const formattedImage: ActivityImage =
        typeof image === 'object' && 'uri' in image ? {file: undefined, imageUrl: image.uri} : {file: image as File, imageUrl: ''};

      // const newActivity = await ActivityCRUD.CreateActivity(currentActivity, formattedImage);

      // ✅ Récupérer les utilisateurs bloqués
      const listBlockedUsers = user.blockList || [];

      // ✅ Ajouter ces utilisateurs à la liste unApprovedUsers de l'activité
      const initialUnapproved = currentActivity.unApprovedUsers || [];

      const updatedUnapprovedUsers = [...new Set([...initialUnapproved.map(String), ...listBlockedUsers.map(String)])];

      // ✅ Préparer une nouvelle version de l'activité avec la liste à jour
      const activityWithBlocked = {
        ...currentActivity,
        unApprovedUsers: updatedUnapprovedUsers,
      };

      // ✅ Créer l'activité
      const newActivity = await ActivityCRUD.CreateActivity(activityWithBlocked, formattedImage);

      if (newActivity) {
        await fetchActivitiesData();
        //Vider le context
        setCurrentActivity({} as Activity);
        setCurrentActivityDate({
          date: '',
          endTime: '',
          selectedDate: '',
          switchBtn: false,
          id: '',
          _id: '',
        });
        setCurrentActivitySwitch({
          date: undefined,
          endTime: '',
          price: false,
          switchBtn: false,
          butLoc: '',
          googleResponse: undefined,
          switchMetroBtn: false,
          conditionNeedLoc: false,
          switchBtn18: false,
          switchBtn17: false,
          switchBtn16: false,
          switchBtn15: false,
          switchBtn14: false,
          switchBtn7: false,
          switchBtn8: false,
          switchBtn9: false,
          switchBtn10: false,
          switchBtn11: false,
          switchBtn12: false,
          switchBtn13: false,
          switchBtn6: false,
          switchBtn5: false,
          switchBtn4: false,
          switchBtn3: false,
          switchBtn2: false,
          switchBtn1: false,
          switchBtnOption: false,
          switchBtnUnlimitted: false,
          guestWithFriends: false,
          ageRestriction: false,
          manageParityIsSelected: false,
          id: '',
          _id: '',
          repeatEvent: false,
        });
        navigateToCalendar();
      } else {
        console.error('Échec de la sauvegarde de l activité sur le serveur:');
      }
    } catch (error) {
      console.error('Erreur lors de la sauvegarde de l activité:', error);
    } finally {
      setIsSavingActivity(false);
    }
  };
  const handleNextStep = async () => {
    if(!isDescription1){
      setIsHeaderTitle(true);
      setTitleDescriptionTopic(translations.JsonActivityPages.JsonActivityManagement.JsonExplainYourActivityScreen.JsonDescriptionErrorMessage); 
      setInterval(() => {
        // Logique à exécuter toutes les 7 secondes
        setTitleDescriptionTopic(translations.JsonActivityPages.JsonActivityScreen.JsonManageInviteActivity);
        setIsHeaderTitle(false);
      }, 7000); // 7000 ms = 7 secondes
      return;
    }
    if(!isDescription2){
      setIsHeaderTitle(true);
      setTitleDescriptionTopic(translations.JsonActivityPages.JsonActivityManagement.JsonExplainYourActivityScreen.JsonDescriptionErrorMessage); 
      setInterval(() => {
        // Logique à exécuter toutes les 7 secondes
        setTitleDescriptionTopic(translations.JsonActivityPages.JsonActivityScreen.JsonManageInviteActivity);
        setIsHeaderTitle(false);
      }, 7000); // 7000 ms = 7 secondes
      return;
    }
    if(!isTopic){
      setIsHeaderTitle(true);
      setTitleDescriptionTopic(translations.JsonActivityPages.JsonActivityManagement.JsonChooseTopicScreen.JsonTopicErrorMessage); 
      setInterval(() => {
        // Logique à exécuter toutes les 10 secondes
        setTitleDescriptionTopic(translations.JsonActivityPages.JsonActivityScreen.JsonManageInviteActivity);
        setIsHeaderTitle(false);
      }, 10000); // 10000 ms = 10 secondes
      return;
    }
    if(!isPhoto){
      setIsHeaderTitle(true);
      setTitleDescriptionTopic(translations.JsonActivityPages.JsonActivityManagement.JsonExplainYourActivityScreen.JsonImageErrorMessage); 
      setInterval(() => {
        // Logique à exécuter toutes les 7 secondes
        setTitleDescriptionTopic(translations.JsonActivityPages.JsonActivityScreen.JsonManageInviteActivity);
        setIsHeaderTitle(false);
      }, 7000); // 7000 ms = 7 secondes
      return;
    }
    if (!activityImage){
      return;
    }

    await saveActivity();
  }
  const handlePrevStep = () => {
    onPrevStep();
  }

  return (
    <View style={Web.container}>
      <View style={Web.titleContainer}>        
        <View style={{...Web.bande, backgroundColor: isHeaderTitle ? 'red' : '#59C09B'}}>
          <Text style={Web.bandeTitle}>
            {titleDescriptionTopic}
          </Text>
        </View>
      </View>
      <View style={Web.mediumContainer}>
        <View style={Web.inputDescription}>
          <View style={Web.titleActivity}>
            <Text style={Web.titleText}>{translations.JsonActivityPages.JsonActivityScreen.JsonDescriptionMeeting}</Text>
          </View>
          <ActivityDetailsInputTextDescription setIsDescription1={setIsDescription1} setIsDescription2={setIsDescription2}/>
        </View>
        <View style={Web.topicPhoto}>
          <View style={Web.titleActivity}>
            <Text style={Web.titleText}>{topicTitle}</Text>
          </View>
          <View style={Web.topic}>
            <CreateActivityTopicScreen setIsTopic={setIsTopic}/>
          </View>
          <View style={Web.photo}>
            <ActivityDetailsPhoto setIsPhoto={setIsPhoto} setActivityImage={setActivityImage} activityImage={activityImage}/>
          </View>
        </View>
      </View>
      <View style={Web.buttonContainer}>
        <BottomWhiteNavigator 
          items={[
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: () => handlePrevStep()},
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonPublishButton, onPress: () => {if (!isSavingActivity) handleNextStep()}, disabled: !isPhoto || !isTopic || !isDescription2 || !isDescription1 },
          ]}
        />  
      </View>
    </View>
  );
};

export default CreateActivityTopicDescriptionScreen;
