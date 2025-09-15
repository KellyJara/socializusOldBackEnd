// Fr  Styles de CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )
// En  Styles of CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )

import React, { useState, useEffect } from 'react';
import { View, Text, Alert } from 'react-native';
import Web from './Styles/Web';
import { useSelector } from 'react-redux';

import { RootState } from '../../../../redux/Store';
import CreateActivityTitleScreen from '../CreateActivityDateAddressDesktopSection/CreateActivityTitleScreen/Code';
import CreateActivityDateScreen from '../CreateActivityDateAddressDesktopSection/CreateActivityDateScreen/Code';
import CreateActivityAddressScreen from '../CreateActivityDateAddressDesktopSection/CreateActivityAddressScreen/Code';
import { CreateActivityDateAddressScreenProps } from '../../../../types/Activity/CreateActivityTypes';
import BottomWhiteNavigator from '../../../../navigation/BottomNavigator/BottomWhiteNavigator/Code';

import { useActionBus } from '../../../../contexts/CreateActivityStep1Context'; 

const CreateActivityDateAddressScreen = ({ onNextStep, setHeaderTitle }: CreateActivityDateAddressScreenProps) => {

  const { translations } = useSelector((state: RootState) => state.language);
  const [isValidDate, setIsValidDate] = useState<boolean>(false);
  const [isValidAddress, setIsValidAddress] = useState<boolean>(false);
  const [isValidTitle, setIsValidTitle] = useState<boolean>(false);
  const { triggerOne } = useActionBus();
  const [isValid, setIsValid] = useState<boolean>(false);
  const { currentActivity } = useSelector((state: RootState) => state.activities);
  const [whoAddress, setWhoAddress] = useState<number>(0);

  // Mise à jour de `isValid` dès qu'un des champs change
  useEffect(() => {
    setIsValid(isValidTitle && isValidDate && isValidAddress); 
  }, [isValidTitle, isValidDate, isValidAddress]);

  const handleNextStep = async () => {
    if(isValidTitle){
      if (isValidDate){
        if(isValidAddress){
          await triggerOne("CreateActivityTitleScreen");
          await triggerOne("CreateActivityDateScreen");
          switch (whoAddress){
            case 1:
              await triggerOne("CreateActivityOnlineDesktopScreen");
              break;
            case 2:
              await triggerOne("CreateActivityGoogleMapsDeskstopScreen");
              break;
            default: await triggerOne("CreateActivityAdresseDesktopScreen");
          }
          onNextStep(0, currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic')
        }else{
          Alert.alert("Address is invalid");
        }
      }else{
        Alert.alert("Date is invalid");
      }
    } else {
      Alert.alert("Title is invalid");
    }
  }
  
  return (
    <View style={Web.container}>
      <View style={Web.titleContainer}>        
        <View style={Web.bande}>
          <Text style={Web.bandeTitle}></Text>
        </View>
        <View style={Web.titleActivity}>
          <CreateActivityTitleScreen setIsValidTitle={setIsValidTitle} />
        </View>
      </View>
      <View style={Web.mediumContainer}>
        <View style={Web.dateContainer}>
          <CreateActivityDateScreen setHeaderTitle={setHeaderTitle} setIsValidDate={setIsValidDate} />
        </View>
        <View style={Web.addressContainer}>
          <CreateActivityAddressScreen setHeaderTitle={setHeaderTitle} setIsValidAddress={setIsValidAddress} setWhoAddress={setWhoAddress}/>
        </View>
      </View>
      <View style={Web.buttonContainer}>
        <BottomWhiteNavigator
          items={[
            { label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: handleNextStep, disabled: !isValid },
          ]}
        />
      </View>
    </View>
  );
};

export default CreateActivityDateAddressScreen;
