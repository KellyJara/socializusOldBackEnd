// Fr Cette page affiche l'étape 2 du formulaire pour créer une activité de type VIP(FrameFigma039)
// En This page displays the second step of the form to create an activity of type VIP (FrameFigma039)

import React, {useState, useEffect, useRef, useLayoutEffect} from 'react';
import {ScrollView, View, Text, Pressable, Platform, TouchableOpacity} from 'react-native';
import SwitchBtn from '../../../../components/ButtonSection/SwitchButton/Code';
import SliderComponent from '../../../../components/GeneralSection/Slider/SliderComponent';
import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import Modal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/Code';
import ButtonPrevious from '../../../../components/ButtonSection/PreviousButton/Code';
import DatePickerModal from '../../../../components/PickerSection/DatePicker/Code';
import ProgressBar from '../../../../components/ProgressBarSection/Code';

//Import type des props
import { CreateActivityPremiumFeaturesScreenProps } from '../../../../types/Activity/CreateActivityTypes';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import ActivitiesSlice, { CurrentActivitySwitch } from '../../../../redux/Features/Activities/AtivitiesSlice';
import IActivity from '../../../../types/Activity/IActivity';

// Import Styles
import styles from "./Styles/Web";

import MyModal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';
import WeekDayModal from '../../../../components/ModalPopUpModule/ModalSection/WeekDayModal/Code';

