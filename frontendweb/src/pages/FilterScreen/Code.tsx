// 🇬🇧 Main filter screen component for activity search
// 🇫🇷 Composant principal de l'écran de filtre pour la recherche d'activités

// 🇬🇧 Import React and necessary hooks
// 🇫🇷 Import de React et des hooks nécessaires
import React from 'react';
import { useState ,useRef} from 'react';
import { View, Text, Pressable,ScrollView, TextInput, TouchableWithoutFeedback } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomCheckBox from '../../components/ButtonSection/ActivityFiltersCheckboxButton/Code';
import { Picker } from '@react-native-picker/picker';
import SliderComponent from '../../components/GeneralSection/Slider/SliderComponent';
import BottomWhiteNavigator from '../../navigation/BottomNavigator/BottomWhiteNavigator/Code';

// 🇬🇧 Custom components
// 🇫🇷 Composants personnalisés
import DatePickerModal from '../../components/PickerSection/DatePicker/Code';
import SwitchBtn from '../../components/ButtonSection/SwitchButton/Code';

// 🇬🇧 SVG Icons
// 🇫🇷 Icônes SVG
import MaleSign from '../../../../frontendmobile/src/assets/Vectors/Profiles/MaleSign.svg';
import FemaleSign from '../../../../frontendmobile/src/assets/Vectors/Profiles/FemaleSign.svg';
import City from '../../../../frontendmobile/src/assets/Vectors/Profiles/City.svg';
import { useSelector } from "react-redux";
import { RootState } from "../../redux/Store";

import StylesWeb from "./Styles/Web";

import UnavailableFeatureModal from '../../components/ModalPopUpModule/ModalSection/UnavailableFeatureModal/Code';

const getStyles = () => {
  return StylesWeb;
};
const styles = getStyles();

