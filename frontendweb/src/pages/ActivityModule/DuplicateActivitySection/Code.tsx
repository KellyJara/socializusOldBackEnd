// Fr Cette page affiche un formulaire pour dupliquer une activité étape par étape (FrameFigma031)
// En This component displays a form to duplicate an activity step by step (FrameFigma031)

import { View, TouchableOpacity, StyleSheet } from 'react-native';
import React, { useState, useLayoutEffect } from 'react';
import { NavigationProp, ParamListBase, useNavigation } from '@react-navigation/native';

import DuplicateClassicOrStepByStepActivityScreen from './DuplicateClassicOrStepByStepActivityScreen/Code';
import DuplicateActivityCustomizingStepsScreen from './DuplicateActivityCustomizingStepsScreen/Code';
import DuplicateActivityAddressOfStepsScreen from './DuplicateActivityAddressOfStepsScreen/Code';
import DuplicateActivityManageParticipationScreen from './DuplicateActivityManageParticipationScreen/Code';
import DuplicateActivityTopicScreen from './DuplicateActivityTopicScreen/Code';
import DuplicateActivityDescriptionScreen from './DuplicateActivityDescriptionScreen/Code';
import DuplicateActivityInviteMorePeopleScreen from './DuplicateActivityInviteMorePeopleScreen/Code';
import DuplicateActivityPremiumFeaturesScreen from './DuplicateActivityPremiumFeaturesScreen/Code';
import DuplicateActivityAmbassadorFeaturesScreen from './DuplicateActivityAmbassadorFeaturesScreen/Code';
import Vectors from '../../../constants/Vectors';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import ActivitiesSlice, { CurrentActivityDate, CurrentActivitySwitch } from '../../../redux/Features/Activities/AtivitiesSlice';
import IActivity from '../../../types/Activity/IActivity';
//import DuplicateActivityLocationScreen from './DuplicateActivityLocationScreen/Code';
import DuplicateActivityLocationSection from './DuplicateActivityLocationSection/Code';


