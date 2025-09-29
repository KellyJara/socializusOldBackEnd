import { View, Text, Platform, LayoutChangeEvent } from 'react-native';
import React, { useEffect, useState } from 'react';
import Vectors from '../../../constants/Vectors';
import { Slider as SliderRange } from '@miblanchard/react-native-slider';
import { TranslationObject } from '../../../redux/Features/Language/TranslationsType';

import styles from './Styles/Web';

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


interface SliderComponentProps{
  min: number;
  max: number;
  sliderValue: number[] | number;
  setSliderValue: (_value:number[]|number)=>void;
  type?: string;
  translations?: TranslationObject;
  callBack?: (_value:number)=>void | null;
}

// constants
const THUMB_VISUAL_SIZE = 25;       // taille visuelle approximative du pouce
const TRACK_SIDE_PADDING = 0;       // padding latéral de ta piste (si tu en as)

// bornage
const clamp = (v:number, a:number, b:number) => Math.max(a, Math.min(v, b));

const SliderComponent = ({min, max, sliderValue, setSliderValue, type = '', translations, callBack}: SliderComponentProps) => {
  const [trackWidth, setTrackWidth] = useState(0);
  const [trackWidth2, setTrackWidth2] = useState(0);
  const [labelWidth, setLabelWidth] = useState(0);
  const [labelWidth2, setLabelWidth2] = useState(0);
  const [dragging, setDragging] = useState(false);
// valeur numérique courante (moyenne si range)

// calcule le X pour centrer le badge sur le pouce, sans absolute
const computeX = (val: number) => {
  if (!trackWidth) return 0;
  const v = clamp(val, min, max);
  const progress = (v - min) / (max - min || 1);

  // largeur utile de la piste (moins padding)
  const usable = Math.max(trackWidth - 2 * TRACK_SIDE_PADDING, 0);

  // position du centre du pouce sur la piste
  const thumbCenterX = TRACK_SIDE_PADDING + progress * (usable - THUMB_VISUAL_SIZE) + THUMB_VISUAL_SIZE / 2;

  // on centre le badge sur le pouce (– labelWidth/2)
  return Math.max(0, thumbCenterX - (labelWidth || 0) / 2);
};

  const onTrackLayout = (e: LayoutChangeEvent) => {
    setTrackWidth(e.nativeEvent.layout.width);
  };
  const onTrackLayout2 = (e: LayoutChangeEvent) => {
    setTrackWidth2(e.nativeEvent.layout.width);
  };

  const onLabelLayout = (e: LayoutChangeEvent) => {
    setLabelWidth(e.nativeEvent.layout.width);
  };
  const onLabelLayout2 = (e: LayoutChangeEvent) => {
    setLabelWidth2(e.nativeEvent.layout.width);
  };

  // valeur numérique “courante” (si range, on prend la moyenne des deux pour centrer)
  const currentValue = Array.isArray(sliderValue)
    ? (sliderValue.length === 1 ? sliderValue[0] : (sliderValue[0] + sliderValue[sliderValue.length - 1]) / 2)
    : sliderValue;

  useEffect(() => {
    // debug
    console.log({ trackWidth, labelWidth, currentValue, x: computeX(Number(currentValue)) });
  }, [trackWidth, labelWidth, currentValue]);

  if (type === '') {
    return (
    <View style={{...styles.container, marginTop: dragging ? 40 : 20,}}>
      {/* Ligne du badge (reste dans le flux) */}
      <View
        onLayout={onLabelLayout}
        style={[
          styles.sliderValueFollower, // PAS d'absolute ici
          { transform: [{ translateX: computeX(Number(currentValue) || 0) }] },
        ]}
      >
        <Text style={{ ...styles.sliderValue, transform: [{translateY: dragging ? -30 : -17}] }}>
          {isNaN(Math.round(Number(currentValue))) ? 0 : Math.round(Number(currentValue))}
        </Text>
      </View>

      {/* Ligne de la piste (mesure de largeur) */}
      <View style={{ width: '100%' }} onLayout={onTrackLayout}>
        <Slider
          style={styles.slider}
          minimumValue={min}
          maximumValue={max}
          value={typeof sliderValue !== 'number' ? 0 : sliderValue}
          onSlidingStart={() => setDragging(true)}
          onSlidingComplete={() => setDragging(false)}
          onValueChange={(value: number) => {
            if (isNaN(value)) {
              setSliderValue(0);
              if (callBack) callBack(0);
            } else {
              setSliderValue(value);
              if (callBack) callBack(Math.round(value));
            }
          }}
        />
      </View>

      {/* Bornes */}
      <View style={styles.valueContainer}>
        <Text style={styles.label}>{min}</Text>
        <Text style={styles.label}>{max}</Text>
      </View>
    </View>

    );
  }

/*  const PARITY_SIDE_GUTTER = 32;     // marge latérale spécifique au mode parity (icônes)
  const PARITY_BADGE_MARGIN = 4;     // petite marge pour éviter que le badge touche les bords
  // Spécifique au type "parity" : tient compte d'un gutter plus large pour les icônes
  const computeX2 = (val: number) => {
    if (!trackWidth2) return 0;

    const v = clamp(val, min, max);
    const progress = (v - min) / (max - min || 1);

    // largeur utile en tenant compte des icônes/gutters
    const usable = Math.max(trackWidth2 - 2 * PARITY_SIDE_GUTTER, 0);

    // centre du pouce sur la piste
    const thumbCenterX = PARITY_SIDE_GUTTER + progress * (usable - THUMB_VISUAL_SIZE) + THUMB_VISUAL_SIZE / 0.5;

    // position brute du badge (centré sous/au-dessus du pouce)
    const rawX = thumbCenterX - (labelWidth2 || 0) / 0.5;

    // on s'assure que le badge reste entièrement visible
    const minX = PARITY_BADGE_MARGIN;
    const maxX = Math.max(trackWidth2 - (labelWidth2 || 0) - PARITY_BADGE_MARGIN, 0);
    
    if (val < 60 && val > 40) return (clamp(rawX, minX, maxX)) - 250;
    if (val >= 70 && val < 80) return (clamp(rawX, minX, maxX)) - 235;
    if (val >= 80 && val <= 99) return (clamp(rawX, minX, maxX)) - 227;
    if (val === 100) return (clamp(rawX, minX, maxX)) - 210;
    if (val < 70 && val >= 60) return (clamp(rawX, minX, maxX)) - 240;
    if (val <= 40 && val > 30) return (clamp(rawX, minX, maxX)) - 260;
    if (val <= 30 && val > 11) return (clamp(rawX, minX, maxX)) - 270;
    if (val === 10 || val === 11) return (clamp(rawX, minX, maxX)) - 280;
    if (val <= 9) return (clamp(rawX, minX, maxX)) - 300;
    return (clamp(rawX, minX, maxX));
    //return clamp(val, min, max);
  };
*/

  // util générique — version correcte sans retirer THUMB_VISUAL_SIZE
  const computeBadgeX = (
    val: number,
    trackW: number,
    labelW: number,
    sidePadding: number,
    badgeMargin: number
  ) => {
    if (!trackW) return 0;

    const v = clamp(val, min, max);
    const progress = (v - min) / (max - min || 1);

    // largeur utile (si tu as un gutter/padding visuel, il reste ici)
    const usable = Math.max(trackW - 2 * sidePadding, 0);

    // *** la valeur se mappe au CENTRE du pouce sur toute la largeur utile ***
    const thumbCenterX = sidePadding + progress * usable;

    // centre le badge + clamp pour rester visible
    const rawX = thumbCenterX - (labelW || 0) / 2;
    const minX = sidePadding + badgeMargin;
    const maxX = Math.max(trackW - sidePadding - (labelW || 0) - badgeMargin, 0);

    return clamp(rawX, minX, maxX);
  };


  // version "parity" (gutter élargi pour laisser respirer les icônes)
  const PARITY_SIDE_GUTTER = 32;
  const PARITY_BADGE_MARGIN = 4;

  const computeX2 = (val:number) => computeBadgeX(val, trackWidth2, labelWidth2, PARITY_SIDE_GUTTER, PARITY_BADGE_MARGIN);

  if (type === 'parity') {
    return (
      <View style={styles.containerForParity}>
        <View style={styles.VectorsContainerTop}>
          <Vectors.ProfilesMaleSign />
          <Vectors.ProfilesFemaleSign />
        </View>

        {/* Conteneur de piste + badge, mesuré, en position relative */}
        <View
          style={{ width: '100%', position: 'relative' }}
          onLayout={onTrackLayout2}
        >
          {/* Badge */}
          {(Number(currentValue) !== 0 && Number(currentValue) !== 100) && (
            <View
              onLayout={onLabelLayout2}
              pointerEvents="none"
              style={[
                { position: 'absolute', left: 0, top: -24 }, // ajuste top selon ton design
                { transform: [{ translateX: computeX2(Number(currentValue) || 0) }] },
              ]}
            >
              <Text style={{ ...styles.sliderValue, transform: [{ translateY: dragging ? -17 : 5 }] }}>
                {Number.isFinite(Number(currentValue)) ? Math.round(Number(currentValue)) : ''}%
              </Text>
            </View>
          )}

          {/* Piste */}
          <Slider
            style={{ ...styles.slider, marginTop: dragging ? 40 : 17 }}
            minimumValue={min}
            maximumValue={max}
            value={typeof sliderValue !== 'number' ? 0 : sliderValue}
            onSlidingStart={() => setDragging(true)}
            onSlidingComplete={() => setDragging(false)}
            onValueChange={(value: number) => {
              const v = isNaN(value) ? 0 : value;
              setSliderValue(v);
              if (callBack) callBack(Math.round(v));
            }}
            thumbTintColor="#A5CCF2"
            minimumTrackTintColor="#A5CCF2"
            maximumTrackTintColor="#FF4181"
          />
        </View>

        <View style={styles.valueContainer}>
          <Text style={{ ...styles.label, fontWeight: currentValue === 0 ? 'bold' : 'normal' }}>{min}%</Text>
          <Text style={{ ...styles.label, fontWeight: currentValue === 100 ? 'bold' : 'normal' }}>{max}%</Text>
        </View>
      </View>
    );
  }


  // Cas range (miblanchard)
  return (
    <View style={styles.container}>
      
      {/* Badge centré sur la moyenne du range */}
      <View
        onLayout={onLabelLayout}
        style={[styles.sliderValueFollowerAge]}
      >
        <Text style={styles.sliderValue}>
          {Array.isArray(sliderValue)
            ? `${Math.round(sliderValue[0])}–${Math.round(sliderValue[sliderValue.length - 1])}`
            : Math.round(Number(currentValue))}
        </Text>
      </View>

      <View style={{ width: '100%' }} onLayout={onTrackLayout}>
        <SliderRange
          containerStyle={styles.slider}
          maximumTrackTintColor="#d3d3d3"
          maximumValue={max}
          minimumTrackTintColor="#1fb28a"
          minimumValue={min}
          value={sliderValue}
          onSlidingStart={() => setDragging(true)}
          onSlidingComplete={() => setDragging(false)}
          onValueChange={(value) => {
            const roundedValue = [Math.round(value[0]), Math.round(value[1])];
            setSliderValue(roundedValue);
          }}
          thumbTintColor="#1a9274"
        />
      </View>

      <View style={styles.valueContainer}>
        <Text style={styles.label}>{min}</Text>
        <Text style={styles.label}>
          {max} {translations?.JsonProfilePages?.JsonMyProfileScreen?.JsonYears}
        </Text>
      </View>


    </View>
  );
};

export default SliderComponent;
