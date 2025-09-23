// 🇫🇷 Affiche une carte de participant avec son nom, statut, et image de profil, et permet de naviguer vers son profil (Liste d'attente). (FrameFigma044)
// 🇬🇧 Displays a participant card with their name, status, and profile image, and allows navigation to their profile (Waiting List). (FrameFigma044)


import React, { useState, useEffect } from 'react';
import {Image, ImageStyle, Platform, Pressable, Text, TextStyle, TouchableOpacity, View, ViewStyle} from 'react-native';
import {NavigationProp, useNavigation} from '@react-navigation/native';

// import components
import OnlineStatus from '../../GeneralSection/NotificationBulles/OnlineStatus';
import { ParticipantsServices } from '../../../services/activities/ParticipantsServices';
import { RootState } from '../../../redux/Store';
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import ActivitiesSlice from '../../../redux/Features/Activity/activitySlice';
import { updateActivity } from '../../../services/activities/ActivityServices';
import { updateUserPointsActivity, userServices } from '../../../services/user/UserServices';
import { useDispatch, useSelector } from "react-redux";
import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

import Vectors from '../../../constants/Vectors';

import ActivityListParticipateModal from '../../../components/ModalPopUpModule/ModalSection/ActivityListParticipateModal/Code';
import MyModal from '../../ModalPopUpModule/ModalSection/ActivityDetailsModal/MyModal';

/**
 * 🇫🇷 Fonction utilitaire qui retourne les styles spécifiques à la plateforme utilisée (web, iOS ou Android).
 * Cela permet d’adapter dynamiquement l’apparence de l’application selon l’environnement d’exécution.
 *
 * 🇬🇧 Utility function that returns platform-specific styles (web, iOS, or Android).
 * This allows the app’s appearance to dynamically adapt based on the runtime environment.
 */
const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

interface Participant {
    _id: string;
    profileImage: string;
    status: string;
    sexe: string;
    firstName: string;
    userName: string;
    appPoints: number;
}

interface ParticipantCardProps {
    participant: Participant;
    isAuthor: boolean;
    isUserAuthor: boolean;
    type : string | null;
    friendsNumber?: string | number;
    minAge?: null | number;
    maxAge?: null | number;
}

type RootStackParamList = {
    ProfileScreen: { userId: string };
};

