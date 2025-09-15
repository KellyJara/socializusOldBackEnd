// Fr Cette page affiche l'étape 1 du formulaire pour dupliquer une activité de type VIP(FrameFigma038A,FrameFigma038B)
// En This page displays the first step of the form to duplicate an activity of type VIP (FrameFigma038A,FrameFigma038B)

import React, {useState} from 'react';
import { View, Text, TouchableOpacity} from 'react-native';
import SwitchBtn from '../../../../components/ButtonSection/SwitchButton/Code';
import SliderComponent from '../../../../components/GeneralSection/Slider/SliderComponent';
//import ButtonNext from '../../../../components/ButtonSection/NextButton/Code';
import Modal from '../../../../components/ModalPopUpModule/ModalSection/ActivityDetailsModal/Code';
import countriesListSquareFlags from '../../../../components/GeneralSection/LanguagesFlags/LanguagesFlagsSquare';
//import ButtonPrevious from '../../../../components/ButtonSection/PreviousButton/Code';
import ProgressBar from '../../../../components/ProgressBarSection/Code';


//Import le type des props
import { DuplicateActivityHelpForOrganizersScreenProps } from '../../../../types/Activity/DuplicateActivityTypes';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import BottomWhiteNavigator from '../../../../navigation/BottomNavigator/BottomWhiteNavigator/Code';

// Import Styles
import styles from "./Styles/Web";

