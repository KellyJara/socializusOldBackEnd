// 🇫🇷 Ce composant affiche une description d'une activité avec un titre, un contenu défilant et un bouton permettant de traduire le texte. (FrameFigma041)
// 🇬🇧 This component displays an activity description with a title, scrollable content, and a button to translate the text. (FrameFigma041)

import React from 'react';
import { View, Text,  Platform, ScrollView, Pressable } from 'react-native';

import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store';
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


interface ActivityDetailsDescriptionComponentProps {
    
    aboutTitle: string;
    content: string;
}

const ActivityDetailsDescriptionComponent:React.FC<ActivityDetailsDescriptionComponentProps> = ({aboutTitle, content }) => {
    const { translations } = useSelector((state: RootState) => state.language);

    return (
        <View style={styles.aboutContainer}>
            <View style={styles.aboutTitleContainer}>
                <Text style={styles.textAbout}>{aboutTitle}</Text>
                <Pressable style={styles.buttonTranslate} onPress={() => alert('selectionner langue')}>
                    <Text >{translations.JsonActivityPages.JsonActivityScreen.JsonTranslate}</Text>
                </Pressable>
            </View>
            <ScrollView style={styles.contentContainer}>
                <Text style={styles.textContent}>{content}</Text>
            </ScrollView>
        </View>
    );
};

export default ActivityDetailsDescriptionComponent;
