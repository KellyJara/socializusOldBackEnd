// 🇫🇷 Cette page affiche l'étape 1 pour modifier une activité(FrameFigma031)
// 🇬🇧 This page displays the first step to Create an activity(FrameFigma031)
import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Pressable, Modal, TouchableWithoutFeedback } from 'react-native';
import { useNavigation, useFocusEffect  } from '@react-navigation/native';

// 🇫🇷 import components
import SwitchBtn from '../../../../components/ButtonSection/SwitchButton/Code';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import BottomWhiteNavigator from '../../../../navigation/BottomNavigator/BottomWhiteNavigator/Code';
import ProgressBar from '../../../../components/ProgressBarSection/Code';

// 🇫🇷 Importation utils
import { ActivityServices } from '../../../../services/activities/ActivityServices';

// 🇫🇷 Import des contexts
import DatePickerModal from '../../../../components/PickerSection/DatePicker/Code';
import TimePicker from '../../../../components/PickerSection/TimePicker/Code';
import ActivityDateConfirmationModal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDateConfirmationModal/ActivityDateConfirmationModal';

// 🇫🇷 On importe le type des props
import { CreateClassicOrStepByStepActivityScreenProps } from '../../../../types/Activity/CreateActivityTypes';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import ActivitiesSlice, { CurrentActivityDate, CurrentActivitySwitch } from '../../../../redux/Features/Activity/activitySlice';
import { nanoid } from '@reduxjs/toolkit';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';

import { CompleteProfileScreen } from "../../../../components/ModalPopUpModule/AddFriendPopUpSection/CompleteProfileToChatScreen/Code";
import { userServices } from '../../../../services/user/UserServices';
import {User} from '../../../../redux/Features/Users/userTypes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import  SuccesModal  from "../../../../components/ModalPopUpModule/ModalSection/SuccesModal/Code";



// 🇫🇷 Importation des styles en fonction de la plateforme
// Import Styles
import styles from "./Styles/Web";




const CreateClassicOrStepByStepActivityScreen = ({ onNextStep, setHeaderTitle }: CreateClassicOrStepByStepActivityScreenProps) => {

  const { translations } = useSelector((state: RootState) => state.language);
  const { user } = useSelector((state: RootState) => state.user);
  const { currentActivity, currentActivityDate, currentActivitySwitch } = useSelector((state: RootState) => state.activities);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [_activitiesOrganised, setActivitiesOrganised] = useState<Activity[]>([]);
   const [userUpdate, setUserUpdate] = useState<User>();

  const fetchActivities = async () => {
    try {
      const currentUserId = user?._id;
      if (!currentUserId) {
        console.error("User ID is null or undefined.");
        return;
      }

      const isAdmin = (user.basicInfo.roleApp === "admin" || user.basicInfo.roleApp === "moderatorUser") ;

      const activityData = await ActivityServices.getActivities(currentUserId,isAdmin);
      if (!activityData) return;

      const upcoming = activityData.userAttendedActivities.filter((activity: Activity) =>
        new Date(activity.date) >= new Date()
      );

      setActivities(upcoming);
    } catch (error) {
      if (error instanceof TypeError && error.message === 'Network request failed') {
        console.error("Network request failed:", error);
      } else {
        console.error("Error fetching activities:", error);
      }
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

     const [isAdded, setIsAdded] = useState(false);
     const [showSuccesModal, setShowSuccesModal] = useState(false);

      // 🇫🇷 Permet de vérifier si l'utilisateur a rempli la section « À propos de moi » dans l'écran de modification du profil.
    // 🇬🇧 Used to check if the user has completed the "About Me" section in the profile editing screen.
     useFocusEffect(
    React.useCallback(() => {
      const checkIsAdded = async () => {
        try {
          const value = await AsyncStorage.getItem('isAdded');
          if (value === 'true') {
            setShowSuccesModal(true);
            setIsAdded(true);
          }
        } catch (error) {
          console.error('Error reading isAdded from AsyncStorage:', error);
        }
      };
  
      checkIsAdded();
    }, [])
  );

  // 🇫🇷 Récupération des activitées de l'utilisateur (qui ne sont pas passé) pour ensuite voir si il y'a des conflits avec la nouvelle activité
  const userActivities = activities.map(event => {
    const date = new Date(event.date);
    const startTime = event.schedule.startTime || { hour: null, minute: null };
    const endTime = event.schedule.endTime || { hour: null, minute: null };
    // 🇫🇷 On ne récupére que les données dont on a besoin
    return {
        date: date,
        startTime: startTime,
        endTime: endTime
    };
  }).filter(activity => activity.date >= new Date()); // le filtre qui permet d'exclure les activitées passé

  const [endDateSuperiortoStartdate, setendDateSuperiortoStartdate] = useState<boolean>(false);
  const dispatch = useDispatch();
  const setCurrentActivity = (data: Activity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity({ ...data, id: nanoid() }));
  };
  const setCurrentActivityDate = (data:CurrentActivityDate) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivityDate({
        ...data,
    }
));
};





