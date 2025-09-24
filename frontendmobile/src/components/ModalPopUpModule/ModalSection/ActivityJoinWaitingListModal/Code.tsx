// 🇫🇷 Composant modal permettant à l'utilisateur de s'inscrire ou se retirer de la liste d'attente d'une activité.  (FrameFigma041A)
// 🇬🇧 Modal component allowing the user to join or leave the waiting list for an activity.  (FrameFigma041A)


import React from 'react';
import { View, Text, Platform } from 'react-native';
import MyButtonPress from '../../../ButtonSection/PressButton/Code';

// import services
import { ParticipantsServices } from '../../../../services/activities/ParticipantsServices';
import {Activity} from '../../../../redux/Features/Activity/activityTypes';

//import context
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/Store";

interface ActivityWaitingListModalProps {
    setModalVisible: (_visible: boolean) => void;
    action: () => void;
    activity: Activity;
    user: { _id: string };
    text?: string;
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


const ActivityWaitingListModal: React.FC<ActivityWaitingListModalProps> = ({ setModalVisible, action, activity, user, text = '' }) => {

    const isWaitingList = ParticipantsServices.isUserInWaitingList(activity, user._id);
    
    const {translations} = useSelector((state: RootState) => state.language);
    return (
        <>
            {!isWaitingList
                ? <Text style={styles.modalText}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityDescriptionScreen.JsonActivityDescriptionIsWaitingListModal.JsonIsWaitingListModalTextA}</Text>
                : <Text style={styles.modalText}>
                    {text ? text : translations.JsonActivityPages.JsonActivityScreen.JsonActivityDescriptionScreen.JsonActivityDescriptionIsWaitingListModal.JsonIsWaitingListModalTextB}?
                </Text>
              
            }
            <View style={styles.modalButtons}>
            <MyButtonPress
                text={
                    !isWaitingList
                        ? translations.JsonActivityPages.JsonActivityScreen.JsonActivityDescriptionScreen.JsonActivityDescriptionIsWaitingListModal.JsonIsWaitingListModalJoinButton
                        : translations.JsonActivityPages.JsonActivityScreen.JsonActivityDescriptionScreen.JsonActivityDescriptionIsWaitingListModal.JsonIsWaitingListModalLeaveButton
                }
                txtCol={'#59C09B'}
                txtS={20}
                txtFW={'700'}
                w={113}
                h={35}
                bgC='white'
                br={11}
                b={1}
                bC={'#59C09B'}
                cb={action}
            />
                <MyButtonPress
                    text={translations.JsonActivityPages.JsonActivityScreen.JsonActivityDescriptionScreen.JsonActivityDescriptionIsWaitingListModal.JsonIsWaitingListModalCancelButton} txtCol={'white'} txtS={20} txtFW={'700'}
                    w={113} h={35} bgC='#59C09B' br={11}
                    cb={() => setModalVisible(false)}
                />
            </View>
        </>
    );
};

export default ActivityWaitingListModal;


