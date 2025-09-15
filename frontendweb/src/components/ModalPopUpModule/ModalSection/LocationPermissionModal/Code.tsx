import React from 'react';
import {Modal, TouchableOpacity, View, Text} from 'react-native';
import { useSelector } from 'react-redux';
import LocationTypeSelector from '../../../../components/ButtonSection/LocationTypeSelector/Code';
import { RootState } from '../../../../redux/Store';
import styles from './Styles/Web';

interface LocationModalProps {
  visible: boolean;
  locationType: string;
  onRequestClose: () => void;
  onSelectLocationType: (_type: 'exact' | 'approximate') => Promise<void>;
}

const LocationModal = ({visible, locationType, onRequestClose, onSelectLocationType}: LocationModalProps) => {
  const [isLoading, setIsLoading] = React.useState(false);
  const {translations} = useSelector((state: RootState) => state.language);

  const handleSelect = async (type: 'exact' | 'approximate') => {
    console.log('MALICE', isLoading);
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
  console.log('LocationModal rendered with visible:', visible, 'locationType:', locationType);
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
