//FR affiche les informations de profil d'un utilisateur (FrameFigma071A - MyProfile)
//EN  displays the profile information of a user (FrameFigma071A - MyProfile)

import React from 'react';
import {View, Text, useWindowDimensions} from 'react-native';
import countriesListCircleFlags from '../../../../components/GeneralSection/LanguagesFlags/LanguagesFlags.tsx';
import {activitiesIcon} from '../../../../constants/VectorsOnOff/ActivityListIcon';
import {ProfileOwner} from '../../../../types/Profile/PublicProfile/MyProfileType.tsx';
import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';

// Import Styles
import StylesWeb from './Styles/Web';

const getStyles = () => {
  return StylesWeb;
};

interface PublicProfileInfoScreenProps {
  profileOwner: ProfileOwner;
}

const PublicProfileInfoScreen = ({profileOwner}: PublicProfileInfoScreenProps) => {
  const styles = getStyles();
  const {width} = useWindowDimensions();
  const isMobile = width <= 768;
  const {translations} = useSelector((state: RootState) => state.language);
  const LanguageFlagNative = countriesListCircleFlags.find(flag => flag.bigram === profileOwner?.nativeLanguage);

  const mapLanguagesToFlags = (Languages?: string[]) => {
    return Languages?.map(language => {
      const flag = countriesListCircleFlags.find(flag => flag.bigram === language);
      return flag?.FlagComponent;
    });
  };
  const languageFlagsSpoken = mapLanguagesToFlags(profileOwner?.spokenLanguage);

  const _userActivityVectors = activitiesIcon.filter(icon => {
    return profileOwner?.activitiesTopic?.some(topic => Number(topic) === Number(icon.id));
  });

  // FR Difficile de modifier le texte tel qu'il est mis dans editProfile donc on le traduit ici
  // EN Hard to modify the text as it is put in editProfile so we translate it here
  const hardTextToTranslationForProfileInformation = (text: string): string => {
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
      {isMobile ? (
        <View style={styles.infoContainer}>
          {profileOwner && profileOwner?.about ? (
            <Text style={styles.aboutDescription}>{profileOwner?.about}</Text>
          ) : (
            <Text>{translations.JsonProfilePages.JsonMyProfileScreen.JsonNoUserAbout}</Text>
          )}
        </View>
      ): null}
      <View style={styles.languagesContainer}>
        {profileOwner?.nativeLanguage && LanguageFlagNative ? (
          <View style={styles.individualEntry}>
            <Text style={styles.langTitle}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonNativeLanguage}: </Text>
            <LanguageFlagNative.FlagComponent width={20} height={20} style={styles.flags} />
          </View>
        ) : (
          <View />
        )}

        {profileOwner?.spokenLanguage && profileOwner?.spokenLanguage.length > 0 ? (
          <View style={styles.individualEntry}>
            <Text style={styles.langTitle}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonSpokenLanguage}: </Text>
            {languageFlagsSpoken ? (
              languageFlagsSpoken.map((Flag, index) => Flag && <Flag width={20} height={20} style={styles.flags} key={index} />)
            ) : (
              <Text>{translations.JsonProfilePages.JsonMyProfileScreen.JsonNotSelected}</Text>
            )}
          </View>
        ) : (
          <View />
        )}
      </View>
      <View style={[styles.detailsContainer, styles.pad20]}>
        <View>
          {profileOwner?.children !== "Don't Display" && (
            <View style={styles.individualEntry}>
              <Text style={styles.bold}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonChildren}: </Text>
              <Text>{hardTextToTranslationForProfileInformation(profileOwner?.children ?? '')}</Text>
            </View>
          )}

          {profileOwner?.studies !== '' && (
            <View style={styles.individualEntry}>
              <Text style={styles.bold}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonStudies}: </Text>
              <Text>{profileOwner?.studies}</Text>
            </View>
          )}

          {profileOwner?.university !== '' && (
            <View style={styles.individualEntry}>
              <Text style={styles.bold}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonUniversity}: </Text>
              <Text>{profileOwner?.university}</Text>
            </View>
          )}
        </View>
        <View>
          {profileOwner?.alcohol !== "Don't Display" && (
            <View style={styles.individualEntry}>
              <Text style={styles.bold}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonAlcohol}: </Text>
              <Text>{hardTextToTranslationForProfileInformation(profileOwner?.alcohol ?? '')}</Text>
            </View>
          )}

          {profileOwner?.tobacco !== "Don't Display" && (
            <View style={styles.individualEntry}>
              <Text style={styles.bold}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonTobacco}: </Text>
              <Text>{hardTextToTranslationForProfileInformation(profileOwner?.tobacco ?? '')}</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

export default PublicProfileInfoScreen;
