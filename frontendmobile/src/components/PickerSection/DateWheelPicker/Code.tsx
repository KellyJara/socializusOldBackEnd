// 🇫🇷 Ce composant fournit une fenêtre modale de sélection de date et d'heure permettant aux utilisateurs de choisir et modifier une date et une heure, avec prise en charge de la localisation.(FrameFigma031A)
// 🇬🇧 This component provides a date and time picker modal that allows users to select and modify a date and time, with localization support. (FrameFigma031A)

import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Modal, TouchableOpacity, Platform, ScrollView, Dimensions } from 'react-native';
import { Vectors } from '../../../constants/Vectors';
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

interface CustomDatePickerProps {
  initialDate?: string;
  handleSave: (_date: string) => void;
  onDateChange?: (_date: string) => void;
}

interface ParsedDate {
  day: string;
  month: string;
  year: string;
}
const ITEM_HEIGHT = 60; 
const VISIBLE_ITEMS = 3; 
const PADDING_VERTICAL = ITEM_HEIGHT * (VISIBLE_ITEMS - 1) / 2; 

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({ initialDate, handleSave }) => {
  const {translations}=useSelector((state: RootState)=>state.language);

  const months = [
    translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth.JsonJanuary,
    translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth.JsonFebruary,
    translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth.JsonMarch,
    translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth.JsonApril,
    translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth.JsonMay,
    translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth.JsonJune,
    translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth.JsonJuly,
    translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth.JsonAugust,
    translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth.JsonSeptember,
    translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth.JsonOctober,
    translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth.JsonNovember,
    translations.JsonProfilePages.JsonEditProfileScreen.JsonMonth.JsonDecember,
  ];

  const getDefaultDate = (): Date => {
    const currentYear = new Date().getFullYear();
    return new Date(Date.UTC(currentYear - 24, 0, 1));
  };

  const parseDate = (dateString: string): ParsedDate => {
    const date = new Date(dateString);
    return {
      day: date.getUTCDate().toString(),
      month: months[date.getUTCMonth()],
      year: date.getUTCFullYear().toString(),
    };
  };

  const initialDateObject = initialDate ? parseDate(initialDate) : parseDate(getDefaultDate().toISOString());

  const [selectedDate, setSelectedDate] = useState<ParsedDate>(initialDateObject);
  const [modalVisible, setModalVisible] = useState(false);

  const years = [...Array(100).keys()].map(year => String(new Date().getFullYear() - year)).reverse(); 

  const dayScrollRef = useRef<ScrollView>(null);
  const monthScrollRef = useRef<ScrollView>(null);
  const yearScrollRef = useRef<ScrollView>(null);

const scrollToItem = (ref: React.RefObject<ScrollView | null>, index: number) => {
  if (ref.current && index >= 0) {
    const offset = index * ITEM_HEIGHT;
    ref.current.scrollTo({ y: offset, animated: false });
  }
};

  const isDateValid = (day: number, month: string, year: string): boolean => {
    const monthIndex = months.indexOf(month);
    const maxDay = new Date(parseInt(year), monthIndex + 1, 0).getDate();
    return day <= maxDay;
  };

  const handleSaveBirthDate = () => {
    setModalVisible(false);
    const { day, month, year } = selectedDate;
    const monthIndex = months.indexOf(month);
    const selectedDateObject = new Date(Date.UTC(parseInt(year), monthIndex, parseInt(day)));
    handleSave(selectedDateObject.toISOString().split('T')[0]);
  };

  const handlePress = (value: string, type: 'day' | 'month' | 'year') => {
    if (type === 'day') {
      const newDay = parseInt(value);
      const monthIndex = months.indexOf(selectedDate.month);
      const maxDay = new Date(parseInt(selectedDate.year), monthIndex + 1, 0).getDate();
      if (newDay <= maxDay) {
        setSelectedDate(prevState => ({ ...prevState, day: String(newDay) }));
      }
    } else if (type === 'month') {
      const newMonthIndex = months.indexOf(value);
      const maxDay = new Date(parseInt(selectedDate.year), newMonthIndex + 1, 0).getDate();
      if (parseInt(selectedDate.day) <= maxDay) {
        setSelectedDate(prevState => ({ ...prevState, month: value }));
      } else {
        setSelectedDate(prevState => ({ ...prevState, month: value, day: String(maxDay) }));
      }
    } else if (type === 'year') {
      const newYear = parseInt(value);
      const monthIndex = months.indexOf(selectedDate.month);
      const maxDay = new Date(newYear, monthIndex + 1, 0).getDate();
      if (parseInt(selectedDate.day) <= maxDay) {
        setSelectedDate(prevState => ({ ...prevState, year: value }));
      } else {
        setSelectedDate(prevState => ({ ...prevState, year: value, day: String(maxDay) }));
      }
    }
  };

  useEffect(() => {
    if (initialDate) {
      setSelectedDate(parseDate(initialDate));
    }
  }, [initialDate]);

  useEffect(() => {
    if (modalVisible) {
      const dayIndex = parseInt(selectedDate.day, 10) - 1;
      const monthIndex = months.indexOf(selectedDate.month);
      const yearIndex = years.indexOf(selectedDate.year);

      if (dayScrollRef.current) {
        scrollToItem(dayScrollRef, dayIndex);
      }
      if (monthScrollRef.current) {
        scrollToItem(monthScrollRef, monthIndex);
      }
      if (yearScrollRef.current) {
        scrollToItem(yearScrollRef, yearIndex);
      }
    }
  }, [modalVisible, selectedDate]);

  const getSelectedIndex = (offset: number) => {
    return Math.round(offset / ITEM_HEIGHT);
  };


  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.birthdate}>
        <Vectors.ProfilesBirthday style={styles.logoBirthday} />
        <Text style={styles.selectedDate}>
          {selectedDate.day} {selectedDate.month} {selectedDate.day.length === 1 ? ' ' : ''}{selectedDate.year}
        </Text>
      </TouchableOpacity>

      <Modal animationType="fade" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <TouchableOpacity style={styles.modalContainer} onPress={() => setModalVisible(false)} activeOpacity={1}>
          <TouchableOpacity style={styles.modalContent} activeOpacity={1} onPress={e => e.stopPropagation()}>
            <View style={styles.date}>
              <ScrollView
                ref={dayScrollRef}
                onMomentumScrollEnd={event => handlePress(String(getSelectedIndex(event.nativeEvent.contentOffset.y) + 1), 'day')}
                snapToInterval={ITEM_HEIGHT}
                bounces={Platform.OS !== 'ios'}
                showsVerticalScrollIndicator={false}
                style={styles.scrollPicker}
                contentContainerStyle={{ paddingVertical: PADDING_VERTICAL }}
              > 
                {[...Array(31).keys()].map(day => (
                  <TouchableOpacity key={day} style={[styles.item, !isDateValid(day + 1, selectedDate.month, selectedDate.year) && styles.disabledItem]} onPress={() => handlePress(String(day + 1), 'day')}>
                    <Text style={[styles.dateText, selectedDate.day === String(day + 1) && styles.selectedText, !isDateValid(day + 1, selectedDate.month, selectedDate.year) && styles.disabledText]}>
                      {String(day + 1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <ScrollView
                ref={monthScrollRef}
                onMomentumScrollEnd={event => handlePress(months[getSelectedIndex(event.nativeEvent.contentOffset.y)], 'month')}
                snapToInterval={ITEM_HEIGHT} 
                bounces={Platform.OS !== 'ios'}
                showsVerticalScrollIndicator={false}
                style={styles.scrollPicker}
                contentContainerStyle={{ paddingVertical: PADDING_VERTICAL }}
              >
                {months.map((month, index) => (
                  <TouchableOpacity key={index} style={styles.item} onPress={() => handlePress(month, 'month')}>
                    <Text style={[styles.dateText, selectedDate.month === month && styles.selectedText]}>{month}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <ScrollView
                ref={yearScrollRef}
                onMomentumScrollEnd={event => handlePress(years[getSelectedIndex(event.nativeEvent.contentOffset.y)], 'year')}
                snapToInterval={ITEM_HEIGHT} 
                bounces={Platform.OS !== 'ios'}
                showsVerticalScrollIndicator={false}
                 style={styles.scrollPicker}
                contentContainerStyle={{ paddingVertical: PADDING_VERTICAL }} 
              >
                {years.map(year => (
                  <TouchableOpacity key={year} style={styles.item} onPress={() => handlePress(year, 'year')}>
                    <Text style={[styles.dateText, selectedDate.year === year && styles.selectedText]}>{year}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <TouchableOpacity onPress={handleSaveBirthDate} style={styles.saveButton}>
              <Text style={styles.saveButtonText}>{translations.JsonCreateProfilePages.JsonSaveButton}</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default CustomDatePicker;
