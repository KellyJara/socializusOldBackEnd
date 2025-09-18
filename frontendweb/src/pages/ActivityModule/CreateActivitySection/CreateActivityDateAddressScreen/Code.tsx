// Fr  Styles de CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )
// En  Styles of CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )

import React, { useState } from 'react';
import { View, Text } from 'react-native';
import Web from './Styles/Web';
import { useSelector } from 'react-redux';

import { RootState } from '../../../../redux/Store';
import CreateActivityTitleScreen from '../CreateActivityDateAddressDesktopSection/CreateActivityTitleScreen/Code';
import CreateActivityDateScreen from '../CreateActivityDateAddressDesktopSection/CreateActivityDateScreen/Code';
import CreateActivityAddressScreen from '../CreateActivityDateAddressDesktopSection/CreateActivityAddressScreen/Code';
import { CreateActivityDateAddressScreenProps } from '../../../../types/Activity/CreateActivityTypes';
import BottomWhiteNavigator from '../../../../navigation/BottomNavigator/BottomWhiteNavigator/Code';


const CreateActivityDateAddressScreen = ({ onNextStep, setHeaderTitle }: CreateActivityDateAddressScreenProps) => {

  const { translations } = useSelector((state: RootState) => state.language);
  const [isValidDate, setIsValidDate] = useState<boolean>(false);
  const [isValidAddress, setIsValidAddress] = useState<boolean>(false);
  const [isValidTitle, setIsValidTitle] = useState<boolean>(false);
  const [isHeaderTitle, setIsHeaderTitle] = useState<boolean>(false);
  const { currentActivity } = useSelector((state: RootState) => state.activities);
  const [titleDateAddress, settitleDateAddress] = useState<string>(translations.JsonActivityPages.JsonActivityScreen.JsonClassicActivity);

const handleNextStep = () => {
  if (!isValidTitle) {
    setIsHeaderTitle(true);
    settitleDateAddress(translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonTitleErrorMessage); 
    setInterval(() => {
      // Logique à exécuter toutes les 10 secondes
      settitleDateAddress(translations.JsonActivityPages.JsonActivityScreen.JsonClassicActivity);
      setIsHeaderTitle(false);
    }, 7000); // 10000 ms = 7 secondes    
    return; 
  }
  if (!isValidDate)  {
    setIsHeaderTitle(true);
    settitleDateAddress(translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonDateErrorMessage); 
    setInterval(() => {
      // Logique à exécuter toutes les 10 secondes
      settitleDateAddress(translations.JsonActivityPages.JsonActivityScreen.JsonClassicActivity);
      setIsHeaderTitle(false);
    }, 7000); // 10000 ms = 7 secondes    
    return; 
  }
  if (!isValidAddress){
    setIsHeaderTitle(true);
    settitleDateAddress(translations.JsonActivityPages.JsonActivityManagement.JsonStandardActivityChooseAddressScreen.JsonAddressErrorMessage); 
    setInterval(() => {
      // Logique à exécuter toutes les 10 secondes
      settitleDateAddress(translations.JsonActivityPages.JsonActivityScreen.JsonClassicActivity);
      setIsHeaderTitle(false);
    }, 7000); // 10000 ms = 7 secondes   
    return; 
  }

  const mode = (currentActivity?.createActivityType || '').toLowerCase() === 'classic' ? 'Classic' : 'Parcours';
  onNextStep(0, mode);
};

  return (
    <View style={Web.container}>
      <View style={Web.titleContainer}>        
        <View style={{...Web.bande, backgroundColor: isHeaderTitle ? 'red' : '#59C09B'}}>
          <Text style={Web.bandeTitle}>
            {titleDateAddress}
          </Text>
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
          <CreateActivityAddressScreen setHeaderTitle={setHeaderTitle} setIsValidAddress={setIsValidAddress} /*setWhoAddress={setWhoAddress}*//>
        </View>
      </View>
      <View style={Web.buttonContainer}>
        <BottomWhiteNavigator
          items={[
            { label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: handleNextStep, disabled: !(isValidTitle && isValidDate && isValidAddress) },
          ]}
        />
      </View>
    </View>
  );
};

export default CreateActivityDateAddressScreen;
