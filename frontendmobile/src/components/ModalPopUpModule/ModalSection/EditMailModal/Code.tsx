
import React from 'react';
import { View, Text,Platform } from 'react-native';
import MyButtonPress from '../../../ButtonSection/PressButton/Code';



interface EditMailModalProps {
    action: () => void;
    setModalVisible: (_visible: boolean) => void;
    
}

// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";
import { RootState } from '../../../../redux/Store';
import { useSelector } from 'react-redux';
// Determine the styles based on the platform
const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();


const EditMailModal: React.FC<EditMailModalProps> = ({action, setModalVisible}) => {
  const { translations } = useSelector((state: RootState) => state.language);
 

  return (
    <>
        <Text style={[styles.modalText]}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonPopupEditEmailAdress.JsonEditEmailAdressMessage}</Text>
        <View style={styles.modalButtons}>
            <MyButtonPress
                text={translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonLeaveButton}
                txtCol="#59C09B"
                txtS={20}
                txtFW={'700'}
                w={113}
                h={35}
                bgC="white"
                br={11}
                b={1}
                bC="#59C09B"
                cb={() => setModalVisible(false)}
            />

            <MyButtonPress
                text={translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonContactUsButton}
                txtCol="#ffffff"
                txtS={20}
                txtFW={'700'}
                w={113}
                h={35}
                bgC="#59C09B"
                br={11}
                b={1}
                bC="#59C09B"
                cb={() => {
                action(); 
                setModalVisible(false); 
                }}
            />
        </View>

    </>
  );
};

export default EditMailModal;

