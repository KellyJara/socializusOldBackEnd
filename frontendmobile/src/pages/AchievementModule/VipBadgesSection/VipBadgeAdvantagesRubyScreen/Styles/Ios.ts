// Fr  Styles Ios VipBadgeAdvantagesRubyScreen( FrameFigma052B )
// En   Styles Ios VipBadgeAdvantagesRubyScreen( FrameFigma052B )

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // Fr  Conteneur principal centré
  // En  Main centered container
  container: {
    flex: 1,
    alignItems: 'center',
  },

  // Fr  Conteneur du titre avec marges
  // En  Title container with margins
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

  // Fr  Carte avec bord arrondi, ombre, disposition en ligne
  // En  Card with rounded corners, shadow, and row layout
  card: {
    backgroundColor: 'white',
    flexDirection: 'row',
    borderRadius: 40,
    marginTop: '5%',
    marginBottom: '5%',
    width: '90%',
    height: '55%',
    position: 'relative',
    overflow: 'hidden',
    // Fr  Ombre iOS
    // En  iOS box shadow
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
   
  },

  // Fr  Image d'arrière-plan positionnée en absolu
  // En  Absolute positioned background image
  backgroundImage: {
    position: 'absolute',
    marginLeft: '-40%',
    marginTop: '-5%',
    width: '140%',
    height: '138%',
    opacity: 0.9,
  },

  // Fr  Titre rubis centré
  // En  Centered ruby title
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

  // Fr  Texte en gras pour les cartes
  // En  Bold text for cards
  cardText: {
    fontWeight: 'bold',
    alignItems: 'center',
    marginBottom: '3%',
  },

  // Fr  Grande image avec marges
  // En  Large image with margins
  img: {
    width: 150,
    height: 150,
    position: 'relative',
    marginBottom: '-5%',
    marginTop: '-10%',
    marginLeft: '-5%',
  },

  // Fr  Bouton gris positionné en bas
  // En  Grey button positioned at the bottom
  buttonGrey: {
    position: 'absolute',
    bottom: 20,
    flexDirection: 'row',
    borderColor: '#fff',
    borderRadius: 10,
    height: '12%',
    width: '60%',
    overflow: 'hidden',
    // Fr  Ombre iOS
    // En  iOS shadow
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    
  },

  // Fr  Petite image décalée
  // En  Small shifted image
  imgsmall: {
    width: 75,
    height: 75,
    position: 'relative',
    marginLeft: '-15%',
    marginTop: '-5%',
    marginRight: '-5%',
  },

  // Fr  Texte blanc en gras sur les boutons
  // En  Bold white text on buttons
  textbutton: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 18,
  },

  // Fr  Bouton d’invitation vert avec ombre
  // En  Green invite button with shadow
  buttonInvite: {
    borderColor: '#fff',
    borderRadius: 10,
    height: '5%',
    width: '50%',
    overflow: 'hidden',
    // Fr  Ombre iOS
    // En  iOS shadow
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
   
  },

  // Fr  Conteneur scrollable (vide ici)
  // En  Scrollable container (empty for now)
  scrollContainer: {
    // À personnaliser si nécessaire // Customize if needed
  },

  // Fr  Conteneur centré
  // En  Centered container
  centerContainer: {
    alignItems: 'center',
    flex: 1,
  },

  // Fr  Bouton en cellule avec largeur définie
  // En  Cell-style button with defined width
  cellButton: {
    width: '47%',
    marginBottom: 16,
  },

  // Fr  Conteneur icône + texte en colonne
  // En  Icon + text container in column layout
  iconTextContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Fr  Texte de navigation de bouton
  // En  Button navigation text
  textButtonNavigate: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
});

export default styles;
