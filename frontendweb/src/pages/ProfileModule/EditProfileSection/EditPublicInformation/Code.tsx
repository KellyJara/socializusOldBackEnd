// 🇫🇷 Ce fichier gère la troisème étape pour les modifications profile, affecte surtout les préference de l'utilisateur. (FrameFigma017)
// 🇬🇧 This file manages the third step for user profile modifications, especially the user's preferences. (FrameFigma017)
import React, {useState, useEffect} from 'react';
import {ScrollView, Text, TextInput, TouchableOpacity, View, useWindowDimensions} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation, NavigationProp, ParamListBase, useRoute, RouteProp} from '@react-navigation/native';

import {activitiesIcon} from '../../../../constants/VectorsOnOff/ActivityListIcon';
import countriesListSquareFlags from '../../../../components/GeneralSection/LanguagesFlags/LanguagesFlagsSquare';
import TextInputCustomComponent from '../../../../components/GeneralSection/TextInputCustom/Code';
import Vectors from '../../../../constants/Vectors';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';
import {userServices} from '../../../../services/user/UserServices';
import UserSlice from '../../../../redux/Features/Users/userSlice';
import {nanoid} from '@reduxjs/toolkit';
import BottomWhiteNavigator from '../../../../navigation/BottomNavigator/BottomWhiteNavigator/Code';
import {User} from '../../../../../../frontendmobile/src/redux/Features/Users/userTypes';
import AddFriendModal from '../../../../components/ModalPopUpModule/ModalSection/AddFriendModal/Code';

import StyleDesktop from './Styles/StyleDesktop';
import StyleMobile from './Styles/StyleMobile';
import StyleTablet from './Styles/StyleTablet';

interface EditProfileStep3ScreenProps {
  onPrevStep: () => void;
}

interface FormData {
  about: string;
  activitiesTopic: string[];
  spokenLanguage: string[];
  studies: string;
  university: string;
  children: string;
  tobacco: string;
  alcohol: string;
}
type EditProfileStep3ScreenRouteParams = {
  action?: 'createActivity' | 'participateActivity';
  activityId?: string;
};

