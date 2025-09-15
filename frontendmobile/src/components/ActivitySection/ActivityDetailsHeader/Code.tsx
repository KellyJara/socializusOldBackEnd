// 🇫🇷 Ce composant affiche l'en-tête des détails d'une activité avec son titre, son heure de début, et sa date, tout en gérant l'état du bouton "J'aime". (FrameFigma041)
// 🇬🇧 This component displays the header of an activity's details with its title, start time, and date, while managing the "Like" button state. (FrameFigma041)

import React from 'react';
import {Text, View,Platform} from 'react-native';

import {formatDateWithDay} from '../../../utils/Functions/functions';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';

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

const ActivityDetailsHeaderComponent: React.FC = () => {
    const { activityView}=useSelector((state: RootState)=>state.activities);

    const {language, translations} = useSelector((state: RootState) => state.language);

    // FR Traduit la date anglaise, il faut garder le format Jour Mois Numéro si on est en anglais
  // EN Translates the English, keep the format Day Month Number if we are in English
  const englishDateToTranslatedDate = (date: string) => {

    const cleanedDate = date.replace(/,/g, '');
    const dateArray = cleanedDate.split(' ');
    
    const translatedDay = translations.JsonActivityPages.JsonActivityManagement.JsonAdminAndPremiumAccountAdditionalFeatures[`Json${dateArray[0]}`] || dateArray[0];
    const translatedMonth = translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth[`Json${dateArray[1]}`] || dateArray[1];

    return `${translatedDay} ${dateArray[2]} ${translatedMonth} ${dateArray[3]}`;
  }

    return (
        <View style={styles.containerUp}>

            <Text style={styles.titleText}>{activityView.title}</Text>
            <View style={styles.containerDown}>
                <View style={styles.startTimeContainer}>
                    <View style={styles.timeContainer}>
                        <Text
                        style={styles.timeText}>{activityView.startTime.hour}:{activityView.startTime.minute}
                        </Text>
                    </View>
                    {/* <Text>{activityView ? `${activityView.startTime.hour}:${activityView.startTime.minute}` : 'Chargement...'}</Text> */}
                </View>
                <View style={styles.dateContainer}>
                    <Text
                        style={styles.dateText}>{activityView ? englishDateToTranslatedDate(formatDateWithDay(activityView.date, language)) : 'Chargement...'}
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default ActivityDetailsHeaderComponent;
