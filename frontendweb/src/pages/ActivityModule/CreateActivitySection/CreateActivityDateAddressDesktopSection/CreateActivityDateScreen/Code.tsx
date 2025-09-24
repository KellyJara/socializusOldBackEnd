// 🇫🇷 Cette page affiche l'étape 1 pour modifier une activité(FrameFigma031)
// 🇬🇧 This page displays the first step to Create an activity(FrameFigma031)
import React, { useState, useRef, useEffect, Dispatch, useMemo } from 'react';
import { View, Text, Pressable, Modal, TouchableWithoutFeedback } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

// 🇫🇷 import components
import SwitchBtn from '../../../../../components/ButtonSection/SwitchButton/Code';
//import BottomWhiteNavigator from '../../../../../navigation/BottomNavigator/BottomWhiteNavigator/Code';

// 🇫🇷 Importation utils
import { ActivityServices } from '../../../../../services/activities/ActivityServices';

// 🇫🇷 Import des contexts
import DatePickerModal from '../../../../../components/PickerSection/DatePicker/Code';
import TimePicker from '../../../../../components/PickerSection/TimePicker/Code';
import ActivityDateConfirmationModal from '../../../../../components/ModalPopUpModule/ModalSection/ActivityDateConfirmationModal/ActivityDateConfirmationModal';

// 🇫🇷 On importe le type des props
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../../redux/Store';
import ActivitiesSlice, { CurrentActivityDate, CurrentActivitySwitch } from '../../../../../redux/Features/Activities/AtivitiesSlice';
import { nanoid } from '@reduxjs/toolkit';
import {Activity} from '../../../../../redux/Features/Activity/activityTypes';

import { CompleteProfileScreen } from "../../../../../components/ModalPopUpModule/AddFriendPopUpSection/CompleteProfileToChatScreen/Code";
import { userServices } from '../../../../../services/user/UserServices';
import IUser from '../../../../../types/User/IUser';
import AsyncStorage from '@react-native-async-storage/async-storage';
import  SuccesModal  from "../../../../../components/ModalPopUpModule/ModalSection/SuccesModal/Code";


// 🇫🇷 Importation des styles en fonction de la plateforme
// Import Styles
import styles from "./Styles/Web";

type Props = {
  setHeaderTitle: (_title: string) => void;
  setIsValidDate: Dispatch<React.SetStateAction<boolean>>;
};

