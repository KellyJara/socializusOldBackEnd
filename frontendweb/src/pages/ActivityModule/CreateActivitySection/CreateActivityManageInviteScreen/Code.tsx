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

type Props = CreateActivityManageInviteScreenProps & {
  setUseInviteMorePeople? : React.Dispatch<React.SetStateAction<boolean>> ;
  useInviteMorePeople?: boolean;
};

const CreateActivityManageInviteScreen = ({
  onNextStep,
  onPrevStep,
  setHeaderTitle,
  useInviteMorePeople = false,
  setUseInviteMorePeople = () => { '' },
}: Props) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const [isValidTicket, setIsValidTicket] = useState<boolean>(true);
  const [isBarre, setIsBarre] = useState<boolean>(false);
  const [isHeaderTitle, setIsHeaderTitle] = useState<boolean>(false);
  const [titleManageInviteMore, setTitleManageInviteMore] = useState<string>(translations.JsonActivityPages.JsonActivityScreen.JsonManageInviteActivity);

  const handleNextStep = async () => {
    if (!isValidTicket) {
      setIsHeaderTitle(true);
      setTitleManageInviteMore(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonTicketingLinkErrorMessage); 
      setInterval(() => {
        // Logique à exécuter toutes les 7 secondes
        setTitleManageInviteMore(translations.JsonActivityPages.JsonActivityScreen.JsonManageInviteActivity);
        setIsHeaderTitle(false);
      }, 7000); // 7000 ms = 7 secondes
      return;
    }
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
            {titleManageInviteMore}
          </Text>
        </View>
      </View>

      <View style={Web.mediumContainer}>
        <View style={Web.manageContainer}>
          <CreateActivityManageScreen
            setHeaderTitle={setHeaderTitle}
            setUseInviteMorePeople={setUseInviteMorePeople}
            setIsBarre={setIsBarre}
            useInviteMorePeople={useInviteMorePeople}
            setIsValidTicket={setIsValidTicket}
          />
        </View>

        <View style={{ ...Web.BarreVerticale, height: isBarre ? 770 : 520 }} />

        {useInviteMorePeople ? (
          <View style={Web.inviteContainer}>
            <CreateActivityInviteScreen
              setHeaderTitle={setHeaderTitle}
              setUseInviteMorePeople={setUseInviteMorePeople}
            />
          </View>
        ) : (
          <View style={{ width: '28%' }} />
        )}
      </View>

      <View style={Web.buttonContainer}>
        <BottomWhiteNavigator
          items={[
            { label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: handlePrevStep },
            {
              label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton,
              onPress: handleNextStep,
              disabled: !isValidTicket,
            },
          ]}
        />
      </View>
    </View>
  );
};

export default CreateActivityManageInviteScreen;
