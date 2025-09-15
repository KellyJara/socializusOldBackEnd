// 🇫🇷 Cette page gère un verre avec un minuteur qui compte jusqu'à zéro et inverse l'état du verre. (FrameFigma041)
// 🇬🇧 This page manages a glass with a timer counting down to zero and toggles the glass state. (FrameFigma041)


import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Platform, ScrollView } from 'react-native';
import Vectors from '../../../../constants/Vectors';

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

// Define the structure of time remaining state
interface TimeRemaining {
  hours: number;
  minutes: number;
  seconds: number;
}

const Drink: React.FC = () => {
  const [isFull, setIsFull] = useState<boolean>(true); // État initial, le verre est plein
  const [timerActive, setTimerActive] = useState<boolean>(false); // État pour activer/désactiver le minuteur
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({ hours: 1, minutes: 0, seconds: 0 }); // Temps restant du minuteur

  const toggleGlass = () => {
    if (!timerActive) {
      setIsFull(!isFull); // Inverser l'état du verre (plein/vide)
      setTimerActive(true); // Activer le minuteur
    }
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (timerActive) {
      // Démarre le minuteur
      timer = setInterval(() => {
        setTimeRemaining(prevTime => {
          if (prevTime.seconds > 0) {
            return { ...prevTime, seconds: prevTime.seconds - 1 };
          } else if (prevTime.minutes > 0) {
            return { ...prevTime, minutes: prevTime.minutes - 1, seconds: 59 };
          } else if (prevTime.hours > 0) {
            return { ...prevTime, hours: prevTime.hours - 1, minutes: 59, seconds: 59 };
          } else {
            setTimerActive(false); // Désactiver le minuteur
            setIsFull(true); // Après le minuteur, le verre redevient plein
            return { hours: 0, minutes: 0, seconds: 0 };
          }
        });
      }, 1000); // Répéter toutes les secondes (1000 ms = 1 seconde)
    }

    return () => clearInterval(timer); // Nettoyer le timer à chaque démontage
  }, [timerActive]);

  // Formater le temps restant pour l'affichage
  const formatTime = () => {
    const { hours, minutes, seconds } = timeRemaining;
    return `${hours.toString().padStart(2, '0')}h${minutes.toString().padStart(2, '0')}min${seconds.toString().padStart(2, '0')}s`;
  };

  return (
    <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            {!timerActive && <Text style={styles.text}>Harry Up</Text>}
            {timerActive && <Text style={styles.text}>Time remaining</Text>}
            {timerActive && (
              <Text style={styles.timerText}>{formatTime()}</Text>
            )}
            <TouchableOpacity onPress={toggleGlass} disabled={!isFull}>
              {isFull ? <Vectors.FullDrink /> : <Vectors.EmptyDrink />}
            </TouchableOpacity>
            <Text style={styles.text}>{isFull ? "Hi, Barman hit the shot and give me one" : "No free drink left in this pub."}</Text>
          </View>
        </ScrollView>
      </View>
  );
};

export default Drink;
