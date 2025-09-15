// Fr  Styles de CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )
// En  Styles of CreateClassicOrStepByStepActivityScreen( FrameFigma031 et FrameFigma032 )

import React, {useState, useRef, useEffect, Dispatch} from 'react';
import {View, Text} from 'react-native';
import Styles from './Styles/Web';

import {useSelector, useDispatch} from 'react-redux';
import {RootState} from '../../../../../redux/Store';

import TextInputCustomComponent from '../../../../../components/GeneralSection/TextInputCustom/Code';
import IActivity from '../../../../../types/Activity/IActivity';
import ActivitiesSlice from '../../../../../redux/Features/Activities/AtivitiesSlice';
import { useActionBus } from '../../../../../../src/contexts/CreateActivityStep1Context';

const CreateActivityTitleScreen = ({setIsValidTitle}: {setIsValidTitle: Dispatch<React.SetStateAction<boolean>>}) => {
  const {translations} = useSelector((state: RootState) => state.language);
  const { currentActivity } = useSelector((state: RootState) => state.activities);
  const [title, setTitle] = useState<string>(currentActivity?.title ||  '');
  const dispatch = useDispatch();
  const { register, unregister } = useActionBus();

  const setCurrentActivity = (data: IActivity) => dispatch(ActivitiesSlice.actions.setCurrentActivity(data));

  const handleActivityTitleChange = (text: string) => {
    const trimmedText = text.slice(0, 60);
    if (trimmedText.trim().length === 0) {
      setIsValidTitle(false);
      setTitle('');
    } else {
      setIsValidTitle(true);
      setTitle(trimmedText);
    }
  };

  useEffect(()=>{
    setIsValidTitle(title.length>0)
  },[setIsValidTitle])

  const validateTitle = () => {
    if (title === '') {
      // title required
    } else {
      setCurrentActivity({
        ...currentActivity,
        title: title,
      } as IActivity);
    }
  }

  const enfantRefTitle = useRef<() => void>(() => null);
  enfantRefTitle.current = validateTitle;
  useEffect(() => {
    const id = 'CreateActivityTitleScreen';
    register(id, () => enfantRefTitle.current());
    return () => unregister(id);
  }, [register, unregister]);

  return (
    <View style={{width: '80%'}}>
      <Text style={Styles.Title}>{translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonActivityTitle + ' :'}</Text>
      <TextInputCustomComponent
        placeholderText={translations.JsonActivityPages.JsonActivityManagement.JsonMainInformationScreen.JsonActivityTitlePlaceholder}
        handleTextChange={handleActivityTitleChange}
        value={title}
        multiline={true}
        numberOfLines={2}
      />
    </View>
  );
};

export default CreateActivityTitleScreen;
