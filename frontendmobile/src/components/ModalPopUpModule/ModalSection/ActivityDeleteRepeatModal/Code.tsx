import React from 'react';
import { View, Text,Platform } from 'react-native';
import MyButtonPress from '../../../ButtonSection/PressButton/Code';

interface ActivityDeleteModalProps {
    setModalVisible: (_visible: boolean) => void;
    deleteAll: () => void;
    deleteOne: () => void;
}

// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";
import { RootState } from '../../../../redux/Store';
import { useSelector } from 'react-redux';

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();


const ActivityDeleteRepeatModal: React.FC<ActivityDeleteModalProps> = ({ setModalVisible, deleteOne, deleteAll }) => {
  const { translations } = useSelector((state: RootState) => state.language);

  return (
    <>
      <Text style={styles.modalText}>{translations.JsonActivityRepeatModal.JsonActivityDeleteRepeatTitle}</Text>
      <View style={styles.modalButtons}>
        <MyButtonPress
          text={translations.JsonActivityRepeatModal.JsonActivityRepeatOnlyOne} 
          txtCol="#ffffff" txtS={20} txtFW={'700'}
          w={300} h={35} bgC="#59C09B" br={11}
          cb={deleteOne}
        />
        <MyButtonPress
          text={translations.JsonActivityRepeatModal.JsonActivityRepeatAll} 
          txtCol="#ffffff" txtS={20} txtFW={'700'}
          w={300} h={50} bgC="#59C09B" br={11}
          cb={deleteAll}
        />
        <MyButtonPress
          text= {translations.JsonActivityPages.JsonActivityScreen.JsonActivityDescriptionScreen.JsonActivityDescriptionIsWaitingListModal.JsonIsWaitingListModalCancelButton} 
          txtCol="#59C09B" txtS={20} txtFW={'700'}
          w={113} h={35} bgC="white" br={11} b={1} bC="#59C09B"     
          cb={() => setModalVisible(false)}
        />
      </View>
    </>
  );
};

export default ActivityDeleteRepeatModal;

