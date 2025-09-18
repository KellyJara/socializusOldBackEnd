// Fr Cette page affiche l'étape 3 du formulaire pour modifier une activité (FrameFigma035A,FrameFigma035B)
// En This page displays the third step of the form to Create an activity (FrameFigma035A,FrameFigma035B)

import React, { useEffect, Dispatch, SetStateAction } from 'react';
import { View, Text } from 'react-native';

import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';

import { Vectors } from '../../../constants/Vectors';
import SwitchBtn from '../../../components/ButtonSection/SwitchButton/Code';

import ActivitiesSlice, { CurrentActivitySwitch } from '../../../redux/Features/Activities/AtivitiesSlice';


// Import Styles
import styles from "./Styles/Web";

interface Props {
  setIsCoOrga?: Dispatch<SetStateAction<boolean>>;
  setSwitchBtn14: Dispatch<SetStateAction<boolean>>;
  setSwitchBtn15: Dispatch<SetStateAction<boolean>>;
  setSwitchBtn16: Dispatch<SetStateAction<boolean>>;
  setSwitchBtn17: Dispatch<SetStateAction<boolean>>;
  setSwitchBtn18: Dispatch<SetStateAction<boolean>>;
  setSwitchBtn6?: Dispatch<SetStateAction<boolean>>;
  switchBtn14: boolean;
  switchBtn15: boolean;
  switchBtn16: boolean;
  switchBtn17: boolean;
  switchBtn18: boolean;
  createOrNo?: boolean;
  saveSwitchLocal?: boolean
}

