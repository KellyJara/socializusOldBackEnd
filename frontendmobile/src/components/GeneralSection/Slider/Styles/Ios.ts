// ./Styles/Ios.ts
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
    width: '90%',
  },
  containerForParity: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 30,
    width: '90%',
  },
  label: { fontSize: 15 },
  // iOS rend le slider un peu plus haut par défaut
  slider: { width: '100%', height: 44 },

  valueContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },

  VectorsContainerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: -10,
    position: 'absolute',
  },

  // 🔽 Badges “suiveurs”
  sliderValueFollower: {
    position: 'absolute',
    top: 0,
    left: 0,
    // Sur iOS, on monte légèrement pour compenser la hauteur du slider
    marginTop: 42,
  },
  sliderValueFollowerTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    marginTop: -22,
  },
  sliderValueFollowerAge: {
    position: 'absolute',
    top: 0,
    left: 0,
    marginTop: 12,
  },

  sliderValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default styles;
