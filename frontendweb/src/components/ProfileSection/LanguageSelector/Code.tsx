// src/components/PickerSection/LanguageSelector/LanguageSelector.tsx
import React from 'react';
import { View, Text, useWindowDimensions } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useSelector } from 'react-redux';
import { RootState } from '../../../redux/Store'; // Adjust path as needed
import { Vectors } from '../../../constants/Vectors'; // Adjust path as needed
import countriesListSquareFlags from '../../GeneralSection/LanguagesFlags/LanguagesFlagsSquare'; // Adjust path as needed

// Assuming StylesWeb is shared, or you'd create specific styles for this component
import StyleDesktop from '../../../pages/ProfileModule/EditProfileSection/EditMainInformation/Styles/StyleDesktop'; // Adjust path relative to LanguageSelector
import StyleMobile from '../../../pages/ProfileModule/EditProfileSection/EditMainInformation/Styles/StyleMobile';

interface LanguageSelectorProps {
  // Props for Native Language
  nativeLanguage: string;
  onNativeLanguageChange: (language: string) => void;
  selectedNativeLanguageFlag: React.ComponentType<any> | null; // This will be the flag component

  // Props for App Display Language
  displayLanguage: string;
  onDisplayLanguageChange: (language: string) => void;
  selectedDisplayLanguageFlag: React.ComponentType<any> | null; // This will be the flag component
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  nativeLanguage,
  onNativeLanguageChange,
  selectedNativeLanguageFlag,
  displayLanguage,
  onDisplayLanguageChange,
  selectedDisplayLanguageFlag,
}) => {

  const {width} = useWindowDimensions();
  const isMobile = width <= 768;

  const styles = isMobile ? StyleMobile : StyleDesktop;
  const { translations } = useSelector((state: RootState) => state.language);

  return (
    <View style={styles.leftSecondColumn}> {/* Keep this View as it defines the column structure */}
      {/* Native Language Selector */}
      <View style={styles.inputLanguage}>
        <Text style={styles.label}>
          {translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonNativeLanguagePlaceholder +
            ' ' +
            translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonLanguageVisibleOnYourProfile.charAt(0).toLowerCase() +
            translations.JsonProfilePages.JsonEditProfileScreen.JsonStep1.JsonLanguageVisibleOnYourProfile.slice(1)}
        </Text>
        <View style={styles.containerWithIcon}>
          <Vectors.ProfilesLanguage style={styles.vectorLangage} />
          <Picker
            selectedValue={nativeLanguage}
            onValueChange={onNativeLanguageChange}
            style={[styles.pickerStyle, styles.noOutline]}
            mode="dropdown"
          >
            {countriesListSquareFlags.map(({ language, bigram }) => (
              <Picker.Item key={bigram} label={language} value={bigram} />
            ))}
          </Picker>
          {selectedNativeLanguageFlag && React.createElement(selectedNativeLanguageFlag, { style: styles.flagStyle })}
        </View>
      </View>

      {/* App Display Language Selector */}
      <View style={styles.inputLanguage}>
        <Text style={styles.label}>{translations.JsonProfilePages.JsonEditProfileScreen.JsonAppLanguageDisplay}</Text>
        <View style={styles.containerWithIcon}>
          <Vectors.ProfilesLanguage style={styles.vectorLangage} />
          <Picker
            selectedValue={displayLanguage}
            onValueChange={onDisplayLanguageChange}
            style={[styles.pickerStyle, styles.noOutline]}
            mode="dropdown"
          >
            {countriesListSquareFlags.map(({ language, bigram }) => (
              <Picker.Item key={bigram} label={language} value={bigram} />
            ))}
          </Picker>
          {selectedDisplayLanguageFlag && React.createElement(selectedDisplayLanguageFlag, { style: styles.flagStyle })}
        </View>
      </View>
    </View>
  );
};

export default LanguageSelector;