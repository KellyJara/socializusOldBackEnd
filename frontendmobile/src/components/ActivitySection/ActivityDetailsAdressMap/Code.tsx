// This component displays the top of the page address on the map (FrameFigma042)

// Import Modules
import React from "react";
import { View } from "react-native";

// Import Components
import AddressMapPickerMobile from "../../PickerSection/AdressMapMobilePicker/Code";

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

const ActivityDetailsAdressMap: React.FC<Props> = ({ activity }) => {
  const Coords = {
    lat: activity.location.latitude,
    lng: activity.location.longitude,
  };

  return (
    <View>
      <View style={{ zIndex: -1 }}>
        <AddressMapPickerMobile
          selectedLatitude={Coords.lat}
          selectedLongitude={Coords.lng}
        />
      </View>
    </View>
  );
};

export default ActivityDetailsAdressMap;
