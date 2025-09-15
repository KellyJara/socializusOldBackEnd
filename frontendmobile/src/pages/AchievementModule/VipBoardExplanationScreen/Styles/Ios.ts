// 🇫🇷 Styles iOS pour l'écran VipBoardExplanationScreen (FrameFigma052)
// 🇬🇧 iOS styles for the VipBoardExplanationScreen (FrameFigma052)

import { StyleSheet } from "react-native";


const styles = StyleSheet.create({
  // 🇫🇷 Conteneur principal
  // 🇬🇧 Main container
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },

  // 🇫🇷 Ligne avec éléments espacés
  // 🇬🇧 Row with spaced items
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4, 
  },

  // 🇫🇷 Zone de texte verticale
  // 🇬🇧 Text container with vertical padding
  rowText: {
    alignItems: 'center',
    paddingVertical: 10,
  },

  // 🇫🇷 Style de texte principal
  // 🇬🇧 Main text style
  text: {
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
    color: 'black',
  },

  // 🇫🇷 Image responsive
  // 🇬🇧 Responsive image
  img: {
    resizeMode: 'contain',
    alignSelf: 'center',
    maxWidth: '50%',
    maxHeight: '50%',
  },

  // 🇫🇷 Petite image décorative
  // 🇬🇧 Small decorative image
  imgsmall: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: '-20%',
  },

  // 🇫🇷 Conteneur d’icône centré
  // 🇬🇧 Centered icon container
  iconContainer: {
    alignItems: 'center', 
    justifyContent: 'center', 
  },

  // 🇫🇷 Icône centrée
  // 🇬🇧 Centered icon
  icon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
    alignSelf: 'center',
  },

  // 🇫🇷 Image pour boutons
  // 🇬🇧 Image for buttons
  buttonimg: {
    width: 80,
    height: 80,
    marginTop: '-8%',
    marginBottom: '-8%',
  },
  
  // 🇫🇷 Texte numérique dans cellule
  // 🇬🇧 Numeric text in cell
  cellTextNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // 🇫🇷 Texte secondaire dans cellule
  // 🇬🇧 Secondary text in cell
  cellText: {
    fontSize: 13,
    color: 'white',
    textAlign: 'center',
  },

  // 🇫🇷 Titre de cellule
  // 🇬🇧 Cell title
  cellTextTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    paddingVertical: 10,
    width: 120,
  },

  // 🇫🇷 Texte centré noir plus petit
  // 🇬🇧 Smaller centered black text
  cellTextCentre: {
    fontSize: 11, 
    color: 'black',
    textAlign: 'center',
    paddingHorizontal: 4,
  },

  // 🇫🇷 Tableau principal
  // 🇬🇧 Main table
  table: {
    width: '100%',
    alignSelf: 'center',
    marginVertical: 10,
  },

  // 🇫🇷 Ligne de tableau stylisée
  // 🇬🇧 Styled table row
  rowTab: {
    flexDirection: 'row',
    backgroundColor: '#888',
    borderRadius: 10,
    paddingHorizontal: 5,
    margin: 5,
  },

  // 🇫🇷 Cellule
  // 🇬🇧 Cell
  cell: {
    flex: 1,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,       
    height: 80, 
  },

  // 🇫🇷 Cellule bouton
  // 🇬🇧 Cell button
  cellButton: {
    width: '47%',
    marginBottom: 20,
  },
  
  // 🇫🇷 Ligne avec retour à la ligne
  // 🇬🇧 Row with wrap
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },

  // 🇫🇷 Séparateur horizontal simple
  // 🇬🇧 Simple horizontal separator
  separator: {
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    marginVertical: 5,
  },

  // 🇫🇷 Séparateur plat gris clair
  // 🇬🇧 Flat light grey separator
  separatorPlat: {
    height: 1,
    width: '100%',
    backgroundColor: '#ddd',
    marginVertical: 5,
  },

  // 🇫🇷 Séparateur vertical noir
  // 🇬🇧 Vertical black separator
  SeparatorNoir: {
    width: 1,
    backgroundColor: '#888',
    height: '100%',
  },

  // 🇫🇷 Texte des boutons
  // 🇬🇧 Button text
  buttonText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },

  // 🇫🇷 Bouton gris avec ombre
  // 🇬🇧 Grey button with shadow
  buttonGrey: {
    backgroundColor: '#505050',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});

export default styles;
