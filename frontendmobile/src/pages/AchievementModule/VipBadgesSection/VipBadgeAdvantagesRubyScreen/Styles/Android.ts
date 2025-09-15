// Fr  Styles Android VipBadgeAdvantagesGoldScreen( FrameFigma052B )
// En   Styles Android VipBadgeAdvantagesGoldScreen( FrameFigma052B )

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // Fr  Conteneur principal centré
  // En  Main centered container
  container: {
    flex: 1,
    alignItems: 'center',
  },

  // Fr  Conteneur pour le titre avec marges
  // En  Container for title with margins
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

  // Fr  Carte avec coins arrondis, ombre, direction ligne
  // En  Card with rounded corners, shadow, row direction
  card: {
    backgroundColor: 'white',
    flexDirection: 'row',
    borderRadius: 40,
    marginTop: '5%',
    marginBottom: '5%',
    width: '90%',
    position: 'relative',
    overflow: 'hidden',
    elevation: 10,
  },

  // Fr  Image d’arrière-plan positionnée en absolu avec opacité
  // En  Background image absolutely positioned with opacity
  backgroundImage: {
    position: 'absolute',
    marginLeft: '-40%',
    marginTop: '-5%',
    width: '140%',
    height: '138%',
    opacity: 0.9,
  },

  // Fr  Titre en rouge rubis centré
  // En  Centered ruby-red title
  rubyTitle: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#E84857',
    textAlign: 'center',
  },

  // Fr  Ligne séparatrice rouge
  // En  Red separator line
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

  // Fr  Texte en gras pour la carte
  // En  Bold text inside card
  cardText: {
    fontWeight: 'bold',
    alignItems: 'center',
    marginBottom: '3%',
  },

  // Fr  Grande image dans la carte
  // En  Large image inside the card
  img: {
    width: 150,
    height: 150,
    position: 'relative',
    marginBottom: '-5%',
    marginTop: '-10%',
  },

  // Fr  Bouton d'invitation vert
  // En  Green invite button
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

  // Fr  Conteneur d'icône avec texte
  // En  Icon with text container
  iconTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Fr  Bouton cellule large
  // En  Wide cell button
  cellButton: {
    width: '80%',
    marginBottom: 16,
  },

  // Fr  Bouton gris stylisé
  // En  Stylish grey button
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

  // Fr  Petite image décalée
  // En  Small shifted image
  imgsmall: {
    width: 75,
    height: 75,
    position: 'relative',
    marginLeft: '-10%',
    marginTop: '-5%',
    marginRight: '-5%',
  },

  // Fr  Texte à l'intérieur des boutons
  // En  Text inside buttons
  textbutton: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },

  // Fr  Conteneur scrollable avec padding
  // En  Scrollable container with padding
  scrollContainer: {
    alignItems: 'center',
    paddingBottom: 40,
    width: '100%',
  },

  // Fr  Texte de navigation de bouton
  // En  Navigation button text
  textButtonNavigate: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 12,
  },

  // Fr  Conteneur centré
  // En  Centered container
  centerContainer: {
    alignItems: 'center',
    flex: 1,
  },
});

export default styles;
