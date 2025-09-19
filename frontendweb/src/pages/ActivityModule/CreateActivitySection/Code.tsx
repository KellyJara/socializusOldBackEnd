// Fr Cette page affiche un formulaire pour modifier une activité étape par étape (FrameFigma031)
// En This component displays a form to edit an activity step by step (FrameFigma031)

import {View, TouchableOpacity, StyleSheet, /*useWindowDimensions*/} from 'react-native';
import React, {useState, useLayoutEffect, useEffect} from 'react';
import {NavigationProp, ParamListBase, useNavigation} from '@react-navigation/native';

import CreateClassicOrStepByStepActivityScreen from './CreateClassicOrStepByStepActivityScreen/Code';
//import CreateActivityDateAddressScreen from './CreateActivityDateAddressScreen/Code';
// import CreateActivityLocationScreen from './CreateActivityLocationScreen/CreateActivityLocationScreen';
import CreateActivityLocationSection from './CreateActivityLocationSection/Code';
import CreateActivityCustomizingStepsScreen from './CreateActivityCustomizingStepsScreen/Code';
import CreateActivityAddressOfStepsScreen from './CreateActivityAddressOfStepsScreen/Code';
import CreateActivityManageParticipationScreen from './CreateActivityManageParticipationScreen/Code';
import CreateActivityTopicScreen from './CreateActivityTopicScreen/Code';
import CreateActivityDescriptionScreen from './CreateActivityDescriptionScreen/Code';
//import CreateActivityHelpForOrganizersScreen from './CreateActivityHelpForOrganizersScreen/Code';
import CreateActivityInviteMorePeopleScreen from './CreateActivityInviteMorePeopleScreen/Code';
import CreateActivityPremiumFeaturesScreen from './CreateActivityPremiumFeaturesScreen/Code';
import CreateActivityAmbassadorFeaturesScreen from './CreateActivityAmbassadorFeaturesScreen/Code';
import Vectors from '../../../constants/Vectors';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import ActivitiesSlice, {CurrentActivityDate, CurrentActivitySwitch} from '../../../redux/Features/Activities/AtivitiesSlice';
import {useError} from '../../../contexts/ErrorContext';
import {Activity} from '../../../redux/Features/Activity/activityTypes';
//import DrawerWeb from '../../../components/DrawerNavigator/DrawerWeb/Code';
//import WhiteUpperTabBar from '../../../navigation/TopNavigator/Code';
//import {CreateActivityStep1Provider} from '../../../contexts/CreateActivityStep1Context';
//import {desktopStyles} from './Styles/StyleDesktop';

