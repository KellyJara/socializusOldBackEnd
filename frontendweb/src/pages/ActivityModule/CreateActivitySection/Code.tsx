// Fr Cette page affiche un formulaire pour modifier une activité étape par étape (FrameFigma031)
// En This component displays a form to edit an activity step by step (FrameFigma031)

import {View, TouchableOpacity, StyleSheet, useWindowDimensions} from 'react-native';
import React, {useState, useLayoutEffect, /*useEffect*/} from 'react';
import {NavigationProp, ParamListBase, useNavigation} from '@react-navigation/native';

import CreateClassicOrStepByStepActivityScreen from './CreateClassicOrStepByStepActivityScreen/Code';
import CreateActivityDateAddressScreen from './CreateActivityDateAddressScreen/Code';
import CreateActivityManageInviteScreen from './CreateActivityManageInviteScreen/Code'
//import CreateActivityLocationScreen from './CreateActivityLocationScreen/CreateActivityLocationScreen';
import CreateActivityLocationSection from './CreateActivityLocationSection/Code';
import CreateActivityCustomizingStepsScreen from './CreateActivityCustomizingStepsScreen/Code';
import CreateActivityAddressOfStepsScreen from './CreateActivityAddressOfStepsScreen/Code';
import CreateActivityManageParticipationScreen from './CreateActivityManageParticipationScreen/Code';
import CreateActivityTopicDescriptionScreen from './CreateActivityTopicDescriptionScreen/Code';
import CreateActivityTopicScreen from './CreateActivityTopicScreen/Code';
import CreateActivityDescriptionScreen from './CreateActivityDescriptionScreen/Code';
import CreateActivityVIPAmbassadorScreen from './CreateActivityVIPAmbassadorScreen/Code';
//import CreateActivityHelpForOrganizersScreen from './CreateActivityHelpForOrganizersScreen/Code';
import CreateActivityInviteMorePeopleScreen from './CreateActivityInviteMorePeopleScreen/Code';
import CreateActivityPremiumFeaturesScreen from './CreateActivityPremiumFeaturesScreen/Code';
import CreateActivityAmbassadorFeaturesScreen from './CreateActivityAmbassadorFeaturesScreen/Code';
import Vectors from '../../../constants/Vectors';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';
import ActivitiesSlice, {CurrentActivityDate, CurrentActivitySwitch} from '../../../redux/Features/Activities/AtivitiesSlice';
import {useError} from '../../../contexts/ErrorContext';
//import DrawerWeb from '../../../components/DrawerNavigator/DrawerWeb/Code';
//import WhiteUpperTabBar from '../../../navigation/TopNavigator/Code';
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import DrawerWeb from '../../../components/DrawerNavigator/DrawerWeb/Code';
import WhiteUpperTabBar from '../../../navigation/TopNavigator/Code';
import { StackNavigationProp } from '@react-navigation/stack';
import {LoggedInStackParamList} from '../../../navigation/Navigator';
//import {CreateActivityStep1Provider} from '../../../contexts/CreateActivityStep1Context';
import {desktopStyles} from './Styles/StyleDesktop';

type MyScreenNavigationProp = StackNavigationProp<LoggedInStackParamList, 'Activity'>;
interface Props {
  // Define any props if needed CreateActivity
  navigation: MyScreenNavigationProp;
};