const DuplicateActivityScreen = () => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const { user } = useSelector((state: RootState) => state.user);

  const { currentActivity, currentActivitySwitch  } = useSelector((state: RootState) => state.activities);
  const dispatch = useDispatch();
  const setCurrentActivity = (data: IActivity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity({ ...data }));
  };

  const setCurrentActivityDate = (data: CurrentActivityDate) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivityDate({
        ...data,
      }
  ));
  };
  
  const setCurrentActivitySwitch = (data: CurrentActivitySwitch) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivitySwitch({
        ...data,
    }));
  };

  const [questionType, setQuestionType] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [sliderValue, setSliderValue] = useState<number>(0);
  const { translations } = useSelector((state: RootState) => state.language);
  const [headerTitle, setHeaderTitle] = useState(currentActivity?.createActivityType === 'classic' ? 'Classic' : 'Parcours');
  const [roleApp] = useState<string | null>(user.roleApp ?? null);
  const [rolePremium] = useState<string | null>(user.rolePremium ?? null);
  const [useInviteMorePeople, setUseInviteMorePeople] = useState(false);

  const resetSteps = () => {
    // setStep(1);
    setQuestionType(null);
    setCurrentActivity({} as IActivity); // Réinitialisez l'activité actuelle
    setCurrentActivityDate({
      date: '',
      endTime: '',
      selectedDate: '',
      switchBtn: false,
      id: '',
      _id: ''
    }); // Réinitialisez la date de l'activité actuelle
    setCurrentActivitySwitch({
      date: undefined,
      switchBtn: false,
      endTime: '',
      butLoc: '',
      googleResponse: undefined,
      switchMetroBtn: false,
      conditionNeedLoc: false,
      switchBtn18: false,
      switchBtn17: false,
      switchBtn16: false,
      switchBtn15: false,
      switchBtn14: false,
      switchBtn13: false,
      switchBtn12: false,
      switchBtn11: false,
      switchBtn10: false,
      switchBtn9: false,
      switchBtn8: false,
      switchBtn7: false,
      switchBtn6: false,
      switchBtn5: false,
      switchBtn4: false,
      switchBtn3: false,
      switchBtn2: false,
      switchBtn1: false,
      switchBtnOption: false,
      switchBtnUnlimitted: false,
      guestWithFriends: false,
      ageRestriction: false,
      manageParityIsSelected: false,
      price: false,
      id: '',
      _id: '',
      repeatEvent: false,
    });
    // Réinitialisez toutes les autres valeurs que vous devez réinitialiser
  };

  const onNextStep = async (sliderValue?: number, selectedQuestion?: string) => {
    if (sliderValue) setSliderValue(sliderValue);
    if (step === 1 && selectedQuestion) {
      // await AsyncStorage.setItem('selectedQuestion', selectedQuestion === 'classic'|| selectedQuestion === 'hello' ? 'classic' : 'withStep');
      setQuestionType(selectedQuestion === 'Classic' || selectedQuestion === 'Parcours' ? 'Classic' : 'withStep');
    }
    if (step < 9) {
      setStep(prevStep => prevStep + 1);
    }
  };
  const defaultTitle: string = translations.JsonActivityPages.JsonActivityManagement.JsonTitleCopyActivity
  
  const onPrevStep = () => {
    if (step === 7 && user.roleApp === 'basicUser') {
      if (useInviteMorePeople) {
        setStep(4);
      } else {
        setStep(3);
      }
    } else {
      if (step === 2) setHeaderTitle(currentActivity?.createActivityType === 'classic' ? 'Classic' : currentActivity.createActivityType!); 
      else setHeaderTitle(defaultTitle);
      if (step === 3) setHeaderTitle(`Activity ${currentActivitySwitch.butLoc}`); 
      else setHeaderTitle(defaultTitle);
      if (step === 4) setHeaderTitle('Manage Participation'); 
      else setHeaderTitle(defaultTitle);
      setStep(prevStep => prevStep - 1);
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity onPress={() => { navigation.goBack(); resetSteps() }} style={{ marginLeft: 15 }}>
          <Vectors.Exit />
        </TouchableOpacity>
      ),
      headerTitle: headerTitle,
      headerStyle: { backgroundColor: '#59C09B' },
      headerTintColor: 'white',
      headerTitleStyle: { fontWeight: 'bold', fontSize: 20 },
    });
  }, [navigation, step, headerTitle]);

  const renderStep = () => {
    switch (step) {
      case 1:
        return <DuplicateClassicOrStepByStepActivityScreen onNextStep={onNextStep} setHeaderTitle={setHeaderTitle} />;
      case 2:
        return questionType === 'Classic' ? 
          <DuplicateActivityLocationSection onNextStep={onNextStep} onPrevStep={onPrevStep} setHeaderTitle={setHeaderTitle}/>
        : (
          <DuplicateActivityCustomizingStepsScreen onNextStep={onNextStep} onPrevStep={onPrevStep} setHeaderTitle={setHeaderTitle} />
        );
      case 3:
        if (questionType === 'Classic') {
          return <DuplicateActivityManageParticipationScreen onNextStep={onNextStep} onPrevStep={onPrevStep} setHeaderTitle={setHeaderTitle} setUseInviteMorePeople={setUseInviteMorePeople} useInviteMorePeople={useInviteMorePeople} />;
        } else {
          return (
            <DuplicateActivityAddressOfStepsScreen
              onNextStep={onNextStep}
              sliderValue={sliderValue}
              onPrevStep={onPrevStep}
              setHeaderTitle={setHeaderTitle}
            />
          );
        }
      case 4:
        return useInviteMorePeople ?(
          <DuplicateActivityInviteMorePeopleScreen
            onNextStep={onNextStep}
            onPrevStep={onPrevStep}
            setHeaderTitle={setHeaderTitle}
          />
        ) : (
          <>{onNextStep()}</>
        );
      case 5:
        if (rolePremium !== 'noStarUser') {
          return (
            <DuplicateActivityPremiumFeaturesScreen
              rolePremium={rolePremium}
              onPrevStep={onPrevStep}
              onNextStep={onNextStep}
              setHeaderTitle={setHeaderTitle}
            />
          );
        } else {
          onNextStep();
          break;
        }
      case 6:
        if (roleApp === 'adminUser' || roleApp === 'ambassadorUser') {
          return <DuplicateActivityAmbassadorFeaturesScreen onPrevStep={onPrevStep} onNextStep={onNextStep} setHeaderTitle={setHeaderTitle} />;
        } else {
          onNextStep();
          break;
        }
      case 7:
        if (questionType === 'Classic') {
          return <DuplicateActivityTopicScreen onNextStep={onNextStep} onPrevStep={onPrevStep} setHeaderTitle={setHeaderTitle} useInviteMorePeople={useInviteMorePeople}  />;
        } else {
          return <DuplicateActivityManageParticipationScreen onNextStep={onNextStep} onPrevStep={onPrevStep} setHeaderTitle={setHeaderTitle} />;
        }
      case 8:
        if (questionType === 'Classic') {
          return <DuplicateActivityDescriptionScreen onPrevStep={onPrevStep} onNextStep={onNextStep} setHeaderTitle={setHeaderTitle} />;
        } else {
          return <DuplicateActivityTopicScreen onNextStep={onNextStep} onPrevStep={onPrevStep} setHeaderTitle={setHeaderTitle} />;
        }
      default:
        return null;
    }
  };

  return <View style={styles.PContainer}>{renderStep()}</View>;
};

const styles = StyleSheet.create({
  PContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
});

export default DuplicateActivityScreen;
