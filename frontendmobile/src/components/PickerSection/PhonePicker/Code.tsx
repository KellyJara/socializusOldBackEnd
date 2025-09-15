import React, { useEffect, useState,  } from 'react';
import {
  View,
  Text,
  TextInput,
  Platform,
  TouchableOpacity,
  Modal,
  FlatList,
  Image,
  TouchableWithoutFeedback,
} from 'react-native';
import {
  countries as COUNTRY_CODES,
  getCountryFlagEmojiFromCountryCode,
  getCountryDialCodeFromCountryCodeOrNameOrFlagEmoji,
} from 'country-codes-flags-phone-codes';
import stylesAndroid from './Styles/Android';
import stylesIos from './Styles/Ios';

const getStyles = () => {
  if (Platform.OS === "ios") {
    return stylesIos;
  } else {
    return stylesAndroid;
  }
};

const styles = getStyles();

interface PhoneCodePickerProps {
  placeholder?: string;
  multiline?: boolean;
  numberOfLines?: number;
  value?: string;
  country?: string;
  onPhoneNumberChange: (_phone?: string) => void;
  onCountryChange: (_country: string) => void;
  onPhoneVerification: (_phoneNumber?: string) => void;
  selectedCountry?: {
    code: string;
    flag: string;
    dialCode: string;
  };
}

const PhoneCodePicker: React.FC<PhoneCodePickerProps> = ({
  placeholder,
  //multiline = false,
  //numberOfLines = 1,
  value,
  country = 'FR', 
  onPhoneNumberChange,
  onCountryChange,
  onPhoneVerification,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [_isFocused, setIsFocused] = useState(false);
  
  const selectedCountry = {
    code: country,
    flag: getCountryFlagEmojiFromCountryCode(country as string),
    dialCode: getCountryDialCodeFromCountryCodeOrNameOrFlagEmoji(country as string),
  };

  const handleCountrySelect = (code: string) => {
    onCountryChange(code);
    setModalVisible(false);
  };

  const handlePhoneChange = (text: string) => {
    onPhoneNumberChange(text);
    onPhoneVerification(text);
  };

  const renderFlag = (code: string) => {
    const lowerCode = code.toLowerCase();
    const flagUrl = `https://flagcdn.com/w40/${lowerCode}.png`; // PNG léger, 40px de large
    return (
      <Image
        source={{ uri: flagUrl }}
        style={{ width: 24, height: 16, marginRight: 8 }}
        resizeMode="contain"
      />
    );
  };
  
  useEffect(() => {
    console.log('Selected country code:', selectedCountry.code);
  }, [selectedCountry.code]); 

  return (
    <View style={styles.container}>
      <View style={styles.countryWrapper}>

        <View style={styles.flagContainer}>
          <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.flagSelector}>
            {renderFlag(selectedCountry.code as string)}
            {/* <Text style={styles.select}>{selectedCountry.code}</Text> */}
            <Text style={styles.select}>▽</Text> 
          </TouchableOpacity>
        </View>

        {/* Modal for selecting country */}
        <Modal visible={modalVisible} animationType="slide" transparent>
          <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
            <View style={styles.modalBackdrop}>
              <TouchableWithoutFeedback onPress={() => null}>
                <View style={styles.modalContainer}>
                  <FlatList
                    data={COUNTRY_CODES}
                    keyExtractor={(item) => item.code}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        onPress={() => handleCountrySelect(item.code)}
                        style={styles.countryItem}
                      >
                        {renderFlag(item.code)}
                        <Text style={styles.countryText}>
                          {item.name} ({item.dialCode})
                        </Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>

        <TextInput
          value={value}
          onChangeText={handlePhoneChange}
          placeholder={placeholder}
          placeholderTextColor="#888"
          keyboardType="phone-pad"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={
            styles.input}
        />

      </View>
    </View>
  );
};

export default PhoneCodePicker;
