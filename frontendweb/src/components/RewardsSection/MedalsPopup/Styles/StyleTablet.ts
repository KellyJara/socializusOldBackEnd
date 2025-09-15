// MedalsPopupStyles.ts
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // 🇫🇷 Conteneur principal de la popup. Taille et alignement réduits.
  // 🇬🇧 Main popup container. Reduced size and alignment.
  container: {
    marginTop:'4%',
    width: '90%', // 🇫🇷 Prend moins d'espace horizontal
    maxWidth: 400, // 🇫🇷 Limite la largeur sur les grands écrans
    //height:'80%',
    backgroundColor: '#f0f0f0',
    borderRadius: 15,
    padding: 20,
    alignSelf: 'center', // 🇫🇷 Centre le conteneur lui-même
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },

  titleContainer: {
    marginBottom: 15,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // 🇫🇷 Boutons compacts, plus de dimensions relatives à l'écran.
  // 🇬🇧 Compact buttons, no longer using screen-relative dimensions.
  button: {
    backgroundColor: 'white',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },

  buttonContainer: {
    // 🇫🇷 Ce style est redondant avec le style 'button' ci-dessus.
    // Il est laissé ici pour l'exemple, mais pourrait être supprimé.
    // 🇬🇧 This style is redundant with the 'button' style above.
    // It's left here for example, but could be removed.
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },

  textContainer: {
    flex: 1,
    paddingLeft: 10,
  },

  // 🇫🇷 Image plus petite
  // 🇬🇧 Smaller image
  imgBord: {
    width: 60,
    height: 60,
    borderRadius: 30, // 🇫🇷 Ronde pour un look moderne
  },

  // 🇫🇷 Styles de texte et séparateurs simplifiés, ajustés pour la taille plus petite.
  // 🇬🇧 Simplified text and separator styles, adjusted for smaller size.
  goldText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  rubyText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E84857',
  },
  emeraldText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#42DB71',
  },
  diamondText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#7ACEFA',
  },

  separatorG: {
    borderTopWidth: 1,
    borderTopColor: '#FFD700',
    width: '80%',
    marginVertical: 10,
    alignSelf: 'center',
  },
  separatorR: {
    borderTopWidth: 1,
    borderTopColor: '#E84857',
    width: '80%',
    marginVertical: 10,
    alignSelf: 'center',
  },
  separatorE: {
    borderTopWidth: 1,
    borderTopColor: '#42DB71',
    width: '80%',
    marginVertical: 10,
    alignSelf: 'center',
  },
  separatorD: {
    borderTopWidth: 1,
    borderTopColor: '#7ACEFA',
    width: '80%',
    marginVertical: 10,
    alignSelf: 'center',
  },

  button2: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginTop: 15,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
  buttonClose: {
    backgroundColor: '#007AFF',
  },
});

export default styles;