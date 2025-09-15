/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */
// 🇫🇷 Cette page affiche l'étape de création d'évènement réccurrents (FrameFigma039)
// 🇫🇷 This page displays the step of creating recurring events (FrameFigma039)

import React from 'react';
import {ScrollView, View, Text, Platform, TouchableOpacity, /* TouchableWithoutFeedback, Button,*/ Switch} from 'react-native';
//A vérifier les import necessaire
//import SwitchBtn from '../../../../components/ButtonSection/SwitchButton/Code';
//import SliderComponent from '../../../../components/GeneralSection/SliderComponent/SliderComponent';
//import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
//import Modal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/Code';
//import ButtonPrevious from '../../../../components/ButtonSection/PreviousButton/Code';
//import DatePickerModal from '../../../../components/PickerSection/DatePicker/Code';

import { DuplicateActivityVipOrUserWithAStarScreenProps } from '../../../../types/Activity/DuplicateActivityTypes';
//import { useDispatch, useSelector } from 'react-redux';
//import { RootState } from '../../../../redux/Store';

// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";
//import IActivity from 'src/types/Activity/IActivity';
// import ActivitiesSlice from 'src/redux/Features/Activities/AtivitiesSlice';
import { Slider } from '@miblanchard/react-native-slider';
//import BottomWhiteNav from 'src/components/NavBarSection/BottomNav/BottomWhiteNav/Code';  //A vérifier

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const _styles = getStyles();

const DuplicateActivityVipOrUserWithAStarScreen = ({onNextStep, onPrevStep, setHeaderTitle, rolePremium}:DuplicateActivityVipOrUserWithAStarScreenProps) => {
    console.log('DuplicateActivityVipOrUserWithAStarScreen');

       //A vérifier
    //const { translations } = useSelector((state: RootState) => state.language);
    //const { currentActivity } = useSelector((state: RootState) => state.activities);
    //const dispatch = useDispatch();
    //const setCurrentActivity = (data: IActivity) => {
    //   dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
    //};

  /*  const handlePrevStep = () => {
        setHeaderTitle('Help for organizers')
        setIsError(false);
        onPrevStep();
    }*/
    
  /*  const handleNextStep = () => {
        onNextStep(); // Appeler la fonction pour passer à l'étape suivante
    };*/

    return (
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          
          {/* Titre */}
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 16 }}>Vip or user with a Star</Text>
    
          {/* Filtres d'invités */}
          <View style={{ marginBottom: 24 }}>
            <Text style={{ fontWeight: 'bold' }}>Manage attendees selective filters:</Text>
            <Switch value={true} />
    
            <View style={{ flexDirection: 'row', marginVertical: 8, justifyContent: 'space-between' }}>
              <TouchableOpacity><Text>Girls only</Text></TouchableOpacity>
              <TouchableOpacity><Text>Guys only</Text></TouchableOpacity>
            </View>
    
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <TouchableOpacity><Text>Event visible for friends only</Text></TouchableOpacity>
              <TouchableOpacity><Text>50% Guys / 50% Girls</Text></TouchableOpacity>
            </View>
    
            <TouchableOpacity style={{ marginTop: 8 }}>
              <Text>Phone number visible to attendees</Text>
            </TouchableOpacity>
            <Text style={{ fontSize: 12, color: 'gray' }}>
              Your phone number will be posted as an automatic reply in your event invite
            </Text>
    
            <TouchableOpacity style={{ marginTop: 10 }}>
              <Text style={{ color: 'blue' }}>Select people</Text>
            </TouchableOpacity>
          </View>
    
          {/* Répétition de l'événement */}
          <View style={{ marginBottom: 24 }}>
            <Text style={{ fontWeight: 'bold' }}>Repeat event</Text>
            <Switch value={true} />
    
            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 }}>
              <TouchableOpacity><Text>Weekly</Text></TouchableOpacity>
              <TouchableOpacity><Text>Monthly</Text></TouchableOpacity>
              <TouchableOpacity><Text>Yearly</Text></TouchableOpacity>
            </View>
    
            <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                <TouchableOpacity key={day} style={{ width: '30%', marginVertical: 5 }}>
                  <Text>{day}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
    
          {/* Parité */}
          <View style={{ marginBottom: 24 }}>
            <Text style={{ fontWeight: 'bold' }}>Manage Parity</Text>
            <Switch value={true} />
            <Text>♂ 50% ♀</Text>
            <Slider minimumValue={0} maximumValue={100} value={50} />
          </View>
    
          {/* Invités avec amis */}
          <View style={{ marginBottom: 24 }}>
            <Text>Allow guest to come with friends</Text>
            <Switch value={true} />
            <Slider minimumValue={1} maximumValue={5} value={3} step={1} />
          </View>
    
          {/* Restriction d'âge */}
          <View style={{ marginBottom: 24 }}>
            <Text>Age Restriction</Text>
            <Switch value={true} />
            <Slider minimumValue={18} maximumValue={99} value={25} />
          </View>
    
          {/* Boutons */}
          {/* <BottomWhiteNav 
          items={[
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: () => handlePrevStep()},
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: () => handleNextStep()},
          ]}
        /> */}
        </ScrollView>
    );
};

export default DuplicateActivityVipOrUserWithAStarScreen;