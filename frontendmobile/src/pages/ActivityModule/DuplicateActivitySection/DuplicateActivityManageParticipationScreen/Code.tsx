// Fr Cette page affiche l'étape 3 du formulaire pour dupliquer une activité (FrameFigma035A,FrameFigma035B)
// En This page displays the third step of the form to duplicate an activity (FrameFigma035A,FrameFigma035B)

import React, { useState, useRef, useEffect } from 'react';
import { Platform, ScrollView, Text, View, TouchableWithoutFeedback } from 'react-native';
import SwitchBtn from '../../../../components/ButtonSection/SwitchButton/Code';
import SliderComponent from '../../../../components/GeneralSection/Slider/SliderComponent';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import { useNavigation } from '@react-navigation/native';

// Import Components
import ProgressBar from '../../../../components/ProgressBarSection/Code';
import BottomWhiteNav from '../../../../components/NavigatorSection/BottomNavigator/BottomWhiteNavigator/Code';
import AskCoOrganisers from '../../../../components/ActivitySection/ActivityDetailsAskCoOrganisers/Code'


//Import type des props
import { DuplicateActivityManageParticipationScreenProps } from '../../../../types/Activity/DuplicateActivityTypes';
import { RootState } from '../../../../redux/Store';
import { useDispatch, useSelector } from 'react-redux';
import { CurrentActivitySwitch } from '../../../../redux/Features/Activities/AtivitiesSlice';
import ActivitiesSlice from '../../../../redux/Features/Activity/activitySlice'
import {Activity} from '../../../../redux/Features/Activity/activityTypes';


// Import Styles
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

type Props = DuplicateActivityManageParticipationScreenProps & {
  setUseInviteMorePeople?: React.Dispatch<React.SetStateAction<boolean>>;
  useInviteMorePeople?: boolean;
};


