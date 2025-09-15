import React from 'react';
import { View, Text, Platform } from 'react-native';
import MyButtonPress from '../../../ButtonSection/PressButton/Code';

interface WeekDayModalProps {
    setModalVisible: (_visible: boolean) => void;
    acceptAct: () => void;
    refuseAct: () => void;
    selectedWeekDay: string;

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


const WeekDayModal: React.FC<WeekDayModalProps> = ({ setModalVisible: _setModalVisible, acceptAct: _acceptAct, refuseAct, selectedWeekDay }) => {
  const { translations } = useSelector((state: RootState) => state.language);

  return (
    <>
      <Text style={styles.modalText}>
        {
          translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonChangeWeekDay
            .replace("[selected day]", translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures[`Json${selectedWeekDay}`])
        }
      </Text>
      <View style={styles.modalButtons}>
        <MyButtonPress
          text= {translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonLeaveButton}
          txtCol="#59C09B" txtS={20} txtFW={'700'}
          w={113} h={35} bgC="white" br={11} b={1} bC="#59C09B"     
          cb={refuseAct}
        />
        {/* <MyButtonPress
          text={translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonConfirmButton} 
          txtCol="#ffffff" txtS={20} txtFW={'700'}
          w={113} h={35} bgC="#59C09B" br={11}
          cb={acceptAct}
        /> */}
      </View>
    </>
  );
};

export default WeekDayModal;

