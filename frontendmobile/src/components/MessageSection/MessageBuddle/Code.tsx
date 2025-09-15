import React, {useEffect, useRef} from 'react';
import Vectors from '../../../constants/Vectors';
import {Text, Animated, View, TouchableOpacity, Platform} from 'react-native';
import {format} from 'date-fns';

// import styles

import StylesAndroid from './Styles/Android';
import StylesIos from './Styles/Ios';

const getStyles = () => {
  if (Platform.OS === 'ios') {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();

//GB, Here we defined the properties of message view component
//FR, Icic nous definissons les propriétés du composant de la vue de message

interface MessageBuddleProps {
  isViewed?: boolean; //This callback allow us to control the showViewer state defined below
  onTapViewer?: () => void;
}

export default function Message({onTapViewer, isViewed}: MessageBuddleProps) {
  //GB, Here we create the anmated fonction that will  help be display the dot animation
  //FR,  Nous créons ici la fonction animée qui nous aidera à afficher l'animation du point.

  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  //GB, Here we start the animation effect if needed at the first render of the component
  //FR, Ici, nous démarrons l'effet d'animation si nécessaire lors du premier rendu du composant.

  useEffect(() => {
    const animateDot = (dot: Animated.Value) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(dot, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(dot, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }),
        ]),
      ).start();
    };

    animateDot(dot1);
    setTimeout(() => animateDot(dot2), 150);
    setTimeout(() => animateDot(dot3), 300);
  }, []);

  return (
    <View>
      <View style={styles.messageContainerRight}>
        <View style={styles.messageTextContainerRight}>
          <Text style={styles.messageContent}>Message Text</Text>
          {Date.now() && (
            <View style={styles.ContainerRightBottomElementConatiner}>
              <Text style={styles.timestamp}>
                {format(new Date(Date.now()), 'HH:mm')}
              </Text>
            </View>
          )}
          {onTapViewer &&
            (isViewed ? (
              <TouchableOpacity
                style={styles.viewIconContainer}
                onPress={onTapViewer}>
                <Vectors.ActiveCheckMessage width={20} height={20} />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.viewIconContainer}
                onPress={onTapViewer}>
                <Vectors.DesableCheckMessage width={20} height={20} />
              </TouchableOpacity>
            ))}
        </View>
        <View style={styles.arrowDownRight} />
      </View>
    </View>
  );
}
