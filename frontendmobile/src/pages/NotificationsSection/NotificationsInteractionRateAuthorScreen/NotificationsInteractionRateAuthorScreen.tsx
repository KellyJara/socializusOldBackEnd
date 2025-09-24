// Fr Page d'évaluation concernant la participation des utilisateurs à une activité #FrameFigma024D
// En User participation evaluation page for an activity #FrameFigma024D

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Alert,
  Image,
  /*Platform,*/
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { ActivityServices } from '../../../services/activities/ActivityServices';
import { RootState } from '../../../redux/Store';
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import MyButtonPress from '../../../components/ButtonSection/PressButton/Code';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationProp, ParamListBase, useNavigation } from "@react-navigation/native";

//import StylesAndroid from "./Styles/Android";
//import StylesIos from "./Styles/Ios";
import Vectors from '../../../constants/Vectors';

// FR Page à refaire, tout ce qui est en commentaire servira 
// EN to redo the page, everything that is commented will be used to redo the page

/*const getStyles = () => {
  if (Platform.OS === "web") return StylesWeb;
  if (Platform.OS === "ios") return StylesIos;
  return StylesAndroid;
};*/

const NotificationsInteractionRateAuthorScreen = () => {
  //const styles = getStyles();
  const _dispatch = useDispatch();
  const navigation: NavigationProp<ParamListBase> = useNavigation();

  //const [activities, setActivities] = useState<Activity[]>([]);
  //const [participantsInfo, setParticipantsInfo] = useState([]);
  //const [participantSwitches, setParticipantSwitches] = useState({});
  //const [masterSwitch, setMasterSwitch] = useState(false);
  //const [isOrganizer, setIsOrganizer] = useState(false);
  //const [lastPastActivity, setLastPastActivity] = useState<Activity | null>(null);
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState<string>('');

  const { user } = useSelector((state: RootState) => state.user);
  const { translations } = useSelector((state: RootState) => state.language);

  const goToNotifications = async () => {
    await AsyncStorage.removeItem('showInteraction2');
    await AsyncStorage.removeItem('showScreenInteraction2');
    navigation.reset({
      index: 0,
      routes: [{ name: 'Notifications' }],
    });
  };

  const handleConfirm = () => {
    if (!rating || comment.trim() === '') {
      Alert.alert("Attention", "Merci de noter l'auteur et laisser un commentaire.");
      return;
    }

    console.log('Note envoyée :', rating);
    console.log('Commentaire envoyé :', comment);

    goToNotifications();
  };

  const fetchActivities = async () => {
    try {
      const isAdmin = (user.basicInfo.roleApp === "admin" || user.basicInfo.roleApp === "moderatorUser");
      const result = await ActivityServices.getActivities(user._id, isAdmin);
      if (!result) return;

      const pastOrganised = (result.userOrganisedActivities || []).filter((a: Activity) => new Date(a.schedule.date) < new Date());
      const pastParticipated = (result.userAttendedActivities || []).filter((a: Activity) => new Date(a.schedule.date) < new Date());

      const allPast = [...pastOrganised, ...pastParticipated];
      const sorted = allPast.sort((a, b) => new Date(b.schedule.date).getTime() - new Date(a.schedule.date).getTime());

      //setActivities(sorted);

      if (sorted.length > 0) {
        //const latest = sorted[0];
        //const isOrganizer = result.userOrganisedActivities.some((act: Activity) => act._id === latest._id);
        //setIsOrganizer(isOrganizer);
        //setLastPastActivity({ ...latest });
      }
    } catch (error) {
      console.error("Erreur lors de la récupération des activités:", error);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      {/* Ligne du haut */}
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 20 }}>
    <TouchableOpacity onPress={goToNotifications}>
          <Vectors.NotificationsCross />
        </TouchableOpacity>
      </View>

      {/* Titre */}
      <Text style={{ fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 15, color: '#59C09B' }}>
        Your opinion matter
      </Text>

        <View style={{ alignItems: 'center' }}>
        {/* Image */}
        <Image
          source={{ uri: user.profile.mainProfileImageUrl }}
          style={{ 
            width: 100, 
            height: 100, 
            borderRadius: 50,  
            marginBottom: 10,
          }}
          resizeMode="cover"
        />
        {/* Texte sous l'image */}
        <Text style={{ fontSize: 20, textAlign: 'center', marginBottom: 5, color: '#001AFF', fontWeight: 'bold' }}>
          Luc
        </Text>
      </View>

      {/* Texte 1 */}
      <Text style={{ fontSize: 16, textAlign: 'center', marginBottom: 5 }}>
        What did you think about Luc, the organizer of the activity “Apero maison” ?
      </Text>

      {/* Texte 2 */}
      <Text style={{ fontSize: 14, textAlign: 'center', color: 'gray', marginBottom: 15 }}>
        Laisse une note et un commentaire pour aider les autres.
      </Text>

      {/* Étoiles en texte cliquables */}
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 15 }}>
        {[1, 2, 3, 4, 5].map((value) => (
          <TouchableOpacity key={value} onPress={() => setRating(value)}>
            <Text style={{ fontSize: 32, color: '#FFD700', marginHorizontal: 5 }}>
              {value <= rating ? '★' : '☆'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Zone de texte */}
      <TextInput
        value={comment}
        onChangeText={setComment}
        placeholder="Écris ton commentaire ici..."
        multiline
        style={{
          borderColor: '#ccc',
          borderWidth: 1,
          borderRadius: 8,
          padding: 10,
          minHeight: 130,
          marginBottom: 20,
          textAlignVertical: 'top',
        }}
      />

       <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 15 }}>
          {/* Bouton confirmer */}
      <MyButtonPress
        cb={handleConfirm}
        text={translations.JsonActivityPages.JsonActivityScreen.JsonPopupMessage.JsonConfirmButton}
        txtCol="white"
        txtS={16}
        txtFW="bold"
        w={200}
        h={50}
        bgC="#4A90E2"
        br={8}
        b={0}
        bC="#4A90E2"
        Icon={null}
        disabled={false}
        textAlign="center"
      />
      </View>
    </View>
  );
};

export default NotificationsInteractionRateAuthorScreen;
