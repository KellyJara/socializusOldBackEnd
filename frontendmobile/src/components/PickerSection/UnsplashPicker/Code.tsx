  //FR Un modal permettant de rechercher et de choisir des images à partir de l'API Unsplash (FrameFigma037C)
//EN A modal allowing to search and choose images from the Unsplash API." (FrameFigma037C)

import React, { useState, useEffect, useCallback } from 'react';
import { View, Modal, Text, Pressable, FlatList, Image, TextInput, ActivityIndicator, Platform } from 'react-native';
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


const unsplashKey = 'V5naPaTjx6P1z10fh5gW_9hRvp1hxrlodqeBz0u1V-Q';

interface UnsplashImage {
  id: string;
  urls: {
    small: string;
    full: string;
  };
}

interface UnsplashPickerProps {
  modalVisible: boolean;
  setModalVisible: (_visible: boolean) => void;
  onImageSelected: (_imageUrl: string) => void;
  searchTermInitial?: string;
}

const UnsplashPicker: React.FC<UnsplashPickerProps> = ({ modalVisible, setModalVisible, onImageSelected, searchTermInitial }) => {
  const { translations } = useSelector((state: RootState)=>state.language);
  const [searchTerm, setSearchTerm] = useState<string>(searchTermInitial || '');
  const [images, setImages] = useState<UnsplashImage[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const searchUnsplash = useCallback(async (searchQuery: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://api.unsplash.com/search/photos?query=${searchQuery}&per_page=30&client_id=${unsplashKey}`);
      const data = await response.json();
      setImages(data.results);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch images');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (searchTermInitial && searchTerm === '') {
      setSearchTerm(searchTermInitial);
      searchUnsplash(searchTermInitial);
    } else if (searchTerm) {
      const timeoutId = setTimeout(() => {
        searchUnsplash(searchTerm);
      }, 500); // Debounce input by 500ms
      return () => clearTimeout(timeoutId);
    }
  }, [searchTerm, searchTermInitial, searchUnsplash]);

  const pickImage = (image: UnsplashImage) => {
    onImageSelected(image.urls.small);
    setModalVisible(false);
  };

  return (
    <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
      <View style={styles.modalContainer}>
        <View style={styles.modalView}>
          <View style={styles.close}>
            <Pressable style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text>X</Text>
            </Pressable>
          </View>
          <View>
            <View>
              <Text>{translations.JsonActivityPages.JsonCreateActivityImageModal.JsonFindImageChoice}</Text>
            </View>
            <View>
              <Text>{translations.JsonActivityPages.JsonCreateActivityImageModal.JsonUnsplashFindThePerfectImageMessage}</Text>
            </View>
            <View>
              <Text>{translations.JsonActivityPages.JsonCreateActivityImageModal.JsonUnsplashGoBackMessage}</Text>
            </View>
          </View>
          <TextInput
            style={styles.searchInput}
            placeholder={translations.JsonActivityPages.JsonCreateActivityImageModal.JsonResearchImagePlaceholder}
            value={searchTerm}
            onChangeText={setSearchTerm}
          />
          {loading && <ActivityIndicator size="large" color="#0000ff" />}
          {error && <Text>{error}</Text>}
          <FlatList
            data={images}
            keyExtractor={item => item.id}
            numColumns={3}
            renderItem={({ item }) => (
              <Pressable onPress={() => pickImage(item)}>
                <Image source={{ uri: item.urls.small }} style={styles.image} />
              </Pressable>
            )}
          />
        </View>
      </View>
    </Modal>
  );
};

export default UnsplashPicker;