// 🇬🇧 Main FilterScreen component
// 🇫🇷 Composant principal FilterScreen
const FilterScreen = () => {
  // 🇬🇧 Navigation hook
  // 🇫🇷 Hook de navigation
  const navigation = useNavigation();
  const {translations}=useSelector((state: RootState)=>state.language);
  
  // 🇬🇧 State declarations
  // 🇫🇷 Déclarations des états
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState('ready');
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [_theme, setTheme] = useState('');
  const [city, setCity] = useState('');
  const [radius, setRadius] = useState<number | number[]>(50);

  // 🇬🇧 Gender filters state
  // 🇫🇷 État des filtres de genre
  const [genderFilters, setGenderFilters] = useState({
    girlsOnly: false,
    guysOnly: false,
    fiftyFifty: false,
    peopleMet: false,
  });
  
  // 🇬🇧 Activity type state
  // 🇫🇷 État du type d'activité
  const [typeActivity, setTypeActivity] = useState({
    inPerson: false,
    online: false,
  });
  
  // 🇬🇧 Other filter states
  // 🇫🇷 Autres états de filtre
  const [age, setAge] = useState<number | number[]>(25);
  const [parity, setParity] = useState<number | number[]>(50);
  const [freeActivities, setFreeActivities] = useState(false);
  const [paidActivities, setPaidActivities] = useState(false);
  const [eventType, setEventType] = useState<'past' | 'next'>('next');
  const conditionNeedRef = useRef<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  // 🇬🇧 Function to apply filters after validation
  // 🇫🇷 Fonction pour appliquer les filtres après validation
  const handleApplyFilter = () => {
    if (validateFilters()) {
      setModalVisible(true);
    }
  };

  // 🇬🇧 Toggle function for gender filters
  // 🇫🇷 Fonction bascule pour les filtres de genre
  const toggleGenderFilter = (key: keyof typeof genderFilters) => {
    setGenderFilters((prev) => {
      const newFilters = { ...prev, [key]: !prev[key] };
      conditionNeedRef.current = Object.values(newFilters).some((value) => value);
      return newFilters;
    });
  };

  // 🇬🇧 Toggle function for activity types
  // 🇫🇷 Fonction bascule pour les types d'activité
  const toggleTypeActivity = (key: keyof typeof typeActivity) => {
    setTypeActivity((prev) => {
      const newActivity = { ...prev, [key]: !prev[key] };
      conditionNeedRef.current = Object.values(newActivity).some((value) => value);
      return newActivity;
    });
  };

  // 🇬🇧 Function to show error message in header
  // 🇫🇷 Fonction pour afficher un message d'erreur dans l'en-tête
  const showErrorInHeader = (errorMessage: string) => {
    navigation.setOptions({
      headerTitle: () => (
        <Text
          style={{
            fontSize: 20,
            color: 'white',
            fontWeight: 'bold',
            flexWrap: 'wrap',
            textAlign: 'center',
          }}
        >
          {errorMessage}
        </Text>
      ),
      headerStyle: { backgroundColor: 'red' },
      headerLeft: () => null,
    });
  };

  // 🇬🇧 Function to reset header to default state
  // 🇫🇷 Fonction pour réinitialiser l'en-tête à son état par défaut
  const resetHeader = () => {
    navigation.setOptions({
      headerTitle: 'Filters',
      headerStyle: { backgroundColor: '#59C09B' },
      headerLeft: undefined,
    });
    setIsError(false);
  };

  // 🇬🇧 Function to reset all filters
  // 🇫🇷 Fonction pour réinitialiser tous les filtres
  const handleReset = () => {
    setStartDate(null);
    setEndDate(null);
    setRadius(50);
    setTheme('');
    setCity('');
    setSelectedTheme('ready');
    setGenderFilters({ girlsOnly: false, guysOnly: false, fiftyFifty: false, peopleMet: false });
    setTypeActivity({ inPerson: false, online: false });
    setAge(25);
    setParity(50);
    setFreeActivities(false);
    setPaidActivities(false);
    setEventType('next');
    conditionNeedRef.current = false;
    resetHeader()
  };

  // 🇬🇧 Function to validate filters before applying
  // 🇫🇷 Fonction pour valider les filtres avant application
  const validateFilters = () => {
    const isGenderFilterSelected = Object.values(genderFilters).some((value) => value);
    const isTypeActivitySelected = Object.values(typeActivity).some((value) => value);
    const isCostFilterSelected = freeActivities || paidActivities;

    if (!isGenderFilterSelected && !isTypeActivitySelected && !isCostFilterSelected) {
      setIsError(true);
      conditionNeedRef.current = false;
      showErrorInHeader('Il faut remplir ce formulaire pour appliquer le filtre');
      return false;
    }

    setIsError(false);
    conditionNeedRef.current = true;
    return true;
  };

  // 🇬🇧 Main component render
  // 🇫🇷 Rendu principal du composant
  return (
    <TouchableWithoutFeedback onPress={resetHeader} disabled={!isError}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* <Text style={styles.title}>See the activities</Text> */}
        <Text style={styles.title}>{translations.JsonFilterScreen.JsonSeeTheActivities}</Text>
        
        

         {/* 🇬🇧 Date range selection */}
         {/* 🇫🇷 Sélection de plage de dates */}
        <View style={styles.dateContainer}>
          {/* <Text style={styles.label}>
          Beetween
          </Text> */}
          <Text style={styles.label}> 
          {translations.JsonFilterScreen.JsonBeetween}
          </Text>
            <View style={styles.dateWrapper}>
                <DatePickerModal
                  defaultDate={startDate || undefined}
                  onDateChange={setStartDate}
                  isHourShown={true}
                />
            </View>
        </View>

        <View style={styles.dateContainer}>
          {/* <Text style={styles.label}>
          and
          </Text> */}
          <Text style={styles.label}>
          {translations.JsonFilterScreen.JsonAnd}
          </Text>
            <View style={styles.dateWrapper}>
              <DatePickerModal
                defaultDate={endDate || undefined}
                onDateChange={setEndDate}
                isHourShown={true}
              />
            </View>
        </View>

         {/* 🇬🇧 Radius selection */}
         {/* 🇫🇷 Sélection du rayon */}
         {/* <Text style={styles.title1}>Activities around me Radius (miles)</Text> */}
         <Text style={styles.title1}>{translations.JsonFilterScreen.JsonRadiusAroundMe}</Text>

         <View>
          <SliderComponent min={1} max={100} sliderValue={radius} setSliderValue={(value) => {
              setRadius(value);
              conditionNeedRef.current = JSON.stringify(value) !== JSON.stringify(50);
            }} />
        </View>

        {/* 🇬🇧 Theme selection */}
        {/* 🇫🇷 Sélection du thème */}
        {/* <Text style={styles.title1}>Select theme</Text> */}
        <Text style={styles.title1}>{translations.JsonFilterScreen.JsonSelectTheme}</Text>
        <View style={styles.inputField}>
        <Picker
          selectedValue={selectedTheme}
          onValueChange={(itemValue) => {
            setSelectedTheme(itemValue);
            conditionNeedRef.current = itemValue !== 'ready';
          }}
          style={[styles.picker, styles.noOutline]}
          dropdownIconColor="#000"
        >
          <Picker.Item label="Ready for everything" value="ready" />
        </Picker>
      </View>

      {/* 🇬🇧 City input */}
      {/* 🇫🇷 Saisie de la ville */}
      {/* <Text style={styles.title1}>City</Text> */}
      <Text style={styles.title1}>{translations.JsonFilterScreen.JsonCity}</Text>
        <View style={styles.cityContainer}>
        <City width={20} height={20} style={{ marginRight: 8 }} />
          <TextInput
            value={city}
            onChangeText={(text) => {
              setCity(text);
              conditionNeedRef.current = text.trim() !== '';
            }}
            placeholder="Enter city"
            style={[styles.picker, styles.noOutline]}
            placeholderTextColor="#aaa"
          />
        </View>

        {/* 🇬🇧 Activity specifications */}
        {/* 🇫🇷 Spécifications des activités */}
        {/* <Text style={styles.title1}>Activities with specifications</Text> */}
        <Text style={styles.title1}>{translations.JsonFilterScreen.JsonActivitySpecifications}</Text>

        <View style={styles.checkboxGroup}>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <View style={[styles.checkboxContainer, { flex: 1, flexDirection: 'row', alignItems: 'center' }]}> 
              <CustomCheckBox
                value={genderFilters.girlsOnly}
                onValueChange={() => toggleGenderFilter('girlsOnly')}
              />
              {/* <Text style={styles.checkboxText}>Girls only</Text> */}
              <Text style={styles.checkboxText}>{translations.JsonFilterScreen.JsonGirlsOnly}</Text>
            </View>
            <View style={[styles.checkboxContainer, { flex: 1, flexDirection: 'row', alignItems: 'center' }]}> 
              <CustomCheckBox
                value={genderFilters.guysOnly}
                onValueChange={() => toggleGenderFilter('guysOnly')}
              />
              {/* <Text style={styles.checkboxText}>Guys only</Text> */}
              <Text style={styles.checkboxText}>{translations.JsonFilterScreen.JsonGuysOnly}</Text>
            </View>
          </View>

          <View style={[styles.checkboxContainer, { flexDirection: 'row', alignItems: 'center' }]}> 
            <CustomCheckBox
              value={genderFilters.fiftyFifty}
              onValueChange={() => toggleGenderFilter('fiftyFifty')}
            />
            {/* <Text style={[styles.checkboxText, { flexShrink: 1 }]}>50% Guys 50% girls required</Text> */}
            <Text style={[styles.checkboxText, { flexShrink: 1 }]}>{translations.JsonFilterScreen.Json50Guys50Girls}</Text>
          </View>

          <View style={[styles.checkboxContainer, { flexDirection: 'row', alignItems: 'center' }]}> 
            <CustomCheckBox
              value={genderFilters.peopleMet}
              onValueChange={() => toggleGenderFilter('peopleMet')}
            />
            {/* <Text style={styles.checkboxText}>With people I already met</Text> */}
            <Text style={styles.checkboxText}>{translations.JsonFilterScreen.JsonWithPeopleIAlreadyMet}</Text>
          </View>
        </View>

         {/* 🇬🇧 Activity type selection */}
         {/* 🇫🇷 Sélection du type d'activité */}
         {/* <Text style={styles.title1}>By type of activity</Text> */}
         <Text style={styles.title1}>{translations.JsonFilterScreen.JsonByTypeOfActivity}</Text>
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
          <View style={[styles.checkboxContainer, { flex: 1, flexDirection: 'row', alignItems: 'center' }]}> 
            <CustomCheckBox
              value={typeActivity.inPerson}
              onValueChange={() => toggleTypeActivity('inPerson')}
            />
            <Text style={styles.checkboxText}>{translations.JsonFilterScreen.JsonInPerson}</Text>  
          </View>
          <View style={[styles.checkboxContainer, { flex: 1, flexDirection: 'row', alignItems: 'center' }]}> 
            <CustomCheckBox
              value={typeActivity.online}
              onValueChange={() => toggleTypeActivity('online')}
            />
            {/* <Text style={styles.checkboxText}>Online</Text> */}
            <Text style={styles.checkboxText}>{translations.JsonFilterScreen.JsonOnline}</Text>
          </View>
        </View>

        {/* 🇬🇧 Age range selection */}
        {/* 🇫🇷 Sélection de la plage d'âge */}
      {/* <Text style={styles.title1}>Age</Text> */}
      <Text style={styles.title1}>{translations.JsonFilterScreen.JsonAge}</Text>

      <View>
        <SliderComponent min={18} max={99} sliderValue={age} setSliderValue={(value) => {
              setAge(value);
              conditionNeedRef.current = JSON.stringify(value) !== JSON.stringify(25);
            }} />
      </View>

      {/* 🇬🇧 Gender parity selection */}
      {/* 🇫🇷 Sélection de la parité de genre */}
      {/* <Text style={styles.title1}>Manage Parity</Text> */}
      <Text style={styles.title1}>{translations.JsonFilterScreen.JsonManageParity}</Text>
        <View>
            <View style={{ flex:1, flexDirection: 'row', justifyContent: 'space-between'}}>
                <MaleSign width={20} height={20}/>
                <FemaleSign width={20} height={20} />
            </View>
            <View style={{ width: '100%'}}>
                <SliderComponent min={0} max={100} sliderValue={parity} setSliderValue={(value) => {
                    setParity(value);
                    conditionNeedRef.current = JSON.stringify(value) !== JSON.stringify(50);
                  }} />
            </View>
        </View>
        
         {/* 🇬🇧 Activity cost toggles */}
         {/* 🇫🇷 Bascules de coût d'activité */}
         <View style={styles.toggleRowSpaced}>
          {/* <Text style={styles.toggleLabel}>Free activities</Text> */}
          <Text style={styles.toggleLabel}>{translations.JsonFilterScreen.JsonFreeActivities}</Text>
          <SwitchBtn state={freeActivities} setState={(state) => {
              setFreeActivities(state);
              conditionNeedRef.current = state;
            }} />
        </View>

        <View style={styles.toggleRow}>
          {/* <Text style={styles.toggleLabel}>Paid activities</Text> */}
          <Text style={styles.toggleLabel}>{translations.JsonFilterScreen.JsonPaidActivities}</Text>
          <SwitchBtn state={paidActivities} setState={(state) => {
              setPaidActivities(state);
              conditionNeedRef.current = state;
            }} />
        </View>

         {/* 🇬🇧 Event type filter */}
         {/* 🇫🇷 Filtre de type d'événement */}
         <View style={styles.questionContainer}>
          <Pressable
            style={[styles.leftButton, eventType === 'past' && styles.activeQuestion]}
            onPress={() => {
              setEventType('past');
              conditionNeedRef.current = true;
            }}>
            <Text style={styles.textQuestion}>{translations.JsonFilterScreen.JsonPastEvent}</Text> 
          </Pressable>
          <Pressable
            style={[styles.rightButton, eventType === 'next' && styles.activeQuestion]}
            onPress={() => {
              setEventType('next');
              conditionNeedRef.current = false;
            }}>
            <Text style={styles.textQuestion}>{translations.JsonFilterScreen.JsonNextEvent}</Text> 
          </Pressable>
        </View>

        {/* 🇬🇧 Modal for unavailable feature */}
        {/* 🇫🇷 Modal pour fonctionnalité indisponible */}
        <UnavailableFeatureModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
        />

        {/* 🇬🇧 Bottom navigation with reset and apply buttons */}
        {/* 🇫🇷 Navigation inférieure avec boutons de réinitialisation et d'application */}
        <BottomWhiteNavigator
          items={[
            { label: 'Reset', onPress: handleReset },
            { label: 'Apply Filter', onPress: handleApplyFilter, disabled: !conditionNeedRef.current },
          ]}
        />

      </ScrollView>
    </TouchableWithoutFeedback>
  );
};

export default FilterScreen;