import React, { useState, Dispatch, SetStateAction } from 'react';
import { View, ScrollView } from 'react-native';
import TextInputCustomComponent from '../../../components/GeneralSection/TextInputCustom/Code';
import styles from './Styles/Web';
import {useDispatch, useSelector} from 'react-redux';
import ActivitiesSlice from '../../../redux/Features/Activities/AtivitiesSlice';
import {RootState} from '../../../redux/Store';
import IActivity from '../../../types/Activity/IActivity';

type Props = {
  setIsDescription1: Dispatch<SetStateAction<boolean>>;
  setIsDescription2: Dispatch<SetStateAction<boolean>>;
}

const ActivityDetailsInputTextDescription:React.FC<Props> = ({setIsDescription1, setIsDescription2}) => {

  const {currentActivity} = useSelector((state: RootState) => state.activities);
  const dispatch = useDispatch();
  const setCurrentActivity = (data: IActivity) => {
    dispatch(ActivitiesSlice.actions.setCurrentActivity(data));
  };

  const {translations} = useSelector((state: RootState) => state.language);
  const [description, setDescription] = useState(currentActivity.description ?? '');
  const [howToFind, setHowToFind] = useState(currentActivity.howToFind ?? '');

  //Fonction pour recuper la description
  const handleDescriptionText = (text: string) => {
    if (text.length > 0) setIsDescription1(true);
    else setIsDescription1(false);
    if (text.length > 7500) {
      text = text.slice(0, 7500);
    }
    setDescription(text);
    setCurrentActivity({
      ...currentActivity,
      description: text,
    } as IActivity);
  };

  //Fonction pour recuperer le text howToFind
  const handleHowToFindText = (text: string) => {
    if (text.length > 0) setIsDescription2(true);
    else setIsDescription2(false);
    if (text.length > 7500) {
      text = text.slice(0, 7500);
    }
    setHowToFind(text);
    setCurrentActivity({
      ...currentActivity,
      howToFind: text,
    } as IActivity);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.inputContainer}>
        <TextInputCustomComponent
          placeholderText={translations.JsonActivityPages.JsonActivityManagement.JsonExplainYourActivityScreen.JsonDescriptionPlaceholder}
          handleTextChange={handleDescriptionText}
          value={description}
          multiline={true}
          numberOfLines={12}
          isPlaceHolderTextAlignCenter={false}
          isNewDesign={true}
        />
      </View>
      <View style={styles.inputContainer2}>
        <TextInputCustomComponent
          placeholderText={translations.JsonActivityPages.JsonActivityManagement.JsonExplainYourActivityScreen.JsonHowToFindMePlaceholder}
          handleTextChange={handleHowToFindText}
          value={howToFind}
          multiline={true}
          numberOfLines={12}
          isPlaceHolderTextAlignCenter={false}
          isNewDesign={true}
        />
      </View>
    </ScrollView>
  );
}


export default ActivityDetailsInputTextDescription;
