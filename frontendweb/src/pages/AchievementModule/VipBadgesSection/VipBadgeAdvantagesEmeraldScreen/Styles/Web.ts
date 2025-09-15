// Fr  Styles Web VipBadgeAdvantagesEmeraldScreen (FrameFigma052C)
// En   Web Styles VipBadgeAdvantagesEmeraldScreen (FrameFigma052C)

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // Fr  Conteneur principal centré horizontalement, prend tout l'espace
  // En   Main container centered horizontally, takes full space
  container: {
    flex: 1,
    alignItems: 'center',
  },

  // Fr  Conteneur du titre, centré avec marges verticales
  // En   Title container, centered with vertical margins
  titleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '5%',
    marginBottom: '5%',
  },

  // Fr  Style du titre : texte en gras, centré, taille petite
  // En   Title style: bold text, centered, small size
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 13,
  },

  // Fr  Carte avec fond blanc, bord arrondi, taille fixe, ombre iOS et Android, centrée
  // En   Card with white background, rounded corners, fixed size, iOS and Android shadows, centered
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

  // Fr  Image de fond positionnée absolument avec marges négatives et opacité réduite
  // En   Background image positioned absolutely with negative margins and reduced opacity
  backgroundImage: {
    position: 'absolute',
    marginLeft: '-41%',
    marginTop: '-5%',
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
    alignItems: 'center',
    marginBottom: '10%',
  },

  // Fr  Texte de la carte en gras, centré avec marge en bas
  // En   Bold text inside the card, centered with bottom margin
  cardText: {
    fontWeight: 'bold',
    alignItems: 'center',
    marginBottom: '3%',
  },

  // Fr  Image principale (grande) avec marges négatives
  // En   Main image (large) with negative margins
  img: {
    width: 150,
    height: 150,
    position: 'relative',
    marginBottom: '-5%',
    marginTop: '-10%',
  },

  // Fr  Bouton gris foncé avec ombre, bord arrondi et hauteur fixe
  // En   Dark grey button with shadow, rounded corners, and fixed height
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

  // Fr  Petite image avec marges négatives
  // En   Small image with negative margins
  imgsmall: {
    width: 75,
    height: 75,
    position: 'relative',
    marginLeft: '-15%',
    marginTop: '-5%',
    marginRight: '-5%',
  },

  // Fr  Texte du bouton : centré, blanc, en gras et taille moyenne
  // En   Button text: centered, white, bold, and medium size
  textbutton: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  // Fr  Bouton d'invitation vert avec ombre, bord arrondi et centrage du contenu
  // En   Green invite button with shadow, rounded borders, and content centered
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

  // Fr  Conteneur de scroll avec alignement centré, padding en bas et largeur pleine
  // En   Scroll container with centered alignment, bottom padding and full width
  scrollContainer: {
    alignItems: 'center',
    paddingBottom: 40,
    width: '100%',
  },

  // Fr  Conteneur pour aligner l'icône et le texte en ligne
  // En   Container to align the icon and text in a row
  iconTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Fr  Conteneur du bouton avec largeur à 80% et marge inférieure
  // En   Button container with 80% width and bottom margin
  cellButton: {
    width: '80%',
    marginBottom: 16,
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
    width: '100%',
  },

});

export default styles;
