// Fr Cette page affiche l'étape 2 du formulaire pour créer une activité de type VIP(FrameFigma039)
// En This page displays the second step of the form to create an activity of type VIP (FrameFigma039)

import React, {useState, useEffect, useRef} from 'react';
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
import {Activity} from '../../../../redux/Features/Activity/activityTypes';

// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";
import MyModal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';
import WeekDayModal from '../../../../components/ModalPopUpModule/ModalSection/WeekDayModal/Code';

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

const CreateActivityPremiumFeaturesScreen = ({onNextStep, onPrevStep, setHeaderTitle, rolePremium}:CreateActivityPremiumFeaturesScreenProps) => {
  // const {translations} = useLanguage();
  const {translations}=useSelector((state: RootState)=>state.language);

  // var pour afficher le pop up ComingSoon
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [switchBtnOption, setSwitchBtnOption] = useState(false);

  const { user } = useSelector((state: RootState) => state.user);
  const { currentActivity, currentActivityDate: _currentActivityDate, currentActivitySwitch } = useSelector((state: RootState) => state.activities);
  const dispatch = useDispatch();
  const setCurrentActivity = (data: Activity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  };
   // Fonction pour garder en mémoire l'état des différents boutons switch 
   // Function to keep track of the state of the different switch buttons
    const setCurrentActivitySwitch = (data: CurrentActivitySwitch) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivitySwitch({
        ...data,
    }));
};

  const [previousRepeatDays, setPreviousRepeatDays] = useState<number[]>([]);
  const [_clickedDayId, setClickedDayId] = useState<number | null>(null);
  const [repeatEvent, setRepeatEvent] = useState(currentActivitySwitch?.repeatEvent || false);
  const [weekDayModalVisible, setWeekDayModalVisible] = useState(false);
  const [selectedWeekDayId, setSelectedWeekDayId] = useState<number | null>(null);
  // const [repeatEventEndDate, setRepeatEventEndDate] = useState<Date | null>(null);
  const [manageParity, setManageParity] = useState(false);
  const [guestWithFriends, setGuestWithFriends] = useState(false);
  const [ageRestriction, setAgeRestriction] = useState(false);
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
    repeatEventFrequency: string; // weekly, monthly, yearly
    repeatEventDays: number[]; // days of the week selected
    repeatEventDate: string | null; // date à laquelle l'activité se répète annuellement
    repeatEventEndDate: string | null;
    infoLine: string;
  }

  const [formData, setFormData] = useState<formDataProps>({
    eventDate: currentActivity.date,
    eventDay : currentActivity.eventDay || 0, // jour de la semaine où l'activité se passe
    optionalselected: [],
    repeatEventFrequency: currentActivity.repeatEventFrequency || '',
    repeatEventDays: currentActivity.repeatEventDays || [], // jours de la semaine où l'activité se répète
    repeatEventDate : currentActivity.repeatEventDate || null, // date à laquelle l'activité se répète annuellement
    repeatEventEndDate: currentActivity.repeatEventEndDate || null,
    infoLine: '',
  });
  //  a modifier plus tard

  const optionalFeatures = [
    {id: 'parity', text: '50% Guys 50% girls'},
    {id: 'girls', text: 'Girls only'},
    {id: 'guys', text: 'Guys only'},
    {id: 'friendsOnly', text: 'Event visible for friends only'},
    {id: 'PhoneVisible', text: 'Phone number visble to attendees'},
  ];

  const days = [
    {id: 1, text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonMonday},
    {id: 2, text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonTuesday},
    {id: 3, text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonWednesday},
    {id: 4, text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonThursday},
    {id: 5, text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonFriday},
    {id: 6, text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonSaturday},
    {id: 7, text: translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonSunday},
  ];


  const handleOptionPress = (btn: optionalFeaturesProps) => {
    setFormData((prevFormData: formDataProps) => ({
      ...prevFormData,
      optionalselected: prevFormData.optionalselected.includes(btn.id)
        ? prevFormData.optionalselected.filter((id: string) => id !== btn.id)
        : [...prevFormData.optionalselected, btn.id],
    }));
  };

  const handleDayPress = (dayId: number) => {
    setSelectedWeekDayId(dayId);

    setFormData((prevFormData) => {
      const wasSelected = prevFormData.repeatEventDays.includes(dayId);
      let updatedRepeatDays: number[] = [];

      if (user.basicInfo.roleApp !== 'admin') {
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

        setCurrentActivity({ ...currentActivity, repeatEventDays: updatedRepeatDays, } as Activity);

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

      setCurrentActivity({ ...currentActivity, repeatEventDays: updatedRepeatDays, } as Activity);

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

    console.log('selected week day', currentActivity.eventDay !== null ? (days.find(day => day.id === currentActivity.eventDay)?.text ?? '') : '');

    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + dayDifference);

    setFormData(prev => ({
      ...prev,
      eventDate: newDate.toISOString(),
      eventDay: newDayId,
    }));

    console.log('oldDate', formData.eventDate);
    console.log('newDate', newDate);
    setCurrentActivity({ ...currentActivity, date: newDate.toISOString(), } as Activity);

    setWeekDayModalVisible(false); // Ferme la modale
  };

    // 🇫🇷 Fonction pour annuler le changement de jour de la semaine
  const handleWeekDayRollback = () => {
    if (previousRepeatDays.length) {
      setFormData(prev => ({
        ...prev,
        repeatEventDays: previousRepeatDays,
      }));

    setCurrentActivity({ ...currentActivity, repeatEventDays: previousRepeatDays, } as Activity);

    setClickedDayId(null);
    setWeekDayModalVisible(false);
  };
  }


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
      } as Activity);

      hasInitializedFrequency.current = true;
    }
  }, [formData.eventDate]);