const CreateActivityScreen = () => {
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  // const {user}=useUser();
  const {user} = useSelector((state: RootState) => state.user);
  const {setError} = useError();

  const {currentActivity, currentActivitySwitch} = useSelector((state: RootState) => state.activities);
  const [questionType, setQuestionType] = useState<string | null>(null);
  const [step, setStep] = useState(1);
//  const [step2, setStep2] = useState(1);
  const [sliderValue, setSliderValue] = useState<number>(0);
  const {translations} = useSelector((state: RootState) => state.language);
  const [headerTitle, setHeaderTitle] = useState(translations.JsonActivityPages.JsonActivityManagement.JsonTitleCreateActivity);
  const [_roleApp, _setRoleApp] = useState<string | null>(user.basicInfo.roleApp?? null);
  const [_rolePremium, _setRolePremium] = useState<string | null>(user.preferences.rolePremium?? null);
  const [useInviteMorePeople, setUseInviteMorePeople] = useState(false);
  const dispatch = useDispatch();

//  const {width} = useWindowDimensions();
//  const isMobile = width < 1080;

  const setCurrentActivity = (data: Activity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity({...data}));
  };

  const setCurrentActivityDate = (data: CurrentActivityDate) => {
    dispatch(
      ActivitiesSlice.actions.setCurrentActivityDate({
        ...data,
      }),
    );
  };

  const setCurrentActivitySwitch = (data: CurrentActivitySwitch) => {
    dispatch(
      ActivitiesSlice.actions.setCurrentActivitySwitch({
        ...data,
      }),
    );
  };

  const resetSteps = () => {
    setStep(1);
//    setStep2(1);
    setQuestionType(null);
    setCurrentActivity({} as Activity); // Réinitialisez l'activité actuelle
    setCurrentActivityDate({
      date: '',
      endTime: '',
      selectedDate: '',
      switchBtn: false,
      id: '',
      _id: '',
    }); // Réinitialisez la date de l'activité actuelle
    setCurrentActivitySwitch({
      date: undefined,
      endTime: '',
      price: false,
      switchBtn: false,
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
      switchBtnUnlimitted: false,
      id: '',
      _id: '',
      repeatEvent: false,
    }); // Réinitialisez l'activité actuelle
    setError('');
    // Réinitialisez toutes les autres valeurs que vous devez réinitialiser
    navigation.goBack(); // Retournez à l'écran d'accueil avec les activités
  };

  const defaultTitle = 'Create Activity';

  const onNextStep = async (sliderValue?: number, selectedQuestion?: string) => {
    if (sliderValue) setSliderValue(sliderValue);
    if (step === 1 && selectedQuestion) {
      // await AsyncStorage.setItem('selectedQuestion', selectedQuestion === 'classic'|| selectedQuestion === 'hello' ? 'classic' : 'withStep');
      setQuestionType(selectedQuestion === 'Classic' || selectedQuestion === 'Parcours' ? 'Classic' : 'withStep');
    }
    if (step < 9) {
      setStep(prevStep => prevStep + 1);
/*      switch (step) {
        case 1:
          setStep2(1);
          break;
        case 2:
          setStep2(1);
          break;
        case 3:
          setStep2(2);
          break;
        case 4:
          setStep2(2);
          break;
        case 5:
          // Handle step 3 specific logic
          break;
        case 6:
          // Handle step 3 specific logic
          break;
        case 7:
          // Handle step 3 specific logic
          break;
        case 8:
          // Handle step 3 specific logic
          break;
        default:
          break;
      }*/
    }
  };

  const onPrevStep = () => {
    if (step === 7 && user.basicInfo.roleApp === 'basicUser') {
      if (useInviteMorePeople) {
        setStep(4);
      } else {
        setStep(3);
      }
    } else {
      if (step === 2) setHeaderTitle(currentActivity.createActivityType === 'classic' ? 'Classic' : currentActivity.createActivityType);
      else setHeaderTitle(defaultTitle);
      if (step === 3) setHeaderTitle(`Activity ${currentActivitySwitch.butLoc}`);
      else setHeaderTitle(defaultTitle);
      if (step === 4) setHeaderTitle(translations.JsonDrawerNavMenu.JsonManageParticipation);
      else setHeaderTitle(defaultTitle);
      console.log('Going to step', step - 1);
      setStep(prevStep => prevStep - 1);
/*      switch (step) {
        case 1:
          setStep2(1);
          break;
        case 2:
          setStep2(1);
          break;
        case 3:
          setStep2(2);
          break;
        case 4:
          setStep2(2);
          break;
        case 5:
          // Handle step 3 specific logic
          break;
        case 6:
          // Handle step 3 specific logic
          break;
        case 7:
          // Handle step 3 specific logic
          break;
        case 8:
          // Handle step 3 specific logic
          break;
        default:
          break;
      }*/
    }
  };
