// Fr  Styles Ios VipBadgeExplanationSelector( FrameFigma051 )
// En  Styles Ios VipBadgeExplanationSelector( FrameFigma051 )

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // Fr  Conteneur principal, prend tout l'espace et centre le contenu
  // En  Main container, full space and centered content
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
  },

  // Fr  Conteneur du titre avec marges et padding
  // En  Title container with margins and padding
  titleContainer: {
    alignItems: 'center',
    fontSize: 10,
    padding: 10,
    marginTop: '2%',
    marginBottom: '2%',
  },

  // Fr  Titre centré et en gras
  // En  Centered bold title
  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 10,
  },

  // Fr  Bouton principal blanc avec ombre et coins arrondis
  // En  Main white button with shadow and rounded corners
  button: {
    backgroundColor: 'white',
    borderRadius: 30,
    width: '90%',
    height: '15%',
    marginBottom: '10%',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',

    // Fr  Effet d'ombre sur Android/iOS
    // En  Shadow effect for Android/iOS
    shadowColor: 'rgba(0, 0, 0, 0.5)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },

  // Fr  Disposition horizontale des éléments dans le bouton
  // En  Horizontal layout of elements inside the button
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },

  // Fr  Texte du bouton blanc et en gras
  // En  White, bold button text
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  // Fr  Conteneur du texte à droite du bouton
  // En  Text container on the right side of the button
  textContainer: {
    flex: 1,
    alignItems: 'center',
    marginLeft: '20%',
  },

  // Fr  Image bordure positionnée à gauche dans le bouton
  // En  Border image positioned on the left inside the button
  imgBord: {
    width: 140,
    height: 140,
    position: 'absolute',
    left: '-3%',
  },

  // Fr  Texte couleur or pour badge GOLD
  // En  Gold colored text for GOLD badge
  goldText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD700',
    textAlign: 'center',
  },

  // Fr  Texte couleur rubis pour badge RUBY
  // En  Ruby colored text for RUBY badge
  rubyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E84857',
    textAlign: 'center',
  },

  // Fr  Texte couleur émeraude pour badge EMERALD
  // En  Emerald colored text for EMERALD badge
  emeraldText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#42DB71',
    textAlign: 'center',
  },

  // Fr  Texte couleur diamant pour badge DIAMOND
  // En  Diamond colored text for DIAMOND badge
  diamondText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#7ACEFA',
    textAlign: 'center',
  },

  // Fr  Séparateur horizontal doré
  // En  Gold horizontal separator
  separatorG: {
    borderTopWidth: 2,
    borderTopColor: '#FFD700',
    width: '80%',
    marginTop: '3%',
    marginBottom: '3%',
  },

  // Fr  Séparateur horizontal rubis
  // En  Ruby horizontal separator
  separatorR: {
    borderTopWidth: 2,
    borderTopColor: '#E84857',
    width: '80%',
    marginTop: '3%',
    marginBottom: '3%',
  },

  // Fr  Séparateur horizontal émeraude
  // En  Emerald horizontal separator
  separatorE: {
    borderTopWidth: 2,
    borderTopColor: '#42DB71',
    width: '80%',
    marginTop: '3%',
    marginBottom: '3%',
  },

  // Fr  Séparateur horizontal diamant
  // En  Diamond horizontal separator
  separatorD: {
    borderTopWidth: 2,
    borderTopColor: '#7ACEFA',
    width: '80%',
    marginTop: '3%',
    marginBottom: '3%',
  },
});

export default styles;
