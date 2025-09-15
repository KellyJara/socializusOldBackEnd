// 🇫🇷 Modale d'adresse d'activité pour confirmer la participation.  (FrameFigma041C)
// 🇬🇧 Activity address modal to confirm participation.  (FrameFigma041C)


import React from 'react';
import { View, Text, Platform } from 'react-native';
import MyButtonPress from '../../../ButtonSection/PressButton/Code';

import {useSelector} from 'react-redux';
import { RootState } from '../../../../redux/Store';
interface ActivityAdressModalProps {
    setModalVisible: (_visible: boolean) => void;
    action: () => void;
}

// Import Styles
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";
import ParticipateUnsubscribeInviteButton from '../../../../components/ButtonSection/ActivityParticipateButton/Code';

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();



const ActivityAdressModal: React.FC<ActivityAdressModalProps> = ({ setModalVisible, action }) => {
        const {translations} = useSelector((state: RootState) => state.language);
        const {activityView} = useSelector((state: RootState) => state.activities);
        const {user} = useSelector((state: RootState) => state.user);
    
    return (
        <>
            <Text style={styles.modalText}>{translations.JsonActivityPages.JsonActivityScreen.JsonParticipationPrompt}</Text>
            <View style={styles.modalButtons}>
                <ParticipateUnsubscribeInviteButton disabled={false} activity={activityView} user={user} type={'participate'} handleClick={action} />
                <MyButtonPress
                    text={translations.JsonActivityPages.JsonActivityScreen.JsonCancel} txtCol={'white'} txtS={20} txtFW={'700'}
                    w={113} h={35} bgC='#59C09B' br={11}
                    cb={() => setModalVisible(false)}
                />
            </View>
        </>
    );
};

export default ActivityAdressModal;

