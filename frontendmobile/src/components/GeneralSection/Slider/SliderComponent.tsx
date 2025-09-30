import { View, Text, Platform, LayoutChangeEvent } from 'react-native';
import React, { useEffect, useState } from 'react';
import Vectors from '../../../constants/Vectors';
import { Slider as SliderRange } from '@miblanchard/react-native-slider';
import { TranslationObject } from '../../../redux/Features/Language/TranslationsType';

import StylesAndroid from "./Styles/Android";
import StylesIos from "./Styles/Ios";
import { Float } from 'react-native/Libraries/Types/CodegenTypes';

// 1) Déclare les props pour la version web
type WebSliderProps = {
  minimumValue: number;
  maximumValue: number;
  value: number;
  onValueChange?: (_value: number) => void;
  onSlidingStart?: () => void;
  onSlidingComplete?: () => void;
};
/*
const Slider: ElementType = Platform.OS !== 'web'
  ? require('@react-native-community/slider').default
  : (props: {minimumValue : number, maximumValue: number, value: number, onValueChange?: (_value: number) => void}) => (
      <input
        type="range"
        min={props.minimumValue}
        max={props.maximumValue}
        value={props.value}
        onChange={(e) => props.onValueChange?.(parseFloat(e.target.value))}
        style={{ width: '100%' }}
      />
    );
*/
// 2) Fabrique un composant compatible avec les deux plateformes
const Slider = (
  Platform.OS !== 'web'
    ? require('@react-native-community/slider').default
    : (props: WebSliderProps) => (
        <input
          type="range"
          min={props.minimumValue}
          max={props.maximumValue}
          value={props.value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          props.onValueChange?.(parseFloat(e.target.value))
        }

          // soulève le badge au début du drag
          onMouseDown={props.onSlidingStart}
          onTouchStart={props.onSlidingStart}
          // le rabaisse à la fin
          onMouseUp={props.onSlidingComplete}
          onTouchEnd={props.onSlidingComplete}
          style={{ width: '100%'}}
        />
      ));


const getStyles = () => Platform.OS === "ios" ? StylesIos : StylesAndroid;
const styles = getStyles();

interface SliderComponentProps{
  min: number;
  max: number;
  sliderValue: number[] | number;
  setSliderValue: (_value:number[]|number)=>void;
  type?: string;
  translations?: TranslationObject;
  callBack?: (_value:number)=>void | null;
}

const THUMB_SIZE = 25;           // ajuste si ton thumb est plus grand/petit
const TRACK_SIDE_PADDING = 21;    // ajuste si tu as du padding latéral sur la piste

const clamp = (v:number, a:number, b:number) => Math.max(a, Math.min(v, b));

