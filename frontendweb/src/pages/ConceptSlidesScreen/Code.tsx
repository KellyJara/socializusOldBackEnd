/*FR ce fichier represente une diapositive de concept.
Il inclut une image, un titre ("Never Alone"), une description, des icônes de navigation, et des boutons "Participate"
et "Share". La diapositive est défilable verticalement.(FrameFigma080)*/

/*GB this file represents a concept slide. It includes an image,
a title ("Never Alone"), a description, navigation Vectors, and "Participate" and "Share" buttons. 
The slide is vertically scrollable.(FrameFigma080)*/
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import Vectors from '../../constants/Vectors';
import { CreateSlidesData } from '../../data/Slides'; // Importez la fonction pour créer les slides
import { NavigationProp, ParamListBase, useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';
import { generateRandomIntInRange } from '../../utils/Functions/functions';
import BottomWhiteNavigator from '../../navigation/BottomNavigator/BottomWhiteNavigator/Code';
import WhiteUpperTabBar  from '../../navigation/TopNavigator/Code';

// import styles
import StylesWeb from "./Styles/Web";
import { desktopStyles } from './Styles/StyleLarge';
import DrawerWeb from '../../components/DrawerNavigator/DrawerWeb/Code';


const getStyles = () => {
    return StylesWeb;
};
const styles = getStyles();

const ConceptSlidesScreen = () => {
  
  // 🇫🇷 Récupération des traductions depuis le store Redux
  // 🇬🇧 Retrieving translations from the Redux store
  const { translations } = useSelector((state: RootState) => state.language);
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const { width } = useWindowDimensions();
  const isMobile = width <= 1024;

  const Slides = CreateSlidesData(translations.JsonConceptScreen);
  const [currentSlide, setCurrentSlide] = useState(generateRandomIntInRange(0, Slides.length - 1));
  const [currentGroup, setCurrentGroup] = useState(0); // 0 = slides 0-1-2, 1 = slides 3-4-5

  const prevSlide = () => {
    if (!isMobile) {
      // Navigation par groupes en desktop
      setCurrentGroup(prev => (prev - 1 + 2) % 2); // 2 groupes au total
    } else {
      // Navigation slide par slide en mobile
      setCurrentSlide(prev => (prev - 1 + Slides.length) % Slides.length);
    }
  };

  const nextSlide = () => {
    if (!isMobile) {
      // Navigation par groupes en desktop
      setCurrentGroup(prev => (prev + 1) % 2); // 2 groupes au total
    } else {
      // Navigation slide par slide en mobile
      setCurrentSlide(prev => (prev + 1) % Slides.length);
    }
  };

  useEffect(() => {
    const rootElement = document.getElementById('root');
    if (rootElement) {
      rootElement.style.width = '100%'; 
      rootElement.style.maxWidth = 'none';
    }
  }, []);

return (
  <View style={styles.container}>
    {!isMobile ? (
    <View style={desktopStyles.rowContainer}> 
      <View style={desktopStyles.drawerContainer}> 
        <DrawerWeb />
      </View>

        <View style={desktopStyles.rightContentContainer}>


        <WhiteUpperTabBar />

        <Text style={desktopStyles.title}>{translations.JsonConceptScreen.JsonConceptMainTitle}</Text>
        <Text style={desktopStyles.subTitle}>{translations.JsonConceptScreen.JsonConceptMainTitleDescription}</Text>
        <View style={desktopStyles.desktopContainer}>
          {/* Bouton précédent */}
          <TouchableOpacity 
            onPress={prevSlide} 
            style={[
              desktopStyles.navButton,
              currentGroup === 0 && { opacity: 0 } // invisible si on est sur le premier groupe
            ]}
            disabled={currentGroup === 0} // on désactive le clic quand invisible
          >
            <Vectors.GeneralBlackAndWhitePreviousWhite />
          </TouchableOpacity>

          {/* Groupe de 3 slides */}
          <View style={desktopStyles.threeSlidesContainer}>
            {[0, 1, 2].map((offset) => {
              const slideIndex = (currentGroup * 3 + offset) % Slides.length;
              const isEven = offset % 2 === 0; // true pour 0, 2... => image en haut

              return (
                <View 
                  key={slideIndex}
                  style={desktopStyles.slideContainer}
                >
                  {isEven ? (
                    <>
                      <Image
                        style={desktopStyles.slideImage}
                        source={Slides[slideIndex].image}
                      />
                      <View style={desktopStyles.slideContent}>
                        <Text style={desktopStyles.slideTitle}>
                          {Slides[slideIndex].title}
                        </Text>
                        <Text style={desktopStyles.slideDescription}>
                          {Slides[slideIndex].description}
                        </Text>
                      </View>
                    </>
                  ) : (
                    <>
                      <View style={desktopStyles.slideContent}>
                        <Text style={desktopStyles.slideTitle}>
                          {Slides[slideIndex].title}
                        </Text>
                        <Text style={desktopStyles.slideDescription}>
                          {Slides[slideIndex].description}
                        </Text>
                      </View>
                      <Image
                        style={desktopStyles.slideImageBottom}
                        source={Slides[slideIndex].image}
                      />
                    </>
                  )}
                </View>
              );
            })}
          </View>

          {/* Bouton suivant */}
          {/* <TouchableOpacity onPress={nextSlide} style={desktopStyles.navButton}>
            <Vectors.GeneralBlackAndWhiteNextWhite />
          </TouchableOpacity> */}
          {/* Bouton suivant */}
          <TouchableOpacity 
            onPress={nextSlide} 
            style={[
              desktopStyles.navButton,
              currentGroup === 1 && { opacity: 0 } // invisible si on est sur le dernier groupe
            ]}
            disabled={currentGroup === 1} // on désactive le clic quand invisible
          >
            <Vectors.GeneralBlackAndWhiteNextWhite />
          </TouchableOpacity>

        </View>
        </View>
      </View>
    ) : (
      // Version Mobile - 1 slide visible (originale)
      <View style={styles.container1}>
        <View style={styles.imagecontainer}>
          <Image
            style={styles.img}
            source={Slides[currentSlide].image}
          />
        </View>

        <View style={styles.content}>
          <View style={styles.titleContainer}>
            <TouchableOpacity onPress={prevSlide}>
              <Vectors.GeneralBlackAndWhitePreviousWhite />
            </TouchableOpacity>
            
            <Text style={styles.titleTxt}>{Slides[currentSlide].title}</Text>
            
            <TouchableOpacity onPress={nextSlide}>
              <Vectors.GeneralBlackAndWhiteNextWhite />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.descriptionContent}>
          <Text style={styles.descriptionTxt}>
            {Slides[currentSlide].description}
          </Text>
        </View>

        <BottomWhiteNavigator 
          items={[
            { label: translations.JsonConceptScreen.JsonParticipateButton, onPress: () => navigation.navigate('CalendarResponsive') },
            { label: translations.JsonConceptScreen.JsonShareButton, onPress: () => navigation.navigate('CreateActivity') },
          ]}
        />
      </View>
    )}
    
    {/* BottomNav commun aux deux versions */}
    {/* <BottomWhiteNavigator 
      items={[
        { label: translations.JsonConceptScreen.JsonParticipateButton, onPress: () => navigation.navigate('CalendarResponsive') },
        { label: translations.JsonConceptScreen.JsonShareButton, onPress: () => navigation.navigate('CreateActivity') },
      ]}
    /> */}
  </View>
);
};

export default ConceptSlidesScreen;
