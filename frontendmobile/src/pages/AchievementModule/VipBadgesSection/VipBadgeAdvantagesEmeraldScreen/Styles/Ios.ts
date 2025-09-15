// Fr  Styles Ios VipBadgeAdvantagesEmeraldScreen (FrameFigma052C)
// En   Ios Styles VipBadgeAdvantagesEmeraldScreen (FrameFigma052C)

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // Fr  Conteneur principal centré horizontalement, prend tout l'espace
  // En   Main container centered horizontally, takes full space
  container: {
    flex: 1,
    alignItems:'center',
  },

  // Fr  Conteneur du titre, centré avec marges verticales
  // En   Title container, centered with vertical margins
  titleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop:'5%',
    marginBottom:'5%',    
  },

  // Fr  Style du titre : texte en gras, centré, taille petite
  // En   Title style: bold text, centered, small size
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 13,
  },

  // Fr  Carte avec fond blanc, bord arrondi, hauteur fixe, ombre iOS et Android, disposition en ligne
  // En   Card with white background, rounded corners, fixed height, iOS and Android shadows, row layout
  card: {
    backgroundColor: 'white',
    flexDirection:'row',
    borderRadius: 40,
    marginTop: '5%',
    marginBottom: '5%',
    width: '90%',
    height: '55%',
    position: 'relative',
    overflow: 'hidden',
    // iOS boxShadow
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    // Android boxShadow
    elevation: 10,
  },

  // Fr  Image de fond positionnée absolument avec marges négatives et opacité réduite
  // En   Background image positioned absolutely with negative margins and reduced opacity
  backgroundImage: {
    position: 'absolute',
    marginLeft:'-40%',
    marginTop:'-5%',
    width: '140%',
    height: '138%',
    opacity: 0.9,
  },

  // Fr  Titre émeraude, texte en gras, taille grande, couleur verte, centré
  // En   Emerald title, bold text, large size, green color, centered
  emeraldTitle: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#42DB71',
    textAlign: 'center',
  },

  // Fr  Séparateur horizontal vert émeraude avec marges haut et bas
  // En   Emerald horizontal separator with top and bottom margins
  separatorE: {
    borderTopWidth: 2,
    borderTopColor: '#42DB71',
    width: '70%',
    marginTop: '3%',
    marginBottom: '12%',
  },

  // Fr  Conteneur de texte centré avec marge en bas
  // En   Centered text container with bottom margin
  textContainer: {
    alignItems:'center',
    marginBottom:'10%',
  },

  // Fr  Texte gras avec alignement centre et marge en bas dans la carte
  // En   Bold text with center alignment and bottom margin inside the card
  cardText: {
    fontWeight: 'bold',
    alignItems: 'center',
    marginBottom: '3%',
  },

  // Fr  Image principale avec taille fixe et marges négatives (position relative)
  // En   Main image with fixed size and negative margins (relative position)
  img: {
    width: 150,
    height:  150,
    position: 'relative',
    marginBottom:'-5%',
    marginTop:'-10%',
  },

  // Fr  Bouton gris foncé positionné en bas, bord arrondi, ombre, centrage contenu et disposition en ligne
  // En   Dark grey button positioned at bottom, rounded corners, shadow, centered content and row layout
  buttonGrey: {
    position: 'absolute',
    bottom: 20,
    flexDirection:'row',
    borderColor: '#fff',
    borderRadius: 10,
    height: '12%',
    width: '60%',
    overflow: 'hidden',
    // iOS boxShadow
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    // Android boxShadow
    elevation: 10,
    backgroundColor: '#505050',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Fr  Petite image (étoile) avec taille fixe et marges négatives
  // En   Small image (star) with fixed size and negative margins
  imgsmall: {
    width: 75,
    height: 75,
    position: 'relative',
    marginLeft:'-10%',
    marginTop: '-8%',
    marginRight: '-5%',
  },

  // Fr  Texte du bouton : gras, blanc, taille moyenne
  // En   Button text: bold, white, medium size
  textbutton: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 18,
  },

  // Fr  Bouton d’invitation vert avec bord blanc, ombre, centrage contenu
  // En   Invite button green with white border, shadow, centered content
  buttonInvite: {
    borderColor: '#fff',
    borderRadius: 10,
    height: '5%',
    width: '50%',
    overflow: 'hidden',
    // iOS boxShadow
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    // Android boxShadow
    elevation: 10,
    backgroundColor: '#59C09B',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Fr  Conteneur de scroll avec alignement centré, padding en bas et largeur pleine
  // En   Scroll container with centered alignment, bottom padding and full width
  scrollContainer: {
    alignItems: 'center',
    paddingBottom: 40,
    width: '100%',
  },

  // Fr  Conteneur du bouton avec largeur à 80% et marge inférieure
  // En   Button container with 80% width and bottom margin
  cellButton: {
    width: '80%',
    marginBottom: 16,
  },

  // Fr  Conteneur pour aligner l'icône et le texte en ligne, centrés horizontalement et verticalement
  // En   Container to align icon and text in row, centered horizontally and vertically
  iconTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Fr  Texte pour navigation dans bouton : gras, blanc, petit texte
  // En   Navigation button text: bold, white, small font
  textButtonNavigate: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 12,
  },

  // Fr  Conteneur centré et flexible (prend tout l'espace)
  // En   Centered and flexible container (takes full space)
  centerContainer: {
    alignItems: 'center',
    flex: 1,
  },
});

export default styles;
