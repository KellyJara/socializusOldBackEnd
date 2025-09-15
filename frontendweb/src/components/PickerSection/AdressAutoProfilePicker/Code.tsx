// FR sélectionner une adresse automatiquement à partir de suggestions (FrameFigma041,FrameFigma031,FrameFigma032A,FrameFigma035A)
// EN Automatically select an address from suggestions (FrameFigma041,FrameFigma031,FrameFigma032A,FrameFigma035A)

import React, { useState, useEffect } from 'react';
import { View, ScrollView, Text, TouchableOpacity, useWindowDimensions} from 'react-native';
import Vectors from '../../../constants/Vectors';
import TextInputCustomComponent from '../../GeneralSection/TextInputCustom/Code';
import { GoogleMapsApiServices } from '../../../services/googleMapsApi/GoogleMapsApiServices';

// Import Styles
import StyleDesktop from './Styles/StyleDesktop'; 
import StyleMobile from './Styles/StyleMobile';

interface Suggestion {
  description: string;
  place_id: string;
}

interface AddressAutoPickerProps {
  onAddressSelect?: (_address: string, _latitude: number, _longitude: number) => void;
  selectedAddress?: string;
  setSelectedAddress?: (_address: string) => void;
  placeholder?: string;
  addressType?: 'activity' | 'default';
}

const AddressAutoPicker = ({
  onAddressSelect,
  selectedAddress = '',
  setSelectedAddress = () => null,
  placeholder = '',
  addressType = 'default',
}: AddressAutoPickerProps) => {
  const [addressSelected, setAddressSelected] = useState(false);
  const [query, setQuery] = useState(selectedAddress || '');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [hasUserEdited, setHasUserEdited] = useState(false);
  const {width} = useWindowDimensions();
  const isMobile = width <= 768;
  
    const styles = isMobile ? StyleMobile : StyleDesktop;


  useEffect(() => {
    const fetchAddresses = async () => {
      if (query.length > 1 && !addressSelected  && hasUserEdited) {
        try {
          const response = await GoogleMapsApiServices.getGoogleMapsAddressSuggestion(encodeURIComponent(query));
          if (response) {
            console.log('Suggestions fetched:', response);
            setSuggestions(response);
          } else {
            setSuggestions([]);
          }
        } catch (error) {
          console.error('Failed to fetch address suggestions:', error);
          setSuggestions([]);
        }
      } else {
        setSuggestions([]);
      }
    };

    fetchAddresses();
  }, [query, addressSelected]);

  const handleSuggestionSelect = (selectedSuggestion: Suggestion) => {
    console.log('Selected suggestion:', selectedSuggestion);

    // Mettre à jour l'état
    setQuery(selectedSuggestion.description); // Met à jour l'input avec la suggestion sélectionnée
    setAddressSelected(true);
    setSelectedAddress(selectedSuggestion.description); // Met à jour l'état dans le composant parent
    if (onAddressSelect) {
      onAddressSelect(selectedSuggestion.description, 0, 0);
    }
 // Remplacez `0, 0` par les coordonnées si disponibles
    setSuggestions([]); // Masque les suggestions après la sélection
  };

  const handleTextChange = (text: string) => {
    setHasUserEdited(true);
    const querryTrimmed=text.replace(/^ +/, '');    // 🇫🇷: évite un espace avant  l'adresse   🇬🇧: Avoid Space before and after the adresse
    setQuery(querryTrimmed); // Met à jour la requête
    setSelectedAddress(''); // Réinitialise l'adresse sélectionnée
    setAddressSelected(false); // Réinitialise l'état de sélection
  };

  return (
    <View style={styles.container}>
      <TextInputCustomComponent
        Icon={Vectors.ProfilesCity}    
        placeholderText={placeholder}
        handleTextChange={handleTextChange}
        value={query} 
        isPlaceHolderTextAlignCenter={false}
        multiline={addressType === 'activity'}
        numberOfLines={addressType === 'activity' ? 2 : 1}
      />
      {query.length > 0 && suggestions.length > 0 && !addressSelected && (
        <ScrollView style={styles.suggestionsContainer}>
          {suggestions.map((suggestion, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => handleSuggestionSelect(suggestion)} 
            >
              <Text>{suggestion.description}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

export default AddressAutoPicker;