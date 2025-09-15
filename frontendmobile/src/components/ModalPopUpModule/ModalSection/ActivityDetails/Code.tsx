// 🇫🇷 Composant modal permettant aux utilisateurs de confirmer leur participation à une activité.  (FrameFigma041)
// 🇬🇧 Modal component allowing users to confirm their participation in an activity.  (FrameFigma041)


import React from 'react';
import {View, Text, Platform} from 'react-native';
import MyButtonPress from '../../../ButtonSection/PressButton/Code';

interface ActivityAdressModalProps {
    setModalVisible: (_visible: boolean) => void;
    action: () => void;
}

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


const ActivityAdressModal:React.FC<ActivityAdressModalProps> = ({setModalVisible, action}) => {
    return (
        <>
            <Text style={styles.modalText}>Participants list only for participants, do you want participate?</Text>
            <View style={styles.modalButtons}>
                <MyButtonPress
                text='Participate' txtCol={'#59C09B'} txtS={20} txtFW={'700'}
                w={113} h={35} bgC='white' br={11} b={1} bC={'#59C09B'}
                cb={action}
                />
                <MyButtonPress
                text='Cancel' txtCol={'white'} txtS={20} txtFW={'700'}
                w={113} h={35} bgC='#59C09B' br={11}
                cb={()=>setModalVisible(false)}
                />
            </View>
        </>
    );
};

export default ActivityAdressModal;


