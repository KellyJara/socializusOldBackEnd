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
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: "#f5f5f5",
    padding: 2,
    borderRadius: 5
  },
  containerForParity: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 30,
    width: '100%',
  },
  label: { fontSize: 15 },
  slider: { width: '95%', marginTop: 20 },
  valueContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  VectorsContainerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: -20,
    position: 'absolute',
  },

  // 🔽 Les 3 badges “suiveurs” (un par variante)
  sliderValueFollower: {
    position: 'absolute',
    left: 0, // ajuste selon ta maquette
  },
  sliderValueFollowerTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    marginTop: -20,
  },
  sliderValueFollowerAge: {
    position: 'absolute',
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
