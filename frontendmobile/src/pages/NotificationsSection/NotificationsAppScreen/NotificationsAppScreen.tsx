// Fr Participation evaluation #FrameFigma024D

import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  Alert,
  Image,
  Platform,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { userServices } from '../../../services/user/UserServices';
import { ActivityServices } from '../../../services/activities/ActivityServices';
import { RootState } from '../../../redux/Store';
import SwitchBtn from '../../../components/ButtonSection/SwitchButton/Code';
import {Activity} from '../../../redux/Features/Activity/activityTypes';
import ProfileMedal from '../../../components/ProfileSection/ProfileMedal/Code';
import StarRating from '../../../components/NotificationSection/StarRating';
import TextInputCustomSize from '../../../components/GeneralSection/TextInputCustomSize/Code';
import MyButtonPress from '../../../components/ButtonSection/PressButton/Code';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationProp, ParamListBase, useNavigation } from "@react-navigation/native";
import Vectors from '../../../constants/Vectors';


import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

const getStyles = () => {
  if (Platform.OS === "ios") return StylesIos;
  return StylesAndroid;
};

//const STORAGE_KEY = 'LAST_ACTIVITY_ATTENDEES';

const NotificationsInteractScreen = () => {
  const styles = getStyles();
  const _dispatch = useDispatch();

  const [activities, setActivities] = useState<Activity[]>([]);
  const [participantsInfo, setParticipantsInfo] = useState<({ id: string; firstName: string; lastName: string; profileImage: string; userName: string; } | { id: string; firstName: string; lastName: string; profileImage: null; userName?: undefined; })[]>([]);
  const [participantSwitches, setParticipantSwitches] = useState<Record<string, boolean>>({});
  const [masterSwitch, setMasterSwitch] = useState(false);
  const [isOrganizer, setIsOrganizer] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [lastPastActivity, setLastPastActivity] = useState<Activity | null>(null);

  const { user } = useSelector((state: RootState) => state.user);
  const { translations } = useSelector((state: RootState) => state.language);

  // 🇫🇷 Navigation entre écrans
        // 🇬🇧 Navigation between screens
        const navigation: NavigationProp<ParamListBase> = useNavigation();

  // Sauvegarder les participants présents dans AsyncStorage
  const saveAttendeesToStorage = async (activityId: string, attendeesPresent: string[]) => {
    try {
      await ActivityServices.updateActivity(activityId, {
        attendeesPresent: attendeesPresent
      });
    } catch (error) {
      console.error("Erreur lors de la mise à jour des participants présents:", error);
    }
  };

  const fetchActivities = async () => {
    try {
      const isAdmin = (user.basicInfo.roleApp === "admin" || user.basicInfo.roleApp === "moderatorUser") ;

      const result = await ActivityServices.getActivities(user._id,isAdmin);
      if (!result) return;

      const pastOrganised = (result.userOrganisedActivities || []).filter(
        (a: Activity) => new Date(a.schedule.date) < new Date()
      );
      const pastParticipated = (result.userAttendedActivities || []).filter(
        (a: Activity) => new Date(a.schedule.date) < new Date()
      );

      const allPast = [...pastOrganised, ...pastParticipated];
      const sorted = allPast.sort((a, b) => new Date(b.schedule.date).getTime() - new Date(a.schedule.date).getTime());

      setActivities(sorted);
      
      if (sorted.length > 0) {
        const latest = sorted[0];
        const isOrganizer = result.userOrganisedActivities.some((act: Activity) => act._id === latest._id);
        setIsOrganizer(isOrganizer);


      
      
        const updatedActivity = {...latest,};
        console.log("==================================================================");
        console.log(JSON.stringify(updatedActivity,null,2));
        console.log("==================================================================");
        

        setLastPastActivity(updatedActivity);
      }
    } catch (error) {
      console.error("Erreur lors de la récupération des activités:", error);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  const setParticipantPresent = async (id: string) => {
    if (lastPastActivity) {
      const participantPresent = lastPastActivity.attendeesPresent ?? [];
      if (!participantPresent.includes(id)) {
        const updatedPresent = [...participantPresent, id];
        const updateActivity: Activity = {
          ...lastPastActivity,
          attendeesPresent: updatedPresent
        } as Activity;
        setLastPastActivity(updateActivity);
        // Sauvegarder dans AsyncStorage
        await saveAttendeesToStorage(lastPastActivity._id, updatedPresent);
      }
    }
  };

  useEffect(() => {
    const fetchParticipantsInfo = async () => {
      if (lastPastActivity?.social.attendees?.length) {
        const usersData = await Promise.all(
          lastPastActivity.social.attendees.map(async (userId: string) => {
            try {
              const data = await userServices.getUserById(userId);
              return {
                id: userId,
                firstName: data.firstName || 'Prénom inconnu',
                lastName: data.lastName || 'Nom inconnu',
                profileImage: data.profileImage || null,
                userName: data.userName || 'Nom d\'utilisateur inconnu',
              };
            } catch {
              return {
                id: userId,
                firstName: 'Erreur',
                lastName: '',
                profileImage: null,
              };
            }
          })
        );
        setParticipantsInfo(usersData);
      } else {
        setParticipantsInfo([]);
      }
    };

    if (isOrganizer) fetchParticipantsInfo();
  }, [lastPastActivity, isOrganizer]);

  useEffect(() => {
    if (participantsInfo.length > 0 && lastPastActivity) {
      const switches = participantsInfo.reduce((acc, p) => ({
        ...acc,
        [p.id]: lastPastActivity.attendeesPresent?.includes(p.id) || false
      }), {});
      setParticipantSwitches(switches);
    }
  }, [participantsInfo, lastPastActivity]);

  useEffect(() => {
    if (participantsInfo.length > 0) {
      const allChecked = participantsInfo.every(p => participantSwitches[p.id]);
      setMasterSwitch(allChecked);
    }
  }, [participantSwitches, participantsInfo]);

  const handleMasterSwitchToggle = async () => {
    const newState = !masterSwitch;
    setMasterSwitch(newState);

    const updatedSwitches = participantsInfo.reduce((acc, p) => ({
      ...acc,
      [p.id]: newState
    }), {});

    setParticipantSwitches(updatedSwitches);

    if (lastPastActivity) {
      const updatedPresent = newState
        ? [...participantsInfo.map(p => p.id)]
        : [];

      const updateActivity: Activity = {
        ...lastPastActivity,
        attendeesPresent: updatedPresent
      };
      setLastPastActivity(updateActivity);
      // Sauvegarder dans AsyncStorage
      await saveAttendeesToStorage(lastPastActivity._id, updatedPresent);
    }
  };

  const handleParticipantSwitchToggle = async (id: string) => {
    const newState = !participantSwitches[id];

    setParticipantSwitches(prev => ({
      ...prev,
      [id]: newState
    }));

    if (lastPastActivity) {
      let updatedPresent = lastPastActivity.attendeesPresent ?? [];

      if (newState) {
        if (!updatedPresent.includes(id)) {
          updatedPresent = [...updatedPresent, id];
        }
      } else {
        updatedPresent = updatedPresent.filter(pid => pid !== id);
      }

      const updateActivity: Activity = {
        ...lastPastActivity,
        attendeesPresent: updatedPresent
      };
      setLastPastActivity(updateActivity);
      // Sauvegarder dans AsyncStorage
      await saveAttendeesToStorage(lastPastActivity._id, updatedPresent);
    }
  };

  const handlePress = (): void => {
    console.log('Le bouton a été pressé');
    Alert.alert('Button Pressed', 'Tu as appuyé sur le bouton!');
  };

  const goToNotifications = async () => {
  await AsyncStorage.removeItem('showInteraction2');
  await AsyncStorage.removeItem('showScreenInteraction2');
  navigation.reset({
  index: 0,
  routes: [{ name: 'Notifications' }],
});
};

  const Wrapper:React.ElementType = Platform.OS === 'web' ? View : TouchableWithoutFeedback;
  

  return (
    <Wrapper {...(Platform.OS !== 'web' ? { onPress: Keyboard.dismiss } : {})} style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <SafeAreaView style={{ flex: 1 }}>
          <View style={{ flex: 1 }}>
            <ScrollView
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={[styles.container, { flexGrow: 1, minHeight: '100%', paddingBottom: 160 }]}
              style={{ flex: 1 }}
            >
              {activities.length > 0 ? (
                isOrganizer ? (
                  <>
                    {/* ORGANISATEUR */}
                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginRight: 20, marginTop: 20}}>
                          <TouchableOpacity onPress={goToNotifications}>
                                <Vectors.NotificationsCross />
                              </TouchableOpacity>
                            </View>
                    <View style={styles.titleContainer}>
  
                      <Text style={styles.titleText}>
                        {translations.JsonNotificationsScreen.JsonInteractionScreen.JsonYouOrganized} &quot;{lastPastActivity?.basicInfo.title}&quot;{translations.JsonNotificationsScreen.JsonInteractionScreen.JsonWasEveryonePresent}
                      </Text>
                    </View>

                    <View style={styles.switchContainer}>
                      <Text style={styles.switchText}>{translations.JsonNotificationsScreen.JsonInteractionScreen.JsonEveryoneWasHere}</Text>
                      <SwitchBtn
                        state={masterSwitch}
                        setState={setMasterSwitch}
                        callBack={handleMasterSwitchToggle}
                        disabled={false}
                      />
                    </View>

                    <View style={{ paddingTop: 50 }}>
                      {participantsInfo.length > 0 ? (
                        participantsInfo.map(participant => (
                          <View key={participant.id}>
                            <View style={styles.participantRow}>
                              {participant.profileImage ? (
                                <Image source={{ uri: participant.profileImage }} style={styles.profileImage} />
                              ) : (
                                <View style={styles.defaultImage} />
                              )}
                              <ProfileMedal
                                role={user.preferences.rolePremium}
                                noOfSponsorships={user.social.sponsoredUsers?.length || 0}
                                points={user.basicInfo.appPoints ?? 0}
                                isAmbassador={user.basicInfo.roleApp === 'ambassadorUser'}
                                size={40}
                              />
                              <Text style={styles.participantName}>
                                {participant.userName}
                              </Text>
                              <SwitchBtn
                                state={participantSwitches[participant.id] || false}
                                setState={(newState) => {
                                  setParticipantSwitches(prev => ({ ...prev, [participant.id]: newState }));
                                  if (newState) {
                                    setParticipantPresent(participant.id);
                                  } else if (lastPastActivity?.attendeesPresent) {
                                    const updatedPresent = lastPastActivity.attendeesPresent.filter(id => id !== participant.id);
                                    setLastPastActivity({
                                      ...lastPastActivity,
                                      attendeesPresent: updatedPresent
                                    });
                                    saveAttendeesToStorage(lastPastActivity._id, updatedPresent);
                                  }
                                }}
                                callBack={() => handleParticipantSwitchToggle(participant.id)}
                                disabled={false}
                              />
                            </View>
                            <View style={styles.participantSeparator} />
                          </View>
                        ))
                      ) : (
                        <Text style={styles.noParticipants}>Aucun participant pour la dernière activité passée.</Text>
                      )}
                    </View>
                  </>
                ) : (
                  // PARTICIPANT
                  lastPastActivity?.attendeesPresent?.includes(user._id) ? (
                    <View style={styles.titleContainer}>
                      <Text style={styles.titleTextOpinion}>{translations.JsonNotificationsScreen.JsonInteractionScreen.JsonYourOpinionMatter}</Text>
                      {typeof lastPastActivity?.features.mainActivityImageUrl=== 'string' && (
                        <View style={styles.activityImageCircle}>
                          <Image
                            source={{ uri: lastPastActivity.features.mainActivityImageUrl as string }}
                            style={styles.activityImage}
                          />
                        </View>
                      )}
                      <View style={styles.titleActivity}>
                        <Text style={styles.titleText}>{lastPastActivity?.basicInfo.title}</Text>
                      </View>
                      <View style={styles.titleQuestionSection}>
                        <Text style={styles.titleQuestion}>
                          {translations.JsonNotificationsScreen.JsonInteractionScreen.JsonWhatDidYouThink}
                        </Text>
                      </View>
                      <StarRating onRate={(note) => console.log("Note attribuée :", note)} />
                      <View style={{ marginTop: 60, height: 520, width: 350 }}>
                        <TextInputCustomSize
                          placeholderText={translations.JsonNotificationsScreen.JsonInteractionScreen.JsonCommentPlacaholder}
                          value={feedback}
                          handleTextChange={setFeedback}
                          multiline={true}
                          numberOfLines={6}
                          isPlaceHolderTextAlignCenter={false}
                          maxLength={300}
                        />
                      </View>
                    </View>
                  ) : (
                    <View style={styles.titleContainer}>
                      <Text style={styles.titleText}>
                        {translations.JsonNotificationsScreen.JsonInteractionScreen.JsonYouWereNotMarkedPresent || "Tu n'as pas été marqué présent à cette activité."}
                      </Text>
                    </View>
                  )
                )
              ) : (
                <View style={styles.titleContainer}>
                  <Text style={styles.titleText}>{translations.JsonTopNav.JsonNoActivity}</Text>
                </View>
              )}
            </ScrollView>

            {!isOrganizer && activities.length > 0 && lastPastActivity?.attendeesPresent?.includes(user._id) && (
              <View style={{
                position: 'absolute',
                bottom: 20,
                left: 0,
                right: 0,
                alignItems: 'center',
                zIndex: 10
              }}>
                <MyButtonPress
                  cb={handlePress}
                  text={translations.JsonActivityPages.JsonActivityManagement.JsonPublishButton}
                  txtCol="white"
                  txtS={28}
                  txtFW="bold"
                  w={200}
                  h={60}
                  bgC="#59C09B"
                  br={10}
                  b={2}
                  bC="#59C09B"
                  Icon={null}
                  disabled={false}
                />
              </View>
            )}
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </Wrapper>
  );
};

export default NotificationsInteractScreen;