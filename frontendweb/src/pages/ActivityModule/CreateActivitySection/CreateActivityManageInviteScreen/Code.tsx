// Fr  Styles de CreateActivityManageInviteScreen( FrameFigma035 et FrameFigma036 )
// En  Styles of CreateActivityManageInviteScreen( FrameFigma035 et FrameFigma036 )

import React, { useState } from 'react';
import { View, Text } from 'react-native';
import Web from './Styles/Web';
import { useSelector } from 'react-redux';

import { RootState } from '../../../../redux/Store';
import { CreateActivityManageInviteScreenProps } from '../../../../types/Activity/CreateActivityTypes';
import CreateActivityManageScreen from '../CreateActivityManageInviteDesktopSection/CreateActivityManageScreen/Code';
import CreateActivityInviteScreen from '../CreateActivityManageInviteDesktopSection/CreateActivityInviteScreen/Code';
import BottomWhiteNavigator from '../../../../navigation/BottomNavigator/BottomWhiteNavigator/Code';
import { useActionBus } from '../../../../contexts/CreateActivityStep1Context'; 

type Props = CreateActivityManageInviteScreenProps & {
  setUseInviteMorePeople?: React.Dispatch<React.SetStateAction<boolean>>;
  useInviteMorePeople?: boolean;
}

const CreateActivityManageInviteScreen = ({ onNextStep, onPrevStep, setHeaderTitle, useInviteMorePeople, setUseInviteMorePeople }: Props) => {

  const { translations } = useSelector((state: RootState) => state.language);
  const [isValidTicket, setIsValidTicket] = useState<boolean>(true);
  const [isBarre, setIsBarre] = useState<boolean>(false);
  const { triggerOne } = useActionBus();

  const handleNextStep = async () => {
    if(isValidTicket){
      await triggerOne("CreateActivityManageScreen");      
      onNextStep();
    } 
  }

  const handlePrevStep = async () => {
    await triggerOne("CreateActivityManageScreen");
    //await triggerOne("CreateActivityInviteScreen");
    onPrevStep()
  }

  return (
    <View style={Web.container}>
      <View style={Web.titleContainer}>        
        <View style={Web.bande}>
          <Text style={Web.bandeTitle}></Text>
        </View>
      </View>
      <View style={Web.mediumContainer}>
        <View style={Web.manageContainer}>
          <CreateActivityManageScreen setHeaderTitle={setHeaderTitle} setUseInviteMorePeople={setUseInviteMorePeople}
            setIsBarre={setIsBarre} 
            useInviteMorePeople={useInviteMorePeople} setIsValidTicket={setIsValidTicket}
          />
        </View>
        <View style={{...Web.BarreVerticale, height: (isBarre ? 770:520)}}></View>
        {
          useInviteMorePeople ? (
            <>
              <View style={Web.inviteContainer}>
                <CreateActivityInviteScreen setHeaderTitle={setHeaderTitle} setUseInviteMorePeople={setUseInviteMorePeople} />
              </View>
            </>
          ) :
          <View style={{width:"28%"}}></View>
        } 

      </View>
      <View style={Web.buttonContainer}>
        <BottomWhiteNavigator 
          items={[
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: () => handlePrevStep()},
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: () => handleNextStep(), disabled: !isValidTicket },
          ]}
        />  
      </View>
    </View>
  );
};

export default CreateActivityManageInviteScreen;
