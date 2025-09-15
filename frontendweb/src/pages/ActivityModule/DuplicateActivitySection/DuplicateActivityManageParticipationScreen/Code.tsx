// Fr Cette page affiche l'étape 3 du formulaire pour dupliquer une activité (FrameFigma035A,FrameFigma035B)
// En This page displays the third step of the form to duplicate an activity (FrameFigma035A,FrameFigma035B)

import React, { useState, useRef, useEffect } from 'react';
import { ScrollView, Text, View, TouchableWithoutFeedback } from 'react-native';
import SwitchBtn from '../../../../components/ButtonSection/SwitchButton/Code';
import SliderComponent from '../../../../components/GeneralSection/Slider/SliderComponent';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import { useNavigation } from '@react-navigation/native';

// Import Components
import RequestCoOrganisers from '../../../../components/ActivitySection/ActivityDetailsRequestCoOrganisers/Code';

//Import type des props
import { DuplicateActivityManageParticipationScreenProps } from '../../../../types/Activity/DuplicateActivityTypes';
import { RootState } from '../../../../redux/Store';
import { useDispatch, useSelector } from 'react-redux';
import ActivitiesSlice, { CurrentActivitySwitch } from '../../../../redux/Features/Activities/AtivitiesSlice';
import BottomWhiteNavigator from '../../../../navigation/BottomNavigator/BottomWhiteNavigator/Code';
import IActivity from '../../../../types/Activity/IActivity';
import ProgressBar from '../../../../components/ProgressBarSection/Code';

// Import Styles
import styles from "./Styles/Web";

