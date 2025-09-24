// Fr Cette page affiche l'étape 4 du formulaire pour dupliquer une activité (FrameFigma036)
// En This page displays the fourth step of the form to duplicate an activity (FrameFigma036)
import React, { useState } from 'react';
import { View, Text, Platform, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { activitiesIcon } from '../../../../constants/VectorsOnOff/ActivityListIcon';
import { useNavigation } from '@react-navigation/native';

//Import le type des props
import { DuplicateActivityTopicScreenProps } from '../../../../types/Activity/DuplicateActivityTypes';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import ActivitiesSlice from '../../../../redux/Features/Activity/activitySlice';
import BottomWhiteNav from '../../../../components/NavigatorSection/BottomNavigator/BottomWhiteNavigator/Code';
import ProgressBar from '../../../../components/ProgressBarSection/Code';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';

// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

type Props = DuplicateActivityTopicScreenProps & {
  useInviteMorePeople?: boolean;
}

const DuplicateActivityTopicScreen = ({ onNextStep, onPrevStep, setHeaderTitle, useInviteMorePeople }: Props) => {
  console.log('EditActivityTopicScreen 1');
  const { translations } = useSelector((state: RootState) => state.language);
  const { currentActivity } = useSelector((state: RootState) => state.activities);
  const dispatch = useDispatch();
  const setCurrentActivity = (data: Activity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  };

  const [selectedTopicIndex, setSelectedTopicIndex] = useState<number | null>(currentActivity?.topic || null);
  //Fonction pour sauvegarder le topic choisi
  const handleTopicBtn = (index: number) => {
    setSelectedTopicIndex(index);
    setCurrentActivity({
      ...currentActivity,
      topic: index,
      activityTopicTitle: activitiesIcon[index].activityTitle,
    } as Activity);
    resetHeader()
  };

  const navigation = useNavigation();

  console.log('currentActivity', currentActivity);

  //Permet de gérer l'affichage des erreurs
  const [isError, setIsError] = useState<boolean>(false);

  const resetHeader = () => {
      setHeaderTitle('');
      setTimeout(() => {
          setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonActivityTopic);
          setIsError(false);
      }, 10);        
  };

  const showErrorInHeader = (errorMessage: string) => {
      navigation.setOptions({
          headerTitle: () => (
              <Text
                style={{
                  fontSize: 20, 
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
  };

  const handlePrevStep = () => {
    if (useInviteMorePeople) {
      setHeaderTitle(translations.JsonActivityPages.JsonActivityManagement.JsonGeneralOptionsScreen.JsonInviteMorePeople);
    } else {
      setHeaderTitle(translations.JsonDrawerNavMenu.JsonManageParticipation);
    }
    setIsError(false);
    onPrevStep();
  }

  const handleNextStep = () => {
    if (selectedTopicIndex != null) {
      setIsError(false);
      setHeaderTitle(translations.JsonDrawerNavMenu.JsonCreateEvent)
      onNextStep(); // Appeler la fonction pour passer à l'étape suivante
    } else {
      setIsError(true);
      showErrorInHeader(translations.JsonActivityPages.JsonActivityManagement.JsonChooseTopicScreen.JsonTopicErrorMessage);
      return
    }
  };

  return (
    <TouchableWithoutFeedback onPress={resetHeader} disabled={!isError}>
      <View style={styles.container}> 
        <ProgressBar currentStepIndex={6}/>
        <View>
          <Text style={styles.title}>{translations.JsonActivityPages.JsonActivityManagement.JsonChooseTopicScreen.JsonChooseTopic}</Text>
          <Text style={styles.info}>
            {translations.JsonActivityPages.JsonActivityManagement.JsonChooseTopicScreen.JsonIncreaseYourActivityInterestMessage}{' '}
          </Text>
        </View>
        <View style={styles.activityIconContainer}>
            {activitiesIcon.map((activity, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.activityCard, { backgroundColor: currentActivity?.topic === index ? '#59c09b' : 'white' }]}
                onPress={() => handleTopicBtn(index)}>
                <View style={styles.flexView}>{currentActivity?.topic === index ? activity.activityIconOn : activity.activityIconOff}</View>
                <Text
                  style={[
                    styles.activityTitle,
                    {
                      fontWeight: selectedTopicIndex === index ? 'bold' : '400',
                      color: selectedTopicIndex === index ? 'white' : 'black',
                    },
                  ]}>
                  {translations?.JsonAllTopics?.[activity.activityTitle]}
                </Text>
              </TouchableOpacity>
            ))}
        </View>
        <BottomWhiteNav 
          items={[
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonPreviousButton, onPress: () => handlePrevStep()},
            {label: translations.JsonActivityPages.JsonActivityManagement.JsonContinueButton, onPress: () => handleNextStep(), disabled: selectedTopicIndex == null},
          ]}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default DuplicateActivityTopicScreen;
