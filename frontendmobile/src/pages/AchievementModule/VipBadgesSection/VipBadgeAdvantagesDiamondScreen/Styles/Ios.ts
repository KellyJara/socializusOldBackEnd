// 🇫🇷 Styles iOS pour l’écran VipBadgeAdvantagesDiamondScreen (FrameFigma052D)
// 🇬🇧 iOS styles for the VipBadgeAdvantagesDiamondScreen (FrameFigma052D)

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // 🇫🇷 Conteneur principal
  // 🇬🇧 Main container
  container: {
    flex: 1,
    alignItems: 'center',
  },

  // 🇫🇷 Conteneur du titre principal
  // 🇬🇧 Container for main title
  titleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '5%',
    marginBottom: '5%',
  },

  // 🇫🇷 Style du texte du titre
  // 🇬🇧 Style for the title text
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 13,
  },

  // 🇫🇷 Carte principale contenant les avantages
  // 🇬🇧 Main card containing benefits
  card: {
    backgroundColor: 'white',
    flexDirection: 'row',
    borderRadius: 40,
    marginTop: '5%',
    marginBottom: '5%',
    width: '90%',
    position: 'relative',
    overflow: 'hidden',
    // 🇫🇷 Ombre pour iOS
    // 🇬🇧 Shadow for iOS
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    // 🇫🇷 Ombre Android (juste au cas où multiplateforme)
    // 🇬🇧 Android shadow fallback (in case of multiplatform)
    elevation: 10,
  },

  // 🇫🇷 Image de fond décorative
  // 🇬🇧 Decorative background image
  backgroundImage: {
    position: 'absolute',
    marginLeft: '-40%',
    marginTop: '-5%',
    width: '140%',
    height: '138%',
    opacity: 0.9,
  },

  // 🇫🇷 Titre "Diamond"
  // 🇬🇧 Diamond title
  diamondTitle: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#7ACEFA',
    textAlign: 'center',
  },

  // 🇫🇷 Séparateur horizontal
  // 🇬🇧 Horizontal separator
  separatorD: {
    borderTopWidth: 2,
    borderTopColor: '#7ACEFA',
    width: '70%',
    marginTop: '3%',
    marginBottom: '12%',
  },

  // 🇫🇷 Conteneur des textes de description
  // 🇬🇧 Container for description texts
  textContainer: {
    alignItems: 'center',
    marginBottom: '10%',
  },

  // 🇫🇷 Texte de chaque point de l’avantage
  // 🇬🇧 Each benefit description text
  cardText: {
    fontWeight: 'bold',
    alignItems: 'center',
    marginBottom: '3%',
  },

  // 🇫🇷 Image principale du badge
  // 🇬🇧 Main badge image
  img: {
    width: 150,
    height: 150,
    position: 'relative',
    marginBottom: '-5%',
    marginTop: '-10%',
  },

  // 🇫🇷 Bouton d'invitation (vert)
  // 🇬🇧 Invite button (green)
  buttonInvite: {
    borderColor: '#fff',
    borderRadius: 10,
    height: '5%',
    width: '50%',
    overflow: 'hidden',
    // 🇫🇷 Ombre pour iOS uniquement
    // 🇬🇧 Shadow for iOS only
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },

  // 🇫🇷 Conteneur horizontal icône + texte
  // 🇬🇧 Icon + text container (horizontal)
  iconTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // 🇫🇷 Conteneur de bouton (dans une cellule ou une section)
  // 🇬🇧 Cell-style button container
  cellButton: {
    width: '80%',
    marginBottom: 16,
  },

  // 🇫🇷 Style du bouton gris (utilisé pour naviguer ou autre action)
  // 🇬🇧 Grey button style (for navigation or actions)
  buttonGrey: {
    backgroundColor: '#505050',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    height: 60,
    width: '100%',
    flexDirection: 'row',
  },

  // 🇫🇷 Image de badge en petit format
  // 🇬🇧 Smaller badge image
  imgsmall: {
    width: 75,
    height: 75,
    position: 'relative',
    marginLeft: '-10%',
    marginTop: '-5%',
    marginRight: '-5%',
  },

  // 🇫🇷 Texte à l’intérieur d’un bouton
  // 🇬🇧 Text inside a button
  textbutton: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  // 🇫🇷 Conteneur du contenu scrollable
  // 🇬🇧 Scrollable container
  scrollContainer: {
    alignItems: 'center',
    paddingBottom: 40,
    width: '100%',
  },

  // 🇫🇷 Texte du bouton secondaire
  // 🇬🇧 Secondary button text
  textButtonNavigate: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 12,
  },

  // 🇫🇷 Conteneur centré verticalement
  // 🇬🇧 Centered vertical container
  centerContainer: {
    alignItems: 'center',
    flex: 1,
  },
});

export default styles;