const ParticipantCard: React.FC<ParticipantCardProps> = ({participant, isAuthor, isUserAuthor, type, friendsNumber}) => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    const { activityView } = useSelector((state: RootState) => state.activities);
    const [_modalWaitingListVisible, setModalWaitingListVisible] = useState(false);
    const dispatch = useDispatch();
    const { translations } = useSelector((state: RootState) => state.language);
    const t = translations.JsonActivityPages.JsonActivityScreen.JsonActivityParticipantsScreen
    const setActivityView = (data: Activity) => {
        dispatch(ActivitiesSlice.actions.setActivityView({...data}))
    };
    const { user } = useSelector((state: RootState) => state.user);
    const [userIsLiked, setUserIsLiked] = useState(false);
    const isLongText = t.JsonEventHostCard.length > 10;
    const [actionModal, setActionModal] = useState('');
    const [typeModal, setTypeModal] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    const [isBlocked, setIsBlocked] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);



       useEffect(() => {
        if(user.basicInfo.roleApp === 'admin'){
          setIsAdmin(true);
        } else{
          setIsAdmin(false);
        }
    }, [user]);
    


      // Fr Ce useEffect exécute la vérification du "like" à chaque fois que la navigation change
      // Gb This function checks whether the current user has liked the participant.
     const fetchStatus = async () => {
        try {
          const liked = false;
          setUserIsLiked(liked);
        } catch (error) {
          console.error('Error fetching user like:', error);
        }
      };

      useEffect(() => {
        fetchStatus(); 
        }, [navigation, participant._id, user._id]);

       useEffect(() => {
        checkIfBlocked();
    }, []);


        // Fr Cette fonction vérifie si l'utilisateur est bloqué par l'auteur de l'activité.
        // Gb This function checks if the user is blocked by the author of the activity.
      const checkIfBlocked = async () => {
        const isUnapproved = activityView.unApprovedUsers?.includes(participant._id);

      if (!isUnapproved) return;

      try {
        const author = await userServices.getUserById(activityView.author);

        if (author?.blockList?.includes(participant._id)) {
          setIsBlocked(true);
        } else {
          console.log(`L'utilisateur ${participant._id} n'est pas bloqué par l'auteur`);
        }

      } catch (error) {
        console.error("Erreur lors de la récupération de l'auteur ou du blockList :", error);
      }
      };

      // 🇫🇷 Cette fonction permet de connaître l'action effectuée par l'utilisateur sur les listes 
      // 🇬🇧 This function allows you to determine the action performed by the user on lists 
     const handleParticipate = async (type: string, action: string) => {
      setTypeModal(type);
      setActionModal(action);
      setModalVisible(true);
  
    };

    // 🇫🇷 Cette fonction permet d'exécuter l'action effectuée par l'utilisateur sur les listes 
    // 🇬🇧 This function executes the action performed by the user on various lists 
   const handleParticipateAction = async () => {
    if(typeModal === "attendees" && actionModal === "Delete"){
      ParticipantsServices.leaveAttendeesList(activityView, participant._id, setActivityView);
        updateUserPointsActivity(participant._id , "Delete");
    }

    if (typeModal === "unapprovedList") {
      const updatedUnapprovedList = activityView.unApprovedUsers?.filter((id: string) => id !== participant._id) || [];
      if (actionModal === "Add") {
        const updatedAttendees = [...activityView.attendees ||[], participant._id];
    
        const updatedActivity = {
                ...activityView,
                attendees: updatedAttendees,
                unApprovedUsers: updatedUnapprovedList, 
            };

            setActivityView(updatedActivity);
            updateActivity(activityView._id, updatedActivity);
            updateUserPointsActivity(participant._id , "Add");
      } 
       if (actionModal === "Delete") {
        ParticipantsServices.leaveUnapprovedList(activityView, participant._id, setActivityView);
      } 
      if  (actionModal === "Block"){
        ParticipantsServices.leaveUnapprovedListAndBlock(activityView.author, participant._id);
        userServices.blockOrUnblockUser("block",activityView.author, participant._id);
        setIsBlocked(true);
      }

      if  (actionModal === "Unblock"){
        setIsBlocked(false);
        ParticipantsServices.leaveUnapprovedListAndUnBlock(activityView.author, participant._id,activityView);
        userServices.blockOrUnblockUser("unblock",activityView.author, participant._id);
        
      }
    }

    if (typeModal === "waitingList") {
      const updatedWaitingList = activityView.waitingList?.filter((id: string) => id !== participant._id) || [];
      if (actionModal === "Add") {
      
        const updatedAttendees = [...activityView.attendees ||[], participant._id];
    
        const updatedActivity = {
                ...activityView,
                attendees: updatedAttendees,
                waitingList: updatedWaitingList, 
            };

            setActivityView(updatedActivity);
            updateActivity(activityView._id, updatedActivity);
            updateUserPointsActivity(participant._id , "Add");
        } 
       else if (actionModal === "Delete") {
        if(activityView.author === user._id || isAdmin){
          ParticipantsServices.leaveWaitingList(activityView, participant._id, setActivityView, setModalWaitingListVisible, true);
        } else{
          ParticipantsServices.leaveWaitingList(activityView, participant._id, setActivityView, setModalWaitingListVisible , false);
        }
        
      } 
    }   

     if (typeModal === "coOrganizersWaitingList") {
      const updatedCoOrganisateurWaitingList = activityView.coOrganizerRequests?.filter((id: string) => id !== participant._id) || [];
      const activityCopie = activityView;
      
      if (actionModal === "Add") {
        const updatedCoOrganisateurList = [...activityView.coOrganizers ||[], participant._id];
      
        const updatedAttendees = [...activityView.attendees ||[], participant._id];

        const updatedWaitingList = activityView.waitingList?.filter((id: string) => id !== participant._id) || [];
    
        const updatedActivity = {
                ...activityView,
                attendees: updatedAttendees,
                coOrganizers:updatedCoOrganisateurList,
                coOrganizerRequests: updatedCoOrganisateurWaitingList, 
                waitingList: updatedWaitingList,
            };

            setActivityView(updatedActivity);
            updateActivity(activityView._id, updatedActivity);

            if(activityCopie.attendees?.includes(user._id)){
              updateUserPointsActivity(participant._id , "Add");
            }else {
              updateUserPointsActivity(participant._id , "AddOrganisateur");
            }

        } 
       else if (actionModal === "Delete") {

         if(activityView.author === user._id || isAdmin){
          ParticipantsServices.leaveCoOrganisateurWaitingList(activityView, participant._id, setActivityView, true);
        } else{
          ParticipantsServices.leaveCoOrganisateurWaitingList(activityView, participant._id, setActivityView, false);
        }
        
      } 
      else if (actionModal === "DeleteCoOrga") {

         if(activityView.author === user._id || isAdmin){
          ParticipantsServices.leaveCoOrganisateurWaitingList(activityView, participant._id, setActivityView, true);
        } else{
          ParticipantsServices.leaveCoOrganisateurWaitingList(activityView, participant._id, setActivityView, false);
        }
        
      } 
    }  
};


    
 return (
    <View style={[ styles.card as ViewStyle, type === "unapprovedList" && { borderColor: 'red' } , isBlocked && { backgroundColor: '#FFCCCC' },]}>

      <View style={{ height: 24, alignSelf: 'flex-start' }}>
        {user._id !== participant._id && (
          <Vectors.TopicsColorsHearth style={{ opacity: userIsLiked ? 1 : 0 }} />
        )}
      </View>

      
      <Pressable
        style={styles.pressable as ViewStyle}
        onPress={() => navigation.navigate('ProfileScreen', { userId: participant._id })}
      >
        <Image
          source={{ uri: participant.profileImage }}
          style={[
            styles.profileImage as ImageStyle,
            isAuthor && { borderColor: '#05FF00' }
          ]}
        />
        {participant.status === 'online' && <OnlineStatus host={isAuthor} />}
        {isAuthor && (
          <View style={styles.bubbleContainer}>
            <Vectors.TopicsColorsBubble />
            <Text style={styles.bubbleText}>+{friendsNumber ?? 0}</Text>
          </View>
        )}
      </Pressable>

     
      <View style={{ alignItems: 'center' }}>
        <Text
          style={[
            styles.textName as TextStyle,
            { color: participant.sexe === 'Male' ? '#001AFF' : '#FF13CB' }
          ]}
          numberOfLines={1}
        >
          {participant.userName}
        </Text>
        {isBlocked ? (
        <Text style={{ color: 'red', fontWeight: 'bold' }}>{t.JsonEventBlockCard}</Text>
          ) : (
            <Text>
              {participant.appPoints} {translations.JsonAchievementsPages.JsonMedalsScreen.JsonPoints}
            </Text>
          )}

      </View>
   


  
    {(isAuthor || activityView.coOrganizers?.includes(participant._id)) && (
      <Text style={{ color: '#05FF00', textAlign: 'center', width: '100%', marginBottom: isLongText ? -40 : -20 }}>
        {isAuthor && `(${t.JsonEventHostCard}) `}
        {activityView.coOrganizers?.includes(participant._id) && `(${t.JsonEventCoHostCard})`}
      </Text>
    )}


      

      {(!isUserAuthor && !isAdmin)  && (
      <View style={{ opacity: 0 }} pointerEvents="none">
              <TouchableOpacity>
                <Vectors.TopicsColorsAdd />
              </TouchableOpacity>
            </View>
          )}
     
      {(isUserAuthor || isAdmin )&&(type === "waitingList" ||type === "coOrganizers" ||type === "coOrganizersWaitingList" ||type === "attendees" || type === "unapprovedList") && (
    <View style={styles.buttonContainer}>
      {type !== "attendees" && type !== "unapprovedList" ? (
        <View style={styles.actionRow}>
         
          {type === "waitingList" && (
            <>
              <TouchableOpacity onPress={() => handleParticipate("waitingList", "Add")}>
                <Vectors.TopicsColorsAdd />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => handleParticipate("waitingList", "Delete")}>
                <Vectors.TopicsColorsDelete />
              </TouchableOpacity>
            </>
          )}

         
          {type === "coOrganizersWaitingList" && (
            <>
              <TouchableOpacity onPress={() => handleParticipate("coOrganizersWaitingList", "Add")}>
                <Vectors.TopicsColorsAdd />
              </TouchableOpacity>

                <TouchableOpacity
            onPress={() =>
              activityView.attendees?.includes(participant._id)
                ? handleParticipate("coOrganizersWaitingList", "DeleteCoOrga")
                : handleParticipate("coOrganizersWaitingList", "Delete")
            }
          >
            <Vectors.TopicsColorsDelete />
          </TouchableOpacity>
            </>
          )}
         
        </View>
      ) : type === "unapprovedList" ? (
          <View style={[styles.actionRow, isBlocked && { justifyContent: 'center' }]}> 
          
           {isBlocked && (
            <>
              <TouchableOpacity onPress={() => handleParticipate("unapprovedList","Unblock")}>
                <Vectors.TopicsColorsAdd />
              </TouchableOpacity>

            </>
          )}

          {!isBlocked && (
            <>
              <TouchableOpacity onPress={() => handleParticipate("unapprovedList", "Add")}>
                <Vectors.TopicsColorsAdd />
              </TouchableOpacity>
            
              <TouchableOpacity onPress={() => handleParticipate("unapprovedList", "Block")}>
                <Vectors.TopicsColorsBlock />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => handleParticipate("unapprovedList", "Delete")}>
                <Vectors.TopicsColorsDelete />
              </TouchableOpacity>
            </>
          )}
        </View>

      ) : (
        !isAuthor && !activityView.coOrganizers?.includes(participant._id) && (
          <TouchableOpacity onPress={() => handleParticipate( "attendees","Delete")}>
            <Vectors.TopicsColorsDelete />
          </TouchableOpacity>
        )
      )}
    </View>
)}
    <MyModal modalVisible={modalVisible} onClose={() => setModalVisible(false)} w={400} bR={20}  borderColor={actionModal === "Block" || actionModal === "Delete"|| actionModal === "DeleteCoOrga" ? "#FF5C5C" : "#59C09B"}>
    <ActivityListParticipateModal action={handleParticipateAction} actionModal={actionModal}  type={typeModal} setModalVisible={setModalVisible}/>
    </MyModal>
   
    </View>
    
    
  );
};

export default ParticipantCard;