const CreateActivityPremiumFeaturesScreen = ({onNextStep, onPrevStep, setHeaderTitle, rolePremium}:CreateActivityPremiumFeaturesScreenProps) => {
  // const {translations} = useLanguage();
  const dispatch = useDispatch();
  const {currentActivity, currentActivityDate: _currentActivityDate, currentActivitySwitch} = useSelector((state: RootState) => state.activities);
  // const {translations} = useLanguage();
  const {translations} = useSelector((state: RootState) => state.language);
  const setCurrentActivity = (data: IActivity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  };
  // Fonction pour garder en mémoire l'état des différents boutons switch
  // Function to keep track of the state of the different switch buttons
  const setCurrentActivitySwitch = (data: CurrentActivitySwitch) => {
    dispatch(
      ActivitiesSlice.actions.setCurrentActivitySwitch({
        ...data,
      }),
    );
  };

  // var pour afficher le pop up ComingSoon
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [switchBtnOption, setSwitchBtnOption] = useState(currentActivitySwitch.switchBtnOption || false);

  const {user} = useSelector((state: RootState) => state.user);

  const [previousRepeatDays, setPreviousRepeatDays] = useState<number[]>([]);
  const [_clickedDayId, setClickedDayId] = useState<number | null>(null);
  const [repeatEvent, setRepeatEvent] = useState(currentActivitySwitch?.repeatEvent || false);
  const [weekDayModalVisible, setWeekDayModalVisible] = useState(false);
  const [selectedWeekDayId, setSelectedWeekDayId] = useState<number | null>(null);
  // const [repeatEventEndDate, setRepeatEventEndDate] = useState<Date | null>(null);
  const [manageParity, setManageParity] = useState(currentActivitySwitch?.manageParityIsSelected || false);
  const [guestWithFriends, setGuestWithFriends] = useState(currentActivitySwitch?.guestWithFriends || false);
  const [ageRestriction, setAgeRestriction] = useState(currentActivitySwitch?.ageRestriction || false);
  const [sliderSexeValue, setSliderSexeValue] = useState<number | number[]>(50);
  const [sliderFriendValue, setSliderFriendValue] = useState<number | number[]>(3);
  const [sliderAgeValue, setSliderAgeValue] = useState<number | number[]>([18, 99]);

  useEffect(() => {
    console.log('currentActivitySwitch', currentActivitySwitch);
    console.log('currentActivity', currentActivity);
  }, [currentActivity]);

  interface optionalFeaturesProps {
    id: string;
    text: string;
  }

  interface daysProp {
    id: number;
    text: string;
  }

  interface formDataProps {
    eventDate?: string;
    eventDay: number; // jour de la semaine où l'activité se passe
    optionalselected: string[];
    repeatEventFrequency: string; // hebdomadaire, 2 weekly, 5 weekly, monthly, yearly
    repeatEventDays: number[]; // days of the week selected
    repeatEventDate: string | null; // date à laquelle l'activité se répète annuellement
    repeatEventEndDate: string | null;
    infoLine: string;
  }

  const [formData, setFormData] = useState<formDataProps>({
    eventDate: currentActivity.date,
    eventDay: currentActivity.eventDay || 0, // jour de la semaine où l'activité se passe
    optionalselected: currentActivity.optionalFeaturesOptions || [],
    repeatEventFrequency: currentActivity.repeatEventFrequency || '',
    repeatEventDays: currentActivity.repeatEventDays || [], // jours de la semaine où l'activité se répète
    repeatEventDate: currentActivity.repeatEventDate || null, // date à laquelle l'activité se répète annuellement
    repeatEventEndDate: currentActivity.repeatEventEndDate || null,
    infoLine: '',
  });
  //  a modifier plus tard

  const [optionalFeatures, setOptionalFeatures] = useState<optionalFeaturesProps[]>([]);
  useEffect(() => {
    if (
      rolePremium.includes('goldStarUser') || rolePremium.includes('rubyStarUser')
      || rolePremium.includes('emeraldStarUser') || rolePremium.includes('diamondStarUser')
      || rolePremium.includes('adminUser') || rolePremium.includes('ambassadorUser') || rolePremium.includes('moderatorUser')
    ) {
      setOptionalFeatures([
        {id: 'girls', text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonGirlsOnly},
        {id: 'guys', text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonGuysOnly},
        {id: 'friendsOnly', text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonFriendsOnly},
        {id: 'parity', text: translations.JsonFilterScreen.Json50Guys50Girls},
        {id: 'PhoneVisible', text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonPhoneNumberVisible},
        {id: 'infos', text: translations.JsonFilterScreen.JsonInfos},
        {id: 'selectPeople', text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonSelectPeople},
      ])
    }else{
      setOptionalFeatures([
        {id: 'girls', text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonGirlsOnly},
        {id: 'guys', text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonGuysOnly},
        {id: 'PhoneVisible', text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonPhoneNumberVisible},
        {id: 'infos', text: translations.JsonFilterScreen.JsonInfos},
        {id: 'selectPeople', text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonSelectPeople},        
      ]);
    }
  }, []);

  const days = [
    {id: 1, text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonMonday},
    {id: 2, text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonTuesday},
    {id: 3, text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonWednesday},
    {id: 4, text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonThursday},
    {id: 5, text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonFriday},
    {id: 6, text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonSaturday},
    {id: 7, text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonSunday},
  ];

  const functionParityPositif = () => {
    setCurrentActivitySwitch({...currentActivitySwitch, manageParityIsSelected: true});
    setCurrentActivity({
      ...currentActivity,
      manageParityIsSelected: true,
      manageParityMalePercentage: 50,
    } as IActivity);
    setManageParity(true);
    setSliderSexeValue(50);
  };
  const functionParityNegatif = () => {
    setManageParity(false);
    setCurrentActivitySwitch({...currentActivitySwitch, manageParityIsSelected: false});
    setCurrentActivity({
      ...currentActivity,
      manageParityIsSelected: false,
      manageParityMalePercentage: undefined,
    } as IActivity);
  };

  const handleOptionPress = (btn: optionalFeaturesProps) => {
    if (btn.id !== 'infos') {
      if (btn.id === 'parity') {
        if (formData.optionalselected.includes('parity')) {
          functionParityNegatif();
        } else {
          functionParityPositif();
        }
      }
      if (
        rolePremium.includes('goldStarUser') || rolePremium.includes('rubyStarUser')
        || rolePremium.includes('emeraldStarUser') || rolePremium.includes('diamondStarUser')
        || rolePremium.includes('adminUser') || rolePremium.includes('ambassadorUser') || rolePremium.includes('moderatorUser')
      ) {

        setFormData((prevFormData: formDataProps) => {

          const selectedNext = prevFormData.optionalselected;
          let nextSelected:string[] = [];
          if (selectedNext.includes(btn.id)) {
            nextSelected = selectedNext.filter((id: string) => id !== btn.id);
          } else {
            if (selectedNext.includes('guys')) {
              if(btn.id === 'girls') {
                nextSelected = selectedNext;
              } else {
                nextSelected = [...selectedNext, btn.id];
              }
            }
            else if (selectedNext.includes('girls')) {
              if(btn.id === 'guys') {
                nextSelected = selectedNext;
              } else {
                nextSelected = [...selectedNext, btn.id];
              }
            } else {
              nextSelected = [...selectedNext, btn.id];
            }
          }
          setCurrentActivity({
            ...currentActivity,
            optionalFeaturesOptions: nextSelected,
          } as IActivity);
          return {
            ...prevFormData,
            optionalselected: nextSelected,
          }
        });
      } else {
        setCurrentActivity({
          ...currentActivity,
          optionalFeaturesOptions: formData.optionalselected.includes(btn.id)
            ? formData.optionalselected.filter((id: string) => id !== btn.id)
            : (user.sexe === "Female") ? (
                (btn.id !== 'guys') ? [...formData.optionalselected, btn.id] : formData.optionalselected
            ) : (btn.id !== 'girls') ? [...formData.optionalselected, btn.id] : formData.optionalselected,
        } as IActivity);
      

        setFormData((prevFormData: formDataProps) => ({
          ...prevFormData,
          optionalselected: prevFormData.optionalselected.includes(btn.id)
            ? prevFormData.optionalselected.filter((id: string) => id !== btn.id)
            : (user.sexe === "Female") ? (
                (btn.id !== 'guys') ? [...prevFormData.optionalselected, btn.id] : prevFormData.optionalselected
            ) : (btn.id !== 'girls') ? [...prevFormData.optionalselected, btn.id] : prevFormData.optionalselected,
        }));
      }
    }
  };

  useLayoutEffect(() => {
    if (formData.optionalselected.length > 0) {
      //
    } else {
      setSwitchBtnOption(false);
    }
  }, [formData.optionalselected]);

  const handleDayPress = (dayId: number) => {
    setSelectedWeekDayId(dayId);

    setFormData((prevFormData) => {
      const wasSelected = prevFormData.repeatEventDays.includes(dayId);
      let updatedRepeatDays: number[] = [];

      if (user.roleApp !== 'adminUser') {
        // NON ADMIN : un seul jour possible
        if (wasSelected) {
          // Ne pas autoriser à décocher le seul jour
          return prevFormData;
        }

        // Remplace l'ancien jour par le nouveau
        updatedRepeatDays = [dayId];

        // Stocker l'ancien pour rollback
        setPreviousRepeatDays(prevFormData.repeatEventDays);
        setClickedDayId(dayId);

        const shouldShowModal = !updatedRepeatDays.includes(prevFormData.eventDay);
        if (shouldShowModal) {
          setWeekDayModalVisible(true);
        }

        setCurrentActivity({ ...currentActivity, repeatEventDays: updatedRepeatDays, } as IActivity);

        return {
          ...prevFormData,
          repeatEventDays: updatedRepeatDays,
        };
      }

      // 👑 ADMIN : toggle multiple
      if (wasSelected && prevFormData.repeatEventDays.length === 1) {
        return prevFormData; // Évite de décocher le dernier jour
      }

      updatedRepeatDays = wasSelected
        ? prevFormData.repeatEventDays.filter((id) => id !== dayId)
        : [...prevFormData.repeatEventDays, dayId];

      setPreviousRepeatDays(prevFormData.repeatEventDays);
      setClickedDayId(dayId);

      const shouldShowModal = !updatedRepeatDays.includes(prevFormData.eventDay);
      if (shouldShowModal) {
        setWeekDayModalVisible(true);
      }

      setCurrentActivity({ ...currentActivity, repeatEventDays: updatedRepeatDays, } as IActivity);

      return {
        ...prevFormData,
        repeatEventDays: updatedRepeatDays,
      };
    });
  };
  const handleWeekDateChange = (newDayId: number) => {
    const currentDate = new Date(formData?.eventDate || Date.now());
    const currentDay = currentDate.getDay();
    const currentDayAdjusted = currentDay === 0 ? 7 : currentDay;
    const dayDifference = newDayId - currentDayAdjusted;

    console.log('selected week day', currentActivity.eventDay !== null ? days.find(day => day.id === currentActivity.eventDay)?.text ?? '' : '');

    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + dayDifference);

    setFormData(prev => ({
      ...prev,
      eventDate: newDate.toISOString(),
      eventDay: newDayId,
    }));

    console.log('oldDate', formData.eventDate);
    console.log('newDate', newDate);
    setCurrentActivity({...currentActivity, date: newDate.toISOString()} as IActivity);

    setWeekDayModalVisible(false); // Ferme la modale
  };

  // 🇫🇷 Fonction pour annuler le changement de jour de la semaine
  const handleWeekDayRollback = () => {
    if (previousRepeatDays.length) {
      setFormData(prev => ({
        ...prev,
        repeatEventDays: previousRepeatDays,
      }));

      setCurrentActivity({...currentActivity, repeatEventDays: previousRepeatDays} as IActivity);

      setClickedDayId(null);
      setWeekDayModalVisible(false);
    }
  };

  const hasInitializedDay = useRef(false);
  const hasInitializedFrequency = useRef(false);

  // 🇫🇷 Ajoute le jour de la semaine où se passe l'activité dans le formulaire
  useEffect(() => {
    if (!hasInitializedDay.current && formData.eventDate) {
      const dayOfWeek = new Date(formData.eventDate).getDay(); // 0 = Dimanche, 6 = Samedi
      const adjustedDay = dayOfWeek === 0 ? 7 : dayOfWeek; // 7 = Dimanche
      console.log('adjustedDay', adjustedDay);

      if (!formData.repeatEventDays.includes(adjustedDay)) {
        setFormData(prev => ({
          ...prev,
          repeatEventDays: [...prev.repeatEventDays, adjustedDay],
          eventDay: adjustedDay,
        }));
      }

      hasInitializedDay.current = true;

      // On ajoute la répétition hebdomadaire comme répétition par défaut
      // We add the weekly repetition as the default repetition
      setFormData(prev => ({
        ...prev,
        repeatEventFrequency: 'weekly',
      }));

      // On met à jour l'activité actuelle
      // We update the current activity
      setCurrentActivity({
        ...currentActivity,
        repeatEventDays: [adjustedDay],
        eventDay: adjustedDay,
        repeatEventFrequency: 'weekly',
      } as IActivity);

      hasInitializedFrequency.current = true;
    }
  }, [formData.eventDate]);

  // Optional: log after update
  useEffect(() => {
    console.log('formData.eventDay updated:', formData.eventDay);
    console.log('formData.repeatEventDays updated:', formData.repeatEventDays);
  }, [formData.eventDay, formData.repeatEventDays]);

  const handleStringChange = (key: string, value: string) => {
    setFormData(prevFormData => ({
      ...prevFormData,
      [key]: value,
    }));
    setCurrentActivity({...currentActivity, [key]: value} as IActivity);
  };

  useEffect(() => {
    setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonPremiumFeatures);
  }, []);

  const featureRequirements: {[key: string]: string | string[]} = {
    switchBtnOption: ['noStarUser', 'goldStarUser', 'rubyStarUser', 'emeraldStarUser', 'diamondStarUser', 'adminUser', 'ambassadorUser', 'moderatorUser'],
    repeatEvent: ['rubyStarUser', 'emeraldStarUser', 'diamondStarUser', 'adminUser', 'ambassadorUser', 'moderatorUser'],
    manageParity: ['emeraldStarUser', 'diamondStarUser', 'adminUser', 'ambassadorUser', 'moderatorUser'],
    guestWithFriends: ['emeraldStarUser', 'diamondStarUser', 'adminUser', 'ambassadorUser', 'moderatorUser'],
    ageRestriction: ['emeraldStarUser', 'diamondStarUser', 'adminUser', 'ambassadorUser', 'moderatorUser'],
  };
  const rolePremiums = rolePremium[0];
  const roleApp = rolePremium[1];
  const switchBtnFunction = (feature: string, _setState: (_state: boolean) => void, state?: boolean) => {
    const requiredRole = featureRequirements[feature];

    if (requiredRole.includes(rolePremiums || roleApp)) {
      if (state) _setState(state);
      if (feature === 'switchBtnOption') {
        if (state === true) {
          setCurrentActivitySwitch({...currentActivitySwitch, switchBtnOption: state});
          if (user.sexe === 'Female') {
            if (
              rolePremium.includes('goldStarUser') || rolePremium.includes('rubyStarUser')
              || rolePremium.includes('emeraldStarUser') || rolePremium.includes('diamondStarUser')
              || rolePremium.includes('adminUser') || rolePremium.includes('ambassadorUser') || rolePremium.includes('moderatorUser')
            ){
              setFormData((prevFormData: formDataProps) => ({
                ...prevFormData,
                optionalselected: ['girls', 'parity'],
              }));
              setCurrentActivity({
                ...currentActivity,
                optionalFeaturesOptions: ['girls', 'parity'],
              } as IActivity);
              functionParityPositif();
            } else {
              setFormData((prevFormData: formDataProps) => ({
                ...prevFormData,
                optionalselected: ['girls'],
              }));
              setCurrentActivity({
                ...currentActivity,
                optionalFeaturesOptions: ['girls'],
              } as IActivity);
              functionParityPositif();            
            }
          } else {
            if (
              rolePremium.includes('goldStarUser') || rolePremium.includes('rubyStarUser')
              || rolePremium.includes('emeraldStarUser') || rolePremium.includes('diamondStarUser')
              || rolePremium.includes('adminUser') || rolePremium.includes('ambassadorUser') || rolePremium.includes('moderatorUser')
            ){
              setFormData((prevFormData: formDataProps) => ({
                ...prevFormData,
                optionalselected: ['guys', 'parity'],
              }));
              setCurrentActivity({
                ...currentActivity,
                optionalFeaturesOptions: ['guys', 'parity'],
              } as IActivity);
              functionParityPositif();
            } else {
              setFormData((prevFormData: formDataProps) => ({
                ...prevFormData,
                optionalselected: ['guys'],
              }));
              setCurrentActivity({
                ...currentActivity,
                optionalFeaturesOptions: ['guys'],
              } as IActivity);
              functionParityPositif();            
            }
          }

        }
        if (state === false) {
          setCurrentActivitySwitch({...currentActivitySwitch, switchBtnOption: state});
          setFormData((prevFormData: formDataProps) => ({
            ...prevFormData,
            optionalselected: [],
          }));
          setCurrentActivity({
            ...currentActivity,
            optionalFeaturesOptions: [],
          } as IActivity);
          functionParityNegatif();
        }
      }
      if (feature === 'manageParity') {
        setManageParity(false);
        if (state === true) {
          setFormData((prevFormData: formDataProps) => ({
            ...prevFormData,
            optionalselected: [...prevFormData.optionalselected, 'parity'],
          }));
          setCurrentActivity({
            ...currentActivity,
            optionalFeaturesOptions: [...formData.optionalselected, 'parity'],
          } as IActivity);
          setCurrentActivity({
            ...currentActivity,
            manageParityMalePercentage: 50,
          } as IActivity);
          setCurrentActivitySwitch({...currentActivitySwitch, manageParityIsSelected: state});
          setCurrentActivity({...currentActivity, manageParityIsSelected: state} as IActivity);
          setManageParity(true);
        }
        if (state === false) {
          setFormData((prevFormData: formDataProps) => ({
            ...prevFormData,
            optionalselected: prevFormData.optionalselected.filter((id: string) => id !== 'parity'),
          }));
          setCurrentActivity({
            ...currentActivity,
            optionalFeaturesOptions: formData.optionalselected.filter((id: string) => id !== 'parity'),
          } as IActivity);
          setCurrentActivity({
            ...currentActivity,
            manageParityMalePercentage: undefined,
          } as IActivity);
          setCurrentActivitySwitch({...currentActivitySwitch, manageParityIsSelected: state});
          setCurrentActivity({...currentActivity, manageParityIsSelected: state} as IActivity);
          setManageParity(false);
        }
      }
      if (feature === 'ageRestriction') {
        if (state === true) {
          setCurrentActivitySwitch({...currentActivitySwitch, ageRestriction: state});
          setCurrentActivity({...currentActivity, ageRestriction: state} as IActivity);
        }
        if (state === false) {
          setCurrentActivitySwitch({...currentActivitySwitch, ageRestriction: state});
          setCurrentActivity({...currentActivity, ageRestriction: state} as IActivity);
        }
      }

      if (feature === 'repeatEvent') {
        if (state === true) {
          console.log('handleRepeatEvent');
          setCurrentActivitySwitch({...currentActivitySwitch, repeatEvent: state});
          setCurrentActivity({...currentActivity, repeatEvent: state} as IActivity);
          console.log('currentActivitySwitch', currentActivitySwitch);
          console.log('repeatEvent', repeatEvent);
          console.log('selected week day', selectedWeekDayId !== null ? days.find(day => day.id === selectedWeekDayId)?.text ?? '' : '');
        }
        if (state === false) {
          setCurrentActivitySwitch({...currentActivitySwitch, repeatEvent: state});
          setCurrentActivity({...currentActivity, repeatEvent: state} as IActivity);
        }
      }
      if (feature === 'guestWithFriends') {
        if (state === true) {
          setCurrentActivity({
            ...currentActivity,
            manageParityFriendsAllowed: 3,
          } as IActivity);
          setCurrentActivitySwitch({...currentActivitySwitch, guestWithFriends: state});
        }
        if (state === false) {
          setCurrentActivity({
            ...currentActivity,
            manageParityFriendsAllowed: undefined,
          } as IActivity);
          setCurrentActivitySwitch({...currentActivitySwitch, guestWithFriends: state});
        }
      }
    } else {
      let modalMessage;
      if (rolePremium.includes('noStarUser') && (requiredRole === 'goldStarUser' || requiredRole === 'emeraldStarUser')) {
        modalMessage = `This feature will be available for VIP ${requiredRole} members or more!`;
      } else if (rolePremium.includes('goldStarUser') && requiredRole === 'emeraldStarUser') {
        modalMessage = 'This feature will be available for VIP emerald star members or more!';
      } else if (!rolePremium.includes('diamondStarUser')) {
        modalMessage = `This feature will be available for VIP emerald et diamond star members!`;
      } else {
        modalMessage = '🚧 We are working on this feature';
      }
      setModalMessage(modalMessage);
      setModalVisible(true);
    }
  };

  const handleSwitchOption = (state: boolean) => {
    setSwitchBtnOption(false);
    switchBtnFunction('switchBtnOption', setSwitchBtnOption, !state);
  };

  const handleRepeatEvent = (state: boolean) => {
    setRepeatEvent(false);
    switchBtnFunction('repeatEvent', setRepeatEvent, !state);
  };

  const handleManageParity = (state: boolean) => {
    console.log('handleManageParity', state);
    setManageParity(true);
    switchBtnFunction('manageParity', setManageParity, !state);
  };

  const handleGuestWithFriends = (state: boolean) => {
    setGuestWithFriends(false);
    switchBtnFunction('guestWithFriends', setGuestWithFriends, !state);
  };

  const handleAgeRestriction = (state: boolean) => {
    setAgeRestriction(false);
    switchBtnFunction('ageRestriction', setAgeRestriction, !state);
  };

  const handleDateChange = (date: Date) => {
    // 🇫🇷 Crée une nouvelle date pour le jour suivant
    // 🇬🇧 Creates a new date for the next day
    const nextDay = new Date(date);
    if (Platform.OS === 'web') {
      nextDay.setDate(nextDay.getDate() + 1);
    }

    // 🇫🇷 Met à jour l'état avec la nouvelle date
    formData.eventDate = date.toISOString();
    setCurrentActivity({...currentActivity, date: nextDay.toISOString()} as IActivity);
  };

  const handleEndDateChange = (date: Date) => {
    // 🇫🇷 Crée une nouvelle date pour le jour suivant
    // 🇬🇧 Creates a new date for the next day
    const nextDay = new Date(date);
    if (Platform.OS === 'web') {
      nextDay.setDate(nextDay.getDate() + 1);
    }

    // 🇫🇷 Met à jour l'état avec la nouvelle date
    formData.repeatEventEndDate = date.toISOString();
    setCurrentActivity({...currentActivity, repeatEventEndDate: nextDay.toISOString()} as IActivity);
  };

  const handleSliderSexeChange = (value: number) => {
    if (value !== 50) {
      setFormData((prevFormData: formDataProps) => ({
        ...prevFormData,
        optionalselected: prevFormData.optionalselected.filter((id: string) => id !== 'parity'),
      }));
      setCurrentActivity({
        ...currentActivity,
        optionalFeaturesOptions: formData.optionalselected.filter((id: string) => id !== 'parity'),
      } as IActivity);
    } else {
      setFormData((prevFormData: formDataProps) => ({
        ...prevFormData,
        optionalselected: [...prevFormData.optionalselected, 'parity'],
      }));
      setCurrentActivity({
        ...currentActivity,
        optionalFeaturesOptions: [...formData.optionalselected, 'parity'],
      } as IActivity);
    }
    //connecter le bouton à ça
    setCurrentActivity({
      ...currentActivity,
      manageParityMalePercentage: value,
    } as IActivity);
  };

  const handleSliderFriendChange = (value: number) => {
    setCurrentActivity({
      ...currentActivity,
      manageParityFriendsAllowed: value,
    } as IActivity);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <ProgressBar currentStepIndex={4}/>
      <View style={styles.switchBtn}>
        {/* json a corriger */}
        {/* {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonOptionalFeatures} */}
        <Text style={styles.textbtn}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonOptionalFeatures}
        </Text>
        <SwitchBtn state={switchBtnOption} setState={setSwitchBtnOption} callBack={handleSwitchOption} />
      </View>
      {switchBtnOption && (
        <View style={styles.issueButtonRow}>
          {optionalFeatures.map((button: optionalFeaturesProps) => (
            <View key={button.id}>
              <TouchableOpacity
                style={[
                  styles.issueButton,
                  formData.optionalselected.includes(button.id) && styles.btnSelectedGreen,
                  button.id === 'infos' && {borderRadius: 100, borderColor: 'black'},
                ]}
                onPress={() => handleOptionPress(button)}>
                <Text
                  style={[
                    styles.buttonText,
                    formData.optionalselected.includes(button.id) && styles.buttonTextWhite,
                    button.id === 'infos' && {fontSize: 12},
                  ]}>
                  {button.text}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}
      {
        (rolePremium.includes('rubyStarUser') || rolePremium.includes('emeraldStarUser') || rolePremium.includes('diamondStarUser')) && (
          <View style={styles.switchBtn}>
            <Text style={styles.textbtn}>
              {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonRepeatEvent} :{' '}
            </Text>
            <SwitchBtn state={repeatEvent} setState={setRepeatEvent} callBack={handleRepeatEvent} />
          </View>
        )
      }

      {
        // (
        repeatEvent && (
          // && (user.rolePremium === 'diamondStarUser' || user.rolePremium === 'emeraldStarUser' || user.roleApp !== 'basicUser' ))
          <View>
            <View
              // style={styles.btnsRowContainer}
              style={{display: 'flex', width: '100%', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 10}}>
              <Pressable
                style={[styles.repeatItem, styles.repeatItemLeft, currentActivity.repeatEventFrequency === 'weekly' && styles.btnSelectedGreen]}
                onPress={() => handleStringChange('repeatEventFrequency', 'weekly')}>
                <Text style={[styles.textbtn, formData.repeatEventFrequency === 'weekly' && styles.buttonTextWhite]}>
                  {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonWeekly}
                </Text>
              </Pressable>
              {/* <Pressable
              style={[styles.repeatItem, currentActivity.repeatEventFrequency === 'monthly' && styles.btnSelectedGreen]}
              onPress={() => handleStringChange('repeatEventFrequency', 'monthly')}>
              <Text style={[styles.textbtn, formData.repeatEventFrequency === 'monthly' && styles.buttonTextWhite]}>
                {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonMonthly}
              </Text>
            </Pressable> */}
              <Pressable
                style={[styles.repeatItem, currentActivity.repeatEventFrequency === '2Weeks' && styles.btnSelectedGreen]}
                onPress={() => handleStringChange('repeatEventFrequency', '2Weeks')}>
                <Text style={[styles.textbtn, formData.repeatEventFrequency === '2Weeks' && styles.buttonTextWhite]}>
                  {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonEveryTwoWeeks}
                </Text>
              </Pressable>
              <Pressable
                style={[styles.repeatItem, currentActivity.repeatEventFrequency === '5Weeks' && styles.btnSelectedGreen]}
                onPress={() => handleStringChange('repeatEventFrequency', '5Weeks')}>
                <Text style={[styles.textbtn, formData.repeatEventFrequency === '5Weeks' && styles.buttonTextWhite]}>
                  {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonEveryFiveWeeks}
                </Text>
              </Pressable>
              <Pressable
                style={[styles.repeatItem, styles.repeatItemRight, currentActivity.repeatEventFrequency === 'yearly' && styles.btnSelectedGreen]}
                onPress={() => handleStringChange('repeatEventFrequency', 'yearly')}>
                <Text style={[styles.textbtn, formData.repeatEventFrequency === 'yearly' && styles.buttonTextWhite]}>
                  {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonYearly}
                </Text>
              </Pressable>
            </View>
            {formData.repeatEventFrequency !== 'yearly' ? (
              /* json a corriger, pas pareil que figma */
              <View>
                <Text style={styles.textbtn}>
                  {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonSelectDays}
                </Text>
                <View style={styles.daysContainer}>
                  {days.map((day: daysProp) => (
                    <View key={day.id}>
                      <Pressable
                        style={[
                          styles.dayButton,
                          formData.repeatEventDays.includes(day.id) && [styles.btnSelectedGreen, {borderWidth: 0}],
                          day.id === 7 ? {width: 199} : {width: 131},
                        ]}
                        onPress={() => handleDayPress(day.id)}>
                        <Text style={[styles.buttonText, formData.repeatEventDays.includes(day.id) && styles.buttonTextWhite]}>{day.text}</Text>
                      </Pressable>
                    </View>
                  ))}
                </View>
                {/* pas encore testé en mobile  */}
                <View style={styles.dateContainer}>
                  <Text style={styles.textbtn}>
                    {' '}
                    {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonRepeatEventUntil}{' '}
                  </Text>
                  <DatePickerModal
                    defaultDate={formData.repeatEventEndDate ? new Date(formData.repeatEventEndDate) : new Date(Date.now() + 15552000000)} // On prend la date de fin d'activité récurrente si elle existe, sinon on prend la date actuelle + 180 jours
                    onDateChange={handleEndDateChange}
                    isHourShown={false}
                  />
                </View>
              </View>
            ) : (
              <View>
                <Text>
                  {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonRepeatEventUntilDate}
                </Text>
                <View style={styles.dateContainer}>
                  <DatePickerModal
                    defaultDate={new Date(currentActivity.date as string)} // On prend la date de l'activité si elle existe, sinon on prend la date actuelle + 180 jours
                    onDateChange={handleDateChange}
                    isHourShown={false}
                    isYearShown={false}
                  />
                </View>
              </View>
            )}
          </View>
        )
      }
      {((rolePremium.includes('emeraldStarUser') || rolePremium.includes('diamondStarUser')) && switchBtnOption) && (
        <View style={styles.switchBtn}>
          <Text style={styles.textbtn}>
            {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonParity}
          </Text>
          <SwitchBtn state={manageParity} setState={setManageParity} callBack={handleManageParity} />
        </View>
      )}
      {((rolePremium.includes('emeraldStarUser') || rolePremium.includes('diamondStarUser')) && manageParity && switchBtnOption) && (
        <View style={styles.parityContainer}>
          <SliderComponent
            min={0}
            max={100}
            sliderValue={sliderSexeValue}
            setSliderValue={setSliderSexeValue}
            callBack={handleSliderSexeChange}
            type="parity"
          />
          <View style={styles.twoSliders}></View>
        </View>        
      )}
      {(rolePremium.includes('emeraldStarUser') || rolePremium.includes('diamondStarUser')) && (
        <View style={styles.switchBtn}>
          <Text style={styles.textbtn}>
            {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonAllowGuests}:
          </Text>
          <SwitchBtn state={guestWithFriends} setState={setGuestWithFriends} callBack={handleGuestWithFriends} />
        </View>
      )}
      {guestWithFriends && (
        <SliderComponent min={1} max={5} sliderValue={sliderFriendValue} setSliderValue={setSliderFriendValue} callBack={handleSliderFriendChange} />
      )}
      {(rolePremium.includes('emeraldStarUser') || rolePremium.includes('diamondStarUser')) && (
        <View style={styles.switchBtn}>
          <Text style={styles.textbtn}>
            {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonAgeRestrict}
          </Text>
          <SwitchBtn state={ageRestriction} setState={setAgeRestriction} callBack={handleAgeRestriction} />
        </View>
      )}

      {/* Slider pour la restriction d'âge n'est pas encore développé dans le backend */}
      {ageRestriction && (
        <SliderComponent min={18} max={99} sliderValue={sliderAgeValue} setSliderValue={setSliderAgeValue} type="age" translations={translations} />
      )}
      {/* Fenêtre modale fonctionnalité en développement */}
      <Modal modalVisible={modalVisible} onClose={() => setModalVisible(false)}>
        <Text>{modalMessage}</Text>
      </Modal>
      <View style={styles.btnContainer}>
        <View>
          <ButtonPrevious onPrevStep={onPrevStep} btnText={translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton} />
        </View>
        <View>
          <ButtonNext
            handleNextStep={onNextStep}
            btnText={translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton}
          />
        </View>

      </View>
      <MyModal
        modalVisible={weekDayModalVisible}
        onClose={() => {
          setWeekDayModalVisible(false);
          handleWeekDayRollback();
        }}
        w={400}>
        <WeekDayModal
          setModalVisible={setWeekDayModalVisible}
          acceptAct={() => {
            setWeekDayModalVisible(false);
            handleWeekDateChange(selectedWeekDayId as number);
          }}
          refuseAct={() => {
            setWeekDayModalVisible(false);
            handleWeekDayRollback();
          }}
          selectedWeekDay={selectedWeekDayId !== null ? days.find(day => day.id === selectedWeekDayId)?.text ?? '' : ''}
        />
      </MyModal>

    </ScrollView>
  );
};

export default CreateActivityPremiumFeaturesScreen;