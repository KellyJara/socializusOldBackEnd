/* 🇫🇷  Cette page de code gère les différentes pop-ups liées à la gestion des participants d'une activité. Elle inclut les actions suivantes :
 * - Ajouter un participant (Add) - Supprimer un participant (Delete) - Bloquer un participant (Block)- Débloquer un participant (Unblock)
 (FrameFigma045A) (FrameFigma045B) (FrameFigma045C) (FrameFigma045D) (FrameFigma045E) (FrameFigma045F)*/ 
/* 🇬🇧 This code page handles the various pop-ups related to managing participants in an activity. It includes the following actions:
 * - Add a participant - Delete a participant - Block a participant - Unblock a participant
 (FrameFigma045A) (FrameFigma045B) (FrameFigma045C) (FrameFigma045D) (FrameFigma045E) (FrameFigma045F)*/
import React from 'react';
import { View, Text,Platform } from 'react-native';
import MyButtonPress from '../../../ButtonSection/PressButton/Code';

interface ActivityListParticipateModalProps {
    action: () => void;
    actionModal: string;
    type: string;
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


const ActivityListParticipateModal: React.FC<ActivityListParticipateModalProps> = ({type,actionModal ,action, setModalVisible}) => {
  const { translations } = useSelector((state: RootState) => state.language);
 

  return (
    <>
      {type === "attendees" && actionModal === "Delete" && ( 

        <Text style={[styles.modalText, { color: "#FF5C5C" }]}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonPopupParticipateMessage.JsonAttendeesListDelete}</Text>
        )}

        {type === "waitingList" && actionModal === "Add" && (
        <Text style={styles.modalText}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonPopupParticipateMessage.JsonWaitingListAdd}</Text>
        )}

        {type === "waitingList" && actionModal === "Delete" && (
        <Text style={[styles.modalText, { color: "#FF5C5C" }]}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonPopupParticipateMessage.JsonWaitingListDelete}</Text>
        )}

        {type === "coOrganizersWaitingList" && actionModal === "Add" && (
        <Text style={styles.modalText}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonPopupParticipateMessage.JsonCoOrgaWaitingListAdd}</Text>
        )}

        {type === "coOrganizersWaitingList" && actionModal === "Delete" && (
        <Text style={[styles.modalText, { color: "#FF5C5C" }]}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonPopupParticipateMessage.JsonWaitingListDelete}</Text>
        )}

        {type === "coOrganizersWaitingList" && actionModal === "DeleteCoOrga" && (
        <Text style={[styles.modalText, { color: "#FF5C5C" }]}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonPopupParticipateMessage.JsonCoOrgaWaitingListDelete}</Text> 
        )}

         {type === "unapprovedList" && actionModal === "Add" && (
        <Text style={styles.modalText}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonPopupParticipateMessage.JsonUnapprovedListAdd}</Text>
        )}

        {type === "unapprovedList" && actionModal === "Delete" && (
        <Text style={[styles.modalText, { color: "#FF5C5C" }]}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonPopupParticipateMessage.JsonUnapprovedListDelete}</Text>
        )}

        {type === "unapprovedList" && actionModal === "Block" && (
        <Text style={[styles.modalText, { color: "#FF5C5C" }]}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonPopupParticipateMessage.JsonUnapprovedListBlock}</Text>
        )}
        {type === "unapprovedList" && actionModal === "Unblock" && (
        <Text style={[styles.modalText]}>{translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen.JsonPopupParticipateMessage.JsonUnapprovedListUnBlock}</Text>
        )} 

        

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
    text={translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonConfirmButton}
    txtCol={actionModal === "Delete" || actionModal === "Block" || actionModal === "DeleteCoOrga" ? "white" : "#ffffff"}
    txtS={20}
    txtFW={'700'}
    w={113}
    h={35}
    bgC={actionModal === "Delete" || actionModal === "Block" || actionModal === "DeleteCoOrga" ? "#FF5C5C" : "#59C09B"}
    br={11}
    b={1}
    bC={actionModal === "Delete" || actionModal === "Block" || actionModal === "DeleteCoOrga" ? "#FF5C5C" : "#59C09B"}
    cb={() => {
    action(); 
    setModalVisible(false); 
  }}
  />
</View>

    </>
  );
};

export default ActivityListParticipateModal;

