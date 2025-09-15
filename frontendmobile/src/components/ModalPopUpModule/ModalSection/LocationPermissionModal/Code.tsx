//FR Ce composant affiche la partie modale de localisation pour créer son profil (FrameFigma009)
//EN This composant displays the modal location to create your profile (FrameFigma009)

import React from 'react';
import { View, Text, Modal, TouchableOpacity, Platform } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/Store';
import LocationTypeSelector from '../../../../components/ButtonSection/LocationTypeSelector/Code';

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

interface LocationModalProps {
  visible: boolean;
  locationType: string;
  onRequestClose: () => void;
  onSelectLocationType: (_type: "exact" | "approximate") => Promise<void>
}

const LocationModal = ({
  visible,
  locationType,
  onRequestClose,
  onSelectLocationType,
}:LocationModalProps) => {
  const [isLoading, setIsLoading] = React.useState(false);
  const {translations}=useSelector((state: RootState)=>state.language);

  const handleSelect = async (type: 'exact' | 'approximate') => {
  if (isLoading) return;
  setIsLoading(true);
  try {
    await onSelectLocationType(type);
    onRequestClose();
  } catch (error) {
    console.error('Erreur lors de la sélection du type de localisation :', error);
  } finally {
    setIsLoading(false);
  }
};
  console.log("LocationModal rendered with visible:", visible, "locationType:", locationType);
  return (
   <Modal transparent={true} visible={visible} onRequestClose={onRequestClose} animationType="fade">
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <LocationTypeSelector isLoading={isLoading} locationType={locationType} handleSwitch={handleSelect} />
          <TouchableOpacity style={styles.modalOptionCancel} onPress={onRequestClose}>
            <Text style={styles.modalOptionCancelText}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonCancelButton}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default LocationModal;
