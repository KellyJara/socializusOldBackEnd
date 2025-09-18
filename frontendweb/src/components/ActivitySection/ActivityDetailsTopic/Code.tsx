// Fr Cette page affiche l'étape 4 du formulaire pour modifier une activité (FrameFigma036)
// En This page displays the fourth step of the form to Create an activity (FrameFigma036)
import React, { useState, Dispatch, SetStateAction } from 'react';
import { View, Text,  TouchableOpacity, TouchableWithoutFeedback, useWindowDimensions } from 'react-native';
import { activitiesIcon } from '../../../constants/VectorsOnOff/ActivityListIcon';

//Import le type des props
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
import ActivitiesSlice from '../../../redux/Features/Activities/AtivitiesSlice';
import IActivity from '../../../types/Activity/IActivity';

// Import Styles
import styles from "./Styles/Web";

type Props = {
  setIsTopic: Dispatch<SetStateAction<boolean>>
}

const CreateActivityTopicScreen:React.FC<Props> = ({setIsTopic}) => {
  const { translations } = useSelector((state: RootState) => state.language);
  const { currentActivity } = useSelector((state: RootState) => state.activities);
  const dispatch = useDispatch();
  const setCurrentActivity = (data: IActivity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  };
  const { width } = useWindowDimensions();
  const [selectedTopicIndex, setSelectedTopicIndex] = useState<number | null>(currentActivity?.topic || null);

  //Fonction pour sauvegarder le topic choisi
  const handleTopicBtn = (index: number) => {
    setIsTopic(true);
    setSelectedTopicIndex(index);
    setCurrentActivity({
      ...currentActivity,
      topic: index,
      activityTopicTitle: activitiesIcon[index].activityTitle,
    } as IActivity);
  };


  console.log('currentActivity', currentActivity);




  return (
    <TouchableWithoutFeedback>
      <View style={styles.container}> 
        <View style={{...styles.activityIconContainer, width: width>1660 ? 750:440}}>
            {activitiesIcon.map((activity, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.activityCard, { 
                  backgroundColor: currentActivity?.topic === index ? '#59c09b' : 'white',
                  width: width>1660 ? 70:90,
                  height: width>1660 ? 80:100,
                }]}
                onPress={() => handleTopicBtn(index)}
              >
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
      </View>
    </TouchableWithoutFeedback>
  );
};

export default CreateActivityTopicScreen;
