// Fr  Styles Android VipBadgeExplanationSelector( FrameFigma051 )
// En  Styles Android VipBadgeExplanationSelector( FrameFigma051 )

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // Fr  Conteneur principal centré
  // En  Main centered container
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
  },

  // Fr  Conteneur du titre avec marges
  // En  Title container with margins
  titleContainer: {
    alignItems: 'center',
    fontSize: 10,
    padding: 10,
    marginTop: '2%',
    marginBottom: '2%',
  },

  // Fr  Titre en gras centré
  // En  Centered bold title
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 10,
  },

  // Fr  Bouton principal avec ombre et coins arrondis
  // En  Main button with shadow and rounded corners
  button: {
    backgroundColor: 'white',
    borderRadius: 30,
    width: '90%',
    height: '15%',
    marginBottom: '10%',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    elevation: 15,
  },

  // Fr  Conteneur de bouton horizontal
  // En  Button container with horizontal layout
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },

  // Fr  Texte blanc centré du bouton
  // En  Centered white button text
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  // Fr  Conteneur de texte à droite
  // En  Right-aligned text container
  textContainer: {
    flex: 1,
    alignItems: 'center',
    marginLeft: '20%',
  },

  // Fr  Image bordure positionnée à gauche
  // En  Border image positioned to the left
  imgBord: {
    width: 110,
    height: 140,
    position: 'absolute',
    left: '-3%',
  },

  // Fr  Texte badge Or
  // En  Gold badge text
  goldText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
    textAlign: 'center',
  },

  // Fr  Texte badge Rubis
  // En  Ruby badge text
  rubyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E84857',
    textAlign: 'center',
  },

  // Fr  Texte badge Émeraude
  // En  Emerald badge text
  emeraldText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#42DB71',
    textAlign: 'center',
  },

  // Fr  Texte badge Diamant
  // En  Diamond badge text
  diamondText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#7ACEFA',
    textAlign: 'center',
  },

  // Fr  Séparateur doré
  // En  Gold separator
  separatorG: {
    borderTopWidth: 2,
    borderTopColor: '#FFD700',
    width: '80%',
    marginVertical: 20,
    marginLeft: 10,
    marginBottom: 5,
    marginTop: 5,
  },

  // Fr  Séparateur rubis
  // En  Ruby separator
  separatorR: {
    borderTopWidth: 2,
    borderTopColor: '#E84857',
    width: '80%',
    marginVertical: 20,
    marginLeft: 10,
    marginBottom: 5,
    marginTop: 5,
  },

  // Fr  Séparateur émeraude
  // En  Emerald separator
  separatorE: {
    borderTopWidth: 2,
    borderTopColor: '#42DB71',
    width: '80%',
    marginVertical: 20,
    marginLeft: 10,
    marginBottom: 5,
    marginTop: 5,
  },

  // Fr  Séparateur diamant
  // En  Diamond separator
  separatorD: {
    borderTopWidth: 2,
    borderTopColor: '#7ACEFA',
    width: '80%',
    marginVertical: 20,
    marginLeft: 10,
    marginBottom: 5,
    marginTop: 5,
  },
});

export default styles;
