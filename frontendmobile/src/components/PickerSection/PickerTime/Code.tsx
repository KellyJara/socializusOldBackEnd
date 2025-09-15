// 🇫🇷 Ce composant permet à l'utilisateur de choisir une heure via un modal. L'heure sélectionnée est affichée et sauvegardée dans `AsyncStorage`. (FrameFigma031)
// 🇬🇧 This component allows the user to select a time through a modal. The selected time is displayed and stored in `AsyncStorage`. (FrameFigma031)


// OnlyFriendsCanChatModal.tsx
import React, { useState, useEffect, useCallback } from "react";
import { View, Text, Pressable } from "react-native";
import { TimePickerModal } from 'react-native-paper-dates';
import { format } from 'date-fns';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface CodeProps {
    title: string;
}

const Code: React.FC<CodeProps> = ({ title }) => {
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [isTimePickerOpen, setIsTimePickerOpen] = useState<boolean>(false);

    const currentDate = new Date();
    const startingDate = new Date(currentDate);

    const [formattedDate, setFormattedDate] = useState<string | null>(null);
    const [formattedEventDate] = useState<string | null>(null);

    useEffect(() => {
        if (!selectedTime) {
            setFormattedDate(""); // Réinitialiser la date formatée si date et heure sont null
        } else {
            setFormattedDate(selectedTime);
        }
    }, [selectedTime]);

    if (formattedDate === formattedEventDate) {
        startingDate.setDate(startingDate.getDate());
    } else {
        startingDate.setDate(startingDate.getDate() + 1);
    }

    const openTimePicker = () => {
        setIsTimePickerOpen(!isTimePickerOpen);
    };

    const dismissTimePicker = useCallback(() => {
        setIsTimePickerOpen(false);
    }, []);

    const handleTimeConfirm = ({ hours, minutes }: { hours: number; minutes: number }) => {
        let chosenTime;
        if (minutes < 10) {
            chosenTime = `${hours}:0${minutes}`;
        } else {
            chosenTime = `${hours}:${minutes}`;
        }

        const selectedDateObj = new Date(selectedDate || Date.now());
        selectedDateObj.setUTCHours(hours);
        selectedDateObj.setUTCMinutes(minutes);

        // const isoDate = format(selectedDateObj, "yyyy-MM-dd'T'HH:mm", {
        //     awareOfUnicodeTokens: true,
        // });

        const isoDate = format(selectedDateObj, "yyyy-MM-dd'T'HH:mm");

        setSelectedDate(isoDate);
        setSelectedTime(chosenTime);
        openTimePicker();

        // Mettre à jour le AsyncStorage avec l'heure sélectionnée
        AsyncStorage.setItem('endTime', chosenTime);
    };

    return (
        <View>
            <View style={{ justifyContent: 'center', flex: 1, alignItems: 'center' }}>
                <Pressable
                    onPress={() => openTimePicker()}
                >
                    <View>
                        <Text>{title}</Text>
                        {formattedDate ? (
                            <Text>{formattedDate}</Text>
                        ) : (
                            <Text>__ : __</Text>
                        )}
                    </View>
                </Pressable>
                <TimePickerModal
                    visible={isTimePickerOpen}
                    onDismiss={dismissTimePicker}
                    hours={18}
                    minutes={30}
                    onConfirm={handleTimeConfirm}
                    //closeIcon={'X'}
                />
            </View>
        </View>
    );
};

export default Code;
