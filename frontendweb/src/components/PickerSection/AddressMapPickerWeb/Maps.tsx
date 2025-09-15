import React, {useEffect, useRef, useState} from 'react';
import {GOOGLE_MAPS_API_KEY} from '@env';
import {setGeoLocalistaionCoords} from '../../../utils/Functions/Geolocation';

interface Coords {
  lat: number;
  lng: number;
}

interface MapsProps {
  Coords: Coords;
  setMyPositionGoogleUrl?: (_url: string) => void;
  myPosition: React.RefObject<boolean>;
  onMapLoad?: (_map: google.maps.Map | null) => void;
  selectedCoords?: Coords | null;
}

const Maps: React.FC<MapsProps> = ({Coords, setMyPositionGoogleUrl, myPosition, onMapLoad}) => {
  const [isScriptMapLoad, setIsScriptMapLoad] = useState(false);
  const [_map, setMap] = useState<google.maps.Map | null>(null);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const _isLoad = useRef(false);
  let script: HTMLScriptElement | undefined;

  const loadGoogleMapsScript = () => {
    if (window.google && window.google.maps) {
      console.log("L'API Google Maps est déjà chargée.");
      setIsScriptMapLoad(true);
      return;
    }

    script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=places,geometry`;
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      console.log("L'API Google Maps est chargée.");
      setIsScriptMapLoad(true);
    };
  };

  const initMapPointCenter = (coords: Coords) => {
    if (!coords || !mapRef.current) return;

    const initializedMap = new window.google.maps.Map(mapRef.current, {
      center: {lat, lng}, // Utilisation des coordonnées converties
      zoom: 16,
    });

    new window.google.maps.Marker({
      position: {lat, lng}, // Utilisation des coordonnées converties
      map: initializedMap,
    });

    setMap(initializedMap);
    if (onMapLoad) onMapLoad(initializedMap);
  };

  const lat = parseFloat(Coords.lat.toString());
  const lng = parseFloat(Coords.lng.toString());

  // Si les coordonnées ne sont pas valides après conversion, retourne null
  if (isNaN(lat) || isNaN(lng)) {
    console.error('Coordonnées invalides après conversion en float');
    return;
  }

  const getLocationDetailsByCoords = () => {
    if (!Coords || myPosition.current) return;
    if (!window.google) {
      console.error("Google Maps n'est pas chargée");
      return;
    }

    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({location: Coords}, (results, status) => {
      if (status === 'OK' && results && results[0]) {
        console.log('Adresse complète:', results[0].formatted_address);
        if (setMyPositionGoogleUrl) {
          setMyPositionGoogleUrl(`https://www.google.com/maps/place/?q=place_id:${results[0].place_id}`);
        }
      } else {
        console.error('Erreur de géocodage:', status);
      }
    });
  };

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        position => {
          const pos = {lat: position.coords.latitude, lng: position.coords.longitude};
          setGeoLocalistaionCoords({latitude: pos.lat, longitude: pos.lng});
          if (setMyPositionGoogleUrl) {
            setMyPositionGoogleUrl(`https://www.google.com/maps?q=${pos.lat},${pos.lng}`);
          }
          initMapPointCenter(pos);
        },
        () => console.error("Erreur lors de l'obtention de la géolocalisation"),
      );
    } else {
      console.error("La géolocalisation n'est pas prise en charge par ce navigateur.");
    }
  };

  useEffect(() => {
    loadGoogleMapsScript();
    return () => {
      if (script) {
        console.log("L'API Google Maps est déchargée.");
        document.body.removeChild(script);
      }
    };
  }, []);

  useEffect(() => {
    if (isScriptMapLoad) {
      if (Coords) {
        initMapPointCenter(Coords);
        getLocationDetailsByCoords();
      } else {
        getUserLocation();
      }
    }
  }, [isScriptMapLoad, Coords]);

  return (
    <div
      ref={mapRef}
      style={{
        height: '253px',
        width: '100%',
        position: 'relative',
      }}
    />
  );
};

export default Maps;