const EditProfileStep3Screen = ({onPrevStep}: EditProfileStep3ScreenProps) => {
  const {user, users} = useSelector((state: RootState) => state.user);
  const {updateUser, getUserByFilter} = userServices;
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const [isChanged, setIsChanged] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    about: '',
    activitiesTopic: [],
    spokenLanguage: [],
    studies: '',
    university: '',
    children: "Don't Display",
    tobacco: "Don't Display",
    alcohol: "Don't Display",
  });
  const [formDataBefore, setFormDataBefore] = useState<FormData | null>(null);
  const [_isLoading, setIsLoading] = useState<boolean>(false);
  const {translations} = useSelector((state: RootState) => state.language);
  const dispatch = useDispatch();

  const [userFriendId, setUserFriendId] = useState<string>('');
  // const [storedAction, setStoredAction] = useState<string>('');
  // const [storedActivityId, setStoredActivityId] = useState<string>('');
  const [isOnline, setIsOnline] = useState<string | boolean>('');
  const [userFriend, setUserFriend] = useState<User>();

  const [showModal, setShowModal] = useState(false);

  const toggleModal = () => setShowModal(!showModal);
  const route = useRoute<RouteProp<Record<string, EditProfileStep3ScreenRouteParams>, 'EditProfileStep3Screen'>>();
  const {action, activityId} = route.params || {};
  const {width} = useWindowDimensions();
  const isMobile = width <= 768; // Pour les téléphones
  const isTablet = width >= 768 && width < 1024; // Pour les tablettes
  // const isDesktop = width >= 1024; // Pour les ordinateurs de bureau

  // Choix des styles en fonction de la largeur
  let styles;
  if (isMobile) {
    styles = StyleMobile;
  } else if (isTablet) {
    styles = StyleTablet; // Utilise tes styles de tablette ici
  } else {
    styles = StyleDesktop;
  }
  /**
   * 🇬🇧 Loads initial data from AsyncStorage or the user object, including the ID of the user to be added as a friend.
   * 🇫🇷 Charge les données initiales depuis AsyncStorage ou l'objet utilisateur, y compris l'ID de l'utilisateur que l'on souhaite ajouter comme ami.
   */

  useEffect(() => {
    const loadData = async () => {
      const storedData = await AsyncStorage.getItem('profileData3');
      const storedFriendId = await AsyncStorage.getItem('userFriendId');
      if (storedFriendId) {
        const parsed = JSON.parse(storedFriendId);
        setUserFriendId(parsed.userFriendId);
        const userFriendData = await userServices.getUserById(parsed.userFriendId);
        setUserFriend(userFriendData);
        const userFriendIsOnline = userFriend?.basicInfo.status === 'online';
        setIsOnline(userFriendIsOnline);
      }

      if (storedData) {
        const parsedData: FormData = JSON.parse(storedData);
        setFormData(parsedData);
        const initialFormData: FormData = {
          about: user?.profile.about || '',
          activitiesTopic: user?.activitiesTopic ? [...user.activitiesTopic] : [],
          spokenLanguage: user?.preferences.spokenLanguage ? [...user.preferences.spokenLanguage] : [],
          studies: user?.profile.studies || '',
          university: user?.profile.university || '',
          children: user?.preferences.children || "Don't Display",
          tobacco: user?.preferences.tobacco || "Don't Display",
          alcohol: user?.preferences.alcohol || "Don't Display",
        };
        setFormDataBefore(initialFormData);
        setIsChanged(JSON.stringify(parsedData) !== JSON.stringify(initialFormData));
      } else if (user) {
        const initialData: FormData = {
          about: user?.profile.about || '',
          activitiesTopic: user?.activitiesTopic ? [...user.activitiesTopic] : [],
          spokenLanguage: user?.preferences.spokenLanguage ? [...user.preferences.spokenLanguage] : [],
          studies: user?.profile. studies || '',
          university: user?.profile.university || '',
          children: user?.preferences.children || "Don't Display",
          tobacco: user?.preferences.tobacco || "Don't Display",
          alcohol: user?.preferences.alcohol || "Don't Display",
        };
        setFormData(initialData);
        setFormDataBefore(initialData);
      }
    };

    loadData();
  }, [user]);

  /**
   * 🇬🇧 Handles changes to the activities topic.
   * 🇫🇷 Gère les changements du sujet des activités.
   */
  const handleActivitiesTopicChange = (id: string) => {
    const newTopics = formData.activitiesTopic.includes(id)
      ? formData.activitiesTopic.filter(existingId => existingId !== id)
      : [...formData.activitiesTopic, id];

    setFormData(prev => ({...prev, activitiesTopic: newTopics}));
    handleFieldChange('activitiesTopic', newTopics);
  };

  /**
   * 🇬🇧 Handles changes to the spoken languages.
   * 🇫🇷 Gère les changements des langues parlées.
   */
  const handleSpokenLanguageChange = (bigram: string) => {
    const newLanguages = formData.spokenLanguage.includes(bigram)
      ? formData.spokenLanguage.filter(b => b !== bigram)
      : [...formData.spokenLanguage, bigram];

    setFormData(prevFormData => ({
      ...prevFormData,
      spokenLanguage: newLanguages,
    }));
    handleFieldChange('spokenLanguage', newLanguages);
  };

  /**
   * 🇬🇧 Handles field changes and updates form data.
   * 🇫🇷 Gère les changements de champ et met à jour les données du formulaire.
   */
  const handleFieldChange = <T extends FormData[keyof FormData]>(key: keyof FormData, value: T) => {
    setFormData(prevState => {
      const updatedFormData = {...prevState, [key]: value};
      if (key === 'activitiesTopic' || key === 'spokenLanguage') {
        const prevValue = formDataBefore?.[key];
        const currentValue = value;
        setIsChanged(
          Array.isArray(prevValue) && Array.isArray(currentValue)
            ? JSON.stringify(prevValue.sort()) !== JSON.stringify(currentValue.sort())
            : prevValue !== currentValue,
        );
      } else {
        setIsChanged(JSON.stringify(updatedFormData) !== JSON.stringify(formDataBefore));
      }
      AsyncStorage.setItem('profileData3', JSON.stringify(updatedFormData));
      return updatedFormData;
    });
  };

  /**
   * 🇬🇧 Handles form submission.
   * 🇫🇷 Gère la soumission du formulaire.
   */
  /**
   * 🇬🇧 Handles form submission.
   * 🇫🇷 Gère la soumission du formulaire.
   */
  const handleSubmit = async () => {
    setIsLoading(true);
    if (!isChanged) {
      try {
        await AsyncStorage.removeItem('profileData1');
        await AsyncStorage.removeItem('profileData2');
        await AsyncStorage.removeItem('profileData3');
        //console.log('Temp data removed');
      } catch (error) {
        console.error('Failed to remove form data from AsyncStorage', error);
      }
      // 🇫🇷 Bouton "Cancel" — permet d’annuler l’action en cours et de revenir en arrière.
      // 🇬🇧 "Cancel" button — allows the user to cancel the current action and go back.
      if (action === 'createActivity') {
        navigation.navigate('CreateActivity');
      } else if (action === 'participateActivity') {
        navigation.navigate('Activity', {activityId: activityId});
        if (activityId) {
          navigation.navigate('Activity', {activityId: activityId});
        } else {
          console.warn('Missing activityId for participateActivity action after save.');
          navigation.navigate('MyProfileScreen', {userId: user?._id}); // Fallback
        }
      } else if (userFriendId && userFriendId !== user?._id) {
        navigation.navigate('ProfileScreen', {
          userId: userFriendId,
          status: isOnline,
        });
      } else {
        navigation.navigate('MyProfileScreen', {userId: user?._id});
      }
      return;
    }
    const submitData: Partial<User> = {
      ...formData,
      activitiesTopic: formData.activitiesTopic,
      children: formData.children === 'Yes' || formData.children === 'No' || formData.children === "Don't Display" ? formData.children : undefined,
      tobacco:
        formData.tobacco === 'Smoking' ||
        formData.tobacco === 'No smoking' ||
        formData.tobacco === 'For special occasions' ||
        formData.tobacco === "Don't Display"
          ? formData.tobacco
          : undefined,
      alcohol:
        formData.alcohol === "Don't Display" ||
        formData.alcohol === 'For special occasions' ||
        formData.alcohol === "I don't drink" ||
        formData.alcohol === 'Sometimes'
          ? formData.alcohol
          : undefined,
    };

    try {
      const updated = await updateUser(user?._id, submitData);
      if (updated) dispatch(UserSlice.actions.updateUserProperties({id: nanoid(), value: submitData}));
      await AsyncStorage.removeItem('profileData1');
      await AsyncStorage.removeItem('profileData2');
      await AsyncStorage.removeItem('profileData3');
      getUserByFilter(users, user?._id);

      // 🇫🇷 Bouton "Save" — gère l'enregistrement et la redirection après la sauvegarde.
      // 🇬🇧 "Save" button — handles saving and redirects after completion.

      if (action === 'createActivity') {
        await AsyncStorage.setItem('isAdded', 'true');
        navigation.navigate('CreateActivity');
      } else if (action === 'participateActivity') {
        await AsyncStorage.setItem('isAdded', 'true');
        navigation.navigate('Activity', {activityId: activityId});
        if (activityId) {
          navigation.navigate('Activity', {activityId: activityId});
        } else {
          console.warn('Missing activityId for participateActivity action after save.');
          navigation.navigate('MyProfileScreen', {userId: user?._id});
        }
      } else if (userFriendId && userFriendId !== user?._id) {
        navigation.navigate('ProfileScreen', {
          userId: userFriendId,
          status: isOnline,
        });
      } else {
        navigation.navigate('MyProfileScreen', {userId: user?._id});
      }
    } catch (error) {
      console.error('Error updating user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = async () => {
    setIsLoading(true);
    try {
      // Supprime les données temporaires, quelle que soit la navigation
      await AsyncStorage.removeItem('profileData1');
      await AsyncStorage.removeItem('profileData2');
      await AsyncStorage.removeItem('profileData3');
    } catch (error) {
      console.error('Failed to remove form data from AsyncStorage', error);
    }

    // Logique de retour basée sur l'action initiale ou un retour simple
    const userFriend = userFriendId ? await userServices.getUserById(userFriendId) : null;
    const isOnline = userFriend?._id === user?._id ? 'online' : userFriend?.status === 'online';

    if (action === 'createActivity') {
      navigation.navigate('CreateActivity'); // Remplace 'Activity' par votre page précédente logique
    } else if (action === 'participateActivity') {
      navigation.navigate('Activity', {activityId: activityId}); // Remplace 'Activity' par votre page précédente logique
    } else if (action === 'addFriend' && userFriend?._id !== user?._id) {
      navigation.navigate('ProfileScreen', {
        userId: userFriend?._id,
        status: isOnline,
      });
    }
    // Redirection par défaut si aucune action spécifique n'est définie
    // C'est ici que vous définissez la page PRÉCÉDENTE (EditProfileStep1Screen ou MyProfileScreen par défaut)
    onPrevStep();
  };

  /**
   * 🇬🇧 Renders a 3 button group for selection.
   * 🇫🇷 Affiche un groupe de 3 boutons pour la sélection.
   */
  const renderButtonGroup = (key: keyof FormData, choices: string[], currentValue: string) => {
    const valueMap: {[key: string]: {[choice: string]: string}} = {
      children: {
        [translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSecret]: "Don't Display",
        [translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonYes]: 'Yes',
        [translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonNo]: 'No',
      },
    };

    return (
      <View style={styles.buttonGroup}>
        {choices.map(choice => (
          <TouchableOpacity
            key={choice}
            onPress={() => handleFieldChange(key, valueMap[key][choice])}
            style={[
              styles.button,
              Array.isArray(currentValue)
                ? currentValue.includes(valueMap[key][choice])
                  ? styles.buttonSelected
                  : {}
                : currentValue === valueMap[key][choice]
                ? styles.buttonSelected
                : {},
            ]}>
            <Text
              style={[
                styles.buttonText,
                Array.isArray(currentValue)
                  ? currentValue.includes(valueMap[key][choice])
                    ? styles.buttonTextSelected
                    : {}
                  : currentValue === valueMap[key][choice]
                  ? styles.buttonTextSelected
                  : {},
              ]}>
              {choice}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  /**
   * 🇬🇧 Renders a 4 button group for selection.
   * 🇫🇷 Affiche le groupe de 4 boutons pour la sélection.
   */
  const renderButtonGroup2 = (key: keyof FormData, choices: string[], currentValue: string) => {
    const valueMap: {[key: string]: {[choice: string]: string}} = {
      tobacco: {
        [translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSecret]: "Don't Display",
        [translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSmoking]: 'Smoking',
        [translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonNoSmoking]: 'No smoking',
        [translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonForSpecialOccasions]: 'For special occasions',
      },
      alcohol: {
        [translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSecret]: "Don't Display",
        [translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonNoDrinking]: "I don't drink",
        [translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSometimes]: 'Sometimes',
        [translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonForSpecialOccasions]: 'For special occasions',
      },
    };

    return (
      <View style={styles.buttonGroup2}>
        {choices.map(choice => (
          <TouchableOpacity
            key={choice}
            onPress={() => handleFieldChange(key, valueMap[key][choice])}
            style={[
              styles.button2,
              (Array.isArray(currentValue) && currentValue.includes(valueMap[key][choice])) ||
              (!Array.isArray(currentValue) && currentValue === valueMap[key][choice])
                ? styles.buttonSelected
                : null,
            ]}>
            <Text
              style={[
                styles.buttonText,
                (Array.isArray(currentValue) && currentValue.includes(valueMap[key][choice])) ||
                (!Array.isArray(currentValue) && currentValue === valueMap[key][choice])
                  ? styles.buttonTextSelected
                  : null,
              ]}>
              {choice}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonPublicInformations}</Text>
      </View>
      <ScrollView style={styles.scrollViewContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.firstSection}>
          <View style={styles.description}>
            <Text style={styles.sectionTitle}>{translations.JsonActivityPages.JsonActivityScreen.JsonDescription}</Text>
            <TextInput
              style={styles.inputMoreOnYou}
              placeholder={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonExample}
              multiline
              value={formData.about}
              onChangeText={text => handleFieldChange('about', text)}
            />
          </View>
          <View style={styles.langue}>
            <Text style={styles.sectionTitle2}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSpokenLanguages}</Text>
            <View style={styles.flagsContainer}>
              {countriesListSquareFlags.map(({FlagComponent, bigram}) => (
                <TouchableOpacity
                  key={bigram}
                  onPress={() => handleSpokenLanguageChange(bigram)}
                  style={[styles.flagWrapper, formData.spokenLanguage.includes(bigram) ? styles.flagWrapperSelected : {}]}>
                  <FlagComponent width={30} height={30} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
        <View style={styles.studyContainer}>
          <Text style={styles.sectionTitle}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonStudies}</Text>
          <TextInputCustomComponent
            Icon={Vectors.ProfilesLastName}
            placeholderText={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonStudies}
            value={formData.studies}
            handleTextChange={text => handleFieldChange('studies', text)}
            isPlaceHolderTextAlignCenter={false}
          />
          <Text style={styles.sectionTitle}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonUniversity}</Text>
          <TextInputCustomComponent
            Icon={Vectors.ProfilesLastName}
            placeholderText={translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonUniversity}
            value={formData.university}
            handleTextChange={text => handleFieldChange('university', text)}
            isPlaceHolderTextAlignCenter={false}
          />
        </View>
        <View style={styles.persoContainer}>
          <View style={styles.sectionGroup}>
            <Text style={styles.sectionPerso}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonTobacco}</Text>
            {renderButtonGroup2(
              'tobacco',
              [
                translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSecret,
                translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonNoSmoking,
                translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSmoking,
                translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonForSpecialOccasions,
              ],
              formData.tobacco,
            )}
          </View>
          <View style={styles.sectionGroup}>
            <Text style={styles.sectionPerso}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonAlcohol}</Text>
            {renderButtonGroup2(
              'alcohol',
              [
                translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSecret,
                translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonNoDrinking,
                translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSometimes,
                translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonForSpecialOccasions,
              ],
              formData.alcohol,
            )}
          </View>
          <View style={styles.sectionGroup}>
            <Text style={styles.sectionPerso}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonChildren}</Text>
            {renderButtonGroup(
              'children',
              [
                translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSecret,
                translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonYes,
                translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonNo,
              ],
              formData.children,
            )}
          </View>
        </View>
        <View style={styles.topicTitle}>
          <Text style={styles.sectionTitle3}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonWhatILoveToDo}</Text>
        </View>
        <View style={styles.activitiesContainer}>
          {activitiesIcon.map(activity => {
            const isSelected = formData.activitiesTopic.includes(activity.id.toString());
            return (
              <TouchableOpacity
                key={activity.id}
                onPress={() => handleActivitiesTopicChange(activity.id.toString())}
                style={[styles.activityCard, {backgroundColor: isSelected ? '#59C09B' : 'white'}]}>
                {isSelected ? activity.activityIconOn : activity.activityIconOff}
                <Text
                  style={[
                    styles.activityTitle,
                    {
                      fontWeight: isSelected ? 'bold' : '400',
                      color: isSelected ? 'white' : 'black',
                    },
                  ]}>
                  {translations?.JsonAllTopics?.[activity.activityTitle]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <BottomWhiteNavigator
          items={[
            {label: translations.JsonProfilePages.JsonEditProfileScreen.JsonCancelButton, onPress: () => handleCancel()},
            {label: translations.JsonProfilePages.JsonEditProfileScreen.JsonSaveButton, onPress: () => handleSubmit()},
          ]}
        />
        {userFriend && <AddFriendModal visible={showModal} onClose={toggleModal} currentUser={userFriend} />}
      </ScrollView>
    </View>
  );
};

export default EditProfileStep3Screen;
