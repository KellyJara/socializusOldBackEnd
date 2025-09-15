//FR affiche les informations de profil d'un utilisateur (FrameFigma071A - MyProfile)
//EN  displays the profile information of a user (FrameFigma071A - MyProfile)

import React from 'react';
import { View, Text, Platform } from 'react-native';
import countriesListCircleFlags from '../../../../components/GeneralSection/LanguagesFlags/LanguagesFlags.tsx';
import HorizontalScrollWrapper from '../../../../components/ProfileSection/HorizontalScrollWrapper/Code.tsx';
import { activitiesIcon } from '../../../../constants/VectorsOnOff/ActivityListIcon';
import { ProfileOwner} from '../../../../types/Profile/PublicProfile/MyProfileType.tsx'
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';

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


interface PublicProfileInfoScreenProps {
  profileOwner: ProfileOwner;
}

const PublicProfileInfoScreen = ({ profileOwner }:PublicProfileInfoScreenProps) => {

    const styles = getStyles();
    const {translations}=useSelector((state: RootState)=>state.language);
    const LanguageFlagNative = countriesListCircleFlags.find((flag) =>
        flag.bigram === profileOwner?.nativeLanguage
    );

    const mapLanguagesToFlags = (Languages?: string[]) => {
        return Languages?.map((language) => {
            const flag = countriesListCircleFlags.find((flag) => flag.bigram === language);
            return flag?.FlagComponent;
        });
    };
    const languageFlagsSpoken = mapLanguagesToFlags(profileOwner?.spokenLanguage);

    const userActivityVectors = activitiesIcon.filter((icon) => {
        return profileOwner?.activitiesTopic?.some((topic) => Number(topic) === Number(icon.id));
    })

    // FR Difficile de modifier le texte tel qu'il est mis dans editProfile donc on le traduit ici
    // EN Hard to modify the text as it is put in editProfile so we translate it here
    const hardTextToTranslationForProfileInformation = (text: string): string => {
        switch (text) {
            
            // Alcohol
            case "I don't drink":
                return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonNoDrinking;
            case "Sometimes":
                return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSometimes;
            
            // Tobacco
            case "Smoking":
                return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonSmoking;
            case "No smoking":
                return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonNoSmoking;

            // Both
            case "For special occasions":
                return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonForSpecialOccasions;

            // Children
            case "Yes":
                return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonYes;
            case "No":
                return translations.JsonProfilePages.JsonEditProfileScreen.JsonStep3.JsonNo;
            
            default:
                return text;
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.infoContainer}>
                {profileOwner && profileOwner?.about ? (
                    <Text>{profileOwner?.about}</Text>
                ) : (
                    <Text>{translations.JsonProfilePages.JsonMyProfileScreen.JsonNoUserAbout}</Text>
                )}
            </View>
            <View style={[styles.detailsContainer, styles.pad20]}>
                <View>

                    {profileOwner?.children !== "Don't Display" && (
                    <View style={styles.individualEntry}>
                        <Text style={styles.bold}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonChildren}: </Text>
                        <Text>{hardTextToTranslationForProfileInformation(profileOwner?.children ?? "")}</Text>
                    </View>
                    )}

                    {profileOwner?.studies !== "" && (
                    <View style={styles.individualEntry}>
                        <Text style={styles.bold}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonStudies}: </Text>
                        <Text>{profileOwner?.studies}</Text>
                    </View>
                    )}

                    {profileOwner?.university !== "" && (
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
                        <Text>{hardTextToTranslationForProfileInformation(profileOwner?.alcohol ?? "")}</Text>
                    </View>
                    )}

                    {profileOwner?.tobacco !== "Don't Display" && (
                    <View style={styles.individualEntry}>
                        <Text style={styles.bold}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonTobacco}: </Text>
                        <Text>{hardTextToTranslationForProfileInformation(profileOwner?.tobacco ?? "")}</Text>
                    </View>
                    )}

                </View>
            </View>

            <View style={styles.languagesContainer}>

                {profileOwner?.nativeLanguage && LanguageFlagNative ? (
                <View style={styles.individualEntry}>
                    <Text style={styles.langTitle}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonNativeLanguage}: </Text>
                    <LanguageFlagNative.FlagComponent width={20} height={20} style={styles.flags} />
                </View>) : <View/>}
                
                {profileOwner?.spokenLanguage && profileOwner?.spokenLanguage.length > 0 ?
                <View style={styles.individualEntry}>
                    <Text style={styles.langTitle}>{translations.JsonProfilePages.JsonMyProfileScreen.JsonSpokenLanguage}: </Text>
                    {languageFlagsSpoken ? languageFlagsSpoken.map((Flag, index) => (
                        Flag && <Flag width={20} height={20} style={styles.flags} key={index} />
                    )) : <Text>{translations.JsonProfilePages.JsonMyProfileScreen.JsonNotSelected}</Text>
                    }
                </View>
                : <View/>}

            </View>
            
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
                    <HorizontalScrollWrapper
                        contentContainerStyle={styles.activitiesVectorsHorizontalContainer}
                    >
                        {userActivityVectors.map((icon) => (
                            <View key={icon.id} style={styles.activitiesIconContainer}>
                                {icon.activityIconOn}
                            </View>
                        ))}
                    </HorizontalScrollWrapper>
                ) : (
                    // FR Si moins de 6 activités, centrées
                    // EN If less than 6 activities, centered
                    <View style={styles.activitiesVectorsHorizontalContainer}>
                        {userActivityVectors.map((icon) => (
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
            <View/>
            )}
        </View>
    );
};

export default PublicProfileInfoScreen;