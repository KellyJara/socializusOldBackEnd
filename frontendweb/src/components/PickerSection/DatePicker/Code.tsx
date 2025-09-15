// 🇫🇷 Ce composant fournit une fenêtre modale de sélection de date et d'heure permettant aux utilisateurs de choisir et modifier une date et une heure, avec prise en charge de la localisation.(FrameFigma031A)
// 🇬🇧 This component provides a date and time picker modal that allows users to select and modify a date and time, with localization support. (FrameFigma031A)

import React, {useState, useEffect} from 'react';
import {View, Text, Modal, TouchableOpacity, FlatList} from 'react-native';
import TimePicker from '../TimePicker/Code';
import {useSelector} from 'react-redux';
import {RootState} from '../../../redux/Store';

// Import Styles
import styles from './Styles/Web';

type DatePickerModalProps = {
  defaultDate?: Date;
  onDateChange: (_date: Date) => void;
  onCloseProp?: () => void;
  currentDayAssigneable?: boolean;
  isHourShown?: boolean;
  isYearShown?: boolean;
};

//🇬🇧, function set up to handle a default Date eventually given by the parent component
//🇬🇧, Fonction mise en place pour gérer la date par ddefaut eventuellement passé par le composant parent
const createSelectedDate = (date: Date) => ({
  day: date.getDate(),
  month: date.getMonth() + 1,
  year: date.getFullYear(),
});

// 🇫🇷 Fonction utilitaire : extrait {hour, minute} depuis un Date
// 🇬🇧 Utility function: extract {hour, minute} from a Date
const extractTimeFromDate = (date: Date) => ({
  hour: date.getHours(),
  minute: date.getMinutes(),
});

