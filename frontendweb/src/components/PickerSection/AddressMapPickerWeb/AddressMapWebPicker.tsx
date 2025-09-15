// 🇫🇷 Composant qui affiche une carte Google Maps pour sélectionner une position et mettre à jour l'URL de la position sélectionnée.
// 🇬🇧 Component that displays a Google Maps map to select a location and update the URL of the selected position.

import React, {useRef, useState} from 'react';
import Maps from './Maps';

interface Coords {
  lat: number;
  lng: number;
}

interface AddressMapPickerWebProps {
  selectedCoords: Coords | null;
  setMyPositionGoogleUrl: (_url: string) => void;
}

//TODO: A utiliser probablement
// Import Styles
//import styles from "./Styles/Web";

const AddressMapPickerWeb: React.FC<AddressMapPickerWebProps> = ({selectedCoords, setMyPositionGoogleUrl}) => {
  const [_map, setMap] = useState<google.maps.Map | null>(null);
  const isLoad = useRef(true);

  return (
    <div>
      <Maps
        selectedCoords={selectedCoords}
        onMapLoad={setMap}
        setMyPositionGoogleUrl={setMyPositionGoogleUrl}
        Coords={selectedCoords as Coords}
        myPosition={isLoad}
      />
    </div>
  );
};

export default AddressMapPickerWeb;
