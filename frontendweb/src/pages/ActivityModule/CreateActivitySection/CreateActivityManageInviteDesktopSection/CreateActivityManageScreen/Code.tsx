// Fr Cette page affiche l'étape 3 du formulaire pour modifier une activité (FrameFigma035A,FrameFigma035B)
// En This page displays the third step of the form to Create an activity (FrameFigma035A,FrameFigma035B)

import React, { useState, useEffect, Dispatch } from 'react';
import { ScrollView, View, Text,  TouchableWithoutFeedback} from 'react-native';
import SwitchBtn from '../../../../../components/ButtonSection/SwitchButton/Code';
import SliderComponent from '../../../../../components/GeneralSection/Slider/SliderComponent';
import TextInputCustomComponent from '../../../../../components/GeneralSection/TextInputCustom/Code';
// { useNavigation } from '@react-navigation/native';

// Import Components
import AskCoOrganisers from '../../../../../components/ActivitySection/ActivityDetailsAskCoOrganisers/Code'

//Import type des props
import { CreateActivityManageScreenProps } from '../../../../../types/Activity/CreateActivityTypes';
import { RootState } from '../../../../../redux/Store';
import { useDispatch, useSelector } from 'react-redux';
import ActivitiesSlice, { CurrentActivitySwitch } from '../../../../../redux/Features/Activities/AtivitiesSlice';
import {Activity} from '../../../../../redux/Features/Activity/activityTypes';

// Import Styles
import styles from "./Styles/Web";

type Props = CreateActivityManageScreenProps & {
  setUseInviteMorePeople?: Dispatch<React.SetStateAction<boolean>>;
  useInviteMorePeople?: boolean;
  setIsBarre?: Dispatch<React.SetStateAction<boolean>>;
  setIsValidTicket: Dispatch<React.SetStateAction<boolean>>;
};

