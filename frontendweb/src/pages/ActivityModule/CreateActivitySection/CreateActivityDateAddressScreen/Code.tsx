// Fr  Styles de CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )
// En  Styles of CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )

import React, { useState, useEffect } from 'react';
import { View, Text, Alert } from 'react-native';
import Web from './Styles/Web';
import { useSelector } from 'react-redux';

import { RootState } from '../../../../redux/Store';
import CreateActivityTitleScreen from '../CreateActivityDateAddressSectionExternalisee/CreateActivityTitleScreen/Code';
import CreateActivityDateScreen from '../CreateActivityDateAddressSectionExternalisee/CreateActivityDateScreen/Code';
import CreateActivityAddressScreen from '../CreateActivityDateAddressSectionExternalisee/CreateActivityAddressScreen/Code';
import { CreateClassicOrStepByStepActivityDesktopScreenProps } from '../../../../types/Activity/CreateActivityTypes';
import BottomWhiteNavigator from '../../../../navigation/BottomNavigator/BottomWhiteNavigator/Code';

import { useActionBus } from '../../../../contexts/CreateActivityStep1Context'; 

const CreateActivityDateAddressScreen = ({ onNextStep, setHeaderTitle }: CreateClassicOrStepByStepActivityDesktopScreenProps) => {

  const { translations } = useSelector((state: RootState) => state.language);
  const [isValidDate, setIsValidDate] = useState<boolean>(false);
  const [isValidAddress, setIsValidAddress] = useState<boolean>(false);
  const [isValidTitle, setIsValidTitle] = useState<boolean>(false);
  const { triggerAll } = useActionBus();
  const [isValid, setIsValid] = useState<boolean>(false);
  const { currentActivity } = useSelector((state: RootState) => state.activities);

  // Mise à jour de `isValid` dès qu'un des champs change
  useEffect(() => {
    setIsValid(isValidTitle && isValidDate && isValidAddress); 
  }, [isValidTitle, isValidDate, isValidAddress]);

  const validationStep1 = async () => {
    if(isValidTitle){
      if (isValidDate){
        if(isValidAddress){
          onNextStep(0, currentActivity?.createActivityType ? currentActivity.createActivityType : 'Classic')
          await triggerAll();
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
          <CreateActivityAddressScreen setHeaderTitle={setHeaderTitle} setIsValidAddress={setIsValidAddress} />
        </View>
      </View>
      <View style={Web.buttonContainer}>
        <BottomWhiteNavigator
          items={[
            { label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: validationStep1, disabled: !isValid },
          ]}
        />
      </View>
    </View>
  );
};

export default CreateActivityDateAddressScreen;