// Optional: log after update
useEffect(() => {
  console.log('formData.eventDay updated:', formData.eventDay);
  console.log('formData.repeatEventDays updated:', formData.repeatEventDays);
}, [formData.eventDay, formData.repeatEventDays]);


  const handleStringChange = (key:string, value:string) => {
    setFormData(prevFormData => ({
      ...prevFormData,
      [key]: value,
    }));
    setCurrentActivity({ ...currentActivity, [key]: value } as Activity);
  };

  useEffect(() => {
    setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonPremiumFeatures);
  }, []);

  const featureRequirements: { [key: string]: string } = {
    'switchBtnOption': 'diamondStarUser',
    'repeatEvent': 'emeraldStarUser',
    'manageParity': 'diamondStarUser',
    'guestWithFriends': 'goldStarUser',
    'ageRestriction': 'goldStarUser',
  };

  const switchBtnFunction = (feature: string, _setState: (_state: boolean) => void) => {
    const requiredRole = featureRequirements[feature];
    // console.log('requiredRole', requiredRole);
    // console.log('rolePremium', rolePremium);
  
    if (rolePremium !== requiredRole) {
      let modalMessage;
      if (rolePremium === 'noStarUser' && (requiredRole === 'goldStarUser' || requiredRole === 'emeraldStarUser')) {
        modalMessage = `This feature will be available for VIP ${requiredRole} members or more!`;
      } else if (rolePremium === 'goldStarUser' && requiredRole === 'emeraldStarUser') {
        modalMessage = 'This feature will be available for VIP emerald star members or more!';
      } else if (rolePremium !== 'diamondStarUser') {
        modalMessage = `This feature will be available for VIP diamond star members!`;
      } else {
        modalMessage = '🚧 We are working on this feature';
      }
      setModalVisible(true);
      setModalMessage(modalMessage);
    } 
  };
  

  const handleSwitchOption = () => {
    switchBtnFunction('switchBtnOption', setSwitchBtnOption);
  };

  const handleRepeatEvent = () => {
    console.log('handleRepeatEvent');
    setRepeatEvent(!repeatEvent);
    setCurrentActivitySwitch({ ...currentActivitySwitch, repeatEvent: !repeatEvent });
    setCurrentActivity({ ...currentActivity, repeatEvent: !repeatEvent } as Activity);
    console.log('currentActivitySwitch', currentActivitySwitch);
    console.log('repeatEvent', repeatEvent);
    console.log('selected week day', selectedWeekDayId !== null ? (days.find(day => day.id === selectedWeekDayId)?.text ?? '') : '');

  };

  const handleManageParity = () => {
    switchBtnFunction('manageParity', setManageParity);
  };

  const handleGuestWithFriends = () => {
    switchBtnFunction('guestWithFriends', setGuestWithFriends);
  };

  const handleAgeRestriction = () => {
    switchBtnFunction('ageRestriction', setAgeRestriction);
  };

    const handleDateChange = (date: Date) => {
    // 🇫🇷 Crée une nouvelle date pour le jour suivant
    // 🇬🇧 Creates a new date for the next day
    const nextDay = new Date(date);
    if (Platform.OS === 'web'){
      nextDay.setDate(nextDay.getDate() + 1);
    }
    
    // 🇫🇷 Met à jour l'état avec la nouvelle date
    formData.eventDate = date.toISOString();
    setCurrentActivity({ ...currentActivity, date: nextDay.toISOString() } as Activity);
  };

  const handleEndDateChange = (date: Date) => {
    // 🇫🇷 Crée une nouvelle date pour le jour suivant
    // 🇬🇧 Creates a new date for the next day
    const nextDay = new Date(date);
    if (Platform.OS === 'web'){
      nextDay.setDate(nextDay.getDate() + 1);
    }
    
    // 🇫🇷 Met à jour l'état avec la nouvelle date
    formData.repeatEventEndDate = date.toISOString();
    setCurrentActivity({ ...currentActivity, repeatEventEndDate: nextDay.toISOString() } as Activity);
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
        <SwitchBtn
          state={switchBtnOption}
          // setState={setSwitchBtnOption}
          setState={handleSwitchOption}
        />
      </View>
      {switchBtnOption && (
        <View style={styles.issueButtonRow}>
          {optionalFeatures.map((button:optionalFeaturesProps) => (
            <View key={button.id}>
              <TouchableOpacity
                style={[styles.issueButton, formData.optionalselected.includes(button.id) && styles.btnSelectedGreen]}
                onPress={() => handleOptionPress(button)}>
                <Text style={[styles.buttonText, formData.optionalselected.includes(button.id) && styles.buttonTextWhite]}>{button.text}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}
      <View style={styles.switchBtn}>
        <Text style={styles.textbtn}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonRepeatEvent} :{' '}
        </Text>
        <SwitchBtn
          state={repeatEvent}
          // setState={setRepeatEvent}
          setState={handleRepeatEvent}
        />
      </View>
      {
      // (
        repeatEvent 
      // && (user.rolePremium === 'diamondStarUser' || user.rolePremium === 'emeraldStarUser' || user.roleApp !== 'basicUser' ))
      && (
        <View>
          <View 
            // style={styles.btnsRowContainer}
            style={{ display: 'flex', width: "100%", flexDirection: "row", flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 10}}
          >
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
           // {/* json a corriger, pas pareil que figma */}
            <View>
              <Text style={styles.textbtn}>
                {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonSelectDays}
              </Text>
              <View style={styles.daysContainer}>
                {days.map((day:daysProp) => (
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
                <Text style={styles.textbtn}> {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonRepeatEventUntil} </Text>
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
            )
          }
        </View>
      )}
      <View style={styles.switchBtn}>
        <Text style={styles.textbtn}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonParity}
        </Text>
        <SwitchBtn
          state={manageParity}
          // setState={setManageParity}
          setState={handleManageParity}
        />
      </View>
      {manageParity && (
        <View style={styles.parityContainer}>
          <SliderComponent min={0} max={100} sliderValue={sliderSexeValue} setSliderValue={setSliderSexeValue} type="parity" />
          <View style={styles.twoSliders}></View>
        </View>
      )}
      <View style={styles.switchBtn}>
        <Text style={styles.textbtn}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonAllowGuests}:
        </Text>
        <SwitchBtn setState={handleGuestWithFriends} state={guestWithFriends} />
      </View>
      {guestWithFriends && <SliderComponent min={1} max={5} sliderValue={sliderFriendValue} setSliderValue={setSliderFriendValue} />}
      <View style={styles.switchBtn}>
        <Text style={styles.textbtn}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures.JsonAgeRestrict}
        </Text>
        <SwitchBtn setState={handleAgeRestriction} state={ageRestriction} />
      </View>
      {ageRestriction && (
        <SliderComponent min={18} max={99} sliderValue={sliderAgeValue} setSliderValue={setSliderAgeValue} type="age" translations={translations} />
      )}
      {/* Fenêtre modale fonctionnalité en développement */}
      <Modal modalVisible={modalVisible} onClose={() => setModalVisible(false)}>
        <Text>{modalMessage}</Text>
      </Modal>
      <View style={styles.btnContainer}>
        <ButtonPrevious onPrevStep={onPrevStep} btnText={translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton} />
        <ButtonNext
          // conditionNeed={
          //     switchBtnOption === true && formData.optionalselected.length > 0
          //     || repeatEvent === true && formData.repeatChoice !== '' && formData.repeatEventDays.length > 0 && formData.endDate !== null
          //     || manageParity === true && formData.infoLine !== ''}
          handleNextStep={onNextStep}
          btnText={translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton}
        />
      </View>
      <MyModal modalVisible={weekDayModalVisible} onClose={() => {
            setWeekDayModalVisible(false);
            handleWeekDayRollback();
          }} w={400}>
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
          selectedWeekDay={selectedWeekDayId !== null ? (days.find(day => day.id === selectedWeekDayId)?.text ?? '') : ''}
          />
      </MyModal>
    </ScrollView>
  );
};

export default CreateActivityPremiumFeaturesScreen;