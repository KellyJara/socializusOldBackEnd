//(FrameFigma041) (FrameFigma031,FrameFigma032A,FrameFigma035A)
import React, {useState, useEffect} from 'react';
import {View, Platform, ScrollView, Text} from 'react-native';
import Vectors from '../../../constants/Vectors';
import {GOOGLE_MAPS_API_KEY} from '@env';
import TextInputCustomComponent from '../../GeneralSection/TextInputCustom/Code';
// Import Contexts
import {hostname} from '../../../../hostName/hostName';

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



//Definition du type des props
interface AddressAutoPickerActivitesProps{
  onAddressSelect:(_adress:string, _latitude:number, _longitude:number, _postalCode?:string)=>void, selectedAddress:string, setSelectedAddress:(_adress:string)=>void, placeholder?:string, addressType:string
}
const AddressAutoPickerActivites = ({onAddressSelect, selectedAddress, setSelectedAddress, placeholder, addressType}:AddressAutoPickerActivitesProps) => {
  const [addressSelected, setAddressSelected] = useState(false);
  const [query, setQuery] = useState(selectedAddress || '');
  const [suggestions, setSuggestions] = useState([]);

  interface AddressComponent {
    types: string[];
    long_name: string;
  }

  useEffect(() => {
    const fetchAddresses = async () => {
      if (query.length > 1 && !addressSelected) {
        try {
          const apiUrl =
            Platform.OS === 'web'
              ? `${hostname}/api/places/autocomplete?input=${encodeURIComponent(query)}`
              : `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(
                  query,
                )}&key=${GOOGLE_MAPS_API_KEY}&language=en`;

          const response = await fetch(apiUrl);
          const data = await response.json();
          if (response.ok && !addressSelected) {
            setSuggestions(data.predictions);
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

  const handleSuggestionSelect = async (selectedSuggestion:{place_id: string;description: string;}) => {
    const detailsUrl =
      Platform.OS === 'web'
        ? `${hostname}/api/places/details?placeid=${selectedSuggestion.place_id}`
        : `https://maps.googleapis.com/maps/api/place/details/json?placeid=${selectedSuggestion.place_id}&key=${GOOGLE_MAPS_API_KEY}&language=en`;

    try {
      const detailsResponse = await fetch(detailsUrl);
      const detailsData = await detailsResponse.json();

      if (detailsResponse.ok) {
        const {lat, lng} = detailsData.result.geometry.location;

        // Fetch the postal code using the Geocoding API
        const geocodeUrl = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_MAPS_API_KEY}`;
        const geocodeResponse = await fetch(geocodeUrl);
        const geocodeData = await geocodeResponse.json();
        console.log('geocodeData', geocodeData);

        if (geocodeResponse.ok && geocodeData.results.length > 0) {
          const addressComponents = geocodeData.results[0].address_components;
          const postalCodeComponent = addressComponents.find((component: AddressComponent) => component.types.includes('postal_code'));
          const postalCode = postalCodeComponent ? postalCodeComponent.long_name : '';
          setQuery(selectedSuggestion.description);
          setAddressSelected(true);
          setSelectedAddress(selectedSuggestion.description);
          onAddressSelect(selectedSuggestion.description, lat, lng, postalCode);
          // setCurrentActivity({
          //   ...currentActivity,
          //   address: selectedSuggestion.description,
          //   latitude: lat,
          //   longitude: lng,
          //   postalCode,
          // });
          setSuggestions([]);
        } else {
          console.error('No postal code found for the selected place');
        }
      } else {
        console.error('Failed to fetch place details');
      }
    } catch (error) {
      console.error('Failed to fetch place details:', error);
    }
  };

  const handleTextChange = (text:string) => {
    setQuery(text);
    setSelectedAddress('');
    setAddressSelected(false);
  };

  return (
    <View>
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
          {suggestions.map((suggestion:{place_id: string;description: string;}, index) => (
            <Text key={index} onPress={() => handleSuggestionSelect(suggestion)} style={styles.suggestion}>
              {suggestion.description}
            </Text>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

export default AddressAutoPickerActivites;
