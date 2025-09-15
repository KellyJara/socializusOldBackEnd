// FrameFigma041 FrameFigma071A
import React from 'react';
import { View, Text, Platform } from 'react-native';
import MyButtonPress from '../../../ButtonSection/PressButton/Code';

interface ShadowBanModalProps {
    setModalVisible: (_visible: boolean) => void;
    shadowBanAct: () => void;
    type: string; // 'Activity' | 'User'
}

// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();



const ShadowBanModal: React.FC<ShadowBanModalProps> = ({ setModalVisible, shadowBanAct
  ,type 
}) => {
    const { translations } = useSelector((state: RootState) => state.language);
    const text =
        type === 'user'
          ? translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonShadowBanConfirmationUser
          : translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonShadowBanConfirmationActivity;
      console.log('Final Text Value', text);
      console.log('type', type);
      return (
        <>
          <View>
            <Text style={styles.modalText}>{text}</Text>
            <View style={styles.modalButtons}>
            <MyButtonPress
              text={translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonConfirmButton}
              txtCol="#59C09B" txtS={20} txtFW={'700'} w={113}
              h={35}
              bgC="white"
              br={11}
              b={1} bC="#59C09B" cb={shadowBanAct}
            />
            <MyButtonPress 
            text={translations.JsonActivityPages.JsonActivityScreen.JsonActivityDescriptionScreen.JsonActivityDescriptionIsWaitingListModal.JsonIsWaitingListModalCancelButton} 
            txtCol="white" 
            txtS={20} 
            txtFW={'700'}
            w={113} 
            h={35} 
            bgC="#59C09B" 
            br={11} 
            cb={() => setModalVisible(false)} />
            </View>
          </View>
        </>
      );
    };
    
    export default ShadowBanModal;
    