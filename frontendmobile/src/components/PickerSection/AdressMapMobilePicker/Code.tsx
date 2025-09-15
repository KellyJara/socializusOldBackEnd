// sélectionner une adresse à partir d'une carte interactive (FrameFigma042,FrameFigma031,FrameFigma032A,FrameFigma035A,FrameFigma032A,FrameFigma032B,FrameFigma032C)
// Select an address from an interactive map. (FrameFigma042,FrameFigma031,FrameFigma032A,FrameFigma035A,FrameFigma032A,FrameFigma032B,FrameFigma032C)
import React, { useState, useEffect } from 'react';
import { View, Platform } from 'react-native';
import Geolocation from '@react-native-community/geolocation'; // Import du module de géolocalisation
import MapView, { Marker } from 'react-native-maps';
import { GOOGLE_MAPS_API_KEY } from '@env';


//definir  le type des props
interface AddressAutoPickerActivitesProps {
  onAddressSelect?: (_adress: string, _latitude: number, _longitude: number) => void, selectedLatitude?: number, selectedLongitude?: number

}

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



const AddressMapPickerMobile = ({ onAddressSelect, selectedLatitude, selectedLongitude }: AddressAutoPickerActivitesProps) => {
  const [location, setLocation] = useState({
    latitude: selectedLatitude || 0,
    longitude: selectedLongitude || 0,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  useEffect(() => {
    const fetchLocation = async () => {
      interface positionProps {
        coords: {
          latitude: number,
          longitude: number
        }
      }
      interface errorProps {
        message: string
      }
      Geolocation.getCurrentPosition(
        (position: positionProps) => {
          const { latitude, longitude } = position.coords;
          setLocation({
            latitude,
            longitude,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          });
          fetchAddress(latitude, longitude);
        },
        (error: errorProps) => {
          console.warn(`Error getting location: ${error.message}`);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
      );
    };

    if (!selectedLatitude || !selectedLongitude) {
      fetchLocation();
    } else {
      setLocation({
        latitude: Number(selectedLatitude),
        longitude: Number(selectedLongitude),
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      });
      fetchAddress(selectedLatitude, selectedLongitude);
    }
  }, [selectedLatitude, selectedLongitude]);

  const fetchAddress = async (latitude: number, longitude: number) => {
    const geocodeUrl = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_MAPS_API_KEY}`;
    try {
      const response = await fetch(geocodeUrl);
      const data = await response.json();
      if (data.results.length > 0) {
        const address = data.results[0].formatted_address;
        onAddressSelect && onAddressSelect(address, latitude, longitude);
      }
    } catch (error) {
      console.error('Failed to fetch address', error);
    }
  };
  interface handleDragEndProps {
    nativeEvent: {
      coordinate: {
        latitude: number,
        longitude: number
      }
    }
  }
  const handleDragEnd = async (e: handleDragEndProps) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    fetchAddress(latitude, longitude);
  };

console.log('Latitude:', selectedLatitude, typeof selectedLatitude);
console.log('Longitude:', selectedLongitude, typeof selectedLongitude);
  return (
    <View style={styles.container}>
      <MapView style={styles.map} region={location}>
        <Marker
          coordinate={location}
          title="Selected Location"
          description="This is the selected location"
          draggable // Rendre le marqueur déplaçable
          onDragEnd={handleDragEnd} // Gérer la fin du déplacement
        />
      </MapView>
    </View>
  );
};

export default AddressMapPickerMobile;