const setCurrentActivitySwitch = (data: CurrentActivitySwitch) => {
  dispatch(ActivitiesSlice.actions.setCurrentActivitySwitch({
      ...data,
  }));
};

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [startTime, setStartTime] = useState<{ hour: number, minute: number }>(
    currentActivity?.startTime || { hour: new Date().getHours(), minute: new Date().getMinutes() } // 🇫🇷 Si startTime existe dans currentActivity, utilise-le, sinon valeur par défaut avec l'heure actuelle
                                                                                                  // 🇬🇧 If startTime exist in currentActivity, use it, else we use a default value with the current time
  );
  const [_endDate, setEndDate] = useState<Date | null>(
    currentActivity?.endDate ? new Date(currentActivity.endDate) : null // 🇫🇷 Utiliser la date existante si elle existe, sinon null
                                                                        // 🇬🇧 Use the existing date if it exists, else null
  );
  const [endTime, setEndTime] = useState<{ hour: number, minute: number }>(
    currentActivity?.endTime || { hour: 15, minute: 30 } // 🇫🇷 Utiliser les valeurs existantes de currentActivity, sinon valeurs par défaut
                                                        // 🇬🇧 Use existing values of currentActivity, else default values
  );
  const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);

  const [title, setTitle] = useState<string>(currentActivity.title ? currentActivity.title : '');
  const [attendeesValidation, setAttendeesValidation] = useState<boolean>(currentActivity?.attendeesValidation ?? false);
  // 🇫🇷 Type d'activité Parcours ou Classique, fonctionnalité à implémenter plus tard
  // 🇬🇧 Activity type classic or itinerary, feature to implement later
  // const [selectedQuestion, setSelectedQuestion] = useState<string>(currentActivity?.createActivityType === 'classic' || currentActivity?.createActivityType === 'Classic' ? 'Classic' : currentActivity?.createActivityType ? currentActivity?.createActivityType : translations.JsonActivityPages.JsonActivityManagement.JsonTitleCreateActivity);
  const [selectedQuestion, setSelectedQuestion] = useState<string>(currentActivity?.createActivityType || "Classic");


  const [switchBtn, setSwitchBtn] = useState(currentActivitySwitch?.switchBtn);
  const [switchBtn1, setSwitchBtn1] = useState(currentActivitySwitch?.switchBtn1);
  const [switchBtn2, setSwitchBtn2] = useState(currentActivitySwitch?.switchBtn2);

  const [showModal, setShowModal] = useState<boolean>(false);
  const [showDateConfirmationModal, setShowDateConfirmationModal] = useState<boolean>(false);

  const conditionNeedRef = useRef<boolean>(false);

  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const toggleCompleteModal = () => setShowCompleteModal(!showCompleteModal);
  const [activityCount, setActivityCount] = useState(0);

   useEffect(() => {
  const fetchActivities = async () => {
    try {
        const isAdmin = (user?.basicInfo.roleApp === "admin" || user?.basicInfo.roleApp === "moderatorUser") ;

        const activityData = await ActivityServices.getActivities(user?._id, isAdmin);
        if (!activityData) return;

      const userActivities = activityData.userOrganisedActivities;
      setActivitiesOrganised(userActivities);
      const cpt = userActivities.length;
      setActivityCount(cpt);

       const userFetch = await userServices.getUserById(user?._id);
                      if (!userFetch) throw new Error('User not found');
      
                      setUserUpdate(userFetch);

      // 🇫🇷 Affiche le modal si le téléphone n'est pas renseigné ou si la date de naissance n'est pas renseignée et que l'utilisateur participe à 5 activités ou plus.
      // 🇬🇧 Show the modal if the phone is missing or if the birth date is missing and the user participates in 5 or more activities.
      console.log(`${cpt} Nombre d'activités organisées par ${user?.basicInfo.pseudo}`);
      if (!user?.profile.phone || (!user?.profile.dateOfBirth && cpt === 4)) {
        toggleCompleteModal();
      }
      const value = await AsyncStorage.getItem('isAdded');
                    if (value === 'true') {
                        setIsAdded(true);
                         await AsyncStorage.setItem('isAdded', 'false');
                  
                    } else {
                        console.log(value,'User has not added this activity yet.Laaaaaaaaaaaaaaaaaaaaaaaa');
                    }

      
                if (value !== 'true' && ((cpt === 9 || cpt === 14 || cpt === 19))) {
                    await AsyncStorage.setItem('action', JSON.stringify("createActivity"));

                toggleCompleteModal();
                return;
                }

     
    } catch (error) {
      console.error("Erreur lors de la récupération des activités :", error);
    }
  };

  fetchActivities();
}, [user]);




  useEffect(() => {
    console.log("selectedDate",selectedDate);
  }, [selectedDate]);

  const handleQuestionPress = (option: string) => {
    setSelectedQuestion(option);
    setHeaderTitle(option);
<<<<<<< Updated upstream
    setCurrentActivity({ ...currentActivity, createActivityType: option } as IActivity);
=======
<<<<<<< HEAD
    setCurrentActivity({ ...currentActivity, createAtivityType: option } as Activity);
=======
    setCurrentActivity({ ...currentActivity, createActivityType: option } as IActivity);
>>>>>>> 6799fb6e1d5bb9ec6681fcbfd5640ac0025aca99
>>>>>>> Stashed changes
  };

  // 🇫🇷 Fonction pour gérer le changement de l'option de la validation des participants
  // 🇬🇧 Function to manage the change of the participant validation option
  const handleAttendeeValidationPress = (option: boolean) => {
    setAttendeesValidation(option);
    setCurrentActivity({
      ...currentActivity,
      attendeesValidation: !attendeesValidation,
    } as Activity);
  };

  // 🇫🇷 Fonction pour gérer le changement du titre de l'activité
  // 🇬🇧 Function to manage the change of the activity title
  const handleActivityTitleChange = (text: string) => {
    const trimmedText = text.slice(0, 60);
    conditionNeedRef.current = trimmedText.trim().length > 0;
    if (trimmedText.trim().length === 0) {
      setTitle('');
    } else {
      setTitle(trimmedText);
    }
  };

  // 🇫🇷 Fonction pour gérer le changement de la date
  // 🇬🇧 Function to handle date change
  const handleDateChange = (date: Date) => {
    // 🇫🇷 Crée une nouvelle date pour le jour suivant
    // 🇬🇧 Creates a new date for the next day
    const nextDay = new Date(date);
    nextDay.setDate(nextDay.getDate() + 1);
  
  
    setSelectedDate(date);
    
    // 🇫🇷 Mettre à jour l'état currentActivityDate
    // 🇬🇧 Update the currentActivityDate state
    setCurrentActivityDate({
      date: nextDay.toISOString(),
      endTime: '', 
      selectedDate: date.toString(),
      switchBtn: false,
      id: '',
      _id: ''
    });
    console.log("current Date is", currentActivityDate);
  
    // 🇫🇷 Mettre à jour l'état de currentActivity avec startTime basé sur la nouvelle date
    // 🇬🇧 Update the state of currentActivity with startTime based on the new date
    setCurrentActivity({
      ...currentActivity,
      date: nextDay.toISOString(),
      startTime: { hour: nextDay.getUTCHours(), minute: nextDay.getUTCMinutes() }, // 🇫🇷 Si switchBtn est activé, on met à jour startTime, sinon on garde la valeur de startTime // 🇬🇧 If switchBtn is activated, we update startTime, otherwise we keep the value of startTime
    } as Activity);
  
    setStartTime({ hour: nextDay.getUTCHours(), minute: nextDay.getUTCMinutes() });
  
    conditionNeedRef.current = true;
    resetHeader();
  };
  

  // 🇫🇷 Fonction qui vérifie que la date et l'horaire saisie n'entre pas en conflit avec les autres activité de l'utilisateur
  const valideDate = (date: string, startTime: { hour: number, minute: number }, endTime: { hour: number, minute: number }) => {
    let nbconflit = 0;

    userActivities.forEach(a => {
      // 🇫🇷 On ajoute 1 jour à l'activité pour voir si elle se passe 1 jour avant
      const previousDay = new Date(a.date);
      previousDay.setDate(previousDay.getDate() + 1);

      // 🇫🇷 On enlève 1 jour à l'activité pour voir si elle se passe 1 jour après
      const nextDay = new Date(a.date);
      nextDay.setDate(nextDay.getDate() - 1);

      // 🇫🇷 Convertion en minutes toutes les horaires pour facilité les calculs
      let newStartTimeInMinutes  = startTime.hour * 60 + startTime.minute
      let newEndTimeInMinutes  = currentActivitySwitch.switchBtn // 🇫🇷 si l'activité qu'on est entrain de créer n'a pas heure de fin on prend l'heure de début + une marche de 30 minutes
      ? (endTime.hour * 60 + endTime.minute) : (newStartTimeInMinutes + 30)

      if(newStartTimeInMinutes > newEndTimeInMinutes){ // 🇫🇷 Si l'heure de début est supérieur à celle de fin cela veut dire que la fin est le lendemain
        newEndTimeInMinutes += 24*60;
      }


      let oldStartTimeInMinutes  = a.startTime.hour * 60 + a.startTime.minute
      let oldEndTimeInMinutes = (a.endTime.hour !== null && a.endTime.minute !== null) // 🇫🇷 si l'activité n'a pas heure de fin on prend l'heure de début + une marche de 30 minutes
      ? (a.endTime.hour * 60 + a.endTime.minute) : (oldStartTimeInMinutes + 30)

      if(oldStartTimeInMinutes > oldEndTimeInMinutes){ // 🇫🇷 Si l'heure de début est supérieur à celle de fin cela veut dire que la fin est le lendemain
        oldEndTimeInMinutes += 24*60;
      }

      // 🇫🇷 si les activitées se passent le même jour
      if(date.slice(0,10) === a.date.toISOString().slice(0,10)){ 
        // 🇫🇷 Vérifiaction des conflits horaires
        if (newStartTimeInMinutes > oldStartTimeInMinutes){
          // 🇫🇷 si l'activité qu'on est entrain de créer commence après l'ancienne activité
          nbconflit += (newStartTimeInMinutes - oldEndTimeInMinutes) >= 60 ? 0 : 1// 🇫🇷 on vérifie un écart d'au moins 2h en partant de la fin de l'activité
        }else{
          nbconflit += (oldStartTimeInMinutes - newEndTimeInMinutes) >= 60 ? 0 : 2// 🇫🇷 on vérifie un écart d'au moins 2h en partant de la fin de l'activité
        }
      }else if(date.slice(0,10) === previousDay.toISOString().slice(0,10)){
        newStartTimeInMinutes += (60*24); // 🇫🇷 On rajoute le jour d'écart
        nbconflit += (newStartTimeInMinutes - oldEndTimeInMinutes) >= 60 ? 0 : 2// 🇫🇷 on vérifie un écart d'au moins 2h en partant de la fin de l'activité
      }else if(date.slice(0,10) === nextDay.toISOString().slice(0,10)){
        oldStartTimeInMinutes += (60*24); // 🇫🇷 On rajoute le jour d'écart
        nbconflit += (oldStartTimeInMinutes - newEndTimeInMinutes) >= 60 ? 0 : 2// 🇫🇷 on vérifie un écart d'au moins 2h en partant de la fin de l'activité
      }
    })
    return nbconflit === 0;
  }

  const datePassed = () : boolean => {
    // 🇫🇷 on enlève 2h  sur le web pour évité le décalage
    const activityDate = new Date(currentActivityDate.date) 
    activityDate.setHours(activityDate.getHours()-2);
    
    return  activityDate <= new Date();
  }

  // 🇫🇷 Fonction pour gérer le switch pour le temps de fin
  // 🇬🇧 Function to manage the switch for the end time
  const handleSwitchEndTime = (state: boolean) => {
    if(state){
      if(title && currentActivity.date){
        console.log('title && currentActivity.date');
        conditionNeedRef.current = true;
      }
      else{
        console.log('!title || !currentActivity.date');
        conditionNeedRef.current = false;
      }
    } else if(!state && title && currentActivity.date){
      console.log('if(!state && title && currentActivity.date)');
      if(endTime.hour === 0 && endTime.minute === 0){
        console.log('endTime.hour === 0 && endTime.minute === 0');
        conditionNeedRef.current = false;
      }
      else{
        console.log('else !endTime.hour === 0 && !endTime.minute === 0');
        conditionNeedRef.current = true;
      }
    }
    setIsTimePickerOpen(true);
    const switchBtn = !state;
    // 🇫🇷 On enleve les date de fin si le bouton est désactivé
    if (!switchBtn) {
      // on retire endDate et endTime
      const { endDate, endTime, ...rest } = currentActivity;
      setCurrentActivity({
        ...rest,
      } as Activity);
    }

    setCurrentActivityDate({ ...currentActivityDate, switchBtn });
    setCurrentActivitySwitch({ ...currentActivitySwitch, switchBtn });
  };

  // 🇫🇷 Fonction pour gérer le switch pour la localisation
  // 🇬🇧 Function to manage the switch for localization
  const handleSwitchLocation = (state: boolean) => {
    const addressOnlyForAttendees = !state;
    setCurrentActivity({ ...currentActivity, addressOnlyForAttendees : addressOnlyForAttendees} as Activity);
    setCurrentActivitySwitch({ ...currentActivitySwitch, switchBtn1: addressOnlyForAttendees });
  };
  // 🇫🇷 Fonction pour gérer le switch pour les invitations
  // 🇬🇧 Function to manage the switch for invitations
  const handleSwitchInvite = (state: boolean) => {
    const inviteCommunity = !state;
    setCurrentActivity({ ...currentActivity, inviteCommunity } as Activity);
    setCurrentActivitySwitch({ ...currentActivitySwitch, switchBtn2: inviteCommunity });
  };
  
    // 🇫🇷 Fonction pour gérer la sélection de l'heure de fin
    // 🇬🇧 Function to handle end time selection
    const handleEndTimeSelected = (time: { hour: number, minute: number }) => {
      if (selectedDate) {
        const newEndDate = new Date(selectedDate);
    
        // 🇫🇷 Si l'heure de fin est avant l'heure de départ, on ajoute 1 jour à la date de fin
        // 🇬🇧 If the end time is before the start time, 1 day is added to the end date
        if (time.hour < selectedDate.getHours() || (time.hour === selectedDate.getHours() && time.minute < selectedDate.getMinutes())) {
          newEndDate.setDate(newEndDate.getDate() + 1);
        }
    
        // 🇫🇷 Mise à jour de la date et de l'heure de fin
        // 🇬🇧 Update end date and time
        newEndDate.setHours(time.hour);
        newEndDate.setMinutes(time.minute);
    
        // 🇫🇷 Mise à jour des états endDate et endTime
        // 🇬🇧 Update of states of enDate and endTime
        setEndDate(newEndDate); // 🇫🇷 Mettre à jour l'état endDate, 🇬🇧 Update state of endDate
        setEndTime(time); // 🇫🇷 Mettre à jour l'état endTime avec l'heure sélectionnée, 🇬🇧 Update endTime with selected time
    
        // 🇫🇷 mise à jour de currentActivity 
        setCurrentActivity({
          ...currentActivity,
          endDate: newEndDate.toISOString(), 
          endTime: { hour: time.hour, minute: time.minute }, 
        } as Activity);
    
        conditionNeedRef.current = true;
      }
    };
        
    // 🇫🇷 Fonction pour gérer les erreurs
    // 🇬🇧 Function to manage errors
    function validateConditionNeed() {
      // 🇫🇷 On convertit en minute pour pouvoir faire la comparaison entre l'heure de début et l'heure de fin
      // 🇬🇧 We convert to minutes in order to make the comparison between startTime and endTime
      const startTimeInMinutes = startTime.hour * 60 + startTime.minute;
      const endTimeInMinutes = endTime.hour * 60 + endTime.minute;

      if (!title || title.trim().length === 0) { // 🇫🇷 Test si Title null, 🇬🇧 Test if Title null
        console.log('title null',title);
        setIsError(true);
        conditionNeedRef.current = false;
        showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonTitleErrorMessage)
        return false;
      } else if (!currentActivity.date) { // 🇫🇷 Test si date null, 🇬🇧 Test if date null
        console.log('currentActivity.date null',currentActivity.date);
        setIsError(true);
        conditionNeedRef.current = false;
        showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonDateErrorMessage)
        return false;
      } else if (currentActivitySwitch.switchBtn && endTime.hour === 0 && endTime.minute === 0) { // 🇫🇷 Test si endTime null, 🇬🇧 Test if endTime null
        console.log('endTime null',endTime.hour === 0 && endTime.minute === 0);
        setIsError(true);
        conditionNeedRef.current = false;
        showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonAddActivityEnd)
        return false;
      } else if (!valideDate(currentActivity.date, startTime, endTime)) {
        setIsError(true);
        conditionNeedRef.current = false;
        showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonConflictOfActivityErrorMessage)
        return false;
      } else if (datePassed()) {
        setIsError(true);
        conditionNeedRef.current = false;
        showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonDatePassedErrorMessage);
        return false;
      }else if (currentActivity?.endTime && endTimeInMinutes <= startTimeInMinutes) { // 🇫🇷 Test si l'heure de fin est supérieure à l'heure de début, 🇬🇧 Test if endTime is superior to startTime
        setIsError(true);
        setShowDateConfirmationModal(true);
        if (endDateSuperiortoStartdate === false){
          console.log('endDateSuperiortoStartdate === false');
          return false;
          }
        else
          return true;
      }
      
      setIsError(false);
      conditionNeedRef.current = true;
      return true
    };

    const navigation = useNavigation();

  //🇫🇷 Permet de gérer l'affichage des erreurs
  const [isError, setIsError] = useState<boolean>(false);

  const resetHeader = () => {
      setHeaderTitle('');
      setTimeout(() => {
          setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonTitleCreateActivity);
          setIsError(false);
      }, 10);        
  };

  const showErrorInHeader = (errorMessage: string) => {
    navigation.setOptions({
          headerTitle: () => (
              <Text
                style={{
                  fontSize: 20, 
                  color: 'white',
                  fontWeight:'bold',
                  flexWrap: 'wrap', 
                  textAlign:'center',
                }}
              >
                {errorMessage}
              </Text>
            ),
        headerStyle: { backgroundColor: 'red' },
        headerLeft: false,
      });
  };



  // 🇫🇷 Si isValid est true on peut passer à l'étape d'après
  // 🇬🇧 if isValid is true then we can go to the next step
  const handleNextStep = () => {
    console.log("current Activity",currentActivity);
    console.log("current Activity date",currentActivity.date);
    if (validateConditionNeed()) {
      if (currentActivityDate.switchBtn === false) {
        // 🇫🇷 Si le switch est désactivé
        // 🇬🇧 if the switch is deactivated
        const { endTime, ...rest } = currentActivity; // 🇫🇷 On enlève endTime de currentActivity, 🇬🇧 We remove endTime from currentActivity
        setCurrentActivity({ ...rest } as Activity);
        const { endTime: endTime2, ...restDate } = currentActivityDate; // 🇫🇷 On enlève endTime de currentActivityDate, 🇬🇧 We remove endTime from currentActivityDate
        setCurrentActivityDate({
          ...restDate,
          endTime: ''
        });
        console.log('current activity date after handling next step', currentActivityDate);
      };
      setCurrentActivity({
        ...currentActivity,
        author: user?._id,
        title: title,
        attendees: [user?._id],
        addressOnlyForAttendees : switchBtn1,
        createActivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',
        attendeesValidation: currentActivity.attendeesValidation ? currentActivity.attendeesValidation : false,
      } as Activity);
      setCurrentActivitySwitch({
        ...currentActivitySwitch,
        switchBtn: switchBtn,
        switchBtn1: switchBtn1,
        switchBtn2: switchBtn2,
        butLoc: currentActivitySwitch.butLoc ? currentActivitySwitch.butLoc : 'Address',
      })
      setIsError(false);
      setHeaderTitle(`Activity ${currentActivitySwitch.butLoc ? currentActivitySwitch.butLoc : 'Address'}`);
      onNextStep(0, currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic')
        ; // 🇫🇷 Passer à l'étape suivante, 🇬🇧 Go to the next step
    } else {
      return
    }
  };

  const openModal = () => {
  setShowModal(true);
  setTimeout(() => {
    setShowModal(false);
    handleQuestionPress('Classic');
  }, 1500);
};


  return (
    <TouchableWithoutFeedback onPress={resetHeader} disabled={!isError}>
      <View style={styles.container}>
        <ProgressBar currentStepIndex={0}/>
        {!!showModal && selectedQuestion === 'Parcours' ?
          <Modal transparent={true} visible={showModal}  >
            <View>
              <View>
                <Text> A venir...</Text>
              </View>
            </View>
          </Modal>
          : null}
        {!!showDateConfirmationModal && (
        <ActivityDateConfirmationModal
            onClose={() => setShowDateConfirmationModal(false)}
            onConfirm={() => {
              setendDateSuperiortoStartdate(true);
              // handleNextStep();
              setCurrentActivity({
                ...currentActivity,
                author: user?._id,
                title: title,
<<<<<<< Updated upstream
                attendees: [user._id],
                createActivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',
=======
<<<<<<< HEAD
                attendees: [user?._id],
                createAtivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',
=======
                attendees: [user._id],
                createActivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',
>>>>>>> 6799fb6e1d5bb9ec6681fcbfd5640ac0025aca99
>>>>>>> Stashed changes
                attendeesValidation: currentActivity.attendeesValidation ? currentActivity.attendeesValidation : false,
              } as Activity);
              setCurrentActivitySwitch({
                ...currentActivitySwitch,
                switchBtn: switchBtn,
                switchBtn1: switchBtn1,
                switchBtn2: switchBtn2,
                butLoc: currentActivitySwitch.butLoc ? currentActivitySwitch.butLoc : 'Address',
              })
              setIsError(false);
              setHeaderTitle(`Activity ${currentActivitySwitch.butLoc ? currentActivitySwitch.butLoc : 'Address'}`);
              onNextStep(0, currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic')
                ; // 🇫🇷 Passer à l'étape suivante, 🇬🇧 Go to the next step
                    } } visible={true}              
            />
            )}
        <View style={styles.content}>
          <View style={styles.textTitleOne}>
            <Text style={styles.textTitleOne}>
              {translations.JsonActivityPages.JsonActivityManagement.JsonActivityQuestionsScreen.JsonWhatKindOfActivityToCreate}
            </Text>
          </View>
          <View style={styles.questionContainer}>
          <Pressable
            style={() => [styles.leftButton, selectedQuestion === 'Classic' && styles.activeQuestion]}
            onPress={() => handleQuestionPress(translations.JsonActivityPages.JsonActivityManagement.JsonActivityQuestionsScreen.JsonStandardActivity)}>
            <Text style={styles.textQuestion}>
              {translations.JsonActivityPages.JsonActivityManagement.JsonActivityQuestionsScreen.JsonStandardActivity}
            </Text>
          </Pressable>
          <Pressable
            style={() => [styles.rightButton, selectedQuestion === 'Parcours' && styles.activeQuestion]}
            onPress={() => {
              handleQuestionPress(translations.JsonActivityPages.JsonActivityManagement.JsonActivityQuestionsScreen.JsonActivitiesItinerary);
              openModal();
            }}>
            <Text style={styles.textQuestion}>
              {translations.JsonActivityPages.JsonActivityManagement.JsonActivityQuestionsScreen.JsonActivitiesItinerary}
            </Text>
          </Pressable>
          </View>
          <View style={{width:'100%'}}>
            <Text>
              {translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonActivityTitle + ' :'}
            </Text>
            <TextInputCustomComponent
              placeholderText={translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonActivityTitlePlaceholder}
              handleTextChange={handleActivityTitleChange}
              value={title}
              multiline={true}
              numberOfLines={2}
            />
          </View>
          <View style={styles.dateContainer}>
            <Text>{translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonDateTime}: </Text>
            <DatePickerModal 
                defaultDate={currentActivity.date ? new Date(currentActivity.date as string) : undefined}
                onDateChange={handleDateChange} 
                isHourShown={true}
              />
          </View>
          <View style={styles.switchBtn}>
            <Text style={styles.textbtn} numberOfLines={2} ellipsizeMode="tail">{translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonAddActivityEndTimeTitle}</Text>
            <SwitchBtn state={switchBtn} setState={setSwitchBtn} callBack={handleSwitchEndTime} />
          </View>
          {(switchBtn 
            // || currentActivityDate.switchBtn
        ) && (
            <View style={styles.dateContainer}>
              <Pressable onPress={() => setIsTimePickerOpen(true)}>
                <Text style={styles.textbtn}>
                  <Text>{currentActivity?.endTime?.hour ? `${currentActivity?.endTime.hour}:${currentActivity?.endTime.minute}` : '___: __'}</Text>
                </Text>              
              </Pressable>
              <TimePicker
                  isVisible={isTimePickerOpen}  // 🇫🇷 Contrôle de la visibilité, 🇬🇧 Visibility control
                  onClose={() => 
                    { setIsTimePickerOpen(false);
                      setSwitchBtn(false);
                      console.log("fenêtre fermée");
                      console.log("switchBtn",switchBtn);
                      setCurrentActivityDate({ ...currentActivityDate, switchBtn });
                      setCurrentActivitySwitch({ ...currentActivitySwitch, switchBtn });
                  }
                    }  // 🇫🇷 Fermer la modale, 🇬🇧 close the modal
                  onConfirm = {() => {setIsTimePickerOpen(false);}}
                  onTimeSelected={handleEndTimeSelected}  // 🇫🇷 Gérer l'heure sélectionnée, 🇬🇧 Manage selected time
              />
            </View>
          )}
          <View style={styles.switchBtn}>
            <Text style={styles.textbtn} numberOfLines={2} ellipsizeMode="tail">
              {translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonLocalisationOnlyForAttendees}
            </Text>
            <SwitchBtn state={switchBtn1} setState={setSwitchBtn1} callBack={handleSwitchLocation} />
          </View>
          <View style={styles.switchBtn}>
            <Text style={styles.textbtn} numberOfLines={2} ellipsizeMode="tail">
              {translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonInviteYourCommunity}
            </Text>
            <SwitchBtn state={switchBtn2} setState={setSwitchBtn2} callBack={handleSwitchInvite} />
          </View>
          <View style={styles.textTitleOne}>
            <Text style={styles.textTitleOne} numberOfLines={2} ellipsizeMode="tail">
              {translations.JsonActivityPages.JsonActivityManagement.JsonActivityQuestionsScreen.JsonAttendeeValidation}
            </Text>
          </View>
          <View style={styles.questionContainer}>
            <Pressable
              style={[styles.leftButton, attendeesValidation == false && styles.activeQuestion]}
              onPress={() => handleAttendeeValidationPress(false)}>
              <Text style={styles.textQuestion}>
                {translations.JsonActivityPages.JsonActivityManagement.JsonActivityQuestionsScreen.JsonAttendeeValidationAutomatic}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => handleAttendeeValidationPress(true)}
              style={[styles.rightButton, attendeesValidation == true && styles.activeQuestion]}>
              <Text style={styles.textQuestion}>
                {translations.JsonActivityPages.JsonActivityManagement.JsonActivityQuestionsScreen.JsonAttendeeValidationManual}
              </Text>
            </Pressable>
          </View>
        </View>
        <View style={{ marginTop: 120 }}>
          <BottomWhiteNavigator 
            items={[
              {
                label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton,
                onPress: () => {
                  if (
                      !user?.profile.phone || 
                      (activityCount === 4 && !user?.profile.dateOfBirth) || (!isAdded && (activityCount === 9 || 
                      activityCount === 14 || 
                      activityCount === 19))
                      
                    ){
                    toggleCompleteModal(); 
                  } else {
                    handleNextStep(); 
                  }
                },
                disabled: !conditionNeedRef.current || !title || !currentActivity.date || !valideDate(currentActivity.date, startTime, endTime) || datePassed()
              },
            ]}
          />
        </View>

        {/* 🇫🇷 Ce modal s'affiche pour compléter le profil secret de l'utilisateur afin qu'il puisse créer une activité.
        🇬🇧 This modal appears to complete the user's secret profile so they can create an activity. */}
        <CompleteProfileScreen onClose={toggleCompleteModal} isVisible={showCompleteModal} userFriendId= {user?._id} action="createActivity" phone={!user?.profile.phone} dateOfBirth={(userUpdate?.activities?.length ?? 0) === 4 && !userUpdate?.dateOfBirth} moreAboutYou={activityCount === 9 || activityCount === 14 || activityCount === 19} />  
        <SuccesModal modalVisible={showSuccesModal} setModalVisible={setShowSuccesModal} message={translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonUpdateDone} action="createActivity"/>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default CreateClassicOrStepByStepActivityScreen;