const SliderComponent = ({min, max, sliderValue, setSliderValue, type = '', translations, callBack}: SliderComponentProps) => {
  const [trackWidth, setTrackWidth] = useState(0);
  const [labelWidth, setLabelWidth] = useState(0);
  const [dragging, setDragging] = useState(false);
  let element:Float;
  // Pour centrer correctement le badge au-dessus du thumb
  const computeX = (val: number) => {
    if (!trackWidth) return 0;
    const v = clamp(val, min, max);
    const progress = (v - min) / (max - min || 1);
    element = Number(currentValue) >= ((min === 0) ? max/2 :(max / 2)+2)
      ? TRACK_SIDE_PADDING
      : TRACK_SIDE_PADDING - 13;
    const usable = Math.max(trackWidth - 2 * TRACK_SIDE_PADDING, 0);
    const x = progress * (usable - THUMB_SIZE) + element + THUMB_SIZE/2 - labelWidth/2;
    return x;
  };

  const onTrackLayout = (e: LayoutChangeEvent) => {
    setTrackWidth(e.nativeEvent.layout.width);
  };

  const onLabelLayout = (e: LayoutChangeEvent) => {
    setLabelWidth(e.nativeEvent.layout.width);
  };

  // valeur numérique “courante” (si range, on prend la moyenne des deux pour centrer)
  const currentValue = Array.isArray(sliderValue)
    ? (sliderValue.length === 1 ? sliderValue[0] : (sliderValue[0] + sliderValue[sliderValue.length - 1]) / 2)
    : sliderValue;

  useEffect(() => {
    // debug
    // console.log({ trackWidth, labelWidth, currentValue, x: computeX(Number(currentValue)) });
  }, [trackWidth, labelWidth, currentValue]);

  if (type === '') {
    return (
      <View style={styles.container}>
        {/* onLayout ici pour capter la largeur réelle de la piste */}
        {/* Badge qui suit le thumb */}
        <View
          onLayout={onLabelLayout}
          style={[
            styles.sliderValueFollower,
            { transform: [{ translateX: computeX(Number(currentValue) || 0) }] }
          ]}
        >
          <Text style={styles.sliderValue}>
            {isNaN(Math.round(Number(currentValue))) ? 0 : Math.round(Number(currentValue))}
          </Text>
        </View>
        <View style={{ width: '100%' }} onLayout={onTrackLayout}>
          <Slider
            style={{...styles.slider, marginTop: dragging ? 40 : 20}}
            minimumValue={min}
            maximumValue={max}
            value={ typeof sliderValue !== "number" ? 0 : sliderValue}
            onSlidingStart={() => setDragging(true)}
            onSlidingComplete={() => setDragging(false)}
            onValueChange={(value: number) => {
              if (isNaN(value)) {
                setSliderValue(0);
                if(callBack) callBack(0)
              } else {
                setSliderValue(value);
                if(callBack) callBack(Math.round(value));
              }
            }}
          />
        </View>
        <View style={styles.valueContainer}>
          <Text style={styles.label}>{min}</Text>
          <Text style={styles.label}>{max}</Text>
        </View>


      </View>
    );
  }

  if (type === 'parity') {
    return (
      <View style={styles.containerForParity}>
        <View style={{ width: '100%' }} onLayout={onTrackLayout}>
        <Slider
          style={{...styles.slider, marginTop: dragging ? 40 : 17}}
          minimumValue={min}
          maximumValue={max}
          value={typeof sliderValue !== "number" ? 0 : sliderValue}
          onSlidingStart={() => setDragging(true)}
          onSlidingComplete={() => setDragging(false)}
          onValueChange={(value: number) => {
            if (isNaN(value)) {
              setSliderValue(0);
              if(callBack) callBack(0)
            } else {
              setSliderValue(value);
              if(callBack) callBack(Math.round(value));
            }
          }}
          thumbTintColor="#A5CCF2"
          minimumTrackTintColor="#A5CCF2"
          maximumTrackTintColor="#FF4181"
        />
        </View>

        <View style={styles.valueContainer}>
          <Text style={styles.label}>{min}%</Text>
          <Text style={styles.label}>{max}%</Text>
        </View>

        <View style={styles.VectorsContainerTop}>
          <Vectors.ProfilesMaleSign />
          <Vectors.ProfilesFemaleSign />
        </View>

        {/* Badge */}
        <View
          onLayout={onLabelLayout}
          style={[
            styles.sliderValueFollowerTop,
            { transform: [{ translateX: computeX(Number(currentValue) || 0) }] }
          ]}
        >
          <Text style={styles.sliderValue}>
            {typeof currentValue !== "number" ? "" : Math.round(currentValue)}%
          </Text>
        </View>
      </View>
    );
  }

  // Cas range (miblanchard)
  return (
    <View style={styles.container}>
      <View style={{ width: '100%' }} onLayout={onTrackLayout}>
        <SliderRange
          containerStyle={{...styles.slider, marginTop: dragging ? 40 : 17}}
          maximumTrackTintColor="#d3d3d3"
          maximumValue={max}
          minimumTrackTintColor="#1fb28a"
          minimumValue={min}
          value={sliderValue}
          onSlidingStart={() => setDragging(true)}
          onSlidingComplete={() => setDragging(false)}
          onValueChange={(value) => setSliderValue(value)}
          thumbTintColor="#1a9274"
        />
      </View>

      <View style={styles.valueContainer}>
        <Text style={styles.label}>{min}</Text>
        <Text style={styles.label}>
          {max} {translations?.JsonProfilePages?.JsonMyProfileScreen?.JsonYears}
        </Text>
      </View>

      {/* Badge centré sur la moyenne du range */}
      <View
        onLayout={onLabelLayout}
        style={[
          styles.sliderValueFollowerAge,
          { transform: [{ translateX: computeX(Number(currentValue) || 0) }] }
        ]}
      >
        <Text style={styles.sliderValue}>
          {Array.isArray(sliderValue)
            ? `${Math.round(sliderValue[0])}–${Math.round(sliderValue[sliderValue.length - 1])}`
            : Math.round(Number(currentValue))}
        </Text>
      </View>
    </View>
  );
};

export default SliderComponent;
