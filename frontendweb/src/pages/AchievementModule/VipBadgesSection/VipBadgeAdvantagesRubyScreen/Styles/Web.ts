// Fr  Styles web VipBadgeAdvantagesRubyScreen( FrameFigma052B )
// En  Web Styles VipBadgeAdvantagesRubyScreen( FrameFigma052B )

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // Fr  Conteneur principal centré
  // En  Main centered container
  container: {
    flex: 1,
    alignItems: 'center',
  },

  // Fr  Conteneur du titre
  // En  Title container
  titleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '5%',
    marginBottom: '5%',
  },

  // Fr  Titre centré en gras
  // En  Bold centered title
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 13,
  },

  // Fr  Carte avec ombre, arrondie, en ligne
  // En  Card with shadow, rounded, row layout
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

  // Fr  Image d’arrière-plan positionnée en absolu
  // En  Background image with absolute positioning
  backgroundImage: {
    position: 'absolute',
    marginLeft: '-41%',
    marginTop: '-5%',
    width: '140%',
    height: '138%',
    opacity: 0.9,
  },

  // Fr  Titre rubis centré en rouge
  // En  Ruby title centered in red
  rubyTitle: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#E84857',
    textAlign: 'center',
  },

  // Fr  Séparateur horizontal rouge
  // En  Red horizontal separator
  separatorR: {
    borderTopWidth: 2,
    borderTopColor: '#E84857',
    width: '70%',
    marginTop: '3%',
    marginBottom: '12%',
  },

  // Fr  Conteneur de texte centré
  // En  Centered text container
  textContainer: {
    alignItems: 'center',
    marginBottom: '10%',
  },

  // Fr  Texte de carte en gras
  // En  Bold card text
  cardText: {
    fontWeight: 'bold',
    alignItems: 'center',
    marginBottom: '3%',
  },

  // Fr  Image principale de la carte
  // En  Main image of the card
  img: {
    width: 150,
    height: 150,
    position: 'relative',
    marginBottom: '-5%',
    marginTop: '-10%',
  },

  // Fr  Bouton gris avec ombre et texte centré
  // En  Grey button with shadow and centered text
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

  // Fr  Petite image positionnée à gauche
  // En  Small image positioned to the left
  imgsmall: {
    width: 75,
    height: 75,
    position: 'relative',
    marginLeft: '-15%',
    marginTop: '-5%',
    marginRight: '-5%',
  },

  // Fr  Texte blanc centré sur les boutons
  // En  Centered white text on buttons
  textbutton: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  // Fr  Bouton d’invitation vert avec ombre
  // En  Green invite button with shadow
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

  // Fr  Conteneur défilable
  // En  Scrollable container
  scrollContainer: {
    alignItems: 'center',
    paddingBottom: 40,
    width: '100%',
  },

  // Fr  Conteneur icône + texte en ligne
  // En  Icon + text row container
  iconTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Fr  Bouton cellule avec largeur fixe
  // En  Cell button with fixed width
  cellButton: {
    width: '80%',
    marginBottom: 16,
  },

  // Fr  Texte du bouton de navigation
  // En  Navigation button text
  textButtonNavigate: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 12,
  },

  // Fr  Conteneur centré sur toute la largeur
  // En  Full-width centered container
  centerContainer: {
    alignItems: 'center',
    flex: 1,
    width: '100%',
  },
});

export default styles;
