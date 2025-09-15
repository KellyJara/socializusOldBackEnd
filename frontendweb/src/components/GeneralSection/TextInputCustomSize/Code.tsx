import {View, TextInput, TouchableOpacity, Pressable} from 'react-native';
import React, {useState} from 'react';
import VectorsOnOff from '../../../constants/VectorsOnOff/VectorsOnOff';

// Import Styles
import styles from './Styles/Web';

interface TextInputCustomSizeProps {
  Icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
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
  inputRef?: React.RefObject<TextInput | null>;
  extraStyle?: object;
}

const TextInputCustomSize = ({
  Icon,
  numberOfLines = 1,
  placeholderText,
  isPassword = false,
  value = '',
  handleTextChange,
  isPlaceHolderTextAlignCenter = true,
  errorInput = false,
  editable = true,
  IconRight,
  cb,
  maxLength,
  inputRef,
  extraStyle = {},
}: TextInputCustomSizeProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleTogglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  console.log('TextInput editable:', editable);

  return (
    <View style={styles.container}>
      {Icon && (
        <View style={styles.iconLeft}>
          <Icon />
        </View>
      )}
      <View
        style={[
          isPasswordVisible || (value && value.length > 0) ? styles.focusedInput : styles.defaultInput,
          styles.input,
          Icon ? {paddingHorizontal: '15%'} : {paddingHorizontal: '6%'},
          errorInput && {borderColor: 'red'},
        ]}>
        <TextInput
          style={[
            {
              //flex: 1,
              minHeight: 40,
              height: '100%',
              margin: 0,
            },
            value && value.length > 0
              ? styles.input2
              : [styles.placeholder, isPlaceHolderTextAlignCenter ? {textAlign: 'center'} : {textAlign: 'left'}],
            isFocused && styles.noOutline,
            extraStyle,
          ]}
          ref={inputRef}
          multiline={true}
          numberOfLines={numberOfLines}
          placeholder={placeholderText}
          placeholderTextColor="#8C8F8E"
          value={value}
          onChangeText={handleTextChange}
          onContentSizeChange={undefined}
          editable={editable}
          maxLength={maxLength}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {isPassword && (
          <TouchableOpacity style={styles.iconEye} onPress={handleTogglePasswordVisibility}>
            {isPasswordVisible ? <VectorsOnOff.IconEyeToggleOff /> : <VectorsOnOff.IconEyeToggle />}
          </TouchableOpacity>
        )}
      </View>
      {IconRight && !editable ? (
        <Pressable style={[styles.iconRight]} onPress={cb}>
          <IconRight />
        </Pressable>
      ) : null}
    </View>
  );
};

export default TextInputCustomSize;
