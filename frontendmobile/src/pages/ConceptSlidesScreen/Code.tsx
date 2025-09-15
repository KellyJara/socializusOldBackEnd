/*FR ce fichier represente une diapositive de concept.
Il inclut une image, un titre ("Never Alone"), une description, des icônes de navigation, et des boutons "Participate"
et "Share". Les styles s'adaptent à la plateforme (mobile), et la diapositive est défilable verticalement.(FrameFigma080)*/

/*GB this file represents a concept slide. It includes an image,
a title ("Never Alone"), a description, navigation Vectors, and "Participate" and "Share" buttons. Styles adapt based
on the platform (mobile), and the slide is vertically scrollable.(FrameFigma080)*/
import React, { useState } from 'react';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  View,
  Text,
  Image,
  Platform,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import Vectors from '../../constants/Vectors';
import { CreateSlidesData } from '../../data/Slides'; // Importez la fonction pour créer les slides
import { NavigationProp, ParamListBase, useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';
import { generateRandomIntInRange } from '../../utils/Functions/functions';
import BottomWhiteNav from '../../components/NavigatorSection/BottomNavigator/BottomWhiteNavigator/Code';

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





const ConceptSlidesScreen = () => {
  const { translations } = useSelector((state: RootState) => state.language);
  const navigation: NavigationProp<ParamListBase> = useNavigation();

  const { width } = useWindowDimensions();
  const isSmallPhone = width < 400; // iPhone SE, 6s, etc.

  const Slides = CreateSlidesData(translations.JsonConceptScreen);
  const [currentSlide, setCurrentSlide] = useState(generateRandomIntInRange(0, Slides.length - 1));

  const prevSlide = () => {
    setCurrentSlide(prev => (prev === 0 ? Slides.length - 1 : prev - 1)); // Utilisez Slides comme une fonction pour obtenir les données
  };

  const nextSlide = () => {
    setCurrentSlide(prev => (prev === Slides.length - 1 ? 0 : prev + 1)); // Utilisez Slides comme une fonction pour obtenir les données
  };

  const insets = useSafeAreaInsets();

  return (
      <SafeAreaView style={{ flex: 1, backgroundColor: 'white' , paddingTop: 0,}}>
      <View style={{ flex: 1 }}>
    <View style={styles.container}>
      <View style={styles.container1}>
        <View style={styles.imagecontainer}>
        <Image
          style={styles.img}
          source={Slides[currentSlide].image}
        />
        </View>

      <View style={styles.content}>

      <View style={styles.titleContainer}>
        <View>
          <TouchableOpacity onPress={prevSlide}>
            <Vectors.GeneralBlackAndWhitePreviousWhite />
          </TouchableOpacity>
        </View>

        <View>
          <Text style={styles.titleTxt}>{Slides[currentSlide].title}</Text>
        </View>

        <View>
          <TouchableOpacity onPress={nextSlide}>
            <Vectors.GeneralBlackAndWhiteNextWhite />
          </TouchableOpacity>
        </View>
        </View>
      </View>

      <View style={styles.descriptionContent}>

          <Text style={
                  isSmallPhone
                    ? [styles.descriptionTxt, { fontSize: 18, lineHeight: 25 }]
                    : styles.descriptionTxt
                }
>
            {Slides[currentSlide].description}
          </Text>

      </View>


        <BottomWhiteNav
        style={{ paddingBottom: insets.bottom + 50 }}
          items={[
              { label: translations.JsonConceptScreen.JsonParticipateButton, onPress: () => navigation.navigate('Activities') },
              { label: translations.JsonConceptScreen.JsonShareButton, onPress: () => navigation.navigate('CreateActivity') },
            ]}
          />
          
      </View>
    </View>
    </View>
      </SafeAreaView>
  );
};

export default ConceptSlidesScreen;
