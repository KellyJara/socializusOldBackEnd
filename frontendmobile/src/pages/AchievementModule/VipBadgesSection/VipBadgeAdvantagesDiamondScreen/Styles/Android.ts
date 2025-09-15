// 🇫🇷 Styles Android pour l’écran VipBadgeAdvantagesDiamondScreen (FrameFigma052D)
// 🇬🇧 Android styles for the VipBadgeAdvantagesDiamondScreen (FrameFigma052D)

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // 🇫🇷 Conteneur principal de l’écran
  // 🇬🇧 Main container of the screen
  container: {
    flex: 1,
    alignItems: 'center',
  },

  // 🇫🇷 Conteneur du titre principal
  // 🇬🇧 Title section container
  titleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '5%',
    marginBottom: '5%',
  },

  // 🇫🇷 Style du texte du titre
  // 🇬🇧 Title text style
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 13,
  },

  // 🇫🇷 Carte principale affichant les avantages
  // 🇬🇧 Main card displaying badge advantages
  card: {
    backgroundColor: 'white',
    flexDirection: 'row',
    borderRadius: 40,
    marginTop: '5%',
    marginBottom: '5%',
    width: '90%',
    position: 'relative',
    overflow: 'hidden',
    elevation: 10, // 🇫🇷 Ombre sur Android | 🇬🇧 Shadow on Android
  },

  // 🇫🇷 Image de fond décorative de la carte
  // 🇬🇧 Decorative background image inside card
  backgroundImage: {
    position: 'absolute',
    marginLeft: '-40%',
    marginTop: '-5%',
    width: '140%',
    height: '138%',
    opacity: 0.9,
  },

  // 🇫🇷 Titre pour le badge diamant
  // 🇬🇧 Title text for diamond badge
  diamondTitle: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#7ACEFA',
    textAlign: 'center',
  },

  // 🇫🇷 Séparateur horizontal sous le titre
  // 🇬🇧 Horizontal separator under title
  separatorD: {
    borderTopWidth: 2,
    borderTopColor: '#7ACEFA',
    width: '70%',
    marginTop: '3%',
    marginBottom: '12%',
  },

  // 🇫🇷 Conteneur pour les textes descriptifs
  // 🇬🇧 Container for descriptive feature texts
  textContainer: {
    alignItems: 'center',
    marginBottom: '10%',
  },

  // 🇫🇷 Chaque ligne de texte de fonctionnalité
  // 🇬🇧 Each line of feature description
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

  // 🇫🇷 Bouton d'invitation vert
  // 🇬🇧 Green invite button
  buttonInvite: {
    borderColor: '#fff',
    borderRadius: 10,
    height: '5%',
    width: '50%',
    overflow: 'hidden',
    elevation: 10,
    backgroundColor: '#59C09B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // 🇫🇷 Conteneur horizontal icône + texte
  // 🇬🇧 Icon + text horizontal container
  iconTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // 🇫🇷 Conteneur du bouton dans la carte
  // 🇬🇧 Button container inside the card
  cellButton: {
    width: '80%',
    marginBottom: 16,
  },

  // 🇫🇷 Style du bouton gris (navigation)
  // 🇬🇧 Grey button style (navigation)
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
  // 🇬🇧 Small version of badge image
  imgsmall: {
    width: 75,
    height: 75,
    position: 'relative',
    marginLeft: '-10%',
    marginTop: '-5%',
    marginRight: '-5%',
  },

  // 🇫🇷 Texte du bouton principal
  // 🇬🇧 Main button text
  textbutton: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  // 🇫🇷 Conteneur du contenu scrollable
  // 🇬🇧 Scrollable content container
  scrollContainer: {
    alignItems: 'center',
    paddingBottom: 40,
    width: '100%',
  },

  // 🇫🇷 Texte à l’intérieur du bouton gris
  // 🇬🇧 Text inside grey navigation button
  textButtonNavigate: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 12,
  },

  // 🇫🇷 Conteneur central vertical (carte)
  // 🇬🇧 Central vertical container (card)
  centerContainer: {
    alignItems: 'center',
    flex: 1,
  },
});

export default styles;