// eslint-disable-next-line react/prop-types
const DuplicateActivityHelpForOrganizersScreen = ({onNextStep, onPrevStep, setHeaderTitle, rolePremium}:DuplicateActivityHelpForOrganizersScreenProps) => {
  const {translations}=useSelector((state: RootState)=>state.language);
  const { user } = useSelector((state: RootState) => state.user);

  // var pour afficher le pop up ComingSoon
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const [chooseCommunity, _setChooseCommunity] = useState(false);
  const [peopleMet, _setPeopleMet] = useState(false);
  const [peopleMyLanguage, _setPeopleMyLanguage] = useState(false);
  const [peopleMetOrga, _setPeopleMetOrga] = useState(false);
  const [aroundMeSliderValue, setAroundMeSliderValue] = useState< number[] | number >(4);
  const [aroundPointSliderValue, setAroundPointSliderValue] = useState< number[]| number >(6);
  const [peopleChoiceLanguages, setPeopleChoiceLanguages] = useState<string[]>([]);


  const flagsDetails = countriesListSquareFlags.filter(flag => {
    const languageSpokenFlag = user?.spokenLanguage?.includes(flag.bigram);
    return languageSpokenFlag;
  });

  const handleSpokenLanguageChange = (bigram:string) => {
    setPeopleChoiceLanguages(
      peopleChoiceLanguages.includes(bigram) ? peopleChoiceLanguages.filter(b => b !== bigram) : [...peopleChoiceLanguages, bigram],
    );
  };

  const chooseCommunityFunction = () => {
    if (rolePremium === 'noStarUser') {
      setModalVisible(true);
      setModalMessage('This feature will be available for VIP gold star members or more!');
    } else {
      //setChooseCommunity(prevState => !prevState);
      setModalVisible(true);
      setModalMessage('🚧 We are working on this feature');
    }
  };
  const peopleMetFunction = () => {
    if (rolePremium != 'diamondStarUser') {
      setModalVisible(true);
      setModalMessage('This feature will be available for VIP diamond star members!');
    } else {
      setModalVisible(true);
      setModalMessage('🚧 We are working on this feature');
    }
  };
  const peopleMyLanguageFunction = () => {
    if (rolePremium !== 'emeraldStarUser' && rolePremium !== 'diamondStarUser') {
      setModalVisible(true);
      setModalMessage('This feature will be available for VIP emerald star members or more!');
    } else {
      setModalVisible(true);
      setModalMessage('🚧 We are working on this feature');
    }
  };
  const peopleMetOrgaFunction = () => {
    if (rolePremium !== 'rubyStarUser' && rolePremium !== 'emeraldStarUser' && rolePremium !== 'diamondStarUser') {
      setModalVisible(true);
      setModalMessage('This feature will be available for VIP ruby star members or more!');
    } else {
      setModalVisible(true);
      setModalMessage('🚧 We are working on this feature');
    }
  };
/*  const peopleLoveTopicsFunction = () => {
    if (rolePremium != 'diamondStarUser') {
      setModalVisible(true);
      setModalMessage('This feature will be available for VIP diamond star members!');
    } else {
      setModalVisible(true);
      setModalMessage('🚧 We are working on this feature');
    }
  };*/

  const handlePrevStep = () => {
    setHeaderTitle(translations.JsonDrawerNavMenu.JsonManageParticipation)
    onPrevStep();
  }

  const handleNextStep = () => {
    setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonActivityTopic);
    onNextStep();
  }
  return (
    
    <View style={styles.container}>
      <ProgressBar currentStepIndex={3}/>
      <Text style={styles.textTop}>
        {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonAppWillHelpToAttractPeopleMessage}
      </Text>
      <View style={styles.contentContainer}>
        <Text style={styles.textbtn}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonChooseYourCommunity}
        </Text>
        <SwitchBtn state={chooseCommunity} setState={chooseCommunityFunction} />
      </View>
      {chooseCommunity === true && (
        <View style={styles.twoSliders}>
          <View>
            <Text style={styles.sliderText}>
              {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonPeopleAroundMe}
            </Text>
            <SliderComponent min={2} max={20} sliderValue={aroundMeSliderValue} setSliderValue={setAroundMeSliderValue} />
          </View>
          <View>
            <Text style={styles.sliderText}>
              {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonPeopleAroundMeetingPoint}
            </Text>
            <SliderComponent min={2} max={20} sliderValue={aroundPointSliderValue} setSliderValue={setAroundPointSliderValue} />
          </View>
        </View>
      )}
      <Modal modalVisible={modalVisible} onClose={() => setModalVisible(false)}>
        <Text>{modalMessage}</Text>
      </Modal>
      <View style={styles.contentContainer}>
        <Text style={styles.textbtn}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonPeopleIMet}
        </Text>
        <SwitchBtn state={peopleMet} setState={peopleMetFunction} />
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.textbtn}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonPeopleWithMyLanguage}
        </Text>
        <SwitchBtn state={peopleMyLanguage} setState={peopleMyLanguageFunction} />
      </View>
      {peopleMyLanguage === true && user?.spokenLanguage && (
        <View style={styles.flagsContainer}>
          {flagsDetails.map(({FlagComponent, bigram}:{FlagComponent:React.ComponentType<{width:number, height:number}>, bigram:string}) => (
            <TouchableOpacity
              key={bigram}
              onPress={() => handleSpokenLanguageChange(bigram)}
              style={[styles.flagWrapper, peopleChoiceLanguages.includes(bigram) ? styles.flagWrapperSelected : {}]}>
              <FlagComponent width={30} height={30} />
            </TouchableOpacity>
          ))}
        </View>
      )}
      <View style={styles.contentContainer}>
        {/* text a corriger dans json, pas pareil que figma */}
        <Text style={styles.textbtn}>
          {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonPeopleIMetAsOrganizer}
        </Text>
        <SwitchBtn state={peopleMetOrga} setState={peopleMetOrgaFunction} />
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.textbtn} numberOfLines={2} ellipsizeMode="tail">
          {translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountInvitationFeatures.JsonChooseYourCommunity}
        </Text>
        <SwitchBtn state={chooseCommunity} setState={chooseCommunityFunction} />
      </View>

      <BottomWhiteNavigator 
          items={[
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: () => handlePrevStep()},
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: () => handleNextStep()},
          ]}
        />
    </View>
  );
};

export default DuplicateActivityHelpForOrganizersScreen;
