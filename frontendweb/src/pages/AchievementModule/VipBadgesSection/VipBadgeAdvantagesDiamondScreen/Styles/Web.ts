// 🇫🇷 Styles Web pour l’écran VipBadgeAdvantagesDiamondScreen (FrameFigma052D)
// 🇬🇧 Web styles for the VipBadgeAdvantagesDiamondScreen (FrameFigma052D)

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // 🇫🇷 Conteneur principal de l’écran
  // 🇬🇧 Main container of the screen
  container: {
    flex: 1,
    alignItems: 'center',
  },

  // 🇫🇷 Conteneur pour le titre principal
  // 🇬🇧 Container for the main title
  titleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '5%',
    marginBottom: '5%',
  },

  // 🇫🇷 Style du titre
  // 🇬🇧 Title text style
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 13,
  },

  // 🇫🇷 Carte blanche contenant les infos du badge
  // 🇬🇧 White card container for badge info
  card: {
    backgroundColor: 'white',
    flexDirection: 'row',
    borderRadius: 40,
    marginTop: '5%',
    marginBottom: '5%',
    width: 355,
    height: 395,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    alignSelf: 'center',
  },

  // 🇫🇷 Image de fond décorative en position absolue
  // 🇬🇧 Decorative background image (absolute position)
  backgroundImage: {
    position: 'absolute',
    marginLeft: '-41%',
    marginTop: '-5%',
    width: '140%',
    height: '138%',
    opacity: 0.9,
  },

  // 🇫🇷 Titre spécifique au badge diamant
  // 🇬🇧 Diamond badge title
  diamondTitle: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#7ACEFA',
    textAlign: 'center',
  },

  // 🇫🇷 Ligne de séparation pour la section diamant
  // 🇬🇧 Section separator line for diamond
  separatorD: {
    borderTopWidth: 2,
    borderTopColor: '#7ACEFA',
    width: '70%',
    marginTop: '3%',
    marginBottom: '12%',
  },

  // 🇫🇷 Conteneur pour le texte descriptif
  // 🇬🇧 Container for feature list text
  textContainer: {
    alignItems: 'center',
    marginBottom: '10%',
  },

  // 🇫🇷 Texte des fonctionnalités (bullet points)
  // 🇬🇧 Feature description (bullet points)
  cardText: {
    fontWeight: 'bold',
    alignItems: 'center',
    marginBottom: '3%',
  },

  // 🇫🇷 Image du badge (grande)
  // 🇬🇧 Badge image (large)
  img: {
    width: 150,
    height: 150,
    position: 'relative',
    marginBottom: '-5%',
    marginTop: '-10%',
  },

  // 🇫🇷 Bouton gris avec texte et icône
  // 🇬🇧 Grey button with text and icon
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

  // 🇫🇷 Petite version de l’image du badge
  // 🇬🇧 Small badge image
  imgsmall: {
    width: 75,
    height: 75,
    position: 'relative',
    marginLeft: '-15%',
    marginTop: '-5%',
    marginRight: '-5%',
  },

  // 🇫🇷 Texte du bouton principal
  // 🇬🇧 Text inside main button
  textbutton: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  // 🇫🇷 Style du bouton d’invitation
  // 🇬🇧 Invite button style
  buttonInvite: {
    borderColor: '#fff',
    borderRadius: 10,
    height: 30,
    width: 200,
    overflow: 'hidden',
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
    backgroundColor: '#59C09B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // 🇫🇷 Conteneur de scroll principal
  // 🇬🇧 Main scroll container
  scrollContainer: {
    alignItems: 'center',
    paddingBottom: 40,
    width: '100%',
  },

  // 🇫🇷 Conteneur pour l’icône et le texte alignés
  // 🇬🇧 Container for icon and text aligned
  iconTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // 🇫🇷 Conteneur du bouton dans la carte
  // 🇬🇧 Button container inside card
  cellButton: {
    width: '80%',
    marginBottom: 16,
  },

  // 🇫🇷 Texte du bouton de navigation
  // 🇬🇧 Text for the navigation button
  textButtonNavigate: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 12,
  },

  // 🇫🇷 Conteneur central de la carte (alignement vertical)
  // 🇬🇧 Central container of the card (vertical alignment)
  centerContainer: {
    alignItems: 'center',
    flex: 1,
    width: '100%',
  },
});

export default styles;
