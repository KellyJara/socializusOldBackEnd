// 🇫🇷 Afficher un champ de texte personnalisé, (FrameFigma031,FrameFigma032A,FrameFigma035A,FrameFigma037A,FrameFigma031,FrameFigma032A,FrameFigma032B,FrameFigma032C,FrameFigma035A,FrameFigma035B)
// 🇬🇧 Display a customized text field (FrameFigma031,FrameFigma032A,FrameFigma035A,FrameFigma037A,FrameFigma031,FrameFigma032A,FrameFigma032B,FrameFigma032C,FrameFigma035A,FrameFigma035B)

import { View, TextInput, Platform, TouchableOpacity, Pressable} from 'react-native';
import React, { useState } from 'react';
import VectorsOnOff from '../../../constants/VectorsOnOff/VectorsOnOff';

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

interface TextInputCustomProps {
  Icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>; // Icon as an SVG component
  multiline?: boolean;
  numberOfLines?: number;
  placeholderText?: string;
  isPassword?: boolean;
  value?: string;
  handleTextChange: (_text: string) => void;
  isPlaceHolderTextAlignCenter?: boolean;
  errorInput?: boolean;
  editable?: boolean;
  cb?: () => void | undefined;
  IconRight?: React.ComponentType<React.SVGProps<SVGSVGElement>>; 
  maxLength?: number;
}

const TextInputCustom= ({
  Icon,
  multiline = false,
  numberOfLines = 1,
  placeholderText,
  isPassword = false,
  value = '',
  handleTextChange,
  //isPlaceHolderTextAlignCenter = true,
  //errorInput = false,
  editable = true,
  IconRight,
  cb, 
  maxLength
}:TextInputCustomProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  // const [onPressIn, setOnPressIn] = useState(false);


  const handleTogglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };


  return (
    <View style={styles.container}>
      <View style={styles.inputContainer} >
        {Icon && (
        <View style={styles.iconLeft}>
            <Icon />
        </View>
        )}
         {editable ?<TextInput
          style={[isFocused ? styles.focusedInput :styles.Input,]}
              multiline={multiline} // ✅ Placeholder sur plusieurs lignes, texte sur une seule ligne
              numberOfLines={numberOfLines} // ✅ 2 lignes pour placeholder, 1 ligne pour texte
              placeholder={placeholderText}
              placeholderTextColor="#8C8F8E"
              secureTextEntry={isPassword ? !isPasswordVisible : false}
              value={value}
              onChangeText={handleTextChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              editable={editable}
              maxLength={maxLength}
          /> : 
            (<Pressable  onPress={cb}>
              <TextInput
                style={[isFocused ? styles.focusedInput :styles.Input,]}
                editable={false}
                pointerEvents="none"
                value={value}
                placeholder={placeholderText}
                placeholderTextColor="#8C8F8E"
              />
           </Pressable>)
          }
        {isPassword && (
          <TouchableOpacity style={styles.iconEye} onPress={handleTogglePasswordVisibility}>
            {isPasswordVisible ? <VectorsOnOff.IconEyeToggleOff /> : <VectorsOnOff.IconEyeToggle />}
          </TouchableOpacity>
        )}
      </View>
        {IconRight && !editable ?
        <Pressable style={[styles.iconRight]} onPress={cb}>
          <IconRight />

        </Pressable>:null}
    </View>
  );
};

export default TextInputCustom;

