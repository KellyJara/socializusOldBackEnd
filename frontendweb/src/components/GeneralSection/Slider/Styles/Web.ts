import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native';


interface StylesType {
  container: ViewStyle;
  containerForParity: ViewStyle;
  label: TextStyle;
  slider: ViewStyle | ImageStyle;
  valueContainer: ViewStyle;
  VectorsContainerTop: ViewStyle;
  sliderValueFollower: ViewStyle;
  sliderValueFollowerTop: ViewStyle;
  sliderValueFollowerAge: ViewStyle;
  sliderValue: TextStyle;
}

const styles: StylesType = StyleSheet.create<StylesType>({
  container: {
    width: '100%',
    padding: 2,
    borderRadius: 5,
  },
  containerForParity: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 30,
    width: '100%',
  },
  label: { fontSize: 15 },
  slider: { width: '95%' },
  valueContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  VectorsContainerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },

  // 🔽 Les 3 badges “suiveurs” (un par variante)
  sliderValueFollower: {
    position: "absolute"
  },
  sliderValueFollowerTop: {
    top: 0,
    left: 0,
    marginTop: -20,
  },
  sliderValueFollowerAge: {
    top: 0,
    left: 0,
    marginTop: 10,
  },

  sliderValue: {
    fontSize: 16,
    fontWeight: 'bold',

  },
});

export default styles;
