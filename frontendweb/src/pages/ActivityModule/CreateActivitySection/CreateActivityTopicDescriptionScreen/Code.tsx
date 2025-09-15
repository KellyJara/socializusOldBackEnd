// Fr  Styles de CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )
// En  Styles of CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )

import React, {} from 'react';
import { View, Text } from 'react-native';
import Web from './Styles/Web';
import { useSelector } from 'react-redux';

import { RootState } from '../../../../redux/Store';
import { CreateActivityTopicDescriptionScreenProps } from '../../../../types/Activity/CreateActivityTypes';
import BottomWhiteNavigator from '../../../../navigation/BottomNavigator/BottomWhiteNavigator/Code';

//import { useActionBus } from '../../../../contexts/CreateActivityStep1Context'; 

const CreateActivityTopicDescriptionScreen = ({ onPrevStep, onNextStep, setHeaderTitle }: CreateActivityTopicDescriptionScreenProps) => {

  const { translations } = useSelector((state: RootState) => state.language);

  const handleNextStep = () => {
    //
  }
  const handlePrevStep = () => {
    onPrevStep();
  }
  
  return (
    <View style={Web.container}>
      <View style={Web.titleContainer}>        
        <View style={Web.bande}>
          <Text style={Web.bandeTitle}></Text>
        </View>
        <View style={Web.titleActivity}>
        </View>
      </View>
      <View style={Web.mediumContainer}>
        <View style={Web.dateContainer}>
        </View>
        <View style={Web.addressContainer}>
        </View>
      </View>
      <View style={Web.buttonContainer}>
        <BottomWhiteNavigator 
          items={[
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: () => handlePrevStep()},
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonPublishButton, onPress: () => handleNextStep(), disabled: false },
          ]}
        />  
      </View>
    </View>
  );
};

export default CreateActivityTopicDescriptionScreen;
