// This component displays the top of the page address the googlemap (FrameFigma042)

// Import Modules
import React, { useRef } from "react";
import { View } from "react-native";

// Import Components
import Maps01 from "../../PickerSection/AddressMapPickerWeb/Maps";

// Define types for props
interface Activity {
  location: {
    latitude: number;
    longitude: number;
  };
}

interface Props {
  activity: Activity;
  setIsScriptMapLoad: (_loaded: boolean) => void;
}

const ActivityDetailsAdressMap: React.FC<Props> = ({ activity, setIsScriptMapLoad: _setIsScriptMapLoad }) => {
  const Coords = {
    lat: activity.location.latitude,
    lng: activity.location.longitude,
  };

  // Create a mutable reference
  const myPositionRef = useRef<boolean>(false);

  return (
    <View>
      <View style={{ zIndex: -1 }}>
        {/* view ici pour ajout des espace entre AddressAutoPicker et Map */}
          <Maps01
            Coords={Coords}
            setMyPositionGoogleUrl={(url) => {
              console.log("Nouvelle position :", url);
            }}
            myPosition={myPositionRef}
          />
      </View>
    </View>
  );
};

export default ActivityDetailsAdressMap;