const CreateActivityScreen: React.FC<Props> = ({ navigation }) => {
  const navigations = useNavigation<NavigationProp<ParamListBase>>();
  //const {users}= useUser();
  const {user} = useSelector((state: RootState) => state.user);
  const {setError} = useError();

  const {currentActivity, currentActivitySwitch} = useSelector((state: RootState) => state.activities);
  const [questionType, setQuestionType] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [step2, setStep2] = useState(1);
  const [sliderValue, setSliderValue] = useState<number>(0);
  const {translations} = useSelector((state: RootState) => state.language);
  const [headerTitle, setHeaderTitle] = useState(translations.JsonActivityPages.JsonActivityManagement.JsonTitleCreateActivity);
  const [_roleApp, _setRoleApp] = useState<string | null>(user.roleApp ?? null);
  const [_rolePremium, _setRolePremium] = useState<string | null>(user.rolePremium ?? null);
  const [useInviteMorePeople, setUseInviteMorePeople] = useState(false);
  const dispatch = useDispatch();

  const {width} = useWindowDimensions();
  const isMobile = width < 1080;

  const setCurrentActivity = (data: IActivity) => {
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

  const navigateToCalendar = () => {
    // Utilisation de `replace` après avoir effectué l'action
    navigation.replace('CalendarResponsive');
  };

  const resetSteps = () => {
    setStep(1);
//    setStep2(1);
    setQuestionType(null);
    setCurrentActivity({} as IActivity); // Réinitialisez l'activité actuelle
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
      switchBtnOption: false,
      switchBtnUnlimitted: false,
      guestWithFriends: false,
      ageRestriction: false,  
      manageParityIsSelected: false,
      id: '',
      _id: '',
      repeatEvent: false,
    }); // Réinitialisez l'activité actuelle
    setError('');
    // Réinitialisez toutes les autres valeurs que vous devez réinitialiser
    navigations.goBack(); // Retournez à l'écran d'accueil avec les activités
  };

  const defaultTitle = 'Create Activity';

  const onNextStep = async (sliderValue?: number, selectedQuestion?: string) => {
    switch (step) {
      case 1:
        setStep2(1);
        break;
      case 2:
        setStep2(1);
        setStep2(prev => prev + 1);
        break;
      case 3:
        if (useInviteMorePeople) {
          setStep2(2);
        } else {
          setStep2(2);
          setStep2(prev => prev + 1);
        }
        break;
      case 4:
        setStep2(2);
        setStep2(prev => prev + 1);
        break;
      case 5:
        setStep2(3);
        break;
      case 6:
        setStep2(3);
        setStep2(prev => prev + 1);
        break;
      case 7:
        setStep2(4);
        break;
      case 8:
        setStep2(4);
        break;
      default:
        setStep2(1);
    }
    if (sliderValue) setSliderValue(sliderValue);
    if (step === 1 && selectedQuestion) {
      // await AsyncStorage.setItem('selectedQuestion', selectedQuestion === 'classic'|| selectedQuestion === 'hello' ? 'classic' : 'withStep');
      setQuestionType(selectedQuestion === 'Classic' || selectedQuestion === 'Parcours' ? 'Classic' : 'withStep');
    }
    if (step < 9) {
      setStep(prevStep => prevStep + 1);
    }

  };

  const onPrevStep = () => {
    switch (step) {
      case 1:
        setStep2(1);
        break;
      case 2:
        setStep2(1);
        break;
      case 3:
        setStep2(2);
        setStep2(prevStep => prevStep - 1)
        break;
      case 4:
        setStep2(2);
        break;
      case 5:
        setStep2(3);
        setStep2(prevStep => prevStep - 1);
        break;
      case 6:
        setStep2(3);
        break;
      case 7:
        setStep2(4);
        setStep2(prevStep => prevStep - 1);
        break;
      case 8:
        setStep2(4);
        break;
      default:
        setStep2(1);
    }
    if (step === 7 && user.roleApp === 'basicUser') {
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
    }

  };
  const onNextStep2 = async (sliderValue?: number, selectedQuestion?: string) => {
    switch (step2) {
      case 1:
        setStep(1);
        setStep(prev => prev + 2 );
        break;
      case 2:
        if (useInviteMorePeople) {
          setStep(4);
          setStep(prev => prev + 1 );
        } else {
          setStep(3);
          setStep(prev => prev + 2 );
        }
        break;
      case 3:
        setStep(5);
        setStep(prev => prev + 2 );
        break;
      case 4:
        setStep(7);
        break;
      default:
        setStep(1);
    }
    if (sliderValue) setSliderValue(sliderValue);
    if (step2 === 1 && selectedQuestion) {
      // await AsyncStorage.setItem('selectedQuestion', selectedQuestion === 'classic'|| selectedQuestion === 'hello' ? 'classic' : 'withStep');
      setQuestionType(selectedQuestion === 'Classic' || selectedQuestion === 'Parcours' ? 'Classic' : 'withStep');
    }
    if (step2 < 5) {
      setStep2(prevStep => prevStep + 1);
    }

  };

    const onPrevStep2 = () => {
    switch(step2) {
      case 1:
        setStep(1);
        break;
      case 2:
        if (useInviteMorePeople) {
          setStep(4);
          setStep(prevStep => prevStep - 2);
        } else {
          setStep(3);
          setStep(prevStep => prevStep - 1);
        }
        break;
      case 3:
        if (useInviteMorePeople) {
          setStep(5)
          setStep(prevStep => prevStep - 1);
        } else {
          setStep(5)
          setStep(prevStep => prevStep - 2);
        }
        break;
      case 4:
        setStep(7)
        setStep(prevStep => prevStep - 2);
        break;
      default:
        setStep(1);
    }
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
    }

  };

