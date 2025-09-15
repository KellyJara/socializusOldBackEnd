// 🇫🇷 Ce composant affiche un modal permettant à l'utilisateur de sélectionner une heure et une minute via des scrolls. L'heure sélectionnée est ensuite envoyée au parent via la fonction `onTimeSelected`. (FrameFigma031B)
// 🇬🇧 This component displays a modal that allows the user to select an hour and minute through scrolls. The selected time is then sent to the parent through the `onTimeSelected` function. (FrameFigma031B)


import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Modal, TouchableOpacity, Platform, ScrollView, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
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


interface TimePickerProps {
    isVisible: boolean;
    onClose: () => void;
    onConfirm?: ()=> void;
    onTimeSelected: (_time: { hour: number, minute: number}) => void;
}

const TimePicker: React.FC<TimePickerProps> = ({ isVisible, onClose, onConfirm, onTimeSelected}) => {
    const { translations } = useSelector((state: RootState) => state.language);
    const [selectedTime, setSelectedTime] = useState<{ hour: number; minute: number }>({
        hour: 12,
        minute: 30,
      });

    const hourScrollRef = useRef<ScrollView>(null);
    const minuteScrollRef = useRef<ScrollView>(null);

    const hours = Array.from({ length: 24 }, (_, i) => i);
    const minutes = Array.from({ length: 60 }, (_, i) => i);

    // 🇫🇷 Scroll à la valeur initiale à l'ouverture de la modal
    // 🇬🇧 Scroll to the initial value at modal's opening
    useEffect(() => {
        if (isVisible) {
            const hourOffset = selectedTime.hour * 60 - (60 / 2); // 🇫🇷 Calculer l'offset pour centrer l'heure, 🇬🇧 Calculate offset to center the hour
            const minuteOffset = selectedTime.minute * 60 - (60 / 2); // 🇫🇷 Calculer l'offset pour centrer les minutes, 🇬🇧 Calculate offset to center the hour
            
            hourScrollRef.current?.scrollTo({ y: hourOffset, animated: true });
            minuteScrollRef.current?.scrollTo({ y: minuteOffset, animated: true });
        }
    }, [isVisible, selectedTime]); // 🇫🇷 Dépendances pour réagir aux changements, 🇬🇧 Dependance to react to changes

     // 🇫🇷 Gérer la sélection des valeurs de heure et minute
    //  🇬🇧 Handle selection of values in hour and minute
    const handleTimeChange = (field: 'hour' | 'minute', value: number) => {
        setSelectedTime((prevTime) => ({
        ...prevTime,
        [field]: value,
        }));
    };

    // 🇫🇷 Gérer la confirmation de l'heure
    // 🇬🇧 Handle Confirm Time
    const handleConfirmTime = () => {
        onTimeSelected(selectedTime);  // 🇫🇷 Renvoie l'heure et les minutes sélectionnées au parent
        onConfirm ? onConfirm() : onClose(); 
    };

    // 🇫🇷 Gérer la sélection des valeurs avec le défilement
    // 🇬🇧 Handle value selection witch scrolling
    const handleScrollEnd = (field: 'hour' | 'minute', event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const selectedValueIndex = Math.round(event.nativeEvent.contentOffset.y / 60);
        handleTimeChange(field, selectedValueIndex);
    };

    return(
        <View style={styles.container}>
            {/* 🇫🇷 Modal pour la sélection de l'heure */}
            {/* 🇬🇧 Modal for hour selection */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={isVisible}
                onRequestClose={onClose}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.titleText}>{translations.JsonPickerDate.JsonTitleTime}</Text>
                        <View style={styles.timeContainer}>
                            {/* 🇫🇷 Picker pour les heures */} 
                            <ScrollView
                                ref={hourScrollRef}
                                onMomentumScrollEnd={event => handleScrollEnd('hour', event)}
                                snapToInterval={60}
                                bounces={Platform.OS !== 'ios'}
                                snapToAlignment="center"
                                showsVerticalScrollIndicator={false}
                                style={styles.scrollContainer}
                            >
                                {hours.map((hour, index) => (
                                    <TouchableOpacity key={index} style={styles.scrollContent} onPress={() => handleTimeChange('hour', hour)}>
                                        <Text style={[styles.timeText, selectedTime.hour === hour && styles.selectedText]}>
                                            {String(hour).padStart(2, '0')}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                            <View style={{flex:1,alignContent:'center', justifyContent:'center'}}>
                                <Text style={{fontSize:48, alignSelf:'center'}}>:</Text>
                            </View>
                            {/* 🇫🇷 Picker pour les minutes */}
                            {/* Picker for the minutes */}
                            <ScrollView
                                ref={minuteScrollRef}
                                onMomentumScrollEnd={event => handleScrollEnd('minute', event)}
                                snapToInterval={60}
                                snapToAlignment="center"
                                showsVerticalScrollIndicator={false}
                                bounces={Platform.OS !== 'ios'}
                                style={styles.scrollContainer}
                            >
                                {minutes.map((minute, index) => (
                                    <TouchableOpacity key={index} style={styles.scrollContent} onPress={() => handleTimeChange('minute', minute)}>
                                        <Text style={[styles.timeText, selectedTime.minute === minute && styles.selectedText]}>
                                            {String(minute).padStart(2, '0')}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>
                        <View style={styles.bottomTimeContainer}>
                                <Text style={styles.bottomTimeText}>{translations.JsonPickerDate.JsonHour}</Text>
                                <Text style={styles.bottomTimeText}>{translations.JsonPickerDate.JsonMinute}</Text>
                        </View>
                        <View style={styles.separator}/>
                        {/* 🇫🇷 Boutons dans la modal */}    
                        {/* 🇬🇧 Buttons in the modal */}
                        <View style={styles.buttonBottomContainer}>
                            <TouchableOpacity
                                style={styles.buttonBottomContent}
                                onPress={onClose}
                                >
                                <Text style={{ color: 'black' }}>{translations.JsonPickerDate.JsonCancel}</Text>
                                </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.buttonBottomContent}
                                onPress={handleConfirmTime}
                            >
                                <Text style={{ color: 'black' }}>{translations.JsonPickerDate.JsonConfirm}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    )
};

export default TimePicker;