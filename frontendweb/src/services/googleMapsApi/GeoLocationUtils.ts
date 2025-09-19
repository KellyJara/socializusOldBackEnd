import { GoogleMapsApiServices } from '../../services/googleMapsApi/GoogleMapsApiServices';
import {Activity} from '../../redux/Features/Activity/activityTypes';
import { CoordsType, UrlType } from '../../types/Activity/LocationsTypes';
import { GoogleMapsAddressComponent } from '../../types/GoogleApi/MapsApi/GoogleMapApiTypes';
import { getCurrentLocation } from '../Location/LocationService';

/* GB, A method that allow you to update or to set the user's postal code value 
    depending on his position coorfanates */
/* FR, Une méthode permettant de mettre à jour ou 
    definir la valeur du code postal de l'utilisateur selon ses coordonnées */

export const getMyPosition = async (
    setCoords: (_coords: CoordsType) => void,
    setPostalCode: (_postalCode: { postalCode: string }) => void,
    setMyPositionGoogleUrl: (_url: UrlType) => void,
    myPositionRef: React.RefObject<boolean>,
    _currentActivity: Partial<Activity>,
    _Coords: CoordsType
) => {
    /** my code */
    const response = await getCurrentLocation('exact');
    console.log("the response of get location ", response);
    if (!response) return null;
    const location = response.location
    const postalCodeResponse = await GoogleMapsApiServices.getGoogleMapsDetails(location.latitude, location.longitude);
    console.log("the postal code ", postalCodeResponse);
    if (postalCodeResponse?.results[0]?.address_components) {
        const postalCodeComponent = postalCodeResponse.results[0].address_components.find((component: GoogleMapsAddressComponent) => component.types.includes('postal_code'));
        const postalCode = postalCodeComponent ? postalCodeComponent.long_name : '';
        setPostalCode({ postalCode: postalCode });
    }
    setCoords({ lat: location.latitude, lng: location.longitude });
    setMyPositionGoogleUrl({url : `https://www.google.com/maps?q=${location.latitude},${location.longitude}`});
    myPositionRef.current = true;
    return;
};


/* GB, A method that allow you to get the coordinates of the city of the user */
/* FR, Une méthode permettant d'obtenir les coordonnees de la ville de l'utilisateur */

export const getCityLocation = async (city: string | undefined) => {
  if (!city) return null;
  try {
    const response = await GoogleMapsApiServices.getGoogleMapsGeocode(city);
    if (
      response &&
      response.results &&
      response.results.length > 0 &&
      response.results[0].geometry &&
      response.results[0].geometry.location
    ) {
      let { lat, lng } = response.results[0].geometry.location;
      lat = lat + (Math.random() - 0.5) * 0.02; //1.57Km +=
      lng = lng + (Math.random() - 0.5) * 0.02;

      return { latitude: lat, longitude: lng };
    } else {
      console.warn("No location found for city:", city);
      return null;
    }
  } catch (error) {
    console.error("Error fetching city location from Google Maps:", error);
    return null;
  }
};