const CreateActivityManageScreen = ({ setHeaderTitle, setUseInviteMorePeople, setIsBarre, useInviteMorePeople, setIsValidTicket }: Props) => {
  const { translations } = useSelector((state: RootState) => state.language);
  //const navigation = useNavigation();
  const { currentActivity, currentActivitySwitch } = useSelector((state: RootState) => state.activities);
  const dispatch = useDispatch();
  const setCurrentActivity = (data: Activity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  };
  //const [isCoOrga, setIsCoOrga] = useState<boolean>(true);
  const setCurrentActivitySwitch = (data: CurrentActivitySwitch) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivitySwitch({
        ...data,
    }));
  };
  const toNumber = (v: number | number[]) => Array.isArray(v) ? v[0] : v;
  const [ticketing, setTicketing] = useState(currentActivitySwitch.price || false);
  const [sliderValue, setSliderValue] = useState<number | number[] >(currentActivity.attendeeLimit || 20);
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
  const [createOrNo, setCreateOrNo] = useState(false);

  //const conditionNeedRef = useRef<boolean>(false);

  //Fonction pour activiter l'option illimité d'invités
  const handleSwitchUnlimitted = (state: boolean) => {
    // state = ancien état du switch
    const nextUnlimited = !state;
    const base = nextUnlimited ? 1000000 : 20;
    setSliderValue(base);
    setCurrentActivitySwitch({ ...currentActivitySwitch, switchBtnUnlimitted: nextUnlimited });
    setCurrentActivity({ ...currentActivity, attendeeLimit: base, switchBtnUnlimitted: nextUnlimited, } as Activity);
  };

  useEffect(() => {
    if(ticketing === false){
        setBuyTicketsLink('');
    }
  }, []);

  useEffect(() => {
    if (currentActivity.attendeeLimit == null) setCurrentActivity({ ...currentActivity, attendeeLimit: 20 } as Activity);
    if (currentActivity.friendsNumber == null) setCurrentActivity({ ...currentActivity, friendsNumber: 0 } as Activity);
  });


  //Fonction pour gerer l'état du switch price
  const handleSwitchPrice = (state: boolean) => {
    setIsValidTicket(false);
    if(state === true){ setIsValidTicket(true)}
    setIsError(false);
    setCurrentActivity({
      ...currentActivity,
      hasPrice: !state,
    } as Activity);
    if(!state && buyTicketsLink===''){
      return;
    }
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
    const urlRegex = /^https?:\/\/([\w-]+\.)+[\w-]{1,}(\/\S*)?$/;
    if(urlRegex.test(text)) setIsValidTicket(true); else setIsValidTicket(false);

  };

  // A mettre à jour dès que les fonctionnalités de invite more seront prêts
  useEffect(() => {
    if (useInviteMorePeople === false) {
      setCurrentActivity({
        ...currentActivity,
        inviteMore: false,
      } as unknown as Activity);
      setSwitchBtn5(false)
    } 
  },[useInviteMorePeople])

  //Fonction pour gerer l'état du switch invitation
  const handleSwitchInviteMore = (state: boolean) => {
    if (state){
      setCurrentActivity({
        ...currentActivity,
        friendsNumber: 0,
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
    setCurrentActivitySwitch({
      ...currentActivitySwitch,
      switchBtn5: !state,
    });
    setUseInviteMorePeople?.(!state);
    setIsError(false);
    setCurrentActivity({
      ...currentActivity,
      inviteMore: !state,
    } as Activity);
  };

  //Fonction pour gerer l'état du switch invitation
  const handleSwitchRequestCoOrga = (state: boolean) => {
    if(switchBtn6 === false) {setSwitchBtn18(!switchBtn18);}
    setIsError(false);
    setCreateOrNo(!state);
    setCurrentActivitySwitch({
      ...currentActivitySwitch,
      switchBtn6: !state,
    });
    setCurrentActivity({
      ...currentActivity,
      requestCoOrga: !state,
      coOrganizerConditions: [],
      coOrganizerGifts: [],
    } as unknown as Activity);

  };

  const handleSliderAttendeeLimitation = (value: number | number[]) => {
    const n = toNumber(value);
    setSliderValue(n);
    setCurrentActivity({ ...currentActivity, attendeeLimit: n } as Activity);
  };

  //Fonction pour le slider du nombre d'invité
  const handleSliderFriendsNumber = (value: number | number[]) => {
    setIsError(false);
    const n = toNumber(value);
    setSliderValue1(n);
    setCurrentActivity({ ...currentActivity, friendsNumber: n } as Activity);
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

  useEffect(() => {
    if (switchBtn6 === false) {
      setIsBarre?.(false);
      setCurrentActivity({
        ...currentActivity,
        requestCoOrga: false,
      } as Activity);
    } else {
      setIsBarre?.(true);
    }
  }, [switchBtn6]);

  return (
    <TouchableWithoutFeedback onPress={resetHeader} disabled={!isError}>
      <View style={styles.container}>
        <ScrollView style={styles.scrollContainer}
          contentContainerStyle={{ paddingBottom: 120 }} 
          showsVerticalScrollIndicator={false}
        >
          <View style={{...styles.contentContainer, marginBottom: 20}}>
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
              <View style={{ width: '100%', marginTop: 5 }}>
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
            <AskCoOrganisers switchBtn14={switchBtn14}
            switchBtn15={switchBtn15} switchBtn16={switchBtn16} switchBtn17={switchBtn17}
            switchBtn18={switchBtn18} setSwitchBtn14={setSwitchBtn14}
            setSwitchBtn15={setSwitchBtn15} setSwitchBtn16={setSwitchBtn16}
            setSwitchBtn17={setSwitchBtn17} setSwitchBtn18={setSwitchBtn18} setSwitchBtn6={setSwitchBtn6}
            createOrNo={createOrNo} saveSwitchLocal={true}/>
          )}
          </View>
        </ScrollView>

      </View>
    </TouchableWithoutFeedback>
  );
};
export default CreateActivityManageScreen;