/*  useEffect(() => {
    setCurrentActivity({} as IActivity);
    return () => {
      setCurrentActivity({} as IActivity);
    };
  }, []);
*/
  useLayoutEffect(() => {
    navigations.setOptions({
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
  }, [navigations, step, headerTitle]);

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
        if (user.rolePremium !== 'noStarUser' || user.roleApp === 'ambassadorUser' || user.roleApp === 'adminUser') {
          return (
            console.log('user.rolePremium', user.rolePremium),
            (
              <CreateActivityPremiumFeaturesScreen
                rolePremium={user.rolePremium ?? null}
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
        if (user.roleApp === 'adminUser' || user.roleApp === 'ambassadorUser') {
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
  const [isChoix, setIsChoix] = useState(false);
  const renderStep2 = () => {
    switch (step2) {
      case 1:
        return (
            <CreateActivityDateAddressScreen onNextStep={onNextStep2} setHeaderTitle={setHeaderTitle} />
        );
      case 2:
        return (
            <CreateActivityManageInviteScreen onNextStep={onNextStep2} onPrevStep={onPrevStep2} setHeaderTitle={setHeaderTitle} useInviteMorePeople={useInviteMorePeople} setUseInviteMorePeople={setUseInviteMorePeople}/>
        );
      case 3:
        //return (<CreateActivityVIPAmbassadorScreen onPrevStep={onPrevStep} onNextStep={onNextStep} setHeaderTitle={setHeaderTitle} rolePremium={user.rolePremium ?? null} setIsChoix={setIsChoix}/>);
        return (<CreateActivityVIPAmbassadorScreen onPrevStep={onPrevStep2} onNextStep={onNextStep2} setHeaderTitle={setHeaderTitle} rolePremium={'goldStarUser'} setIsChoix={setIsChoix}/>);
      case 4:
        return  (<CreateActivityTopicDescriptionScreen onPrevStep={onPrevStep2} onNextStep={onNextStep} setHeaderTitle={setHeaderTitle} navigateToCalendar={navigateToCalendar} />);
        default:
        return null;
    }
  };

  
  return (
    <View style={styles.PContainer}>
      {!isMobile ? (
        <View style={desktopStyles.rowContainer}>
          <View style={desktopStyles.drawerContainer}>
            <DrawerWeb />
          </View>

          <View style={{...desktopStyles.rightContentContainer, flexGrow: (step2 === 2) ? (useInviteMorePeople ? 2.1:2.6): (step2 === 3 ? (isChoix ? 2.55 : 2.55) : 1.5) }}>
            <WhiteUpperTabBar />

            <View style={desktopStyles.desktopContainer}>
                {renderStep2()}
            </View>
          </View>
        </View>
      ) : (
        renderStep()
      )}
    </View>
  );
};
//<View style={styles.PContainer}>{renderStep()}</View>;
const styles = StyleSheet.create({
  PContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
});

export default CreateActivityScreen;
