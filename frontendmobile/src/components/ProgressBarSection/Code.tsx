//🇫🇷 Cette page affiche la bar de progression en haut des pages lors de la création d'activité FrameFigma100A FrameFigma040 FrameFigma037A FrameFigma038A FrameFigma038B FrameFigma032A FrameFigma032B FrameFigma032C FrameFigma035A FrameFigma035B FrameFigma039 FrameFigma036 FrameFigma031
//🇬🇧 This component displays the progression bar at the top of the Activity creation pages FrameFigma100A FrameFigma040 FrameFigma037A FrameFigma038A FrameFigma038B FrameFigma032A FrameFigma032B FrameFigma032C FrameFigma035A FrameFigma035B FrameFigma039 FrameFigma036 FrameFigma031

//Import des modules nécessaires
import React from 'react';
import { View} from 'react-native'; 
import { Platform } from 'react-native';

// import styles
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


//Définition du type pour chaque étape
/*type Step = {
    key: string; 
    label: string; 
}*/

//Tableau représentant chaque étape avec un identifiant unique et un label 
/*const steps: Step[] = [
    { key: 'classicOrStep', label: 'Type' }, 
    { key: 'address', label: 'Address' }, 
    { key: 'location', label: 'Location' }, 
    { key: 'participation', label: 'Participation' }, 
    { key: 'organizerHelp', label: 'Help' }, 
    { key: 'premium', label: 'Premium' }, 
    { key: 'ambassador', label: 'Ambassador' }, 
    { key: 'topic', label: 'Topic' },
    { key: 'description', label: 'Description' },
    { key: 'customizing', label: 'Customizing' },
    { key: 'vip', label: 'VIP' },
  
]*/

const totalSteps = 8;
//Props attendues: l'indice de l'étape actuelle
type Props = {
    currentStepIndex: number;
}; 

//Composant principal ProgressBar dans ProgressBarSection
const ProgressBar: React.FC<Props> = ({ currentStepIndex }) => {
  return (
    <View style={styles.progressContainer}>
      {Array.from({ length: totalSteps }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.progressStep,
            index <= currentStepIndex ? styles.progressStepActive : styles.progressStepInactive,
          ]}
        />
      ))}
    </View>
  );
};

export default ProgressBar;