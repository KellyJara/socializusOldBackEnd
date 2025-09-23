// Fr Cette page affiche l'étape 4 du formulaire pour créer une activité (FrameFigma038A)
// En This page displays the fourth step of the form to Create an activity (FrameFigma038A)

import React, {useState} from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import ProgressBar from '../../../../components/ProgressBarSection/Code';
import BottomWhiteNav from '../../../../components/NavigatorSection/BottomNavigator/BottomWhiteNavigator/Code';
import { RootState } from '../../../../redux/Store';
import { useDispatch, useSelector } from 'react-redux';
import { CreateActivityInviteMorePeopleScreenProps } from '../../../../types/Activity/CreateActivityTypes';
import styles from './Styles/Android';
import SwitchBtn from '../../../../components/ButtonSection/SwitchButton/Code';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';
import Modal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/Code';
import ActivitiesSlice, { CurrentActivitySwitch } from '../../../../redux/Features/Activities/AtivitiesSlice';
import SliderComponent from '../../../../components/GeneralSection/Slider/SliderComponent';
import { useNavigation } from '@react-navigation/native';
import { Vectors } from '../../../../constants/Vectors';

type Props = CreateActivityInviteMorePeopleScreenProps & {
  resetSteps: () => void
}


const CreateActivityInviteMorePeopleScreen = ({onNextStep, onPrevStep, setHeaderTitle, resetSteps}:Props) => {

  const dispatch = useDispatch();
  const setCurrentActivity = (data: Activity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  };
  const { currentActivity, currentActivitySwitch } = useSelector((state: RootState) => state.activities);
  const {translations}=useSelector((state: RootState)=>state.language);
  const [switchBtn7, setSwitchBtn7] = useState(currentActivitySwitch.switchBtn7 || false);
  const [switchBtn8, setSwitchBtn8] = useState(currentActivitySwitch.switchBtn8 || false);
  const [switchBtn9, setSwitchBtn9] = useState(currentActivitySwitch.switchBtn9 || false);
  const [switchBtn10, setSwitchBtn10] = useState(currentActivitySwitch.switchBtn10 || false);
  const [switchBtn11, setSwitchBtn11] = useState(currentActivitySwitch.switchBtn11 || false);
  const [switchBtn12, setSwitchBtn12] = useState(currentActivitySwitch.switchBtn12 || false);
  const [switchBtn13, setSwitchBtn13] = useState(currentActivitySwitch.switchBtn13 || false);
  //const [isError, setIsError] = useState<boolean>(false);
  const [sliderValue1, setSliderValue1] = useState<number | number[]>(currentActivity.friendsNumber || 1);
  const [sliderValue2, setSliderValue2] = useState<number | number[]>(currentActivity.friendsNumber || 1);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const navigation = useNavigation();
  const handlePrevStep = () => {
    setHeaderTitle(translations.JsonDrawerNavMenu.JsonManageParticipation);
    setCurrentActivitySwitch({
      ...currentActivitySwitch,
      switchBtn7: switchBtn7,
      switchBtn8: switchBtn8,
      switchBtn9: switchBtn9,
      switchBtn10: switchBtn10,
      switchBtn11: switchBtn11,
      switchBtn12: switchBtn12,
      switchBtn13: switchBtn13,
    });
    onPrevStep();
  };
  const showErrorInHeader = (errorMessage: string) => {
      navigation.setOptions({
          headerTitle: () => (
              <Text
                style={{
                  fontSize: 16, 
                  color: 'white',
                  fontWeight:'bold',
                  flexWrap: 'wrap', 
                  textAlign:'center',
                }}
              >
                {errorMessage}
              </Text>
            ),
        headerStyle: { backgroundColor: 'red' },
        headerLeft: false,
      });
      // Après 10 secondes, on revient à l'état de base
      setTimeout(() => {
        navigation.setOptions({
          headerLeft: () => (
            <TouchableOpacity onPress={resetSteps} style={{ marginLeft: 15 }}>
              <Vectors.Exit />
            </TouchableOpacity>
          ),
          headerTitle: translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonInviteMorePeople,
          headerStyle: { backgroundColor: '#59C09B' },
          headerTintColor: 'white',
          headerTitleStyle: { fontWeight: 'bold', fontSize: 20 },
        });
      }, 5000);
  };
  const setCurrentActivitySwitch = (data: CurrentActivitySwitch) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivitySwitch({
        ...data,
    }));
  };

  const handleNextStep = () => {
    if (!switchBtn7 && !switchBtn8 && !switchBtn9 && !switchBtn10) {
      showErrorInHeader(translations.JsonConfirmFriendshipPopup.JsonPopupSelectedError);
    } else {
      setCurrentActivitySwitch({
        ...currentActivitySwitch,
        switchBtn7: switchBtn7,
        switchBtn8: switchBtn8,
        switchBtn9: switchBtn9,
        switchBtn10: switchBtn10,
        switchBtn11: switchBtn11,
        switchBtn12: switchBtn12,
        switchBtn13: switchBtn13,
      });
      setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonActivityTopic);
      onNextStep();
    }

  };

  const handleSliderPeopleAroundNumber = () => {
    //setIsError(false);
  };
  const handleSwitchPreviousAttendees = (state: boolean) => {
    //setIsError(false);
    setCurrentActivity({
      ...currentActivity,
      notifyPreviousAttendees: !state
    } as Activity);
  };

  const handleSwitchAroundMe = () => {
    //setIsError(false);
    setSwitchBtn8(false);
    setModalVisible(true);
    setModalMessage(translations.JsonProfilePages.JsonEditProfileScreen.JsonErrorMessage.JsonDisponibleFeature);
  };

  const handleSwitchAroundMeetingPoint = () => {
    //setIsError(false);
    setSwitchBtn9(false);
    setModalVisible(true);
    setModalMessage(translations.JsonProfilePages.JsonEditProfileScreen.JsonErrorMessage.JsonDisponibleFeature);
  };
  const handleSliderPeopleAroundMeetingPointNumber = () => {
    //setIsError(false);
  };

  const handleSwitchChooseYourCommunity = () => {
    //setIsError(false);
    setSwitchBtn10(false);
    setModalVisible(true);
    setModalMessage(translations.JsonProfilePages.JsonEditProfileScreen.JsonErrorMessage.JsonDisponibleFeature);
  };


  return (
    <View style={styles.container}>
      <ProgressBar currentStepIndex={3}/>
      <View style={styles.content}>
        <View style={styles.contentTop}>
          <Text style={styles.textTop}>
            {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonInviteMorePeople}
          </Text>
          {/* <SwitchBtn state={switchBtn1} setState={setSwitchBtn1} callBack={handleSwitchInviteMore} /> */}
        </View>
        
        <View style={styles.contentBottom}>
          <View style={styles.contentBottomItem}>
            <Text style={styles.textBottom}>
              {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonNotifyMyPreviousAttendees}
            </Text>
            <SwitchBtn state={switchBtn7} setState={setSwitchBtn7} callBack={handleSwitchPreviousAttendees} />
          </View>
          <View style={styles.contentBottomItem}>
            <Text style={styles.textBottom}>
              {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonPeopleAroundMe}
            </Text>
            <SwitchBtn state={switchBtn8} setState={setSwitchBtn8} callBack={handleSwitchAroundMe} />
          </View>
          {switchBtn8 && (  
            <View style={styles.contentBottomItem2}>
              <SliderComponent min={1} max={20} sliderValue={sliderValue1} setSliderValue={setSliderValue1} callBack={handleSliderPeopleAroundNumber} />
            </View>
          )}
          <View style={styles.contentBottomItem}>
            <Text style={styles.textBottom}>
              {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonPeopleAroundMeetingPoint}
            </Text>
            <SwitchBtn state={switchBtn9} setState={setSwitchBtn9} callBack={handleSwitchAroundMeetingPoint} />
          </View>
          {switchBtn9 && (
            <View style={{...styles.contentBottomItem2, marginBottom: 10}}>
              <SliderComponent min={1} max={20} sliderValue={sliderValue2} setSliderValue={setSliderValue2} callBack={handleSliderPeopleAroundMeetingPointNumber} />
            </View>
          )}
        </View>
      </View>

      <Modal modalVisible={modalVisible} onClose={() => setModalVisible(false)} ><Text>{modalMessage}</Text></Modal>

      <View style={styles.content}>
        <View style={styles.contentTop}>
          <Text style={styles.textTop}>
            {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonChooseCommunity}
          </Text>
          <SwitchBtn state={switchBtn10} setState={setSwitchBtn10} callBack={handleSwitchChooseYourCommunity} />
        </View>
        {
          switchBtn10 && (
            <View style={styles.contentBottom}>
              <View style={styles.contentBottomItem}>
                <Text style={styles.textBottom}>
                  {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCommunityPeopleIveMet}
                </Text>
                <SwitchBtn state={switchBtn11} setState={setSwitchBtn11}/>
              </View>
              <View style={styles.contentBottomItem}>
                <Text style={styles.textBottom}>
                  {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCommunityPeopleSpeakingLanguage}
                </Text>
                <SwitchBtn state={switchBtn12} setState={setSwitchBtn12}  />
              </View>
              <View style={{...styles.contentBottomItem, marginBottom: 10}}>
                <Text style={styles.textBottom}>
                  {translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonCommunityPeopleLoveTopics}
                </Text>
                <SwitchBtn state={switchBtn13} setState={setSwitchBtn13} />
              </View>
            </View>
          )
        }

      </View>
      {
        (!switchBtn7 && !switchBtn8 && !switchBtn9 && !switchBtn10) ? 
          <BottomWhiteNav 
            items={[
              {label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: () => handlePrevStep()},
              {label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: () => handleNextStep(), disabled: true },
            ]}
          /> :
          <BottomWhiteNav 
            items={[
              {label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: () => handlePrevStep()},
              {label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: () => handleNextStep(), disabled: false },
            ]}
          />          
      }

    </View>
  );
};

export default CreateActivityInviteMorePeopleScreen;
