//FR Ce composant affiche la partie modale de localisation pour créer son profil (FrameFigma009)
//EN This composant displays the modal location to create your profile (FrameFigma009)

import React from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  useWindowDimensions,
  Image,
  Platform,
} from 'react-native';
import {useSelector} from 'react-redux';
import Vectors from '../../../constants/Vectors';
import {RootState} from '../../../redux/Store';
import Images from '../../../constants/Images.tsx';


import StylesAndroid from "../../../components/ModalPopUpModule/ModalSection/LocationPermissionModal/Styles/Android.ts";
import StylesIos from "../../../components/ModalPopUpModule/ModalSection/LocationPermissionModal/Styles/Ios.ts";

const getStyles = () => {
  if (Platform.OS === "ios") {
    return StylesIos;
  } else {
    return StylesAndroid;
  }
};
const styles = getStyles();
interface LocationTypeSelectorProps {
  isLoading: boolean;
  locationType: string;
  handleSwitch: (_type: 'exact' | 'approximate') => void;
}

const LocationTypeSelector = ({
  isLoading,
  locationType,
  handleSwitch,
}: LocationTypeSelectorProps) => {
  const {translations} = useSelector((state: RootState) => state.language);
  const {width} = useWindowDimensions();

  return (
    <View style={[styles.modalContainer]}>
      <View style={[styles.modalContent]}>
        <View style={styles.modalHeader}>
          <Vectors.MapsLocationBlackAndWhite style={styles.vectorHeader} />
        </View>

        <Text style={styles.modalTitle}>
          {translations.JsonLocationModal.JsonLocationPermission}
        </Text>

        <View
          style={[
            styles.modalOptionsContainer,
            width < 450 ? {flexDirection: 'row'} : {},
          ]}>
          <TouchableOpacity
            style={styles.modalOption}
            onPress={() => handleSwitch('exact')}
            disabled={isLoading}>
            <View
              style={[
                styles.modalOptionCircle,
                locationType === 'exact' && styles.activeModalOptionCircle,
              ]}>
              <Image
                source={Images.ExactLocation}
                style={{width: 100, height: 100}}
              />
            </View>

            <Text style={styles.modalOptionText}>
              {translations.JsonLocationModal.JsonExactLocation}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.modalOption}
            onPress={() => handleSwitch('approximate')}
            disabled={isLoading}>
            <View
              style={[
                styles.modalOptionCircle,
                locationType === 'approximate' &&
                  styles.activeModalOptionCircle,
              ]}>
              <Image
                source={Images.ApproximateLocation}
                style={{width: 100, height: 100}}
              />
            </View>
            <Text style={styles.modalOptionText}>
              {translations.JsonLocationModal.JsonApproximateLocation}
            </Text>
          </TouchableOpacity>
        </View>
        {isLoading && (
          <View style={{alignItems: 'center', marginVertical: 10}}>
            <ActivityIndicator size="small" color="#59C09B" />
          </View>
        )}
      </View>
    </View>
  );
};

export default LocationTypeSelector;