const AskCoOrganisers:React.FC<Props> = ({
  setIsCoOrga,switchBtn14, switchBtn15, switchBtn16, switchBtn17, switchBtn18, saveSwitchLocal=false,
  setSwitchBtn14, setSwitchBtn15, setSwitchBtn16, setSwitchBtn17, setSwitchBtn18, createOrNo = true, setSwitchBtn6}) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const { /*currentActivity,*/ currentActivitySwitch } = useSelector((state: RootState) => state.activities);
  const dispatch = useDispatch();
  const { currentActivity } = useSelector((state: RootState) => state.activities);
  const setCurrentActivitySwitch = (data: CurrentActivitySwitch) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivitySwitch({
        ...data,
    }));
  };
  
  useEffect(()=>{
    if (createOrNo === false) return;
    if ((currentActivitySwitch.switchBtn14 === switchBtn14) && (currentActivitySwitch.switchBtn15 === switchBtn15) &&
      (currentActivitySwitch.switchBtn18 === switchBtn18)) {
        return;
    }
    if(saveSwitchLocal){
      setCurrentActivitySwitch({
        ...currentActivitySwitch,
        switchBtn14: true,
        switchBtn15: true,
        switchBtn16: false,
        switchBtn17: false,
        switchBtn18: true,
      });
    }
    setSwitchBtn14(true);
    setSwitchBtn15(true);
    setSwitchBtn18(true);
    setSwitchBtn16(false);
    setSwitchBtn17(false);
    setIsCoOrga?.(true);
    dispatch(ActivitiesSlice.actions.setCurrentActivity({
        ...currentActivity,
        coOrganizerGifts: ['3'],
        coOrganizerConditions: ['1', '2'],
    }));
  },[]);

  const handleSwitchPrivateMessage = (state: boolean) => {
    setSwitchBtn14(!state);
    if(saveSwitchLocal){
      setCurrentActivitySwitch({
        ...currentActivitySwitch,
        switchBtn14: !state,
      });
    }

    const filterCoOrganizer = currentActivity.coOrganizerConditions || [];
    let updateValue;
    if (filterCoOrganizer.includes('1')) {
      updateValue = filterCoOrganizer.filter((e) => e !== '1');
    } else {
      updateValue = [...filterCoOrganizer, '1'];
    }
    updateValue = updateValue.sort((a, b) => Number(a) - Number(b));
    conditionNext('coOrganizerConditions', updateValue.length);
    dispatch(ActivitiesSlice.actions.setCurrentActivity({
        ...currentActivity,
        coOrganizerConditions: updateValue,
    }));

  }
  const handleSwitchComeEarly = (state:boolean) => {
    if(saveSwitchLocal){
      setCurrentActivitySwitch({
        ...currentActivitySwitch,
        switchBtn15: !state,
      });
    }
    setSwitchBtn15(!state);

    const filterCoOrganizer = currentActivity.coOrganizerConditions || [];
    let updateValue;
    if (filterCoOrganizer.includes('2')) {
      updateValue = filterCoOrganizer.filter((e) => e !== '2');
    } else {
      updateValue = [...filterCoOrganizer, '2'];
    }
    updateValue = updateValue.sort((a, b) => Number(a) - Number(b));
    conditionNext('coOrganizerConditions', updateValue.length);
    dispatch(ActivitiesSlice.actions.setCurrentActivity({
        ...currentActivity,
        coOrganizerConditions: updateValue,
    }));
  }
  const handleSwitchOfferDrink = (state:boolean) => {
    if(saveSwitchLocal){
      setCurrentActivitySwitch({
        ...currentActivitySwitch,
        switchBtn16: !state,
      });
    }
    setSwitchBtn16(!state);

    const filtercoOrganizerGifts = currentActivity.coOrganizerGifts || [];
    let updateValue;
    if (filtercoOrganizerGifts.includes('1')) {
      updateValue = filtercoOrganizerGifts.filter((e) => e !== '1');
    } else {
      updateValue = [...filtercoOrganizerGifts, '1'];
    }
    updateValue = updateValue.sort((a, b) => Number(a) - Number(b));
    conditionNext('coOrganizerGifts', updateValue.length);
    dispatch(ActivitiesSlice.actions.setCurrentActivity({
        ...currentActivity,
        coOrganizerGifts: updateValue,
    }));
  }
  const handleSwitchOfferPass = (state: boolean) => {
    if(saveSwitchLocal){
      setCurrentActivitySwitch({
        ...currentActivitySwitch,
        switchBtn17: !state,
      });
    }
    setSwitchBtn17(!state);

    const filtercoOrganizerGifts = currentActivity.coOrganizerGifts || [];
    let updateValue;
    if (filtercoOrganizerGifts.includes('2')) {
      updateValue = filtercoOrganizerGifts.filter((e) => e !== '2');
    } else {
      updateValue = [...filtercoOrganizerGifts, '2'];
    }
    updateValue = updateValue.sort((a, b) => Number(a) - Number(b));
    conditionNext('coOrganizerGifts', updateValue.length);
    dispatch(ActivitiesSlice.actions.setCurrentActivity({
        ...currentActivity,
        coOrganizerGifts: updateValue,
    }));
  }
  const handleSwitchOfferOtherGift = (state: boolean) => {
    if(saveSwitchLocal){
      setCurrentActivitySwitch({
        ...currentActivitySwitch,
        switchBtn18: !state,
      });
    }
    setSwitchBtn18(!state);

    const filtercoOrganizerGifts = currentActivity.coOrganizerGifts || [];
    let updateValue;
    if (filtercoOrganizerGifts.includes('3')) {
      updateValue = filtercoOrganizerGifts.filter((e) => e !== '3');
    } else {
      updateValue = [...filtercoOrganizerGifts, '3'];
    }
    updateValue = updateValue.sort((a, b) => Number(a) - Number(b));
    conditionNext('coOrganizerGifts', updateValue.length);
    dispatch(ActivitiesSlice.actions.setCurrentActivity({
        ...currentActivity,
        coOrganizerGifts: updateValue,
    }));
  }

  const conditionNext = (type:string, value:number) => {
    let otherNumber:number | undefined = 0;
    if (type === "coOrganizerGifts") {
      otherNumber = currentActivity.coOrganizerConditions?.length;
    }else {
      otherNumber = currentActivity.coOrganizerGifts?.length;
    }
    setIsCoOrga?.(otherNumber ? (otherNumber + value) > 0 : value > 0);
    setSwitchBtn6?.(otherNumber ? (otherNumber + value) > 0 : value > 0);
  }

  return (
    <View>
      <Text style={styles.sectionTitle}>
        {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCoOrganizerRequestChoose}
      </Text>

      <View style={styles.contentContainer2}>
        <View style={styles.contentRowCoorg}>
          <View style={styles.icon}><Vectors.ProfilesEmail /></View>
          <View style={styles.textCoor}>
            <Text style={styles.textbtn2} numberOfLines={4} ellipsizeMode="tail">
              {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCoOrganizerReceivePrivateMessage}
            </Text>
          </View>
        </View>
        <SwitchBtn state={switchBtn14} setState={setSwitchBtn14} callBack={handleSwitchPrivateMessage} />
      </View>

      <View style={styles.contentContainer2}>
        <View style={styles.contentRowCoorg}>
          <View style={styles.icon}><Vectors.GreenClock /></View>
          <View style={styles.textCoor}>
            <Text style={styles.textbtn2} numberOfLines={4} ellipsizeMode="tail">
              {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCoOrganizerComeEarly}
            </Text>
          </View>
        </View>
        <SwitchBtn state={switchBtn15} setState={setSwitchBtn15} callBack={handleSwitchComeEarly} />
      </View>   

      <Text style={styles.sectionTitle}>
        {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCoOrganizerMyOffer}
      </Text>

      <View style={styles.contentContainer2}>
        <View style={styles.contentRowCoorg}>
          <View style={styles.icon}><Vectors.FreeDrink /></View>
          <View style={styles.textCoor}>
            <Text style={styles.textbtn2} numberOfLines={4} ellipsizeMode="tail">
              {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCoOrganizerOfferDrink}
            </Text>
          </View>
        </View>
        <SwitchBtn state={switchBtn16} setState={setSwitchBtn16} callBack={handleSwitchOfferDrink} />
      </View>
 
      <View style={styles.contentContainer2}>
        <View style={styles.contentRowCoorg}>
          <View style={styles.icon}><Vectors.FreePass /></View>
          <View style={styles.textCoor}>
            <Text style={styles.textbtn2} numberOfLines={4} ellipsizeMode="tail">
              {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCoOrganizerOfferPass}
            </Text>
          </View>
        </View>
        <SwitchBtn state={switchBtn17} setState={setSwitchBtn17} callBack={handleSwitchOfferPass} />
      </View>              
 
      <View style={styles.contentContainer2}>
        <View style={styles.contentRowCoorg}>
          <View style={styles.icon}><Vectors.OtherGift /></View>
          <View style={styles.textCoor}>
            <Text style={styles.textbtn2} numberOfLines={4} ellipsizeMode="tail">
              {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCoOrganizerOfferOtherGift}
            </Text>
          </View>
        </View>
        <SwitchBtn state={switchBtn18} setState={setSwitchBtn18} callBack={handleSwitchOfferOtherGift} />
      </View>              
    </View>
  );
}

export default AskCoOrganisers;