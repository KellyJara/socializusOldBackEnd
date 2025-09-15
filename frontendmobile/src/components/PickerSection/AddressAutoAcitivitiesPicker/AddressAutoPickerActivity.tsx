//(FrameFigma041) (FrameFigma031,FrameFigma032A,FrameFigma035A)
import React, { useState, useEffect } from 'react';
import { View, Platform, ScrollView, Text } from 'react-native';
import { GoogleMapsAddressComponent } from '../../../types/GoogleApi/MapsApi/GoogleMapApiTypes';

// Import Components
import TextInputCustomComponent from '../../GeneralSection/TextInputCustom/Code';

// import services

import { GoogleMapsApiServices } from '../../../services/googleMapsApi/GoogleMapsApiServices';

//import types
import { AddressAutoPickerActivityProps, GoogleMapsSuggestion } from '../../../types/Activity/LocationsTypes';

//inport Vectors (icons)
import Vectors from '../../../constants/Vectors';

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



const AddressAutoPickerActivity = ({
    placeholder,
    query, setQuery,
    selectedButtonRef,
    address, setAddress, // Utilisez `address` et `setAddress` directement
    googleUrl, setGoogleUrl,
    setIsGoogleUrlResponseOnError,
    handleAddressChange,
    handleGoogleUrlChange,
    setCoords,
    isNewAddress, setIsNewAddress,
    myPositionRef,
    myPositionGoogleUrl,
    cb, validateGoogleUrl,
    setConditionNeed,
    errorContent, setError,
    setPostalCode,
    onPlaceSelected,
}: AddressAutoPickerActivityProps) => {
    const [suggestions, setSuggestions] = useState<GoogleMapsSuggestion[]>([]);
    

    const fetchAddress = async () => {
        if (!!query && !!isNewAddress) {
            try {
                const response = await GoogleMapsApiServices.getGoogleMapsAddressSuggestion(encodeURIComponent(query as string));
                if (response) {
                    //console.log("the response of the suggestions", response);
                    setSuggestions(response);
                } else {
                    setSuggestions([]);
                }
            } catch (error) {
                console.log('Failed to fetch address suggestions:', error);
                setSuggestions([]);
            }
        } else {
            setSuggestions([]);
        }
    };

    useEffect(() => {
        const queryLength = query ? query.toString().length : 0;
        if (!!googleUrl && !isNewAddress && validateGoogleUrl(googleUrl) === true) {
            setMapsToDisplayByGoogleUrl(googleUrl.url as string);
        } else {
            if (queryLength > 0) {
                fetchAddress();
            } else {
                setSuggestions([]);
                return;
            }
        }
    }, [query, googleUrl]);

    const setMapsToDisplayBySuggestionselect = async (selectedSuggestion: { place_id: string; description: string }) => {
        setIsNewAddress(false);
        setSuggestions([]);
        try {
            const response = await GoogleMapsApiServices.setGoogleMapsAddress(selectedSuggestion.place_id);
    
            if (response) {
                const { formatted_address, geometry, address_components, url } = response;
    
                setQuery('');
                if (onPlaceSelected && selectedSuggestion.description && formatted_address) {
                    const placeNameOnly = selectedSuggestion.description.split(',')[0];
                    onPlaceSelected(placeNameOnly, formatted_address);
                } else {
                    setAddress(formatted_address || '');
                }
                setCoords({ lat: geometry?.location.lat, lng: geometry?.location.lng });
                setGoogleUrl(url || '');
    
                const postalCodeComponent = address_components?.find((component: GoogleMapsAddressComponent) =>
                    component.types.includes('postal_code')
                );
                const postalCode = postalCodeComponent ? postalCodeComponent.long_name : '';
                setPostalCode({ postalCode });
                if (setConditionNeed) setConditionNeed(true);
            }
        } catch (error) {
            console.error('Failed to fetch place details', error);
        }
    };
    
    

    const setMapsToDisplayByGoogleUrl = async (googleUrl: string) => {
        if (!!myPositionRef || selectedButtonRef === 'Address' || !googleUrl) {
            return;
        }
        try {
            const coords = await GoogleMapsApiServices.getCoordsMapsUrl(googleUrl, setIsGoogleUrlResponseOnError);
            if (coords && coords.lat !== undefined && coords.lng !== undefined) {
                setCoords({ lat: coords.lat, lng: coords.lng });
                const response = await GoogleMapsApiServices.getGoogleMapsDetails(coords.lat, coords.lng);
                if (response && response.results && response.results.length > 0) {
                    const postalCodeComponent = response.results[0].address_components?.find(
                        (component: GoogleMapsAddressComponent) => component.types.includes('postal_code')
                    );
                    const postalCode = postalCodeComponent ? postalCodeComponent.long_name : '';
                    setPostalCode({ postalCode });
                    setError('');
                }
            } else {
                setCoords({ lat: 35.266512, lng: -43.541179 }); // in the middle of the Atlantic Ocean
                setError(errorContent);
            }
        } catch (error) {
            console.log('Failed to fetch coords from google url:', error);
        }
    };





    //console.log("the suggestions to show", suggestions);
    return (
        <View>
           {selectedButtonRef === 'Address' ? (
                <TextInputCustomComponent
                Icon={Vectors.ProfilesCity}
                placeholderText={placeholder}
                handleTextChange={(text: string) => handleAddressChange(text)} 
                value={address} 
                isPlaceHolderTextAlignCenter={false}
                multiline={true}
                numberOfLines={2}
                editable={myPositionRef ? false : true}
                cb={cb}
            />
            ) : (
                <TextInputCustomComponent
                    Icon={Vectors.ProfilesCity}
                    placeholderText={placeholder}
                    handleTextChange={(text: string) => handleGoogleUrlChange({url : text})}
                    value={myPositionRef ? (myPositionGoogleUrl.url as string) : (googleUrl.url as string)}
                    isPlaceHolderTextAlignCenter={false}
                    multiline={true}
                    numberOfLines={2}
                    editable={myPositionRef ? false : true}
                    IconRight={myPositionRef ? Vectors.GeneralBlackAndWhiteCopyPast : null}
                    cb={cb}
                />
            )}
            {[address].length > 0 && suggestions.length > 0 ? (
                <ScrollView style={styles.suggestionsContainer}>
                    {suggestions.map((suggestion: { place_id: string; description: string }, index) => (
                        <Text
                            key={index}
                            onPress={() => setMapsToDisplayBySuggestionselect(suggestion)} // Mettez à jour l'adresse ici
                            style={styles.suggestion}
                        >
                            {suggestion.description}
                        </Text>
                    ))}
                </ScrollView>
            ) : null}
        </View>
    );
};
export default AddressAutoPickerActivity;
