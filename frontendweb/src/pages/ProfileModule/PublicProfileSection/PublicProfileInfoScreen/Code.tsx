//FR affiche les informations de profil d'un utilisateur (FrameFigma071A - MyProfile)
//EN  displays the profile information of a user (FrameFigma071A - MyProfile)

import React from 'react';
import {View, Text, useWindowDimensions} from 'react-native';
import countriesListCircleFlags from '../../../../components/GeneralSection/LanguagesFlags/LanguagesFlags.tsx';
import {activitiesIcon} from '../../../../constants/VectorsOnOff/ActivityListIcon';
import {User} from '../../../../redux/Features/Users/userTypes.ts'
import {useSelector} from 'react-redux';
import {RootState} from '../../../../redux/Store';

// Import Styles
import StylesWeb from './Styles/Web';

const getStyles = () => {
  return StylesWeb;
};

interface PublicProfileInfoScreenProps {
  profileOwner: User;
}

const PublicProfileInfoScreen = ({profileOwner}: PublicProfileInfoScreenProps) => {
  const styles = getStyles();
  const {width} = useWindowDimensions();
  const isMobile = width <= 768;
  const {translations} = useSelector((state: RootState) => state.language);
  const LanguageFlagNative = countriesListCircleFlags.find(flag => flag.bigram === profileOwner?.preferences.nativeLanguage);

  const mapLanguagesToFlags = (Languages?: string[]) => {
    return Languages?.map(language => {
      const flag = countriesListCircleFlags.find(flag => flag.bigram === language);
      return flag?.FlagComponent;
    });
  };
  const languageFlagsSpoken = mapLanguagesToFlags(profileOwner?.preferences.spokenLanguage);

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
          {profileOwner && profileOwner?.profile.about ? (
            <Text style={styles.aboutDescription}>{profileOwner?.profile.about}</Text>
          ) : (
            <Text>{translations.JsonProfilePages.JsonMyProfileScreen.JsonNoUserAbout}</Text>
          )}
        </View>
      ): null}
      <View style={styles.languagesContainer}>
        {profileOwner?.preferences.nativeLanguage && LanguageFlagNative ? (
          <View style={styles.individualEntry}>
            <Text style={styles.langTitle}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonNativeLanguage}: </Text>
            <LanguageFlagNative.FlagComponent width={20} height={20} style={styles.flags} />
          </View>
        ) : (
          <View />
        )}

        {profileOwner?.preferences.spokenLanguage && profileOwner?.preferences.spokenLanguage.length > 0 ? (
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
          {profileOwner?.preferences.children !== "Don't Display" && (
            <View style={styles.individualEntry}>
              <Text style={styles.bold}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonChildren}: </Text>
              <Text>{hardTextToTranslationForProfileInformation(profileOwner?.preferences.children ?? '')}</Text>
            </View>
          )}

          {profileOwner?.profile.studies !== '' && (
            <View style={styles.individualEntry}>
              <Text style={styles.bold}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonStudies}: </Text>
              <Text>{profileOwner?.profile.studies}</Text>
            </View>
          )}

          {profileOwner?.profile.university !== '' && (
            <View style={styles.individualEntry}>
              <Text style={styles.bold}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonUniversity}: </Text>
              <Text>{profileOwner?.profile.university}</Text>
            </View>
          )}
        </View>
        <View>
          {profileOwner?.preferences.alcohol !== "Don't Display" && (
            <View style={styles.individualEntry}>
              <Text style={styles.bold}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonAlcohol}: </Text>
              <Text>{hardTextToTranslationForProfileInformation(profileOwner?.preferences.alcohol ?? '')}</Text>
            </View>
          )}

          {profileOwner?.preferences.tobacco !== "Don't Display" && (
            <View style={styles.individualEntry}>
              <Text style={styles.bold}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonTobacco}: </Text>
              <Text>{hardTextToTranslationForProfileInformation(profileOwner?.preferences.tobacco ?? '')}</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

export default PublicProfileInfoScreen;