const CreateActivityDateScreen = ({ setHeaderTitle, setIsValidDate }: Props) => {

  const { translations } = useSelector((state: RootState) => state.language);
  const { user } = useSelector((state: RootState) => state.user);
  const { currentActivity, currentActivityDate, currentActivitySwitch } = useSelector((state: RootState) => state.activities);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [_activitiesOrganised, setActivitiesOrganised] = useState<Activity[]>([]);
  const [userUpdate, setUserUpdate] = useState<IUser>();
  useEffect(() => {
    const fetchActivitiesData = async () => {
      try {
        const isAdmin = (user.basicInfo.roleApp === "admin" || user.basicInfo.roleApp === "moderatorUser");
        
        // Récupérer les activités
        const activityData = await ActivityServices.getActivities(user._id, isAdmin);
        if (!activityData) return;

        // Récupérer les activités organisées par l'utilisateur
        const userOrganisedActivities = activityData.userOrganisedActivities;
        setActivitiesOrganised(userOrganisedActivities);
        const activityCount = userOrganisedActivities.length;
        setActivityCount(activityCount);

        // Récupérer les activités auxquelles l'utilisateur a assisté
        const upcoming = activityData.userAttendedActivities.filter((activity: Activity) =>
          new Date(activity.schedule.date) >= new Date()
        );
        setActivities(upcoming);

        // Récupérer les informations utilisateur mises à jour
        const userFetch = await userServices.getUserById(user._id);
        if (!userFetch) throw new Error('User not found');
        setUserUpdate(userFetch);

        // Afficher le modal si le téléphone ou la date de naissance est manquant et que l'utilisateur a participé à 5 activités ou plus
        console.log(`${activityCount} Nombre d'activités organisées par ${user.basicInfo.pseudo}`);
        if (!user.profile.phone || (!user.profile.dateOfBirth && activityCount === 4)) {
          toggleCompleteModal();
        }

        // Vérifier l'élément 'isAdded' dans AsyncStorage et effectuer des actions en fonction de la valeur
        const value = await AsyncStorage.getItem('isAdded');
        if (value === 'true') {
          await AsyncStorage.setItem('isAdded', 'false');
        } else {
          console.log(value, 'User has not added this activity yet.');
        }

        // Vérifier certaines conditions spécifiques pour déclencher le modal
        if (value !== 'true' && (activityCount === 9 || activityCount === 14 || activityCount === 19)) {
          await AsyncStorage.setItem('action', JSON.stringify("createActivity"));
          toggleCompleteModal();
          return;
        }

      } catch (error) {
        console.error("Erreur lors de la récupération des activités :", error);
      }
    };

    fetchActivitiesData(); // Appeler la fonction fusionnée

  }, [user]);  // Déclenche uniquement si `user` change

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
    const date = new Date(event.schedule.date);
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
    currentActivity?.startTime || { hour: new Date().getHours(), minute: new Date().getMinutes() } // 🇫🇷 Si startTime existe dans currentActivity, utilise-le, sinon valeur par défaut avec l'heure actuelle                                                                              // 🇬🇧 If startTime exist in currentActivity, use it, else we use a default value with the current time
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
    console.log("selectedDate",selectedDate);
  }, [selectedDate]);

  const handleQuestionPress = (option: string) => {
    setSelectedQuestion(option);
    setHeaderTitle(option);
    setCurrentActivity({ ...currentActivity, createActivityType: option } as Activity);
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


  // 🇫🇷 Fonction pour gérer le changement de la date
  // 🇬🇧 Function to handle date change
  const handleDateChange = (date: Date) => {
    // 🇫🇷 Crée une nouvelle date pour le jour suivant
    // 🇬🇧 Creates a new date for the next day

    const nextDay = new Date(date);
    nextDay.setDate(nextDay.getDate() + 1);
  
  
    setSelectedDate(date);
    const activityDate = new Date(nextDay.toISOString()) 
    activityDate.setHours(activityDate.getHours()-2);
    //Message d'erreur à mettre
    if(activityDate <= new Date()) {conditionNeedRef.current = false; setIsValidDate(false); return;}
    setIsValidDate(true);
    // 🇫🇷 Mettre à jour l'état currentActivityDate
    // 🇬🇧 Update the currentActivityDate state
    setCurrentActivityDate({
      ...currentActivityDate,
      date: nextDay.toISOString(),
      endTime: '', 
      selectedDate: date.toString(),
      switchBtn: false,
      id: '',
      _id: ''
    });
    console.log("current Date is", currentActivityDate);
    console.log('element user',user._id)
    // 🇫🇷 Mettre à jour l'état de currentActivity avec startTime basé sur la nouvelle date
    // 🇬🇧 Update the state of currentActivity with startTime based on the new date
    setCurrentActivity({
      ...currentActivity,
      author: user._id,
      attendees: [user._id],
      createActivityType: currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic',
      attendeesValidation: currentActivity.attendeesValidation ? currentActivity.attendeesValidation : false,
      date: nextDay.toISOString(),
      startTime: { hour: nextDay.getUTCHours(), minute: nextDay.getUTCMinutes() }, // 🇫🇷 Si switchBtn est activé, on met à jour startTime, sinon on garde la valeur de startTime // 🇬🇧 If switchBtn is activated, we update startTime, otherwise we keep the value of startTime
    } as Activity);
  
    setStartTime({ hour: nextDay.getUTCHours(), minute: nextDay.getUTCMinutes() });
    
    conditionNeedRef.current = true;
    //if (!valideDate(nextDay.toISOString(), { hour: nextDay.getUTCHours(), minute: nextDay.getUTCMinutes() }, endTime)) conditionNeedRef.current = false;
    //resetHeader();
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
      if(currentActivity.date){
        console.log('title && currentActivity.date');
        conditionNeedRef.current = true;
      }
      else{
        console.log('!title || !currentActivity.date');
        conditionNeedRef.current = false;
      }
    } else if(!state && currentActivity.date){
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
  const handleEndTimeSelected = (time: { hour: number; minute: number }) => {
    // Besoin d’une date de base pour ancrer endDate
    const dateStr = currentActivity?.date ?? '';
    if (!selectedDate || !dateStr) {
      setEndTime(time);
      return;
    }

    // Construire la vraie endDate à partir de selectedDate
    const newEndDate = new Date(selectedDate);

    // Si l'heure de fin < heure de début (même jour), passer au lendemain
    const startH = selectedDate.getHours();
    const startM = selectedDate.getMinutes();
    if (time.hour < startH || (time.hour === startH && time.minute < startM)) {
      newEndDate.setDate(newEndDate.getDate() + 1);
    }
    newEndDate.setHours(time.hour, time.minute, 0, 0);

    // MAJ des états (avec les valeurs calculées ci-dessus)
    setEndDate(newEndDate);
    setEndTime(time);
    setCurrentActivity({
      ...currentActivity,
      endDate: newEndDate.toISOString(),
      endTime: { hour: time.hour, minute: time.minute },
    } as Activity);

    conditionNeedRef.current = true;

    const needsEnd   = !!currentActivitySwitch?.switchBtn;
    const startMin   = (startTime?.hour ?? 0) * 60 + (startTime?.minute ?? 0);
    const endMin     = time.hour * 60 + time.minute;
    // Ouvrir la modale si fin <= début et pas encore “confirmé lendemain”
    if (needsEnd && endMin <= startMin && !endDateSuperiortoStartdate) {
      setShowDateConfirmationModal(true);
    }
  };

  //🇫🇷 Permet de gérer l'affichage des erreurs
  const [isError, setIsError] = useState<boolean>(false);

  const resetHeader = () => {
      setHeaderTitle('');
      setTimeout(() => {
          setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonTitleCreateActivity);
          setIsError(false);
      }, 10);        
  };
  const openModal = () => {
    setShowModal(true);
    setTimeout(() => {
      setShowModal(false);
      handleQuestionPress('Classic');
    }, 1500);
  };

  useEffect(()=>{
    if(!!currentActivity?.date === true) setIsValidDate(true);

  },[])

  const endTimeText = useMemo(() => {
    const dateStr = currentActivity?.date;
    if (!dateStr) return '';

    if (!valideDate(dateStr, startTime, endTime)) {
      return 'Date non valide';
    }

    const startMin = startTime.hour * 60 + startTime.minute;
    const endMin   = endTime.hour   * 60 + endTime.minute;

    // Si heure de fin requise et fin <= début sans confirmation "lendemain"
    if (currentActivitySwitch?.switchBtn && endMin <= startMin && !endDateSuperiortoStartdate) {
      return 'Date de fin inférieure à la date de début';
    }

    const h = currentActivity?.endTime?.hour;
    const m = currentActivity?.endTime?.minute;
    return (h != null && m != null)
      ? `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`
      : '___: __';
  }, [
    currentActivity?.date,
    currentActivity?.endTime?.hour,
    currentActivity?.endTime?.minute,
    startTime.hour, startTime.minute,
    endTime.hour, endTime.minute,
    currentActivitySwitch?.switchBtn,
    endDateSuperiortoStartdate,
  ]);

  return (
    <TouchableWithoutFeedback onPress={resetHeader} disabled={!isError}>
      <View style={styles.container}>
        {!!showModal && selectedQuestion === 'Parcours' ?
          <Modal transparent={true} visible={showModal}  >
            <View>
              <View>
                <Text> A venir...</Text>
              </View>
            </View>
          </Modal>
          : null}
        {showDateConfirmationModal && (
        <ActivityDateConfirmationModal
            onClose={() => setShowDateConfirmationModal(false)}
            onConfirm={() => {
              console.log('element user',user._id)
              console.log('curent activity : ', currentActivity?.createActivityType)
              setendDateSuperiortoStartdate(true);
              // handleNextStep();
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
                author: user._id,
                attendees: [user._id],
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
                ; // 🇫🇷 Passer à l'étape suivante, 🇬🇧 Go to the next step
              setShowDateConfirmationModal(false);      
            } } 
            visible={showDateConfirmationModal}              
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
          <View style={styles.dateContainer}>
            <Text style={{fontSize: 18, fontWeight: 'bold'}}>{translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonDateTime}: </Text>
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
                  <Text>{endTimeText}</Text>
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

        {/* 🇫🇷 Ce modal s'affiche pour compléter le profil secret de l'utilisateur afin qu'il puisse créer une activité.
        🇬🇧 This modal appears to complete the user's secret profile so they can create an activity. */}
        <CompleteProfileScreen onClose={toggleCompleteModal} isVisible={showCompleteModal} userFriendId= {user._id} action="createActivity" phone={!user.profile.phone} dateOfBirth={(userUpdate?.activities?.length ?? 0) === 4 && !userUpdate?.dateOfBirth} moreAboutYou={activityCount === 9 || activityCount === 14 || activityCount === 19} />  
        <SuccesModal modalVisible={showSuccesModal} setModalVisible={setShowSuccesModal} message={translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonUpdateDone} action="createActivity"/>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default CreateActivityDateScreen;