const DuplicateActivityManageParticipationScreen = ({ onNextStep, onPrevStep, setHeaderTitle, setUseInviteMorePeople, useInviteMorePeople }: Props) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const navigation = useNavigation();
  const { currentActivity, currentActivitySwitch } = useSelector((state: RootState) => state.activities);
  const dispatch = useDispatch();
  const setCurrentActivity = (data: Activity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  };
  const setCurrentActivitySwitch = (data: CurrentActivitySwitch) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivitySwitch({
        ...data,
    }));
};

  const [ticketing, setTicketing] = useState(currentActivitySwitch.price || false);
  const [sliderValue, setSliderValue] = useState<number | number[] >(currentActivity.attendeeLimit || 2);
  const [sliderValue1, setSliderValue1] = useState<number | number[]>(currentActivity.friendsNumber || 0);
  const [buyTicketsLink, setBuyTicketsLink] = useState('');

  const [switchBtnUnlimitted, setSwitchBtnUnlimitted] = useState(currentActivitySwitch.switchBtnUnlimitted || false);
  const [switchBtn5, setSwitchBtn5] = useState(currentActivitySwitch.switchBtn5 || false);
  const [switchBtn6, setSwitchBtn6] = useState(currentActivitySwitch.switchBtn6 || false);
  const [switchBtn14, setSwitchBtn14] = useState(currentActivitySwitch.switchBtn14 || false);
  const [switchBtn15, setSwitchBtn15] = useState(currentActivitySwitch.switchBtn15 || false);
  const [switchBtn16, setSwitchBtn16] = useState(currentActivitySwitch.switchBtn16 || false);
  const [switchBtn17, setSwitchBtn17] = useState(currentActivitySwitch.switchBtn17 || false);
  const [switchBtn18, setSwitchBtn18] = useState(currentActivitySwitch.switchBtn18 || false);
  const [isCoOrga, setIsCoOrga] = useState<boolean>(true);
  const [createOrNo, setCreateOrNo] = useState<boolean>(false);

  const conditionNeedRef = useRef<boolean>(true);

  //Fonction pour activiter l'option illimité d'invités
  const handleSwitchUnlimitted = (state: boolean) => {
    setSliderValue(2)
    setCurrentActivity({
      ...currentActivity,
      attendeeLimit : state ? 20 : 1000000,
      switchBtnUnlimitted: !state,
    } as Activity);
  };

  useEffect(() => {
    if (currentActivity.inviteMore) setUseInviteMorePeople?.(currentActivity.inviteMore);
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
    } as Activity);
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
    } as Activity);
    conditionNeedRef.current = true;
  };

  //Fonction pour gerer l'état du switch invitation
  const handleSwitchInviteMore = (state: boolean) => {
    if (state){
      setCurrentActivity({
        ...currentActivity,
        friendsNumber: null,
        notifyPreviousAttendees: false,
      } as unknown as Activity);
      setCurrentActivitySwitch({
        ...currentActivitySwitch,
        switchBtn7: false,
        switchBtn8: false,
        switchBtn9: false,
        switchBtn10: false,
        switchBtn11: false,
        switchBtn12: false,
        switchBtn13: false,
      });
    }
    setUseInviteMorePeople?.(!state);
    setIsError(false);
    setCurrentActivity({
      ...currentActivity,
      inviteMore: !state,
    } as Activity);
    if(state){
      conditionNeedRef.current = false;
      return;
    }
    conditionNeedRef.current = true;
    resetHeader();
  };

  //Fonction pour gerer l'état du switch invitation
  const handleSwitchRequestCoOrga = (state: boolean) => {
    if(switchBtn6 === false) setSwitchBtn18(!switchBtn18);
    setCreateOrNo(true);
    setIsError(false);
    setCurrentActivity({
      ...currentActivity,
      requestCoOrga: !state,
      coOrganizerConditions: '',
      coOrganizerGifts: '',
    } as unknown as Activity);
    if(state){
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
    } as Activity);
  };

  //Fonction pour le slider du nombre d'invité
  const handleSliderFriendsNumber = (value: number) => {
    setIsError(false);
    setCurrentActivity({
      ...currentActivity,
      friendsNumber: value,
    } as unknown as Activity);
  };

  //Permet de gérer l'affichage des erreurs
  const [isError, setIsError] = useState<boolean>(false);

  const resetHeader = () => {
      setHeaderTitle('');
      setTimeout(() => {
          setHeaderTitle("Manage Participation");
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
      switchBtn5: switchBtn5,
      switchBtn14: switchBtn14,
      switchBtn15: switchBtn15,
      switchBtn16: switchBtn16,
      switchBtn17: switchBtn17,
      switchBtn18: switchBtn18,
      switchBtn6: switchBtn6,
    })
    onPrevStep();
  };

  const handleNextStep = () => {
    const urlRegex = /^(https?:\/\/(?:www\.|(?!www))[^\s.]+\.[^\s]{2,}|www\.[^\s]+\.[^\s]{2,})$/;
    let errorMessage = '';
    if ((ticketing && buyTicketsLink === '') || (ticketing && buyTicketsLink && !urlRegex.test(buyTicketsLink))) {
      errorMessage = translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonTicketingLinkErrorMessage;
    } 
    if ((switchBtn6 === true) && (isCoOrga === false)) {
      errorMessage = translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCoOrganizerError;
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
      } as Activity);
    }

    console.log("activity {"+JSON.stringify(currentActivity,null,2)+"}");
    

    if (switchBtn6) {
      console.log('switchBtn6 activé');
      if (!currentActivity?.coOrganizerConditions?.length || currentActivity?.coOrganizerConditions[0] === '') {
        setCurrentActivity({
          ...currentActivity,
          coOrganizerConditions: '',
        } as unknown as Activity)
      }
      if (!currentActivity.coOrganizerGifts?.length || currentActivity.coOrganizerGifts[0] === '') {
        setCurrentActivity({
          ...currentActivity,
          coOrganizerGifts: '',
        }as unknown as Activity)
      }
      if ((!currentActivity?.coOrganizerConditions?.length || currentActivity.coOrganizerConditions[0] === '') && (!currentActivity.coOrganizerGifts?.length || currentActivity.coOrganizerGifts[0] === '')) {
        console.log("switchBtn6 activé et les deux tableaux sont vides");
        setCurrentActivitySwitch({
          ...currentActivitySwitch,
          switchBtnUnlimitted: switchBtnUnlimitted,
          switchBtn5: switchBtn5,
          switchBtn14: switchBtn14,
          switchBtn15: switchBtn15,
          switchBtn16: switchBtn16,
          switchBtn17: switchBtn17,
          switchBtn18: switchBtn18,
          switchBtn6: switchBtn6,
        });
        if (useInviteMorePeople){
          setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonInviteMorePeople);
        } else {
          setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonActivityTopic);
        }
        onNextStep();
        return
      } else {
        setCurrentActivitySwitch({
          ...currentActivitySwitch,
          switchBtnUnlimitted: switchBtnUnlimitted,
          switchBtn5: switchBtn5,
          switchBtn14: switchBtn14,
          switchBtn15: switchBtn15,
          switchBtn16: switchBtn16,
          switchBtn17: switchBtn17,
          switchBtn18: switchBtn18,
          switchBtn6: switchBtn6,
        });
        if (useInviteMorePeople){
          setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonInviteMorePeople);
        } else {
          setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonActivityTopic);
        }
        onNextStep();
        return
      }
    };

    setCurrentActivity({
      ...currentActivity,
    } as unknown as Activity)
    setCurrentActivitySwitch({
      ...currentActivitySwitch,
      switchBtnUnlimitted: switchBtnUnlimitted,
      switchBtn5: switchBtn5,
      switchBtn14: switchBtn14,
      switchBtn15: switchBtn15,
      switchBtn16: switchBtn16,
      switchBtn17: switchBtn17,
      switchBtn18: switchBtn18,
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
    if (useInviteMorePeople){
      setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonInviteMorePeople);
    } else {
      setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonActivityTopic);
    }
    onNextStep();
    return
  }

  return (
    <TouchableWithoutFeedback onPress={resetHeader} disabled={!isError}>
      <View style={styles.container}>
        <ProgressBar currentStepIndex={2}/>
        <ScrollView style={styles.scrollContainer}
          contentContainerStyle={{ paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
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
              <SliderComponent min={2} max={30} sliderValue={sliderValue} setSliderValue={setSliderValue} callBack={handleSliderAttendeeLimitation} />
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
          <View>
            {/* ici pour reculer(des marginLeft) les sous boutton */}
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
          <View>
            {switchBtn6 && (
              <AskCoOrganisers setIsCoOrga={setIsCoOrga} switchBtn14={switchBtn14}
              switchBtn15={switchBtn15} switchBtn16={switchBtn16} switchBtn17={switchBtn17}
              switchBtn18={switchBtn18} setSwitchBtn14={setSwitchBtn14}
              setSwitchBtn15={setSwitchBtn15} setSwitchBtn16={setSwitchBtn16}
              setSwitchBtn17={setSwitchBtn17} setSwitchBtn18={setSwitchBtn18} createOrNo={createOrNo} />
              /*
              <RequestCoOrganisers
                coOrgConditionsExisting={currentActivity?.coOrganizerConditions?.[0] ?? ""}
                coOrgOffersExisting={currentActivity?.coOrganizerGifts?.[0] ?? ""}
                setIsGiftCoOrga={setIsGiftCoOrga}
              />*/
            )}
          </View>
        </ScrollView>
        <BottomWhiteNav 
          items={[
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: () => handlePrevStep()},
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: () => handleNextStep(), disabled: switchBtn6 && !isCoOrga },
          ]}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default DuplicateActivityManageParticipationScreen;