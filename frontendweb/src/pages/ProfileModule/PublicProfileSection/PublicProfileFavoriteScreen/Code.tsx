//FR affiche les informations de profil d'un utilisateur (FrameFigma071A - MyProfile)
//EN  displays the profile information of a user (FrameFigma071A - MyProfile)

import React from 'react';
import {View, Text, useWindowDimensions} from 'react-native';
import countriesListCircleFlags from '../../../../components/GeneralSection/LanguagesFlags/LanguagesFlags.tsx';
import HorizontalScrollWrapper from '../../../../components/ProfileSection/HorizontalScrollWrapper/Code.tsx';
import {activitiesIcon} from '../../../../constants/VectorsOnOff/ActivityListIcon';
import {User} from '../../../../../../frontendmobile/src/redux/Features/Users/userTypes';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';

// Import Styles
import StyleDesktop from './Styles/StyleDesktop.ts';
import StyleMobile from './Styles/StyleMobile.ts';

const getStyles = () => {
  return StyleDesktop;
};

interface MyProfileFavoriteScreenProps {
  profileOwner: User;
}

const MyProfileFavoriteScreen = ({profileOwner}: MyProfileFavoriteScreenProps) => {
  const styles = getStyles();
  const {translations} = useSelector((state: RootState) => state.language);
  const _LanguageFlagNative = countriesListCircleFlags.find(flag => flag.bigram === profileOwner?.preferences.nativeLanguage);
  const { width } = useWindowDimensions();
  const isMobile = width < 468;
  const mapLanguagesToFlags = (Languages?: string[]) => {
    return Languages?.map(language => {
      const flag = countriesListCircleFlags.find(flag => flag.bigram === language);
      return flag?.FlagComponent;
    });
  };
  const _languageFlagsSpoken = mapLanguagesToFlags(profileOwner?.preferences.spokenLanguage);

  const userActivityVectors = activitiesIcon.filter(icon => {
    return profileOwner?.activitiesTopic?.some(topic => Number(topic) === Number(icon.id));
  });

  // FR Difficile de modifier le texte tel qu'il est mis dans editProfile donc on le traduit ici
  // EN Hard to modify the text as it is put in editProfile so we translate it here
  const _hardTextToTranslationForProfileInformation = (text: string): string => {
    switch (text) {
      // Alcohol
      case "I don't drink":
        return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonNoDrinking;
      case 'Sometimes':
        return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSometimes;

      // Tobacco
      case 'Smoking':
        return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSmoking;
      case 'No smoking':
        return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonNoSmoking;

      // Both
      case 'For special occasions':
        return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonForSpecialOccasions;

      // Children
      case 'Yes':
        return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonYes;
      case 'No':
        return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonNo;

      default:
        return text;
    }
  };

  return (
    <View style={styles.container}>
      {userActivityVectors.length > 0 ? (
        // FR Si activités, on affiche la barre verte
        // EN If activities, we display the green bar
        <>
          <View style={styles.greenBar}>
            <Text style={styles.greenBarText}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonWhatILoveToDo}:</Text>
          </View>
          {userActivityVectors.length > 5 ? (
             // FR Si 6 activités ou plus, on affiche un scroll horizontal
            // EN If 6 or more activities, we display a horizontal scroll
            isMobile?(
              <View style={StyleMobile.activitiesVectorsHorizontalContainer}>
                {userActivityVectors.map(icon => (
                <View key={icon.id} style={StyleMobile.activitiesIconContainer}>
                {icon.activityIconOn}
                </View>
                ))}
            </View>
            ):( <HorizontalScrollWrapper  contentContainerStyle={styles.activitiesVectorsHorizontalContainer}>
              {userActivityVectors.map(icon => (
              <View key={icon.id} style={styles.activitiesIconContainer}>
              {icon.activityIconOn}
              </View>
              ))}
          </HorizontalScrollWrapper>)
          ) : (
            // FR Si moins de 6 activités, centrées
            // EN If less than 6 activities, centered
            <View style={styles.activitiesVectorsHorizontalContainer}>
              {userActivityVectors.map(icon => (
                <View key={icon.id} style={styles.activitiesIconContainer}>
                  {icon.activityIconOn}
                </View>
              ))}
            </View>
          )}
        </>
      ) : (
        // FR Si pas d'activités, rien à afficher
        // EN If no activities, nothing to display
        <View />
      )}
    </View>
  );
};

export default MyProfileFavoriteScreen;