const DuplicateActivityManageParticipationScreen = ({ onNextStep, onPrevStep, setHeaderTitle }: DuplicateActivityManageParticipationScreenProps) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const navigation = useNavigation();
  const { currentActivity, currentActivitySwitch } = useSelector((state: RootState) => state.activities);
  const dispatch = useDispatch();
  const setCurrentActivity = (data: IActivity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  };
  const setCurrentActivitySwitch = (data: CurrentActivitySwitch) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivitySwitch({
        ...data,
    }));
};
  const { user } = useSelector((state: RootState) => state.user); 
  const [ticketing, setTicketing] = useState(currentActivitySwitch.price || false);
  const [sliderValue, setSliderValue] = useState<number | number[] >(currentActivity.attendeeLimit || 2);
  const [sliderValue1, setSliderValue1] = useState<number | number[]>(currentActivity.friendsNumber || 0);
  const [buyTicketsLink, setBuyTicketsLink] = useState('');

  const [switchBtnUnlimitted, setSwitchBtnUnlimitted] = useState(currentActivitySwitch.switchBtnUnlimitted || false);
  const [switchBtn3, setSwitchBtn3] = useState(currentActivitySwitch.switchBtn3 || false);
  const [switchBtn4, setSwitchBtn4] = useState(currentActivitySwitch.switchBtn4 || false);
  const [switchBtn5, setSwitchBtn5] = useState(currentActivitySwitch.switchBtn5 || false);
  const [switchBtn6, setSwitchBtn6] = useState(currentActivitySwitch.switchBtn6 || false);

  const conditionNeedRef = useRef<boolean>(true);
  
  const hasElevatedRole = user?.roleApp === 'adminUser' || user?.roleApp === 'moderatorUser' || user?.rolePremium === 'diamondStarUser';

  //Fonction pour activiter l'option illimité d'invités
  const handleSwitchUnlimitted = (state: boolean) => {
    setSliderValue(2)
    setCurrentActivity({
      ...currentActivity,
      attendeeLimit : state ? 2 : 1000000,
      switchBtnUnlimitted: !state,
    } as IActivity);
  };

  useEffect(() => {
    if(!ticketing){
        setBuyTicketsLink('');
    }
  });

  //Fonction pour gerer l'état du switch price
  const handleSwitchPrice = (state: boolean) => {
    setIsError(false);
    setCurrentActivity({
      ...currentActivity,
      hasPrice: !state,
    } as IActivity);
    if(!state && buyTicketsLink===''){
      conditionNeedRef.current = false;
      return;
    }
    conditionNeedRef.current = true;
    resetHeader();
  };

  //Fonction pour recupérer le lien de la billeterie
  const handleInputTcketLink = (text: string) => {
    setBuyTicketsLink(text);
    setIsError(false);
    setCurrentActivity({
      ...currentActivity,
      buyTicketsLink: text,
    } as IActivity);
    conditionNeedRef.current = true;
  };

  //Fonction pour gerer l'état du switch notification
  const handleSwitchHelpOrganizers = (state: boolean) => {
    setIsError(false);
    const myState = !state;
    if (!myState) setSwitchBtn6(false) ;
    if(!state && !switchBtn4 && !switchBtn5 && !switchBtn6){
      conditionNeedRef.current = false;
      return;
    }
    conditionNeedRef.current = true;
    resetHeader();
  };
  //Fonction pour gerer l'état du switch notification
  const handleSwitchNotifyPreviousAttendees = (state: boolean) => {
    setIsError(false);
    setCurrentActivity({
      ...currentActivity,
      notifyPreviousAttendees: !state,
    } as IActivity);
    if(switchBtn3 && state){
      conditionNeedRef.current = false;
      return;
    }
    conditionNeedRef.current = true;
    resetHeader();
  };

  //Fonction pour gerer l'état du switch invitation
  const handleSwitchInviteMore = (state: boolean) => {
    setIsError(false);
    setCurrentActivity({
      ...currentActivity,
      inviteMore: !state,
    } as IActivity);
    if(switchBtn3 && state){
      conditionNeedRef.current = false;
      return;
    }
    conditionNeedRef.current = true;
    resetHeader();
  };

  //Fonction pour gerer l'état du switch invitation
  const handleSwitchRequestCoOrga = (state: boolean) => {
    setIsError(false);
    setCurrentActivity({
      ...currentActivity,
      requestCoOrga: !state,
      coOrganizerConditions: '',
      coOrganizerGifts: '',
    } as unknown as IActivity);
    if(switchBtn3 && state){
      conditionNeedRef.current = false;
      return;
    }
    conditionNeedRef.current = true;
    resetHeader();
  };

  //Fonction pour le slider du nombre d'invité
  const handleSliderAttendeeLimitation = (value: number) => {
    setIsError(false);

    setCurrentActivity({
      ...currentActivity,
      attendeeLimit: value,
    } as IActivity);
  };

  //Fonction pour le slider du nombre d'invité
  const handleSliderFriendsNumber = (value: number) => {
    setIsError(false);
    setCurrentActivity({
      ...currentActivity,
      friendsNumber: value,
    } as unknown as IActivity);
  };

  //Permet de gérer l'affichage des erreurs
  const [isError, setIsError] = useState<boolean>(false);

  const resetHeader = () => {
      setHeaderTitle('');
      setTimeout(() => {
          setHeaderTitle(translations.JsonDrawerNavMenu.JsonManageParticipation);
          setIsError(false);
      }, 10);        
  };

  const showErrorInHeader = (errorMessage: string) => {
      navigation.setOptions({
          headerTitle: () => (
              <Text
                style={{
                  fontSize: 16, 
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


  const handlePrevStep = () => {
    setCurrentActivitySwitch({
      ...currentActivitySwitch,
      switchBtnUnlimitted: switchBtnUnlimitted,
      price: !!ticketing && buyTicketsLink === '' ? false : ticketing,
      switchBtn3: !switchBtn4 && !switchBtn5 && !switchBtn6 ? false : true,
      switchBtn4: switchBtn4,
      switchBtn5: switchBtn5,
      switchBtn6: switchBtn6,
    })
    onPrevStep();
  };

  const handleNextStep = () => {
    const urlRegex = /^(https?:\/\/(?:www\.|(?!www))[^\s.]+\.[^\s]{2,}|www\.[^\s]+\.[^\s]{2,})$/;
    let errorMessage = '';
    if ((ticketing && buyTicketsLink === '') || (ticketing && buyTicketsLink && !urlRegex.test(buyTicketsLink))) {
      errorMessage = translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonTicketingLinkErrorMessage;
    } else if (switchBtn3 && !switchBtn4 && !switchBtn5 && !switchBtn6) {
      errorMessage =
        'Sélectionne au moins une option parmi "Notifier mes participants précédents", "Inviter plus de personnes" ou "Demander un co-organisateur".';
    }
    if (errorMessage !== '') {
      showErrorInHeader(errorMessage);
      setIsError(true);
      conditionNeedRef.current=false;
      return;
    }
    if (!ticketing) {
      setCurrentActivity({
        ...currentActivity,
        buyTicketsLink: '',
        hasPrice: false,
      } as IActivity);
    }

    console.log("activity {"+JSON.stringify(currentActivity,null,2)+"}");
    

    if (!switchBtn3) {
      console.log('switchBtn3 désactivé');
      setCurrentActivity({
        ...currentActivity,
        coOrganizerConditions: '',
        coOrganizerGifts: '',
        notifyPreviousAttendees: false,
        inviteMore: false,
        requestCoOrga: false,
      } as unknown as IActivity);
      setCurrentActivitySwitch({
        ...currentActivitySwitch,
        switchBtnUnlimitted: switchBtnUnlimitted,
        switchBtn3: false,
        switchBtn4: false,
        switchBtn5: false,
        switchBtn6: false,
      });
      setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonHelpOrganizers);
      onNextStep();
      return
    }

    if (switchBtn6) {
      console.log('switchBtn6 activé');
      if (!currentActivity?.coOrganizerConditions?.length || currentActivity?.coOrganizerConditions[0] === '') {
        setCurrentActivity({
          ...currentActivity,
          coOrganizerConditions: '',
        } as unknown as IActivity)
      }
      if (!currentActivity.coOrganizerGifts?.length || currentActivity.coOrganizerGifts[0] === '') {
        setCurrentActivity({
          ...currentActivity,
          coOrganizerGifts: '',
        }as unknown as IActivity)
      }
      if ((!currentActivity?.coOrganizerConditions?.length || currentActivity.coOrganizerConditions[0] === '') && (!currentActivity.coOrganizerGifts?.length || currentActivity.coOrganizerGifts[0] === '')) {
        console.log("switchBtn6 activé et les deux tableaux sont vides");
        setCurrentActivitySwitch({
          ...currentActivitySwitch,
          switchBtnUnlimitted: switchBtnUnlimitted,
          switchBtn3: !switchBtn4 && !switchBtn5 ? false : true,
          switchBtn4: switchBtn4,
          switchBtn5: switchBtn5,
          switchBtn6: false,
        });
        setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonHelpOrganizers);
        onNextStep();
        return
      } else {
        setCurrentActivitySwitch({
          ...currentActivitySwitch,
          switchBtnUnlimitted: switchBtnUnlimitted,
          switchBtn3: true,
          switchBtn4: switchBtn4,
          switchBtn5: switchBtn5,
          switchBtn6: true,
        });
        setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonHelpOrganizers);
        onNextStep();
        return
      }
    };

    setCurrentActivity({
      ...currentActivity,
    } as unknown as IActivity)
    setCurrentActivitySwitch({
      ...currentActivitySwitch,
      switchBtnUnlimitted: switchBtnUnlimitted,
      switchBtn3: !switchBtn4 && !switchBtn5 && !switchBtn6 ? false : true,
      switchBtn4: switchBtn4,
      switchBtn5: switchBtn5,
      switchBtn6: switchBtn6,
      date: undefined,
      endTime: '',
      price: false,
      switchBtn: false,
      butLoc: '',
      googleResponse: undefined,
      switchMetroBtn: false,
      conditionNeedLoc: false,
      switchBtn2: false,
      switchBtn1: false,
      repeatEvent: false,
    });
    setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonHelpOrganizers);
    onNextStep();
    return
  }

  return (
    <TouchableWithoutFeedback onPress={resetHeader} disabled={!isError}>
      <View style={styles.container}>
        <ProgressBar currentStepIndex={2}/>
        <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.contentContainer}>
            <Text style={styles.textbtn} numberOfLines={4} ellipsizeMode="tail">
              {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonUnlimitedAttendees}
            </Text>
            <SwitchBtn state={switchBtnUnlimitted} setState={setSwitchBtnUnlimitted} callBack={handleSwitchUnlimitted} />
          </View>
          <Text style={styles.textTop}>{translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonOnlyAppWithoutRestrictionForOrganizers}</Text>
          {switchBtnUnlimitted !== true && (
            <View style={styles.sliderContainer}>
              <Text style={styles.textbtn} numberOfLines={4} ellipsizeMode="tail">
                {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonAttendeesLimitation}
              </Text>
                <SliderComponent min={2} max={hasElevatedRole ? 100 : 30} sliderValue={sliderValue} setSliderValue={setSliderValue} callBack={handleSliderAttendeeLimitation} />
            </View>
          )}
          <View style={styles.sliderContainer}>
            <Text style={styles.textbtn} numberOfLines={4} ellipsizeMode="tail">{translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonHowMuchFriends}</Text>
            <SliderComponent min={0} max={9} sliderValue={sliderValue1} setSliderValue={setSliderValue1} callBack={handleSliderFriendsNumber} />
          </View>
          <View style={styles.contentContainer}>
            <Text style={styles.textbtn} numberOfLines={4} ellipsizeMode="tail">{translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonTicketing}</Text>
            <SwitchBtn state={ticketing} setState={setTicketing} callBack={handleSwitchPrice} />
          </View>
          {ticketing === true && (
            <View>
              <View style={{ width: '100%' }}>
                <TextInputCustomComponent
                  placeholderText={translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonBuyTicket}
                  handleTextChange={handleInputTcketLink}
                  value={buyTicketsLink}
                  isPlaceHolderTextAlignCenter={false}
                />
              </View>
            </View>
          )}
          <View style={styles.contentContainer}>
            <Text style={styles.textbtn} numberOfLines={4} ellipsizeMode="tail">{translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonHelpOrganizers}</Text>
            <SwitchBtn state={switchBtn3} setState={setSwitchBtn3} callBack={handleSwitchHelpOrganizers} />
          </View>
          {switchBtn3 === true && (
            <View>
              {/* ici pour reculer(des marginLeft) les sous boutton */}
              <View style={styles.contentContainer}>
                <Text style={styles.textbtn} numberOfLines={4} ellipsizeMode="tail">
                  {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonNotifyMyPreviousAttendees}
                </Text>
                <SwitchBtn state={switchBtn4} setState={setSwitchBtn4} callBack={handleSwitchNotifyPreviousAttendees} />
              </View>
              <View style={styles.contentContainer}>
                <Text style={styles.textbtn} numberOfLines={4} ellipsizeMode="tail">
                  {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonInviteMorePeople}
                </Text>
                <SwitchBtn state={switchBtn5} setState={setSwitchBtn5} callBack={handleSwitchInviteMore} />
              </View>
              <View style={styles.contentContainer}>
                <Text style={styles.textbtn} numberOfLines={4} ellipsizeMode="tail">
                  {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCoOrganizerRequestAsk}
                </Text>
                <SwitchBtn state={switchBtn6} setState={setSwitchBtn6} callBack={handleSwitchRequestCoOrga} />
              </View>
            </View>
          )}
          <View>
            {switchBtn6 && (
              <RequestCoOrganisers
                coOrgConditionsExisting={currentActivity?.coOrganizerConditions?.[0] ?? ""}
                coOrgOffersExisting={currentActivity?.coOrganizerGifts?.[0] ?? ""}
              />
            )}
          </View>
        </ScrollView>
        <BottomWhiteNavigator 
          items={[
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: () => handlePrevStep()},
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: () => handleNextStep(), disabled: !conditionNeedRef.current},
          ]}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default DuplicateActivityManageParticipationScreen;