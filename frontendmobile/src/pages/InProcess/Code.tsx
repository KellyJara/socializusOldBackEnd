import React, { useRef, useEffect, useState } from 'react';
import {  NavigationProp, ParamListBase, useNavigation } from '@react-navigation/native';
import { View, Text, Animated, Easing, Pressable, Platform, ScrollView, Button } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/Store';
import { Vectors } from '../../constants/Vectors';
import StarRating from '../../components/ProfileSection/Rating/StarRating/Code';
import StarRatingAverage from '../../components/ProfileSection/Rating/StarRatingAverage/Code';
import ProfileMedal from '../../components/ProfileSection/ProfileMedal/Code';
import CustomDatePicker from '../../components/PickerSection/DatePicker/Code';
import {Activity} from '../../redux/Features/Activity/activityTypes';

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

const InProcess = () => {
    const bounceValue = useRef(new Animated.Value(0)).current;
    const navigation: NavigationProp<ParamListBase> = useNavigation();

    const { translations } = useSelector((state: RootState) => state.language);
    const t = translations.JsonInProcessScreen

    const navigateToScreen = (screenName: string) => {
      navigation.navigate(screenName);
    };

    const [ratings, setRatings] = useState<number[]>([]); // (FR)gère la note donné par l'utilisateur - (EN) manages the rating given by the user
    const handleRatingChange = (newRating:number) => {
      setRatings((prevRatings) => [...prevRatings, newRating]); // (FR)Ajout la nouvelle note au tableau - (EN) Add new note to table
    }

    const handleResetRatings = () => {
      setRatings([]); // (FR)Réinitialise le tableau de note - (EN) Resets note table
    }

    // Bouncing animation
    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(bounceValue, {
                    toValue: 1,
                    duration: 1000,
                    easing: Easing.bounce,
                    useNativeDriver: true,
                }),
                Animated.timing(bounceValue, {
                    toValue: 0,
                    duration: 1000,
                    easing: Easing.bounce,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, [bounceValue]);

    // Transform the animated value into a scale for bouncing effect
    const bounce = bounceValue.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 1.2],
    });

    const [selectedDate, setSelectedDate] = useState(new Date());  // État pour stocker la date sélectionnée
    console.log("Selected Date:", selectedDate); 
    const [currentActivity, setCurrentActivity] = useState<Activity>({} as Activity);  // Activité actuelle
  
    // Fonction pour gérer le changement de la date
    const handleDateChange = (date: Date) => {
      setSelectedDate(date);  // Mets à jour la date sélectionnée
      setCurrentActivity({
        ...currentActivity,
        date: date.toISOString(),  // Met la date au format ISO
        startTime: { hour: date.getHours(), minute: date.getMinutes() },  // Met à jour l'heure de début
      });
    };

    return (
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Pressable style={styles.logoContainer} onPress={(() => navigateToScreen('Drink'))}>
          <View style={styles.logoContainer}>
            <Animated.Text style={[styles.emoji, { transform: [{ scale: bounce }] }]}>
              🚀
            </Animated.Text>
          </View>
          <View style={styles.element}>
            <Vectors.FullDrink style={styles.elementVectors}/>
            <View> 
              <Text style={styles.elementTitle}>{t.JsonInProcessElementTitle}: <Text style={styles.elementText}>Drink</Text></Text>
              <Text style={styles.elementTitle}>{t.JsonInProcessBeginDate}: <Text style={styles.elementText}>09/07/2024</Text></Text>
              <Text style={styles.elementTitle}>{t.JsonInProcessCategory}: <Text style={styles.elementText}>Développement</Text></Text>
            </View>
          </View>
          </Pressable>
          <View style={styles.element}>
            <View>
              <StarRating onRatingChange={handleRatingChange} width={18} height={18}/>
              <StarRatingAverage ratings={ratings} width={18} height={18}/>
              <Button title="Reset" onPress={handleResetRatings} color='black' />
            </View>
            <View>
              <Text style={styles.elementTitle}>{t.JsonInProcessElementTitle}: <Text style={styles.elementText}>Rating</Text></Text>
              <Text style={styles.elementTitle}>{t.JsonInProcessBeginDate}: <Text style={styles.elementText}>01/10/2024</Text></Text>
              <Text style={styles.elementTitle}>{t.JsonInProcessCategory}: <Text style={styles.elementText}>Frontend</Text></Text>
            </View>
          </View>
          <View style={[styles.element, {flexDirection:'column'}]}>
            <View style={{flexDirection:'row', alignItems:'center'}}>
              <View style={{alignItems:'center', marginRight:15}}>
                  <ProfileMedal points={500} noOfSponsorships={0} isAmbassador={false} size={54}/>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessPoint}: 500</Text>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessParainPoint}: 0</Text>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessAmbassador}: non</Text>
              </View>
              <View style={{alignItems:'center', marginRight:15}}>
                  <ProfileMedal points={1000} noOfSponsorships={10} isAmbassador={true} size={54}/>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessPoint}: 1000</Text>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessParainPoint}: 10</Text>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessAmbassador}: oui</Text>
              </View>
              <View style={{alignItems:'center', marginRight:15}}>
                  <ProfileMedal points={5000} noOfSponsorships={25} isAmbassador={false} size={54}/>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessPoint}: 5000</Text>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessParainPoint}: 25</Text>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessAmbassador}: non</Text>
              </View>
            </View>
            <View style={{flexDirection:'row', marginTop:10,alignItems:'center'}}>
              <View style={{alignItems:'center', marginRight:15}}>
                  <ProfileMedal points={10000} noOfSponsorships={50} isAmbassador={true} size={54}/>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessPoint}: 10 000</Text>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessParainPoint}: 50</Text>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessAmbassador}: oui</Text>
              </View>
              <View style={{alignItems:'center', marginRight:15}}>
                  <ProfileMedal points={50000} noOfSponsorships={100} isAmbassador={true} size={54}/>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessPoint}: 50 000</Text>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessParainPoint}: 100</Text>
                  <Text style={[styles.elementText, {fontSize:12}]}>{t.JsonInProcessAmbassador}: oui</Text>
              </View> 
            </View>           
          </View> 

            <View style={styles.element}>
            <Vectors.NotificationsBellOn style={styles.elementVectors}/>
            <View> 
              <Text style={styles.elementTitle}>{t.JsonInProcessElementTitle}: <Text style={styles.elementText}>Notifications</Text></Text>
              <Text style={styles.elementTitle}>{t.JsonInProcessBeginDate}: <Text style={styles.elementText}>06/06/2025</Text></Text>
              <Text style={styles.elementTitle}>{t.JsonInProcessCategory}: <Text style={styles.elementText}>Développement</Text></Text>
            </View>
          </View> 
          <View style={styles.element}>
            <CustomDatePicker onDateChange={handleDateChange}/>
          </View>             
        </ScrollView>
    </View>
    );
};

export default InProcess;
