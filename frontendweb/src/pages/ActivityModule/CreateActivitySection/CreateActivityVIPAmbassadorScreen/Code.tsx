// Fr  Styles de CreateActivityVIPAmbassadorScreen( FrameFigma039 et FrameFigma040 )
// En  Styles of CreateActivityVIPAmbassadorScreen( FrameFigma039 et FrameFigma040 )
import React, { useState } from 'react';
import { View, Text } from 'react-native';
import Web from './Styles/Web';
import { useSelector } from 'react-redux';

import { RootState } from '../../../../redux/Store';
import { CreateActivityVIPAmbassadorScreenProps } from '../../../../types/Activity/CreateActivityTypes';
import CreateActivityAmbassadorScreen from '../CreateActivityVIPAmbassadorDesktopSection/CreateActivityAmbassadorScreen/Code';
import CreateActivityVIPScreen from '../CreateActivityVIPAmbassadorDesktopSection/CreateActivityVIPScreen/Code';
import BottomWhiteNavigator from '../../../../navigation/BottomNavigator/BottomWhiteNavigator/Code';

type Props = CreateActivityVIPAmbassadorScreenProps & {
  setIsChoix: React.Dispatch<React.SetStateAction<boolean>>;
};

const CreateActivityVIPAmbassadorScreen = ({
  onNextStep,
  onPrevStep,
  setHeaderTitle,
  rolePremium,
  setIsChoix,
}: Props) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const [isHeaderTitle, setIsHeaderTitle] = useState(false);

  const handleNextStep = async () => {
    setIsHeaderTitle(false);
    onNextStep();
  };

  const handlePrevStep = async () => {
    onPrevStep();
  };

  return (
    <View style={Web.container}>
      <View style={Web.titleContainer}>
        <View style={{...Web.bande, backgroundColor: isHeaderTitle ? 'red' : '#59C09B'}}>
          <Text style={Web.bandeTitle}>
            Vip or user with a Star
          </Text>
        </View>
      </View>

      <View style={Web.mediumContainer}>
        <View style={Web.vipContainer}>
          <CreateActivityVIPScreen
            rolePremium={rolePremium}
            onPrevStep={onPrevStep}
            onNextStep={onNextStep}
            setHeaderTitle={setHeaderTitle}
            setIsChoix={setIsChoix}
          />
        </View>
        <View style={Web.ambassadorContainer}>
          <CreateActivityAmbassadorScreen onPrevStep={onPrevStep} onNextStep={onNextStep} setHeaderTitle={setHeaderTitle} />;
        </View>
      </View>
      <View style={Web.buttonContainer}>
        <BottomWhiteNavigator
          items={[
            { label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: handlePrevStep },
            {
              label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton,
              onPress: handleNextStep,
              disabled: false,
            },
          ]}
        />
      </View>
    </View>
  );
};

export default CreateActivityVIPAmbassadorScreen;
