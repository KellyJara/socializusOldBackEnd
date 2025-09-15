// (FrameFigma009)
import React from 'react';
import {View, Text, ActivityIndicator, TouchableOpacity, useWindowDimensions, Image} from 'react-native';
import {useSelector} from 'react-redux';
import Vectors from '../../../constants/Vectors';
import {RootState} from '../../../redux/Store';
import styles from './Styles/Web.ts';
import Images from '../../../constants/Images.tsx';

interface LocationTypeSelectorProps {
  isLoading: boolean;
  locationType: string;
  handleSwitch: (_type: 'exact' | 'approximate') => void;
}

const LocationTypeSelector = ({isLoading, locationType, handleSwitch}: LocationTypeSelectorProps) => {
  const {translations} = useSelector((state: RootState) => state.language);
  const {width} = useWindowDimensions();

  return (
    <View style={[styles.modalContainer, width < 450 ? {} : {maxHeight: 450}]}>
      <View style={[styles.modalContent, width < 450 ? {width: '90%'} : {}]}>
        <View style={styles.modalHeader}>
          <Vectors.MapsLocationBlackAndWhite style={styles.vectorHeader} />
        </View>
        <Text style={styles.modalTitle}>{translations.JsonLocationModal.JsonLocationPermission}</Text>
        <View style={[styles.modalOptionsContainer, width < 450 ? {flexDirection: 'row'} : {}]}>
          <TouchableOpacity style={styles.modalOption} onPress={() => handleSwitch('exact')} disabled={isLoading}>
            <View style={[styles.modalOptionCircle, locationType === 'exact' && styles.activeModalOptionCircle]}>
              <Image source={{uri: Images.ExactLocation}} style={{width: 100, height: 100}} />
            </View>
            <Text style={styles.modalOptionText}>{translations.JsonLocationModal.JsonExactLocation}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.modalOption} onPress={() => handleSwitch('approximate')} disabled={isLoading}>
            <View style={[styles.modalOptionCircle, locationType === 'approximate' && styles.activeModalOptionCircle]}>
              <Image source={{uri: Images.ApproximateLocation}} style={{width: 100, height: 100, marginTop: '8%'}} />
            </View>
            <Text style={styles.modalOptionText}>{translations.JsonLocationModal.JsonApproximateLocation}</Text>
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
