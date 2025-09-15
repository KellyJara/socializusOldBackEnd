// Fr Cette page affiche l'étape 2 du formulaire pour dupliquer une activité de type itinéraire(FrameFigma034)
// En This page displays the second step of the form to duplicate an activity of type itinery (FrameFigma034)

import React, {useLayoutEffect, useState,} from 'react';
import {View, Text, Platform, TextInput, Pressable, ScrollView} from 'react-native';

// Import components
import SwitchBtn from '../../../../components/ButtonSection/SwitchButton/Code';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ButtonPrevious from '../../../../components/ButtonSection/PreviousButton/Code';

//Import type des props
import { DuplicateActivityAddressOfStepsScreenProps } from '../../../../types/Activity/DuplicateActivityTypes';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import BottomWhiteNav from '../../../../components/NavigatorSection/BottomNavigator/BottomWhiteNavigator/Code';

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


const DuplicateActivityAddressOfStepsScreen = ({sliderValue, onNextStep, onPrevStep,setHeaderTitle}:DuplicateActivityAddressOfStepsScreenProps) => {
  const {translations}=useSelector((state: RootState)=>state.language);

  const [isFocused, setIsFocused] = useState(false);
  const [addressValues, setAddressValues] = useState<string[]>(Array(sliderValue).fill(''));
  const [switchBtnStates, setSwitchBtnStates] = useState<boolean[]>(Array(sliderValue).fill(false));
useLayoutEffect(()=>{
  setHeaderTitle("Duplicate your Activity")
},[])
  const handleAddressChange = (index:number, address:string) => {
    setAddressValues(prevState => {
      const updatedValues = [...prevState];
      updatedValues[index] = address;
      return updatedValues;
    });
  };

  const handleSwitchBtnChange = (index:number, value:boolean) => {
    setSwitchBtnStates(prevState => {
      const updatedStates = [...prevState];
      updatedStates[index] = value;
      return updatedStates;
    });
  };

  const saveAddressToAsyncStorage = async () => {
    try {
      await AsyncStorage.setItem('addressValues', JSON.stringify(addressValues));
      console.log('Address values saved to AsyncStorage:', addressValues);
      onNextStep();
    } catch (error) {
      console.error('Error saving address values to AsyncStorage:', error);
    }
  };
  const DisplayStep = ({index}:{index:number}) => {
    return (
      <View style={{marginTop: 20, marginHorizontal: 20, paddingLeft: 25, paddingRight: 25}}>
        <View style={styles.inputContainer}>
          <Text style={styles.textTitle}>
            {translations.JsonActivityPages.JsonActivityManagement.JsonActivitiesWithStepScreen.JsonAddress} {index + 1}
          </Text>
          <TextInput
            style={isFocused && styles.focusedInput}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChangeText={text => handleAddressChange(index, text)}
          />
        </View>
        <View style={styles.switchBtn}>
          <Text style={styles.textbtn}>{translations.JsonActivityPages.JsonActivityManagement.JsonActivitiesWithStepScreen.JsonFreeShot}</Text>
          <SwitchBtn state={switchBtnStates[index]} setState={value => handleSwitchBtnChange(index, value)} />
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={{backgroundColor: 'white'}}>
       {
        Array(sliderValue).map((index:number)=>{
          return (
            <DisplayStep key={index} index={index}/>
          )
        })
       }
       <BottomWhiteNav 
        items={[
          {label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: () => onPrevStep()},
          {label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: () => saveAddressToAsyncStorage()},
        ]}
      />
      <View style={{flexDirection: 'row'}}>
        <ButtonPrevious onPrevStep={onPrevStep} btnText={translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton} />
        <View style={styles.btnContainer}>
          <Pressable style={styles.btnNext} onPress={saveAddressToAsyncStorage}>
            <Text style={styles.btnText}>{translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton}</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
};

export default DuplicateActivityAddressOfStepsScreen;
