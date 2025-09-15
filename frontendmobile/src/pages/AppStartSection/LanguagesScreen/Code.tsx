// 🇫🇷 Selectionner le language de l'application (FrameFigma002)
// 🇬🇧 Select the application language (FrameFigma002)
import React, {useEffect, useState } from 'react';
import {FlatList, Platform, Text, TextInput, TouchableOpacity, View, Dimensions } from 'react-native';


import AsyncStorage from '@react-native-async-storage/async-storage';
import {NavigationProp, ParamListBase, useNavigation } from '@react-navigation/native';
import countriesListCircleFlags from '../../../components/GeneralSection/LanguagesFlags/LanguagesFlags';
import Vectors from '../../../constants/Vectors';

import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../../redux/Store';
import LanguageSlice from '../../../redux/Features/Language/LanguagesSlice';
import { nanoid } from '@reduxjs/toolkit';

//🇬🇧 Conditionally loads styles based on the platform (Ios or Android)
//🇫🇷 Conditionnellement charge les styles en fonction de la plateforme (Ios ou Android)

import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";

const getStyles = () => {
  return Platform.OS === 'ios' ? StylesIos : StylesAndroid;
};

const styles = getStyles();

type Item = {
    bigram: string;
    language: string;
    FlagComponent: React.ComponentType<{ width: string | number, height: string | number }>;
};

const LanguagesScreen = () => {
  const {translations}=useSelector((state: RootState)=>state.language);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState(countriesListCircleFlags);
  const navigation: NavigationProp<ParamListBase> = useNavigation();
  const dispatch=useDispatch();
  const [isFocused, setIsFocused] = useState(false);

  const [numColumns, setNumColumns] = useState(3);
   // Récupération des dimensions de l'écran
  const { width } = Dimensions.get('window');

  const updateLayout = () => {
    const newWidth = Dimensions.get('window').width;
    if (newWidth > 1024) {
      setNumColumns(9); // 9 colonnes pour grand écran
     
    } else if (newWidth > 768) {
      setNumColumns(6); // 6 colonnes pour tablette
    
    } else {
      setNumColumns(3); // 3 colonnes pour mobile

    }
  };

   useEffect(() => {
      updateLayout();

      const subscription = Dimensions.addEventListener('change', updateLayout);
      return () => subscription.remove();
    }, []);
  

  const sizeIcon = Math.max(Math.min(width / numColumns * 0.5, 100), 40);

  const handleLanguageSelect = async (bigram: string, language: string) => {
    try {
      await AsyncStorage.setItem('selectedLanguage', bigram);
      await AsyncStorage.setItem('selectedLanguageName', language);                                                                                                                                                                                                       
      dispatch(LanguageSlice.actions.changeLanguage({id: nanoid(), value: bigram}))
      navigation.navigate('Email'); 
    } catch (e) {
      console.error('Erreur lors de la sauvegarde de la langue', e);
    }
  };

  useEffect(() => {
    const filtered = countriesListCircleFlags.filter(item => item.language.toLowerCase().includes(searchQuery.toLowerCase()));
    setFilteredData(filtered);
  }, [searchQuery]);

  const renderItem = ({item}: {item:Item}) => (
    <TouchableOpacity onPress={() => handleLanguageSelect(item.bigram, item.language)} style={styles.itemContainer}>
      <item.FlagComponent width={sizeIcon} height={sizeIcon}/>  
      {/*Calcul de la taille des drapeaux en fonction de l'écran */}
      <Text style={styles.languageText}>{item.language}</Text>
    </TouchableOpacity>
  );

  //🇬🇧 Overall rendering of the component, with a title, a search field, and a FlatList to display the languages
  //🇫🇷 Rendu global du composant, avec un titre, un champ de recherche, et une FlatList pour afficher les langue
  return (
    <View style={{flex:1}}> 
      {numColumns === 9 ? (
        <View style={[styles.container,{width: '100%', height: '100%', opacity:0.95}]}>
          <View style={styles.overlay} />
          <View>
            <Text style={styles.title}>{translations.JsonHomeScreen.JsonSelectLanguage}</Text>
          </View>
          <View style={styles.searchInput}>
            <View style={styles.GeneralBlackAndWhiteLoop}>
              <Vectors.GeneralBlackAndWhiteLoop />
            </View>
            <TextInput
                  placeholder={translations.JsonHomeScreen.JsonSelectLanguage}
                  onChangeText={setSearchQuery}
                  value={searchQuery}
                  style={[isFocused && styles.focusedInput2]}
                  placeholderTextColor="#ADADAD"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
          />
          </View>
          <FlatList
            data={filteredData}
            renderItem={renderItem}
            keyExtractor={(_item, index) => 'key' + index}
            numColumns={numColumns} // Nombre de colonnes réactif
            key={`flatlist-${numColumns}-${width}`} // Clé dynamique pour forcer le re-rendu
            contentContainerStyle={styles.listContentContainer}
            columnWrapperStyle={styles.columnWrapper}
            showsVerticalScrollIndicator={false}
            style={styles.flatList}
          />
        </View>
      ) : (
        <View style={[styles.container,{backgroundColor:'#2C2C46'}]}>
          <View>
            <Text style={styles.title}>{translations.JsonHomeScreen.JsonSelectLanguage}</Text>
          </View>
          <View style={styles.searchInput}>
            <View style={styles.GeneralBlackAndWhiteLoop}>
              <Vectors.GeneralBlackAndWhiteLoop />
            </View>
            <TextInput
              placeholder={translations.JsonHomeScreen.JsonSelectLanguage}
              onChangeText={setSearchQuery}
              value={searchQuery}
              style={[isFocused && styles.focusedInput2]}
              placeholderTextColor="#ADADAD"
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
            />
          </View>
          <FlatList
            data={filteredData}
            renderItem={renderItem}
            keyExtractor={(_item, index) => 'key' + index}
            numColumns={numColumns} // Nombre de colonnes réactif
            key={`flatlist-${numColumns}-${width}`} // Clé dynamique pour forcer le re-rendu
            contentContainerStyle={styles.listContentContainer}
            columnWrapperStyle={styles.columnWrapper}
            showsVerticalScrollIndicator={false}
            style={styles.flatList}
          />
        </View>
      )
    }
      </View>
  );
};

export default LanguagesScreen;