/*  const onNextStep2 = async (sliderValue?: number, selectedQuestion?: string) => {
    if (sliderValue) setSliderValue(sliderValue);
    if (step2 === 1 && selectedQuestion) {
      // await AsyncStorage.setItem('selectedQuestion', selectedQuestion === 'classic'|| selectedQuestion === 'hello' ? 'classic' : 'withStep');
      setQuestionType(selectedQuestion === 'Classic' || selectedQuestion === 'Parcours' ? 'Classic' : 'withStep');
    }
    if (step2 < 4) {
      setStep2(prevStep => prevStep + 1);
      switch (step2) {
        case 1:
          setStep(1);
          break;
        case 2:
          setStep(3);
          break;
        case 3:
          // Handle step 3 specific logic
          break;
        case 4:
          // Handle step 4 specific logic
          break;
        default:
          break;
      }
    }
  };
*/
  /*  const onPrevStep2 = () => {
    if (step2 === 7 && user.roleApp === 'basicUser') {
      setStep2(2);
    } else {
      if (step2 === 1) setHeaderTitle(currentActivity.createActivityType === 'classic' ? 'Classic' : currentActivity.createActivityType);
      else setHeaderTitle(defaultTitle);
      if (step2 === 2) {
        setHeaderTitle(`Activity ${currentActivitySwitch.butLoc}`);
        setHeaderTitle(translations.JsonDrawerNavMenu.JsonManageParticipation);
      }
      else setHeaderTitle(defaultTitle);
      console.log('Going to step', step - 1);
      setStep2(prevStep => prevStep - 1);
      switch(step2) {
        case 1:
          setStep(1);
          break;
        case 2:
          setStep(3);
          break;
        case 3:
          // Handle step 3 specific logic
          break;
        case 4:
          // Handle step 4 specific logic
          break;
        default:
          break;
      }
    }
  };
*/
  useEffect(() => {
    setCurrentActivity({} as Activity);
    return () => {
      setCurrentActivity({} as Activity);
    };
  }, []);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity onPress={resetSteps} style={{marginLeft: 15}}>
          <Vectors.Exit />
        </TouchableOpacity>
      ),
      headerTitle: headerTitle,
      headerStyle: {backgroundColor: '#59C09B'},
      headerTintColor: 'white',
      headerTitleStyle: {fontWeight: 'bold', fontSize: 20},
    });
  }, [navigation, step, headerTitle]);

  const renderStep = () => {
    switch (step) {
      case 1:
        return <CreateClassicOrStepByStepActivityScreen onNextStep={onNextStep} setHeaderTitle={setHeaderTitle} />;
      // return <CreateActivityVipOrUserWithAStarScreen onNextStep={onNextStep} setHeaderTitle={setHeaderTitle} onPrevStep={function (): void {
      //   throw new Error('Function not implemented.');
      // } } rolePremium={null} />;
      case 2:
        return questionType === 'Classic' ? (
          <CreateActivityLocationSection onNextStep={onNextStep} onPrevStep={onPrevStep} setHeaderTitle={setHeaderTitle} />
        ) : (
          <CreateActivityCustomizingStepsScreen onNextStep={onNextStep} onPrevStep={onPrevStep} setHeaderTitle={setHeaderTitle} />
        );
      case 3:
        if (questionType === 'Classic') {
          return <CreateActivityManageParticipationScreen onNextStep={onNextStep} onPrevStep={onPrevStep} setHeaderTitle={setHeaderTitle} setUseInviteMorePeople={setUseInviteMorePeople} useInviteMorePeople={useInviteMorePeople} />;
        } else {
          return (
            <CreateActivityAddressOfStepsScreen
              onNextStep={onNextStep}
              sliderValue={sliderValue}
              onPrevStep={onPrevStep}
              setHeaderTitle={setHeaderTitle}
            />
          );
        }
      case 4:
        return useInviteMorePeople ?(
          <CreateActivityInviteMorePeopleScreen
            onNextStep={onNextStep}
            onPrevStep={onPrevStep}
            setHeaderTitle={setHeaderTitle}
          />
        ) : (
          <>{onNextStep()}</>
        );
      case 5:
        if (user?.preferences.rolePremium !== 'diamondStarUser' || user.basicInfo.roleApp === 'ambassadorUser' ||user.basicInfo.roleApp === 'admin') {
          return (
            console.log('user.preferences.rolePremium', user?.preferences.rolePremium),
            (
              <CreateActivityPremiumFeaturesScreen
                rolePremium={user?.preferences.rolePremium?? null}
                onPrevStep={onPrevStep}
                onNextStep={onNextStep}
                setHeaderTitle={setHeaderTitle}
              />
            )
          );
        } else {
          onNextStep();
        }
        break;
      case 6:
        if (user?.basicInfo.roleApp === 'admin' || user?.basicInfo.roleApp === 'ambassadorUser') {
          return <CreateActivityAmbassadorFeaturesScreen onPrevStep={onPrevStep} onNextStep={onNextStep} setHeaderTitle={setHeaderTitle} />;
        } else {
          onNextStep();
        }
        break;
      case 7:
        if (questionType === 'Classic') {
          return <CreateActivityTopicScreen onNextStep={onNextStep} onPrevStep={onPrevStep} setHeaderTitle={setHeaderTitle} useInviteMorePeople={useInviteMorePeople}/>;
        } else {
          return <CreateActivityManageParticipationScreen onNextStep={onNextStep} onPrevStep={onPrevStep} setHeaderTitle={setHeaderTitle} />;
        }
      case 8:
        if (questionType === 'Classic') {
          return <CreateActivityDescriptionScreen onPrevStep={onPrevStep} onNextStep={onNextStep} setHeaderTitle={setHeaderTitle} />;
        } else {
          return <CreateActivityTopicScreen onNextStep={onNextStep} onPrevStep={onPrevStep} setHeaderTitle={setHeaderTitle} />;
        }
      default:
        return null;
    }
  };

/*  const renderStep2 = () => {
    switch (step2) {
      case 1:
        return (
          <CreateActivityStep1Provider>
            <CreateActivityDateAddressScreen onNextStep={onNextStep2} setHeaderTitle={setHeaderTitle} />
          </CreateActivityStep1Provider>
        );
      case 2:
        return '';
      case 3:
        return '';
      default:
        return null;
    }
  };*/
/*
<View style={styles.PContainer}>
  {!isMobile ? (
    <View style={desktopStyles.rowContainer}>
      <View style={desktopStyles.drawerContainer}>
        <DrawerWeb />
      </View>

      <View style={desktopStyles.rightContentContainer}>
        <WhiteUpperTabBar />

        <View style={desktopStyles.desktopContainer}>{renderStep2()}</View>
      </View>
    </View>
  ) : (
    renderStep()
  )}
</View>
*/
  return <View style={styles.PContainer}>{renderStep()}</View>;
};

const styles = StyleSheet.create({
  PContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
});

export default CreateActivityScreen;
