// 🇫🇷 Styles web pour VipBoardExplanationScreen (FrameFigma052)
// 🇬🇧 Web styles for VipBoardExplanationScreen (FrameFigma052)

import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  
  // 🇫🇷 Conteneur principal
  // 🇬🇧 Main container
  container: {
    flex: 1,
  },

  // 🇫🇷 Ligne centrée avec padding et marge
  // 🇬🇧 Centered row with padding and margin
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
    margin: 10,
  },

  // 🇫🇷 Texte principal gras centré avec padding
  // 🇬🇧 Main bold centered text with padding
  text: {
    fontWeight: 'bold',
    alignItems: 'center',
    padding: 10,
    fontSize: 13,
  },

  // 🇫🇷 Texte avec marge à gauche et positionnement vertical
  // 🇬🇧 Text with left margin and vertical position
  Text: {
    fontWeight: 'bold',
    alignItems: 'center',
    marginLeft: '3.5%',
    top: 40,
    padding: 10,
  },

  // 🇫🇷 Carte centrée avec padding
  // 🇬🇧 Centered card with padding
  card: {
    flex: 1,
    alignItems: 'center',
    padding: 15,
  },

  // 🇫🇷 Image principale avec position relative pour ajustement
  // 🇬🇧 Main image with relative positioning for adjustment
  img: {
    width: 36,
    height: 36,
    marginBottom: '-40%',
    position: 'relative',
    right: '-20%',
  },

  // 🇫🇷 Petite image avec marges négatives pour placement précis
  // 🇬🇧 Small image with negative margins for precise placement
  imgsmall: {
    width: 70,
    height: 70,
    marginTop: '-62%',
    marginBottom: '-30%',
    marginLeft: '-60%',
  },

  // 🇫🇷 Conteneur d’icône centré
  // 🇬🇧 Centered icon container
  iconContainer: {
    alignItems: 'center', 
    justifyContent: 'center',
    textAlign: 'center',
  },

  // 🇫🇷 Image bouton avec marges verticales négatives
  // 🇬🇧 Button image with negative vertical margins
  buttonimg: {
    width: 80,
    height: 80,
    marginTop: '-8%',
    marginBottom: '-8%',
  },

  // 🇫🇷 Texte numérique dans cellule avec marges pour alignement
  // 🇬🇧 Numeric text in cell with margins for alignment
  cellTextNumber: {
    fontSize: 20,
    marginTop: 7,
    marginLeft: '38%',
    fontWeight: 'bold',
    alignItems: 'center',
    alignContent: 'center',
  },

  // 🇫🇷 Contenu de carte centré avec marges et padding
  // 🇬🇧 Centered card content with margins and padding
  cardContent: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    padding: 10,
  },

  // 🇫🇷 Bouton gris avec arrondi et ombre
  // 🇬🇧 Grey button with border radius and shadow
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

  // 🇫🇷 Texte des boutons blanc gras centré
  // 🇬🇧 Button text white, bold and centered
  buttonText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },

  // 🇫🇷 Texte de carte noir, gras, taille 12
  // 🇬🇧 Card text black, bold, size 12
  textCard: {
    justifyContent: 'center',
    alignItems: 'center',
    color: 'black',
    fontWeight: 'bold',
    fontSize: 12,
  },

  // 🇫🇷 Bouton carte pleine largeur fond blanc
  // 🇬🇧 Full width card button with white background
  cardButton: {
    width: '100%',
    alignItems: 'center', 
    backgroundColor: '#fff',
  },

  // 🇫🇷 Séparateur gris épais
  // 🇬🇧 Thick grey separator
  separator: {
    borderTopWidth: 2,
    borderTopColor: 'grey', 
    marginVertical: 0,
    width: '100%', 
  },

  // 🇫🇷 Centre de la carte blanc et centré
  // 🇬🇧 White centered card center
  CarTabCentre: {
    backgroundColor: 'white',
    alignItems: 'center',
    width: '100%',
  },

  // 🇫🇷 Ligne de carte avec fond gris et arrondi
  // 🇬🇧 Card row with grey background and rounded corners
  cardTab: {
    flexDirection: 'row', 
    backgroundColor: '#888',
    borderRadius: 15,
    alignItems: 'center',
    margin: 5,
  },

  // 🇫🇷 Texte dans la carte avec padding et marge
  // 🇬🇧 Card text with padding and margin
  cardTextTab: {
    flex: 1,
    alignItems: 'center',
    padding: 25,
    marginLeft: 29,
  },

  // 🇫🇷 Style de la ligne de carte blanche avec flex row
  // 🇬🇧 White card row style with flex direction row
  cardTabStyle: {
    backgroundColor: 'white',
    alignItems: 'center',
    marginBottom: 0,
    flexDirection: 'row',
  },

  // 🇫🇷 Tableau avec bordure et marges latérales
  // 🇬🇧 Table with border and side margins
  table: {
    borderColor: '#000',
    width: '95%',
    marginLeft: '3%',
  },

  // 🇫🇷 Boutons tableau même style que tableau
  // 🇬🇧 Table buttons styled same as table
  tableButton: {
    borderColor: '#000',
    width: '95%',
    marginLeft: '3%',
  },

  // 🇫🇷 Cellule avec padding et largeur 50%
  // 🇬🇧 Cell with padding and 50% width
  cell: {
    flex: 1,
    padding: 10,
    width: '50%',
  },

  // 🇫🇷 Cellule bouton largeur 47% avec marge en bas et hauteur 20%
  // 🇬🇧 Button cell width 47% with bottom margin and 20% height
  cellButton: {
    width: '47%',
    marginBottom: 16,
    height : '20%',
  },

  // 🇫🇷 Ligne avec retour à la ligne, espace entre et gap 16
  // 🇬🇧 Row with wrap, space-between, and gap 16
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
    padding: 16,
  },

  // 🇫🇷 Texte cellule blanc centré avec position relative à droite
  // 🇬🇧 Cell text white, centered, positioned relative right
  cellText: {
    textAlign: 'center',
    color: 'white',
    position: 'relative',
    right: '30%',
    fontSize: 14,
  },

  // 🇫🇷 Titre cellule blanc avec position relative à droite et marge top
  // 🇬🇧 Cell title white with relative right position and top margin
  cellTextTitle: {
    textAlign: 'left',
    color: 'white',
    position: 'relative',
    right: '50%',
    fontSize: 12,
    marginTop: '18%',
    fontWeight: 'bold',
    width: 120,
  },

  // 🇫🇷 Texte centré noir petit avec position relative à droite
  // 🇬🇧 Small black centered text with relative right position
  cellTextCentre: {
    color: 'black',
    fontSize: 11,
    position: 'relative',
    right: '0%',
  },

  // 🇫🇷 Ligne tableau gris avec padding
  // 🇬🇧 Grey table row with padding
  rowTab: {
    flexDirection: 'row',
    backgroundColor: '#888',
    borderRadius: 10,
    paddingLeft: 27,
    paddingTop:10,
  },

  // 🇫🇷 Séparateur plat vide (vide ici)
  // 🇬🇧 Flat separator (empty here)
  separatorPlat: {},

  // 🇫🇷 Séparateur vertical noir avec rotation et marge négative
  // 🇬🇧 Vertical black separator with rotation and negative margin
  SeparatorNoir: {
    width: 2,
    height: '100%',
    backgroundColor: '#888',
    transform: 'rotate(180deg)',
    marginLeft: '-2%',
  },

  // 🇫🇷 Texte ligne centré avec petite taille et padding
  // 🇬🇧 Row text centered with small font size and padding
  rowText: {
    alignItems: 'center',
    fontSize: 10,
    padding: 10,
  },
});

export default styles;
