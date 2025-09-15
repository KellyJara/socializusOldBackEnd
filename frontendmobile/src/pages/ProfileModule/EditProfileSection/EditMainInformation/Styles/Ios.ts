import { StyleSheet, Platform, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    width: '100%',
  },
  
  editProfileContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  profileImageContainer: {
    paddingTop: height * 0.02,      // 8% de la hauteur de l'écran
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: width * 0.25,             // 30% de la largeur de l'écran
    height: width * 0.25,            // 30% de la largeur de l'écran (image carrée)
    borderRadius: (width * 0.3) / 2, // 50% de la largeur de l'image pour obtenir un cercle
  },
  camera: {
    position: 'absolute',
    top: width * 0.22,               // Même hauteur que l'image pour être aligné en bas de l'image
    right: width * 0.4,            // 37% de la largeur de l'écran
  },
  compte: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: height * 0.1,           // 10% de la hauteur de l'écran
  },
  ButtonPerso: {
    borderWidth: 1,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    width: width * 0.45,            // 45% de la largeur de l'écran
    height: height * 0.06,          // 6% de la hauteur de l'écran
    justifyContent: 'center',
    alignItems: 'center',
  },
  textButtonPersoPro: {
    fontSize: width * 0.04,         // Taille de police adaptative (environ 16px pour un écran classique)
    fontWeight: 'bold',
  },
  ButtonPro: {
    borderWidth: 1,
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
    width: width * 0.45,            // 45% de la largeur de l'écran
    height: height * 0.06,          // 6% de la hauteur de l'écran
    justifyContent: 'center',
    alignItems: 'center',
  },
  userForm: {
    width: '100%',
    alignItems: 'center',
  },
  inputContainer: {
    width: width * 0.9,             // 90% de la largeur de l'écran
    height: Platform.OS === 'ios' ? height * 0.08 : 'auto', // Hauteur spécifique pour iOS
    marginVertical: height * 0.015, // 1.5% de la hauteur de l'écran
  },
  vectorLangage: {
    width: width * 0.075,           // 7.5% de la largeur de l'écran (environ 30px)
    height: width * 0.075,          // 7.5% de la largeur de l'écran (carré)
    marginLeft: width * 0.03,       // 5% de la largeur de l'écran
  },
  label: {
    paddingVertical: '2%',
    width: width * 0.9,             // 90% de la largeur de l'écran
    fontSize: width * 0.04,         // Taille de police adaptative (environ 16px pour un écran classique)
    fontStyle: 'italic',
    fontWeight: '400',
    lineHeight: 24,
    color: '#C4C4C4',
  },
  containerWithIcon: {
    flexDirection: 'row',
    height: Platform.OS === 'ios' ? height * 0.05 : 'auto', // Hauteur spécifique pour iOS
    alignItems: 'center',
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 20,
    overflow: 'hidden',
  },
  pickerStyle: {
    width: width * 0.7,            // 75% de la largeur de l'écran
  },
  flagStyle: {
    width: width * 0.07,            // 6% de la largeur de l'écran (environ 24px)
    height: width * 0.07,           // 6% de la largeur de l'écran
  },
  headerError: {
    backgroundColor: 'red',
    padding: width * 0.05,          // 5% de la largeur de l'écran
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  headerErrorText: {
    color: 'white',
    fontSize: width * 0.045,        // Taille de police adaptative (environ 18px pour un écran classique)
    fontWeight: 'bold',
  },
  errorText: {
    alignContent: 'center',
    textAlign: 'center',
    color: 'red',
    fontSize: width * 0.035,        // Taille de police adaptative (environ 14px pour un écran classique)
    marginVertical: height * 0.005, // 0.5% de la hauteur de l'écran
  },
  suggestionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: height * 0.01,       // 1% de la hauteur de l'écran
  },
  suggestionText: {
    color: 'blue',
    fontSize: width * 0.035,        // Taille de police adaptative (environ 14px pour un écran classique)
    marginHorizontal: width * 0.012, // 1.2% de la largeur de l'écran
    marginBottom: height * 0.005,   // 0.5% de la hauteur de l'écran
    textDecorationLine: 'underline',
  },
  suggestionButton: {
    backgroundColor: 'white',
    borderColor: '#59C09B',
    borderWidth: 1,
    borderRadius: 5,
    padding: width * 0.02,          // 2% de la largeur de l'écran
    margin: width * 0.012,          // 1.2% de la largeur de l'écran
  },
    noOutline: {
  },
});

export default styles;
