import Axios from "../Axios/AxiosService";
import { GOOGLE_MAPS_API_KEY } from '@env';
import { setGeoLocalistaionCoords } from "../../utils/Functions/Geolocation";
import {  Coordinates, GoogleMapsDetails, GoogleMapsGeocode, GoogleMapsSuggestion, SetterFunction } from "../../types/GoogleApi/MapsApi/GoogleMapApiTypes";

/* 🇬🇧, The next  method is designed to allow us to get 
   differents address suggestions based on one url property*/
/* 🇫🇷, La méthode suivante est conçu pour nous permettre d'obtenir 
   differentes sugestions d'adrèsse basées sur une propriété url
*/

const getGoogleMapsAddressSuggestion = async (query: string): Promise<GoogleMapsSuggestion[] | undefined> => {

    try {
        const response = await Axios.get(`/api/maps/suggestions?input=${encodeURIComponent(query)}`);

        const data = response.data;

        // Vérifier que la réponse est bien un tableau
        if (!Array.isArray(data)) {
            console.error('Format de réponse invalide ! Voici les données reçues:', JSON.stringify(data, null, 2));
            return undefined;
        }

        // Transformation directe en `GoogleMapsSuggestion[]`
        const suggestions: GoogleMapsSuggestion[] = data.map((item: GoogleMapsSuggestion) => ({
            description: item.description,
            place_id: item.place_id
        }));

        return suggestions;
    } catch (error) {
        console.error('Erreur lors de la récupération des suggestions:', error);
        return undefined;
    }
};


// 🇬🇧, A method used to get information about address using Google map with placeid parameter
// 🇫🇷, Methode utilisé por obtenir les information d'une adress en utilisant Google map et le paramètre placeid
const setGoogleMapsAddress = async (placeId: string): Promise<GoogleMapsDetails | undefined> => {
    console.log('Frontend : setGoogleMapsAddress : placeId', placeId);
    try {
        // Envoi de la requête à l'API backend
        const response = await Axios.get(`/api/maps/details?placeid=${placeId}`);

        // Vérification de la validité de la réponse
        if (response.status !== 200) {
            console.error('Erreur lors de la récupération des détails de l\'adresse', response.data.error);
            return;
        }

        // Log des données reçues (facultatif)
        console.log('Frontend : setGoogleMapsAddress : data', response.data);

        // Retourner les données extraites de l'API backend
        return response.data; // Données JSON renvoyées par l'API backend
    } catch (error) {
        console.error('Erreur lors de l\'appel à l\'API backend:', error);
        return;
    }
}

// 🇬🇧, This next one is used to get  position coordonates of the map
// 🇫🇷, La méthode suivante est utilisée pour obtenir les coordonnées de position de la la map

const getCoordsMapsUrl = async (googleUrl: string, setter: SetterFunction): Promise<Coordinates | undefined> => {
    try {
        console.log('getCoordsMapsUrl : googleUrl', googleUrl);
        const encodedUrl = encodeURIComponent(googleUrl);
        const response = await Axios.get(`/api/maps?url=${encodedUrl}`);
        if (response) {
            setter(false);
            const { lat, lng } = response.data;
            return { lat, lng };
        }
    } catch (error) {
        setter(true);
        console.log('axios setGoogleMapsUrl error:', error);
    }
}

/* 🇬🇧, The following method is used to get the details about 
   the position/coordonates by converting it in a physical address (postal code...) */
/* FR, La méthode suivante est utilisée pour obtenir les details par rapoort
   à la  position/coordonnées en les convertissant en une adresse physique */

const getGoogleMapsDetails = async (lat: number, lng: number): Promise<GoogleMapsGeocode | undefined> => {
    try {
        console.log("the parameters", lat, lng);
        const geocodeUrl = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_MAPS_API_KEY}`;
        const geocodeResponse = await fetch(geocodeUrl);
        const geocodeData = await geocodeResponse.json();
        return geocodeData;
    } catch (error) {
        console.error('getGoogleMapsDetails error:', error);
        return;
    }
}

// 🇬🇧, This one is designed to obtain the current position of the user 
// FR, Cette méthode est conçu pour obtenir la position courante de l'utilisateur lui-même

const getMyGPSwebCoords = async (): Promise<void> => {
    console.log('GoogleMapsApiServices : getMyGPSwebCoords');
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => {
                console.log('lat:', position.coords.latitude);
                console.log('lng:', position.coords.longitude);
                setGeoLocalistaionCoords({ latitude: position.coords.latitude, longitude: position.coords.longitude });
            },
            () => console.error('Geolocation failed or permission denied')
        );
    }
}

const getCoordsFromPlaceId = async (placeId: string): Promise<{ lat: number; lng: number } | null> => {
    console.log('GoogleMapsApiServices : getCoordsFromPlaceId : placeId', placeId);
    
    const apiUrl = `https://maps.googleapis.com/maps/api/place/details/json?placeid=${placeId}&key=${GOOGLE_MAPS_API_KEY}&language=en`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (response.ok && data.result?.geometry?.location) {
            const coords = {
                lat: data.result.geometry.location.lat,
                lng: data.result.geometry.location.lng,
            };
            console.log('GoogleMapsApiServices : getCoordsFromPlaceId : Coords received', coords);
            return coords;
        } else {
            console.error("GoogleMapsApiServices : getCoordsFromPlaceId : No location found for the given place ID");
            return null;
        }
    } catch (error) {
        console.error("GoogleMapsApiServices : getCoordsFromPlaceId : Failed to fetch coordinates", error);
        return null;
    }
};

// 🇬🇧, This one is designed to obtain the position of a city
// FR, Cette méthode est conçu pour obtenir la position d'une ville
const getGoogleMapsGeocode =  async (city: string) => {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(city)}&key=${GOOGLE_MAPS_API_KEY}`;
    const response = await fetch(url);
    return response.json();
};

//  🇫🇷 Ici vous avez les éléments exportés (FrameFigma016C)
//  🇬🇧 Here you have the exported elements (FrameFigma016C)

export const GoogleMapsApiServices = {
    getGoogleMapsAddressSuggestion,
    setGoogleMapsAddress,
    getCoordsMapsUrl,
    getGoogleMapsDetails,
    getMyGPSwebCoords,
    getCoordsFromPlaceId,
    getGoogleMapsGeocode
}
