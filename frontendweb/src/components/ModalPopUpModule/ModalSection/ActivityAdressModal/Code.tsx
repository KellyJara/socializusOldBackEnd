// 🇫🇷 Modale d'adresse d'activité pour confirmer la participation.  (FrameFigma041C)
// 🇬🇧 Activity address modal to confirm participation.  (FrameFigma041C)


import React from 'react';
import { View, Text } from 'react-native';
import MyButtonPress from '../../../ButtonSection/PressButton/Code';

import {useSelector} from 'react-redux';
import { RootState } from '../../../../redux/Store';
interface ActivityAdressModalProps {
    setModalVisible: (_visible: boolean) => void;
    action: () => void;
}

// Import Styles
import styles from "./Styles/Web";

const ActivityAdressModal: React.FC<ActivityAdressModalProps> = ({ setModalVisible, action }) => {
        const {translations} = useSelector((state: RootState) => state.language);
    
    return (
        <>
            <Text style={styles.modalText}>{translations.JsonActivityPages.JsonActivityScreen.JsonParticipationPrompt}</Text>
            <View style={styles.modalButtons}>
                <MyButtonPress
                    text={translations.JsonConceptScreen.JsonParticipateButton} txtCol={'#59C09B'} txtS={20} txtFW={'700'}
                    w={113} h={35} bgC='white' br={11} b={1} bC={'#59C09B'}
                    cb={action}
                />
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