const DatePickerModal: React.FC<DatePickerModalProps> = ({
  onDateChange,
  defaultDate,
  onCloseProp,
  currentDayAssigneable,
  isHourShown = true,
  isYearShown = true,
}) => {
  const {translations} = useSelector((state: RootState) => state.language);
  const currentLanguage = useSelector((state: RootState) => state.language.bigram);

  // 🇫🇷 Date sélectionnée (day, month, year)
  // 🇬🇧 Selected date (day, month, year)
  const [selectedDate, setSelectedDate] = useState(defaultDate ? createSelectedDate(defaultDate) : createSelectedDate(new Date()));

  // useEffect(() => {
  //   if (defaultDate) {
  //     const newDate = createSelectedDate(defaultDate);
  //     setSelectedDate(newDate);
  //     console.log("defaultDate updated, selectedDate set to:", newDate);
  //   }
  // }, [defaultDate]);

  // 🇫🇷 Heure sélectionnée
  // 🇬🇧 Selected time
  const [selectedTime, setSelectedTime] = useState(() => (defaultDate ? extractTimeFromDate(defaultDate) : {hour: 12, minute: 30}));

  // 🇫🇷 Appelle onDateChange dès le montage avec la date complète
  // 🇬🇧 Call onDateChange upon assembly with the full date
  useEffect(() => {
    const finalDate = new Date(selectedDate.year, selectedDate.month - 1, selectedDate.day);
    if (selectedTime) {
      finalDate.setHours(selectedTime.hour);
      finalDate.setMinutes(selectedTime.minute);
    }
    onDateChange(finalDate);
  }, []); // 🇫🇷 une seule fois à l'init // 🇬🇧 only once at init

  const [modalVisible, setModalVisible] = useState(false); // 🇫🇷 État pour gérer la modal de date, // 🇬🇧 State to manage the date modal
  const [yearModalVisible, setYearModalVisible] = useState(false); // 🇫🇷 État pour gérer la modal de l'année, // 🇬🇧 State to manage the modal of the year
  const [timeModalVisible, setTimeModalVisible] = useState(false); // 🇫🇷 État pour gérer la modal de l'heure, // 🇬🇧 State to manage the time modal
  const [daysInMonth, setDaysInMonth] = useState(31); // 🇫🇷 Stocke le nombre de jours dynamiquement, // 🇬🇧 Stores the number of days dynamically
  const [currentMonth, setCurrentMonth] = useState(selectedDate.month);
  const currentYear = new Date().getFullYear();
  const currentDay = new Date().getDate();
  const iscurrentMonth = new Date().getMonth() + 1;

  const years = Array.from({length: 21}, (_, i) => currentYear + i); // 🇫🇷 Liste des années, // 🇬🇧 List of years

  const handleYearSelect = (year: number) => {
    setSelectedDate(prevDate => ({
      ...prevDate,
      year: year, // 🇫🇷 Mets à jour l'année, // 🇬🇧 Update the year
    }));
    setYearModalVisible(false); // 🇫🇷 Ferme le modal après la sélection, // 🇬🇧 Closes the modal after selection
  };

  // 🇫🇷 Gestion du calendrier pour le premier jour du mois
  // 🇬🇧 Calendar management for the first day of the month
  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month - 1, 1).getDay();
  };

  // 🇫🇷 Fonction pour calculer le nombre de jours d'un mois donné
  // 🇬🇧 Function to calculate the number of days in a given month
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month, 0).getDate();
  };
  const createCalendarDays = (year: number, month: number, daysInMonth: number) => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth(); // 🇫🇷 Mois courant (de 0 à 11), // 🇬🇧 Current month (from 0 to 11)
    const currentDay = today.getDate(); // 🇫🇷 Jour courant, // 🇬🇧 Current day

    // 🇫🇷 Bloquer l'accès aux mois avant le mois actuel (mais autoriser le mois en cours)
    // 🇬🇧 Block access to months before the current month (but allow the current month)
    if (year < currentYear || (year === currentYear && month < currentMonth)) {
      return []; // 🇫🇷 Retourner un tableau vide si l'utilisateur essaie de naviguer vers un mois précédent
      // 🇬🇧 Return an empty array if the user tries to navigate to a previous month
    }

    const firstDay = getFirstDayOfMonth(year, month);

    const maxDays = Math.min(daysInMonth, 31);
    const days = Array.from({length: maxDays}, (_, i) => i + 1);

    const emptyDaysStart = Array.from({length: (firstDay + 6) % 7}, () => '');
    const totalDays = emptyDaysStart.length + days.length;
    const emptyDaysEnd = Array.from({length: totalDays % 7 === 0 ? 0 : 7 - (totalDays % 7)}, () => '');

    const calendarDays = [...emptyDaysStart, ...days, ...emptyDaysEnd];

    // 🇫🇷 Permettre de sélectionner le jour actuel si nous sommes dans le mois en cours
    // 🇬🇧 Allows you to select the current day if we are in the current month
    const dayIndex = calendarDays.indexOf(currentDay);
    if (year === currentYear && month === currentMonth && dayIndex === -1) {
      // 🇫🇷 Ajouter le jour actuel s'il n'est pas déjà dans le tableau
      // 🇬🇧 Add the current day if it is not already in the table
      calendarDays.push(currentDay);
    }

    return calendarDays;
  };

  // 🇫🇷 Création du calendrier
  // 🇬🇧 Creation of the calendar
  const daysToDisplay = createCalendarDays(selectedDate.year, currentMonth, daysInMonth);

  // 🇫🇷 Utiliser useEffect pour recalculer les jours lorsqu'on change le mois ou l'année
  // 🇬🇧 Use useEffect to recalculate days when changing the month or year
  useEffect(() => {
    const newDaysInMonth = getDaysInMonth(selectedDate.year, currentMonth);
    setDaysInMonth(newDaysInMonth);

    // 🇫🇷 S'assurer que le jour sélectionné ne dépasse pas le nombre de jours dans le mois sélectionné
    // 🇬🇧 Ensure that the selected day does not exceed the number of days in the selected month
    if (selectedDate.day > newDaysInMonth) {
      setSelectedDate(prevDate => ({
        ...prevDate,
        day: newDaysInMonth,
      }));
    }
  }, [currentMonth, selectedDate]);

  // 🇫🇷 Gérer la sélection des valeurs de jour, mois et année dans un seul état
  // 🇬🇧 Manage the selection of day, month and year values in a single report
  const handleDateChange = (field: 'day' | 'month' | 'year', value: string) => {
    setSelectedDate(prevDate => ({
      ...prevDate,
      month: currentMonth,
      [field]: parseInt(value, 10),
    }));
  };

  const closeTimePicker = () => {
    console.log('closeTimePicker');
    setTimeModalVisible(false); // 🇫🇷 Ferme la modal, 🇬🇧 Close the modal
  };

  const handleTimeSelected = (time: {hour: number; minute: number}) => {
    setSelectedTime(time);
  };

  useEffect(() => {
    if (selectedTime) {
      const selectedDateObject = new Date(selectedDate.year, selectedDate.month - 1, selectedDate.day);
      selectedDateObject.setUTCHours(selectedTime.hour);
      selectedDateObject.setUTCMinutes(selectedTime.minute);
      onDateChange(selectedDateObject);
    }
  }, [selectedTime, selectedDate]);

  // 🇫🇷 Gérer la confirmation de la date et ouvrir la modal de l'heure
  // 🇬🇧 Manage date confirmation and open the time modal
  const handleConfirmDate = () => {
    setModalVisible(false);
    setTimeModalVisible(true);
  };

  // 🇫🇷 Fonction pour ajouter un 0 devant un nombre < 10
  // 🇬🇧 Function to add a 0 in front of a number < 10
  const formatWithLeadingZero = (value: number) => {
    return value < 10 ? `0${value}` : value;
  };

  return (
    <View style={styles.container}>
      {/* 🇫🇷 Bouton pour ouvrir la modal */}
      {/* 🇬🇧 Button to open the modal */}
      <TouchableOpacity onPress={() => setModalVisible(true)}>
        <Text style={styles.headerText}>
          {formatWithLeadingZero(selectedDate.day)}/{formatWithLeadingZero(selectedDate.month)}
          {isYearShown && '/' + selectedDate.year}{' '}
          {isHourShown && selectedTime ? `${formatWithLeadingZero(selectedTime.hour)}:${formatWithLeadingZero(selectedTime.minute)}` : ''}
        </Text>
      </TouchableOpacity>

      {/* 🇫🇷 Modal pour la sélection de la date */}
      {/* 🇬🇧 Modal for date selection */}
      <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.yearContainer}>
              {/* 🇫🇷 Bouton pour sélectionner l'année */}
              {/* 🇬🇧 Button to select the year */}
              {isYearShown && (
                <TouchableOpacity onPress={() => setYearModalVisible(true)}>
                  <Text style={styles.headerText}>{selectedDate.year}</Text>
                </TouchableOpacity>
              )}

              {/* 🇫🇷 Modal pour la sélection de l'année */}
              {/* 🇬🇧 Modal for year selection */}
              <Modal transparent={true} visible={yearModalVisible} animationType="slide">
                <View style={styles.modalContainer}>
                  <View style={styles.modalYearContent}>
                    <FlatList
                      data={years}
                      keyExtractor={item => String(item)}
                      renderItem={({item}) => (
                        <TouchableOpacity
                          style={[styles.yearButton, {backgroundColor: selectedDate.year === item ? '#59C09B' : 'white'}]}
                          onPress={() => handleYearSelect(item)}>
                          <Text style={{color: selectedDate.year === item ? 'white' : 'black'}}>{item}</Text>
                        </TouchableOpacity>
                      )}
                      numColumns={3}
                    />
                  </View>
                </View>
              </Modal>
            </View>
            {/* 🇫🇷 Affichage du mois avec boutons pour naviguer */}
            {/* 🇬🇧 Month display with buttons to navigate */}
            <View style={styles.monthContainer}>
              <TouchableOpacity
                onPress={() => setCurrentMonth(prev => (prev === 1 ? 12 : prev - 1))}
                disabled={selectedDate.year === currentYear && currentMonth === iscurrentMonth}>
                <Text style={selectedDate.year === currentYear && currentMonth === iscurrentMonth ? styles.headerTextDisable : styles.headerText}>
                  ≺
                </Text>
              </TouchableOpacity>
              <Text style={styles.headerText}>{new Date(selectedDate.year, currentMonth - 1).toLocaleString(currentLanguage, {month: 'long'})}</Text>
              <TouchableOpacity
                onPress={() => setCurrentMonth(prev => (prev === 12 ? 1 : prev + 1))}
                disabled={currentMonth === 12 && iscurrentMonth != 1}>
                <Text style={currentMonth === 12 && iscurrentMonth != 1 ? styles.headerTextDisable : styles.headerText}>≻</Text>
              </TouchableOpacity>
            </View>

            {/* 🇫🇷 Affichage des jours de la semaine */}
            {/* 🇬🇧 Displaying the days of the week */}
            <View style={styles.weekContainer}>
              <Text style={{color: '#A8A8A8', flex: 1, textAlign: 'center', fontWeight: 'bold'}}>{translations.JsonPickerDate.JsonMon}</Text>
              <Text style={{color: '#A8A8A8', flex: 1, textAlign: 'center', fontWeight: 'bold'}}>{translations.JsonPickerDate.JsonTue}</Text>
              <Text style={{color: '#A8A8A8', flex: 1, textAlign: 'center', fontWeight: 'bold'}}>{translations.JsonPickerDate.JsonWed}</Text>
              <Text style={{color: '#A8A8A8', flex: 1, textAlign: 'center', fontWeight: 'bold'}}>{translations.JsonPickerDate.JsonThu}</Text>
              <Text style={{color: '#A8A8A8', flex: 1, textAlign: 'center', fontWeight: 'bold'}}>{translations.JsonPickerDate.JsonFri}</Text>
              <Text style={{color: '#A8A8A8', flex: 1, textAlign: 'center', fontWeight: 'bold'}}>{translations.JsonPickerDate.JsonSat}</Text>
              <Text style={{color: '#A8A8A8', flex: 1, textAlign: 'center', fontWeight: 'bold'}}>{translations.JsonPickerDate.JsonSun}</Text>
            </View>

            {/* 🇫🇷 Affichage des jours du mois */}
            {/* 🇬🇧 Displaying the days of the month */}
            <View style={{flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between', width: '100%'}}>
              {currentDayAssigneable ? ( // 🇫🇷 S'il est possible d'assigner le jour d'aujourd'hui à la date, // 🇬🇧 If it is possible to assign today's day to the date
                <View style={{flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between', width: '100%'}}>
                  {daysToDisplay.map((day, index) => (
                    <TouchableOpacity
                      key={index}
                      onPress={() => handleDateChange('day', day.toString())}
                      disabled={Number(day) < currentDay && currentMonth === iscurrentMonth && selectedDate.year === currentYear} // 🇫🇷 Empêcher le clic pour les jours passés
                      // 🇬🇧 Prevent clicking for past days
                      style={[
                        day === currentDay && currentMonth === iscurrentMonth && selectedDate.year === currentYear
                          ? styles.dayContainerToday
                          : styles.dayContainer,
                        {backgroundColor: selectedDate.day === day && currentMonth === selectedDate.month ? '#59C09B' : 'white'},
                      ]}>
                      <Text
                        style={{
                          color:
                            selectedDate.day === Number(day) && currentMonth === selectedDate.month
                              ? 'white'
                              : Number(day) < currentDay && currentMonth === iscurrentMonth && selectedDate.year === currentYear
                              ? 'lightgrey'
                              : 'black',
                        }}>
                        {day !== '' ? day : ''}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              ) : (
                // 🇫🇷 S'il n'est pas possible d'assigner le jour d'aujourd'hui à la date
                // 🇬🇧 If it is not possible to assign today's day to the date
                <View style={{flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between', width: '100%'}}>
                  {daysToDisplay.map((day, index) => (
                    <TouchableOpacity
                      key={index}
                      onPress={() => handleDateChange('day', day.toString())}
                      disabled={Number(day) < currentDay + 1 && currentMonth === iscurrentMonth && selectedDate.year === currentYear} // 🇫🇷 Empêcher le clic pour les jours passés
                      // 🇬🇧 Prevent click for passed days
                      style={[
                        day === currentDay && currentMonth === iscurrentMonth && selectedDate.year === currentYear
                          ? styles.dayContainerToday
                          : styles.dayContainer,
                        {backgroundColor: selectedDate.day === day && currentMonth === selectedDate.month ? '#59C09B' : 'white'},
                      ]}>
                      <Text
                        style={{
                          color:
                            selectedDate.day === Number(day) && currentMonth === selectedDate.month
                              ? 'white'
                              : Number(day) < currentDay + 1 && currentMonth === iscurrentMonth && selectedDate.year === currentYear
                              ? 'lightgrey'
                              : 'black',
                        }}>
                        {day !== '' ? day : ''}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
            <View style={styles.separator} />
            {/* 🇫🇷 Boutons dans la modal */}
            {/* 🇬🇧 Buttons in the modal */}
            <View style={styles.buttonBottomContainer}>
              <TouchableOpacity style={styles.buttonBottomContent} onPress={() => setModalVisible(false)}>
                <Text style={{color: 'black'}}>{translations.JsonPickerDate.JsonCancel}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.buttonBottomContent} onPress={handleConfirmDate}>
                <Text style={{color: 'black'}}>{translations.JsonPickerDate.JsonConfirm}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      {isHourShown && timeModalVisible && (
        <TimePicker
          isVisible={timeModalVisible}
          onTimeSelected={handleTimeSelected}
          // 🇫🇷 Si la fonction onCloseProp est entrée en prop, alors on l'utilise, sinon on utilise closeTimePicker défini dans le composant
          // 🇬🇧 If the onCloseProp function is entered as a prop, then we use it, otherwise we use the closeTimePicker defined in the component
          onClose={onCloseProp ? onCloseProp : closeTimePicker}
        />
      )}
    </View>
  );
};

export default DatePickerModal;
