// Fr  Styles de CreateActivityTopicScreen(FrameFigma036)
// En  Styles of CreateActivityTopicScreen(FrameFigma036)
import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontWeight: 'bold',
    marginLeft: width * 0.05,  // 5% de la largeur de l'écran
    fontSize: width * 0.045,   // Taille de police adaptative (environ 18px pour un écran classique)
    marginVertical: height * 0.02, // 2% de la hauteur de l'écran pour les marges verticales
  },
  info: {
    width: width * 0.92,       // 92% de la largeur de l'écran
    marginBottom: height * 0.02, // 2% de la hauteur de l'écran
    marginLeft: width * 0.05,  // 5% de la largeur de l'écran
  },
  activityIconContainer: {
    width: width * 0.9,        // 90% de la largeur de l'écran
    height: height * 0.5,      // 50% de la hauteur de l'écran
    flexWrap: 'wrap',
    marginTop: height * 0.02,  // 2% de la hauteur de l'écran pour l'espace supérieur
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
  },
  activityCard: {
    width: width * 0.20,       // 22% de la largeur de l'écran
    height: height * 0.1,     // 12% de la hauteur de l'écran (ajusté pour mieux cadrer les icônes)
    marginVertical: height * 0.01, // 3% de la hauteur de l'écran
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,              // Ombre pour Android
  },
  activityTitle: {
    marginBottom: height * 0.01,  // 1% de la hauteur de l'écran pour l'espacement inférieur
    fontSize: width * 0.031,      // Taille de police adaptative (environ 12.5px pour un écran classique)
  },
  flexView: {
    flex: 1,
    justifyContent: 'center',
  },
});

